"""The map of North America behind the opening, in light and dark, wide and tall, and where the four places lie in it.

usage: python3 tools/america.py SOURCES ../assets/img ../_data/map.yml
SOURCES holds four crops (75 by 45 degrees, 3750 x 2250) of each NASA picture, from the GIBS web map service
(gibs.earthdata.nasa.gov/wms/epsg4326/best, layers in LAYERS below), named LAYER + BBOX + .png, and the Natural Earth
files ne_50m_{land,admin_0_boundary_lines_land,admin_1_states_provinces_lines} and ne_10m_lakes as .json. All of it is public domain.
Albers' equal-area projection with the parallels the maps of the United States are drawn with.
"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates

src, out, pins = sys.argv[1:]
LAYERS = 'BlueMarble_NextGeneration', 'VIIRS_CityLights_2012', 'BlueMarble_ShadedRelief_Bathymetry'
WEST, NORTH, PER = -180, 85, 50  # degrees, pixels a degree
R, rad = 6371.0, np.pi / 180
p1, p2, p0, l0 = 29.5 * rad, 45.5 * rad, 38.5 * rad, -96 * rad
n = (np.sin(p1) + np.sin(p2)) / 2; C = np.cos(p1) ** 2 + 2 * n * np.sin(p1); r0 = R * np.sqrt(C - 2 * n * np.sin(p0)) / n


def albers(lon, lat):
    r = R * np.sqrt(np.maximum(C - 2 * n * np.sin(np.asarray(lat) * rad), 0)) / n; t = n * (np.asarray(lon) * rad - l0)
    return r * np.sin(t), r0 - r * np.cos(t)


def back(x, y):
    r = np.hypot(x, r0 - y); t = np.arctan2(x, r0 - y)
    return (l0 + t / n) / rad, np.arcsin(np.clip((C - (r * n / R) ** 2) / (2 * n), -1, 1)) / rad


def world(layer):
    crop = lambda box: np.asarray(Image.open(f'{src}/{layer}{box}.png').convert('RGB'))
    return np.vstack([np.hstack([crop('-180,40,-105,85'), crop('-105,40,-30,85')]), np.hstack([crop('-180,-5,-105,40'), crop('-105,-5,-30,40')])])


def rings(name):
    for f in json.load(open(f'{src}/{name}.json'))['features']:
        g = f['geometry']; c = g['coordinates']; kind = g['type']
        yield from {'Polygon': lambda: c, 'MultiPolygon': lambda: [r for p in c for r in p], 'LineString': lambda: [c], 'MultiLineString': lambda: c}[kind]()


def sketch(W, H, km, cx, cy, names, width=0, soft=1):
    """Polygons (width 0) or lines, drawn at twice the size."""
    im = Image.new('L', (W * 2, H * 2)); d = ImageDraw.Draw(im)
    for name in names:
        for ring in rings(name):
            a = np.array(ring, float)[:, :2]
            if a[:, 0].max() < -179 or a[:, 0].min() > -20 or a[:, 1].max() < -4: continue
            a = a[(a[:, 0] < -12)]
            if len(a) < 2: continue
            x, y = albers(a[:, 0], np.clip(a[:, 1], -20, 84)); q = list(zip((x - cx) / km * 2 + W, (cy - y) / km * 2 + H))
            if width: d.line(q, 255, round(width * 2), 'curve')
            elif len(q) > 2: d.polygon(q, 255)
    return np.asarray(im.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft)), np.float32) / 255


PLACES = {'harbour': (-71.03, 42.35), 'la-jolla': (-117.24, 32.88), 'boston': (-71.06, 42.37), 'ucla': (-118.44, 34.07)}
day, night, floor = (world(l) for l in LAYERS); at = {}; ways = {}
BOW = 175, 20, -150  # how far each stretch swings out, in kilometres times 2.4; newest first, there, back and there again
for kind, W, H, km, cx, cy in (('wide', 2400, 1500, 3.2, -40, 120), ('tall', 860, 1240, 5.9, -20, -80)):
    X, Y = np.meshgrid((np.arange(W) + .5 - W / 2) * km + cx, cy - (np.arange(H) + .5 - H / 2) * km); lon, lat = back(X, Y)
    where = [(NORTH - lat) * PER - .5, (lon - WEST) * PER - .5]
    look = lambda im: np.stack([map_coordinates(im[..., k], where, np.float32, order=1, mode='nearest') for k in range(3)], -1) / 255
    land = sketch(W, H, km, cx, cy, ['ne_50m_land'], soft=.5)[..., None]; k = W / 2400 if kind == 'wide' else .75
    state = sketch(W, H, km, cx, cy, ['ne_50m_admin_1_states_provinces_lines'], 1.3 * k + .3, .35)[..., None]; country = sketch(W, H, km, cx, cy, ['ne_50m_admin_0_boundary_lines_land'], 2.4 * k + .3, .4)[..., None]
    c = look(day); grey = c[..., 0] * .3 + c[..., 1] * .59 + c[..., 2] * .11; lakes = sketch(W, H, km, cx, cy, ['ne_10m_lakes'], soft=.5)[..., None]; wet = np.maximum(1 - land, lakes)  # the sea and the lakes
    shelf = gaussian_filter(1 - wet[..., 0], 26 * k)[..., None]  # paler along the coast
    # Day: clear summer light, a little paper in it.
    ground = np.clip(c, 0, 1) ** .78; m = ground.mean(-1, keepdims=True); ground = m + (ground - m) * 1.02; ground = ground * .80 + np.array([.93, .90, .84]) * .20; fine = grey - gaussian_filter(grey, 3 * k); ground = ground + np.clip(fine, -.12, .12)[..., None] * .9
    sea = np.array([.545, .672, .715]) + (np.array([.665, .765, .785]) - np.array([.545, .672, .715])) * np.clip(shelf * 1.9, 0, 1)
    deep = look(floor)[..., 2]; deep = np.clip(deep - gaussian_filter(deep, 60 * k), -.2, .2)[..., None]; sea = sea + deep * .42
    light = ground * (1 - wet) + sea * wet; light = light * (1 - state * (1 - wet) * .38) + np.array([1, .99, .95]) * state * (1 - wet) * .38; light = light * (1 - country * (1 - wet) * .72) + np.array([1, .99, .95]) * country * (1 - wet) * .72
    # Night: the same land under a moon, with its cities lit.
    lamps = look(night); lamp = np.clip(lamps.max(-1) - .30, 0, 1)[..., None] * land
    moon = np.array([.085, .115, .19]) + (ground - .30) * np.array([.36, .40, .48]); abyss = np.array([.040, .075, .155]) + deep * .12 + np.array([.03, .045, .06]) * np.clip(shelf * 1.9, 0, 1)
    dark = np.clip(moon, .02, 1) * (1 - wet) + abyss * wet; dark = dark + np.array([.62, .72, .95]) * (state * .10 + country * .24) * (1 - wet); dark = dark + np.array([1, .80, .50]) * np.clip(lamp * 1.25, 0, .95)
    for theme, im in (('light', light), ('dark', dark)):
        Image.fromarray((np.clip(im, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/america{"-tall" if kind == "tall" else ""}-{theme}.webp', quality=70, method=6)
    at[kind] = {k: [round(float((x - cx) / km / W + .5), 4), round(float((cy - y) / km / H + .5), 4)] for k, (x, y) in ((k, albers(*v)) for k, v in PLACES.items())}
    # The way from place to place, as smooth lines with a few arrows, in the picture's own points.
    P = {k: np.array([v[0] * W, v[1] * H]) for k, v in at[kind].items()}; lines, arrows = [], []
    for a, b, bow in zip(['harbour', 'la-jolla', 'boston'], ['la-jolla', 'boston', 'ucla'], BOW):
        a, b = P[a], P[b]; d = b - a; side = np.array([-d[1], d[0]]) / np.hypot(*d); side = side if side[1] > 0 else -side; mid = (a + b) / 2 + side * bow * 2.4 * W / 2400 * (1.25 if kind == 'tall' else 1)
        q = lambda t: a * (1 - t) ** 2 + 2 * mid * t * (1 - t) + b * t * t; lines.append('M{:.0f} {:.0f}Q{:.0f} {:.0f} {:.0f} {:.0f}'.format(*a, *mid, *b))
        for t in (.2, .4, .6, .8) if kind == 'wide' else (.3, .7):
            o = q(t); f = q(t + .01) - o; f /= np.hypot(*f); g = np.array([-f[1], f[0]]); u = 9 if kind == 'wide' else 10; arrows.append('M{:.1f} {:.1f}L{:.1f} {:.1f}L{:.1f} {:.1f}'.format(*(o - f * u * .6 + g * u * .8), *(o + f * u * .5), *(o - f * u * .6 - g * u * .8)))
    ways[kind] = ''.join(lines), ''.join(arrows), W, H
with open(pins, 'w') as f:
    f.write('# Where the places lie on the map behind the opening, as parts of its width and height, and the way between them. Written by sim/tools/america.py.\n')
    for kind, v in at.items(): f.write(f'{kind}:\n' + ''.join(f'  {k}: [{x}, {y}]\n' for k, (x, y) in v.items()) + '  way: {}\n  arrows: {}\n  size: {} {}\n'.format(*ways[kind]))
