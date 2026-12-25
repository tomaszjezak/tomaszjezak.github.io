"""The lie of the land and the sky, for the simulation (see CREDITS.txt for the photograph of the sky).
usage: node -e "import('./src/world.js').then(w=>console.log(JSON.stringify({outline:w.outline,road:w.road.at,stops:w.stops.map(s=>s.at),ranges:w.ranges.map(r=>({...r,line:r.line.map(p=>w.place(...p))}))})))" > world.json
       python3 tools/land.py world.json [SKY.npy]
Writes assets/sim/textures/height.webp (metres = value * 7.4 / 255 - 3.2), textures/slope.webp (two panels, sideways and up) and textures/earth.webp (tint, open sky)."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
W = json.load(open(sys.argv[1])); OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'sim', 'textures')
X0, Y0, WIDE, HIGH, N = -100, -62.5, 200, 125, 2048; M = N * HIGH // WIDE; R = N / WIDE # 10.24 cells a metre
px = lambda p: ((p[0] - X0) * R, (Y0 + HIGH - p[1]) * R)
im = Image.new('L', (N, M)); ImageDraw.Draw(im).polygon([px(p) for p in W['outline']], fill=255); land = np.asarray(im) > 0
sea = nd.distance_transform_edt(~land) / R; inland = nd.distance_transform_edt(land) / R
im = Image.new('L', (N, M)); ImageDraw.Draw(im).line([px(p) for p in W['road']], fill=255, width=2); road = nd.distance_transform_edt(np.asarray(im) == 0) / R
Y, X = np.mgrid[0:M, 0:N]; X = X / R + X0; Y = Y0 + HIGH - Y / R
stop = np.min([np.hypot(X - x, Y - y) for x, y in W['stops']], 0)
rng = np.random.default_rng(5); step = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def noise(scale, seed): # smooth noise with features of `scale` metres
    g = np.random.default_rng(seed).random((int(HIGH / scale) + 4, int(WIDE / scale) + 4)).astype(np.float32)
    return nd.map_coordinates(g, [(Y - Y0) / scale + 1, (X - X0) / scale + 1], order=3, mode='nearest', prefilter=True) * 2 - 1
def ridged(scale, n, seed, gain=.5):
    s, a, w = 0, 1, 1
    for i in range(n): r = (1 - np.abs(noise(scale / 2 ** i, seed + i) * 1.35)).clip(0) ** 2 * w; s = s + a * r; w = np.clip(r * 1.6, 0, 1); a *= gain
    return s
h = np.zeros((M, N), np.float32); where = np.zeros_like(h)
for r in W['ranges']:
    im = Image.new('L', (N, M)); ImageDraw.Draw(im).line([px(p) for p in r['line']], fill=255, width=3); d = nd.distance_transform_edt(np.asarray(im) == 0) / R
    d = d + noise(6, 40) * r['wide'] * .35 + noise(2.5, 41) * r['wide'] * .12; m = np.exp(-(np.clip(d, 0, None) / r['wide']) ** 2 * 1.6)
    h = np.maximum(h, m * r['tall'] * (.75 + .45 * noise(r['grain'], 50) + .3 * noise(r['grain'] / 2.6, 51)).clip(.1)); where = np.maximum(where, m)
free = step(1.7, 5.5, road) * step(15.5, 22, stop) * step(.4, 3.5, inland)
h = h * free
# Rain and rivers: the ground is pushed up while water carries it off, more where more water comes together (tools/rivers.mjs).
low = 1152; k = low / N; z = lambda a: nd.zoom(a, k, order=1).astype(np.float32); push = z(np.where(land, h, 0)); mm = push.shape[0]
push.tofile('/tmp/push.f32'); subprocess.run(['node', os.path.join(os.path.dirname(__file__), 'rivers.mjs'), str(low), str(mm), '/tmp/push.f32', '/tmp/worn.f32'], check=True)
hh = np.fromfile('/tmp/worn.f32', np.float32).reshape(mm, low); os.remove('/tmp/push.f32'); os.remove('/tmp/worn.f32')
hh = nd.gaussian_filter(hh, .8); h = np.maximum(nd.zoom(hh, (M / mm, N / low), order=3), 0) * free ** .5
h += (ridged(.9, 4, 90) - .8) * .05 * step(.15, .7, h); h = np.maximum(h, 0); h = 4.6 * (1 - np.exp(-h / 4.2)); print('highest', h.max()); h = np.minimum(h, 4.15)
quay = np.maximum(step(66, 69, X) * step(9, 12, Y) * step(35, 31, Y), step(26, 31, X) * step(84, 80, X) * step(3, 5, Y) * step(46, 40, Y)) # Boston: a wall of cut stone
# The coast: a worn cliff with a beach at its foot. Steep and rocky in the west and north-east, flat and sandy in the south.
rocky = np.clip(step(-48, -62, X) + step(66, 74, X) * step(0, 8, Y), 0, 1); run = (2.4 - 1.5 * rocky) * (1 - .55 * quay)
d = sea + (noise(1.6, 70) * .28 + noise(.6, 71) * .14 + noise(.25, 72) * .05) * step(0, .5, sea) * (1 - .92 * quay); d = np.maximum(d, 0)
cliff = -2.25 * step(0, 1, d / run) ** (.9 - .35 * rocky) + rocky * (1 - quay) * step(.02, .3, d) * (1 - step(run * .7, run * 1.3, d)) * (ridged(.9, 4, 80) - .75) * .28
near = quay * step(7, 2, sea); floor = -2.05 - .35 * near - (.95 - .35 * near) * step(run * .8, run + 7 - 5.5 * near, sea) - .15 * np.clip(sea - run, 0, None) ** .5
h = np.where(land, h, np.where(d < run * .85, np.maximum(cliff - .9 * quay * step(.5, 1, d / run), floor), floor + (np.maximum(cliff, floor) - floor) * (1 - step(run * .85, run * 1.1, d))))
h = np.where(land, h, np.clip(h, -3.2, 0)); h = np.where(land, h, nd.gaussian_filter(h, 1.0))
# Slope and how much of the sky each spot sees, from sixteen sides.
gy, gx = np.gradient(nd.gaussian_filter(h, .5), 1 / R); n = np.stack([-gx, gy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
Image.fromarray((np.concatenate([n[..., 0], n[..., 1]], 0) * 127.5 + 127.5).round().clip(0, 255).astype(np.uint8)).save(f'{OUT}/slope.webp', quality=52, method=6)
s = nd.zoom(h, .5, order=1); see = np.zeros_like(s); q = R / 2
for a in range(16):
    c, t = np.cos(a * np.pi / 8), np.sin(a * np.pi / 8); up = np.zeros_like(s)
    for r in (1, 2, 3.5, 6, 10, 16, 26): up = np.maximum(up, (nd.shift(s, (-t * r, -c * r), order=1, mode='nearest') - s) / (r / q))
    see += 1 - up / np.sqrt(1 + up * up)
see = np.clip(see / 16, 0, 1)
# Earth from above: green east, golden plains, pale desert, snow on the high ground.
lon = X / 3.3 - 96; wet = np.clip(step(-22, 30, X + noise(16, 20) * 9) + .8 * step(-58, -75, X) * step(12, 30, Y), 0, 1); hot = step(18, -14, Y + noise(12, 21) * 7) * step(14, -20, X)
mix = lambda a, b, t: a + (b - a) * t[..., None]; col = lambda *c: np.array(c, np.float32)[None, None]
c = mix(col(.30, .26, .145), col(.13, .165, .065), wet); c = mix(c, col(.36, .275, .165), hot * (1 - wet)); c = c * (1 + .16 * noise(3, 22) + .10 * noise(1, 23) + .12 * noise(9, 24))[..., None]
c = mix(c, col(.115, .115, .056), where * step(.02, .25, h)); c = mix(c, col(.055, .072, .03), where * np.clip(.95 + .8 * noise(2.2, 25) + 1.6 * (1 - see.repeat(2, 0).repeat(2, 1)[:M, :N]), 0, 1) * step(3.1, 2.0, h) * .88)
c = mix(c, col(.86, .88, .92), step(2.75, 3.1, h + noise(1.2, 26) * .25 + (Y - 20) * .012) * step(.55, .8, n[..., 2]) * step(24, 31, Y))
basin = np.exp(-((X + 58) / 27) ** 4 - ((Y - 10) / 19) ** 4) * step(2.4, .2, h) # round Los Angeles brush covers the ground
c = mix(c, mix(col(.150, .150, .072), col(.075, .092, .038), np.clip(.45 + .8 * noise(2.6, 31) + .5 * noise(.9, 32), 0, 1)), basin * .9)
for x0, y0, x1, y1 in ((-71, -27, -40, -2), (-64, -54, -38, -28)): # watered ground round the two campuses, running out into the dry land
    away = np.hypot(np.maximum(np.maximum(x0 - X, X - x1), 0), np.maximum(np.maximum(y0 - Y, Y - y1), 0)) + noise(3.2, 35) * 2.6 + noise(1.0, 36) * 1.2
    c = mix(c, mix(col(.050, .085, .024), col(.105, .115, .045), step(1, 8, away)), step(13, 2.5, away) * .92)
town = step(28, 38, X) * step(86, 80, X) * step(-3, 5, Y) * step(40, 34, Y) # trodden ground and late grass round Boston
c = mix(c, mix(col(.215, .185, .135), col(.150, .150, .075), np.clip(.45 + .9 * noise(2.2, 33) + .5 * noise(.8, 34), 0, 1)), town * .88)
c = nd.zoom(np.clip(c, .004, 1), (.5, .5, 1), order=1); g = np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
top = Image.fromarray((g * 255).round().clip(0, 255).astype(np.uint8)); under = Image.fromarray((np.repeat(see[..., None], 3, 2) * 255).round().astype(np.uint8)); e = Image.new('RGB', (top.width, top.height * 2)); e.paste(top, (0, 0)); e.paste(under, (0, top.height)); e.save(f'{OUT}/earth.webp', quality=66, method=6)
z = nd.zoom(nd.gaussian_filter(h, 1), 640 / N, order=1); Image.fromarray(((z + 3.2) * 255 / 7.4).round().clip(0, 255).astype(np.uint8)).save(f'{OUT}/height.webp', lossless=True, method=6)
if len(sys.argv) > 2: # an equirectangular picture of linear light, 1024 by 512
    sky = np.load(sys.argv[2]); sky = np.roll(sky, round((.609 - .5947) * sky.shape[1]), 1); sky = sky.reshape(256, 2, 512, 2, 3).mean((1, 3)); Image.fromarray(((np.clip(sky / 4, 0, 1) ** (1 / 2.2)) * 255).round().astype(np.uint8)).save(f'{OUT}/sky.webp', quality=80, method=6)
print('highest', h.max(), {f: os.path.getsize(f'{OUT}/{f}.webp') // 1024 for f in ('height', 'slope', 'earth', 'sky')})
