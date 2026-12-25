"""Packs the pictures of tools/trees.mjs. usage: python3 tools/trees.py SOURCES/trees NAME=short ... ; writes assets/sim/textures/tree-SHORT.webp (colour) and -light.webp (outline, sun, sky under each other)."""
import base64, json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'sim', 'textures'); reach = {}
for a in sys.argv[2:]:
    name, short = a.split('='); r = json.load(open(f'{sys.argv[1]}/{name}.json')); w, h = r['w'], r['h']; half = 2 if short == 'shrub' else 1; reach[short] = round(r['reach'], 4)
    t, l = (np.frombuffer(base64.b64decode(r[k]), np.uint16).reshape(h, w, 4).astype(np.float32)[::-1] / 65535 for k in ('tint', 'lit')); a = t[..., 3]; full = np.maximum(a, 0)
    def spread(c): # colour grows over the outline, so that edges do not turn dark
        num, den = c * full[..., None], full[..., None]; out = np.zeros_like(c); have = np.zeros_like(den)
        for s in (0, .8, 2, 5, 14):
            n, d = (num, den) if s == 0 else (nd.gaussian_filter(num, (s, s, 0)), nd.gaussian_filter(den, (s, s, 0))); v = n / np.maximum(d, 1e-6); k = np.clip(d * 40, 0, 1) * (1 - have); out += v * k; have += k
        return out + (1 - have) * (num.sum((0, 1)) / den.sum())
    c = spread(t[..., :3]); g = spread(l[..., :2]); srgb = np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 1e-6, 1) ** (1 / 2.4) - .055)
    Image.fromarray((srgb * 255).clip(0, 255).astype(np.uint8)).resize((w // 2, h // 2), Image.LANCZOS).save(f'{OUT}/tree-{short}.webp', quality=58, method=6)
    light = Image.fromarray((np.concatenate([a, np.clip(g[..., 0], 0, 1) ** .5, np.clip(g[..., 1], 0, 1) ** .5]) * 255).clip(0, 255).astype(np.uint8)); light.resize((w // half, h * 3 // half), Image.LANCZOS).save(f'{OUT}/tree-{short}-light.webp', quality={'fig': 27, 'jacaranda': 27}.get(short, 36), method=6)
    print(short, reach[short], [os.path.getsize(f'{OUT}/tree-{short}{s}.webp') // 1024 for s in ('', '-light')], 'KB; mean colour', (c * full[..., None]).sum((0, 1)) / full.sum())
