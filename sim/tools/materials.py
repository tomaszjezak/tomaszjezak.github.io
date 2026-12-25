"""Packs the CC0 surfaces (see CREDITS.txt) for the simulation: one colour picture and one relief picture each.
usage: python3 tools/materials.py SOURCES, where SOURCES holds NAME_diff.jpg, NAME_nor.jpg, NAME_rough.jpg, NAME_ao.jpg.
The order of LAYERS is the order in src/matter.js. `mean` is the average reflectance (linear light), `vivid` the saturation kept."""
import os, sys
import numpy as np
from PIL import Image
S, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'sim', 'textures')
LAYERS = [ # name, source, mean, vivid, contrast
    ('brick', 'medieval_red_brick', (.36, .225, .148), .62, .75), ('redbrick', 'medieval_red_brick', (.235, .095, .062), 1.1, 1.0),
    ('stone', 'sandstone_blocks_08', (.56, .47, .355), .9, 1.1), ('tile', 'clay_roof_tiles_02', (.33, .135, .075), .62, .9),
    ('slate', 'grey_roof_tiles_02', (.105, .115, .13), .7, 1.0), ('concrete', 'wood_textured_concrete', (.41, .375, .325), .6, 1.0),
    ('asphalt', 'asphalt_04', (.112, .112, .114), .5, 1.3), ('lawn', 'Grass004', (.075, .115, .03), 1.0, 1.0),
    ('dry', 'withered_grass', (.33, .255, .155), 1.0, 1.0), ('sand', 'coast_sand_01', (.49, .40, .28), .8, .8),
    ('rock', 'rock_face_03', (.32, .255, .185), .75, 1.0), ('paving', 'rectangular_paving', (.37, .315, .25), .7, 1.0),
    ('planks', 'weathered_planks', (.25, .195, .14), .8, 1.0), ('scrub', 'aerial_grass_rock', (.145, .14, .065), .75, .9),
    ('plaster', 'concrete_wall_007', (.66, .64, .60), .4, .7),
]
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.clip(a, 1e-9, None) ** (1 / 2.4) - .055)
def load(name, kind, n, mode='RGB'):
    f = f'{S}/{name}_{kind}.jpg'
    if name.startswith('Grass'): f = f'{S}/{name}/{name}_1K-JPG_' + {'diff': 'Color', 'nor': 'NormalGL', 'rough': 'Roughness', 'ao': 'AmbientOcclusion'}[kind] + '.jpg'
    return np.asarray(Image.open(f).convert(mode).resize((n, n), Image.LANCZOS), np.float32) / 255
total, small, reliefs = {}, [], []
for name, src, mean, vivid, contrast in LAYERS:
    c = lin(load(src, 'diff', 1024)); ao = load(src, 'ao', 1024, 'L')[..., None]
    c = c * (0.35 + 0.65 * ao)
    g = c.mean(-1, keepdims=True); c = g + (c - g) * vivid; m = c.mean((0, 1)); c = np.clip(c, 0, None) / m
    c = np.clip(c, 1e-4, 8) ** contrast; c = c / c.mean((0, 1)) * np.array(mean)
    im = Image.fromarray((np.clip(srgb(np.clip(c, 0, 1)), 0, 1) * 255 + .5).astype(np.uint8))
    n, r = load(src, 'nor', 512), load(src, 'rough', 512, 'L'); panel = Image.fromarray((np.concatenate([n[..., 0], n[..., 1], r], 1) * 255 + .5).astype(np.uint8))
    for size, q in ((1024, 62), (512, 62)):
        for kind, picture, quality in ((name, im if size == 1024 else im.resize((512, 512), Image.LANCZOS), q), (name + '-relief', panel if size == 1024 else panel.resize((768, 256), Image.LANCZOS), 60)):
            os.makedirs(f'{OUT}/{size}', exist_ok=True); f = f'{OUT}/{size}/{kind}.webp'; picture.save(f, quality=quality, method=6); total[size] = total.get(size, 0) + os.path.getsize(f)
            if size == 1024: print(kind, os.path.getsize(f) // 1024, 'KB', end='; ')
    small.append(np.asarray(im.resize((64, 64), Image.LANCZOS))); 
strip = Image.fromarray(np.concatenate(small, 0)); strip.save(f'{OUT}/small.webp', quality=70, method=6)
print({k: v // 1024 for k, v in total.items()}, 'KB, small', os.path.getsize(f'{OUT}/small.webp') // 1024)
