// Trees: a few kinds, thousands of them, each one card that always turns to the viewer and shows the photograph taken from
// that side (tools/trees-page.js). The pictures keep colour, sunlight and skylight apart, so the same tree stands by day and at dusk.
import * as THREE from 'three';
import { GRID, SUN, TILTS, TURNS } from './flora-frames.js';
import { MIST, shared, load } from './matter.js';
import { beds, grounds, trees } from './places.js';
import { outline, road, stops } from './world.js';

const FIRST = ['fig', 'bare', 'maple']; // Only these are needed in the live lab.
const KINDS = { // reach: half the width of the picture for a tree of height one, as tools/trees.py prints it
  palm: { reach: 0.5057, tint: [1.0, 0.98, 0.95], crown: [0.86, 0.13] }, gum: { reach: 0.544, tint: [0.95, 1.0, 1.0], crown: [0.7, 0.24] }, oak: { reach: 0.7028, tint: [1.15, 1.12, 1.05], crown: [0.62, 0.36] },
  fig: { reach: 0.6514, tint: [0.95, 1.1, 0.95], crown: [0.6, 0.42] }, maple: { like: 'fig', reach: 0.6514, tint: [1, 1, 1], crown: [0.6, 0.42] }, bare: { reach: 0.6243, tint: [0.5, 0.48, 0.46], crown: [0.7, 0.05] },
  shrub: { reach: 0.5082, tint: [0.62, 0.8, 0.6], crown: [0.5, 0.4] },
};
const list = (name, a) => `const float ${name}[${a.length}] = float[](${a.map(v => v.toFixed(3)).join(', ')});`, sun = SUN.map(v => (v / Math.hypot(...SUN)).toFixed(4)).join(', ');
const HEAD = `attribute vec3 root; attribute vec4 shape; attribute vec3 tone; uniform float reach, sprout; varying vec2 at;
  void stand(vec3 d, vec2 q, out vec3 p) { vec3 r = normalize(cross(vec3(0, 0, 1), d)), u = cross(d, r); p = root + vec3(0, 0, 0.5 * shape.x * sprout) + (r * q.x * shape.y + u * q.y) * reach * shape.x * sprout; at = q * 0.5 + 0.5; }`;
const VERTEX = `${HEAD} varying vec4 share; flat varying ivec4 frame; varying vec3 vTone, vFogAt; varying float vFogDepth; uniform vec4 stage; ${list('TURNS', TURNS)}
  void main() { vec3 d = normalize(cameraPosition - root - vec3(0, 0, 0.5 * shape.x)), p; stand(d, position.xy, p); vTone = tone;
    float t = atan(-d.x, -d.y) + shape.z, first = TURNS[0]; t = first + mod(t - first, 6.2832); int i = 10; for (int k = 1; k < 11; k++) if (t < TURNS[k]) { i = k - 1; break; } int j = (i + 1) % 11; float b = i == 10 ? first + 6.2832 : TURNS[j], x = smoothstep(0.15, 0.85, (t - TURNS[i]) / (b - TURNS[i]));
    float tilt = asin(clamp(d.z, -1.0, 1.0)), y = smoothstep(0.1, 0.9, (tilt - ${TILTS[0]}) / ${(TILTS[1] - TILTS[0]).toFixed(3)}), top = smoothstep(1.0, 1.3, tilt); frame = ivec4(i, j, i + 11, j + 11); share = vec4((1.0 - x) * (1.0 - y), x * (1.0 - y), (1.0 - x) * y, x * y); if (top > 0.5) { frame = ivec4(22); share = vec4(1, 0, 0, 0); }
    if (shape.x < 0.055 * distance(cameraPosition, root)) { int m = share.x > share.y ? (share.x > share.z ? 0 : 2) : (share.y > share.w ? 1 : 3); frame = ivec4(frame[m]); share = vec4(1, 0, 0, 0); } // small in the picture: one photograph will do
    vec4 v = viewMatrix * vec4(p, 1.0); vFogDepth = -v.z; vFogAt = p; gl_Position = projectionMatrix * v; if (distance(root.xy, stage.xy) > stage.w) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`; // those of another place are not seen;
const SPOT = `const vec2 GRID = vec2(${GRID.map(v => v.toFixed(1)).join(', ')}); vec2 spot(int f, vec2 q) { return (vec2(f % ${GRID[0]}, f / ${GRID[0]}) + clamp(q, 0.004, 0.996)) / GRID; }`;
const FRAGMENT = `uniform sampler2D colours, lights; uniform vec3 tint, sunlight, skylight; varying vec2 at; varying vec4 share; flat varying ivec4 frame; varying vec3 vTone; ${SPOT}
  #include <common>
  uniform vec3 fogColor; uniform float fogNear, fogFar; varying float vFogDepth; ${MIST}
  void main() { vec3 c = vec3(0.0), l = vec3(0.0); vec2 dx = dFdx(at) / GRID, dy = dFdy(at) / GRID; for (int i = 0; i < 4; i++) if (share[i] > 0.02) { vec2 q = spot(frame[i], at); vec3 s = textureGrad(lights, q, dx, dy).rgb; c += textureGrad(colours, q, dx, dy).rgb * share[i]; l += s * share[i]; }
    float a = clamp((l.b - 0.34) / max(fwidth(l.b), 0.05) + 0.5, 0.0, 1.0); if (a < 0.06) discard;
    vec3 col = c * tint * mix(vec3(0.7 * min(vTone.b, 1.0)), vTone, smoothstep(0.9, 1.02, c.g / max(c.r, 0.001))) * (l.r * l.r * sunlight * 2.0 + (0.25 + l.g * l.g) * skylight * 1.5); gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1.0 - (1.0 - hazed(vFogDepth)) * (1.0 - beyond())); }`;

const picture = async url => createImageBitmap(await (await load(url)).blob(), { colorSpaceConversion: 'none', imageOrientation: 'flipY' });
const finish = (t, more) => Object.assign(t, { minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, needsUpdate: true, flipY: false }, more);
async function photographs(url, name, small) {
  const [colour, light] = await Promise.all([picture(url(`textures/tree-${name}.webp`)), picture(url(`textures/tree-${name}-light.webp`))]), w = light.width / (small ? 2 : 1), h = light.height / (small ? 2 : 1), c = new OffscreenCanvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(light, 0, 0, w, h);
  const p = g.getImageData(0, 0, w, h).data, n = w * h / 3, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { d[i * 4 + 1] = p[i * 4]; d[i * 4] = p[(n + i) * 4]; d[i * 4 + 2] = p[(2 * n + i) * 4]; d[i * 4 + 3] = 255; } // sky below, sun in the middle, outline on top
  return [finish(new THREE.Texture(colour), { colorSpace: THREE.SRGBColorSpace }), finish(new THREE.DataTexture(d, w, h / 3))];
}

/** Where they stand: those of the places as planned, the rest wherever the land would have them. */
function planted(height, open, few) {
  let seed = 41; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, out = Object.fromEntries(Object.keys(KINDS).map(k => [k, []]));
  const put = (kind, x, y, h, wide = 1, tone = 0.85 + rnd() * 0.3, warm = 0.94 + rnd() * 0.14) => out[kind].push({ x, y, z: height(x, y) - 0.012 * h, h, wide: wide * (0.9 + rnd() * 0.2) * (rnd() < 0.5 ? -1 : 1), turn: (rnd() - 0.5) * 1.3, tone: kind === 'maple' ? [[2.3, 0.75, 0.55], [2.5, 1.25, 0.5], [1.7, 0.55, 0.5]][rnd() * 3 | 0].map(v => v * tone) : [tone * warm, tone, tone * (0.92 + rnd() * 0.12)] });
  const near = (x, y) => stops.some(({ stage: [a, b, r, q] }) => Math.hypot(x - a, y - b) < (r + q) / 2); // further out all is haze
  for (const [kind, spots] of Object.entries(trees)) for (const [x, y, h] of spots) if (near(x, y)) put(kind, x, y, h * (0.93 + rnd() * 0.14));
  for (const [x0, y0, x1, y1, h, gap] of beds) { const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(l / gap)); for (let i = 0; i <= n; i++) put('shrub', x0 + (x1 - x0) * i / n + (rnd() - 0.5) * 0.06, y0 + (y1 - y0) * i / n + (rnd() - 0.5) * 0.06, h * (0.85 + rnd() * 0.3), 1.15); }
  // Out in the country they come in woods. A coarse grid keeps them off the road and the shore.
  const cell = 1, taken = new Set(), mark = (x, y, r) => { for (let i = Math.floor((x - r) / cell); i <= (x + r) / cell; i++) for (let j = Math.floor((y - r) / cell); j <= (y + r) / cell; j++) taken.add(i * 1000 + j); };
  for (let i = 0; i < road.at.length; i += 3) mark(...road.at[i], 1.5); for (const p of outline) mark(...p, 0.7);
  const wave = (x, y) => Math.sin(x * 0.31 + 1.7 * Math.sin(y * 0.17)) + Math.sin(y * 0.37 + 1.3 * Math.sin(x * 0.23)) + 0.6 * Math.sin(x * 0.9 + y * 0.7);
  for (let i = 0, n = few ? 12000 : 30000; i < n; i++) {
    const x = -78 + rnd() * 178, y = -58 + rnd() * 110; if (taken.has(Math.floor(x / cell) * 1000 + Math.floor(y / cell)) || !near(x, y)) continue;
    const z = height(x, y); if (z < -0.01 || z > 2.3 || grounds.some(g => Math.abs(x - g.at[0]) < g.half * 0.86 && Math.abs(y - g.at[1]) < g.half * 0.86) || !inside(x, y)) continue;
    const town = x > 27 && x < 84 && y > 2 && y < 46; if (town && rnd() > 0.10) continue;
    const hills = Math.min(1, z * 2.5), wet = Math.min(1, Math.max(0, (x + 22) / 45)), k = wave(x, y) * 0.32 + 0.1, chance = wet * (0.42 + k) + (1 - wet) * (0.03 * hills + Math.max(0, k - 0.6) * 0.7); if (rnd() > chance) continue;
    const kind = town ? (rnd() < 0.72 ? 'bare' : 'maple') : wet > 0.5 ? ['oak', 'fig', 'oak', 'maple', x > 30 ? 'maple' : 'oak'][rnd() * 5 | 0] : ['oak', 'fig', 'shrub', 'shrub', 'shrub', 'shrub', 'shrub'][rnd() * 7 | 0]; put(kind, x, y, kind === 'shrub' ? 0.2 + rnd() * 0.32 : 0.45 + rnd() * 0.6, 1.1, 0.72 + rnd() * 0.4);
  }
  // In the dry west they stand close together where water gathers: groups in the folds of the hills, open slopes between.
  const wild = (x, y) => !taken.has(Math.floor(x / cell) * 1000 + Math.floor(y / cell)) && inside(x, y) && !grounds.some(g => Math.abs(x - g.at[0]) < g.half * 0.9 && Math.abs(y - g.at[1]) < g.half * 0.9);
  for (let i = 0, n = few ? 1500 : 2600; i < n; i++) {
    const x = -78 + rnd() * 66, y = -8 + rnd() * 58, z = height(x, y), fold = 0.94 - open(x, y); if (z > 2.1 || z < -0.01 || rnd() > (z > 0.05 ? fold * 5 : 0.035)) continue;
    const many = 4 + rnd() ** 2 * 20, wide = 0.35 + Math.sqrt(many) * 0.2, tone = 0.75 + rnd() * 0.3; for (let j = 0; j < many; j++) { const a = rnd() * 6.28, r = wide * Math.sqrt(rnd()), u = x + r * Math.cos(a), v = y + r * Math.sin(a); if (!near(u, v) || !wild(u, v)) continue; const big = rnd() < 0.45; put(big ? (rnd() < 0.6 ? 'oak' : 'fig') : 'shrub', u, v, big ? 0.42 + rnd() * 0.5 : 0.2 + rnd() * 0.25, 1.25, tone * (0.85 + rnd() * 0.3)); }
  }
  return out;
}
const inside = (x, y) => { let c = false; for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) { const [a, b] = outline[i], [u, v] = outline[j]; if (b > y !== v > y && x < (u - a) * (y - b) / (v - b) + a) c = !c; } return c; };

export function createFlora(scene, camera, renderer, url, small, { height, open }) {
  const all = planted(height, open, small), light = { sunlight: { value: new THREE.Vector3() }, skylight: { value: new THREE.Vector3() } };
  const photos = new Map(); // Maple and fig share one pair of GPU textures.
  const up = [], bring = names => Promise.all(names.map(async name => {
    const { reach, tint, like } = KINDS[name], sprout = { value: 0 };
    const key = like ?? name;
    if (!photos.has(key)) photos.set(key, photographs(url, key, small));
    const [colours, lights] = await photos.get(key), spots = all[name], g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = spots.length;
    const put = (n, k, f) => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(spots.flatMap(f)), k)); put('root', 3, s => [s.x, s.y, s.z]); put('shape', 4, s => [s.h, s.wide, s.turn, 0]); put('tone', 3, s => s.tone);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, side: THREE.DoubleSide, alphaToCoverage: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), colours: { value: colours }, lights: { value: lights }, reach: { value: reach }, tint: { value: new THREE.Vector3(...tint) }, mist: shared.mist, stage: shared.stage, inland: shared.inland, sprout, ...light } }));
    m.customDepthMaterial = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { lights: { value: lights }, reach: { value: reach }, sprout }, vertexShader: `${HEAD} void main() { vec3 p; stand(vec3(${sun}), position.xy, p); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`, fragmentShader: `uniform sampler2D lights; varying vec2 at; ${SPOT} void main() { if (texture2D(lights, spot(23, at)).b < 0.4) discard; gl_FragColor = vec4(1.0); }` });
    m.castShadow = true; m.frustumCulled = false; m.renderOrder = 1; await renderer.compileAsync(m, camera, scene); scene.add(m); up.push(sprout);
  }));
  let rest = null;
  return {
    /** The trees of the first stop, then all others. */
    first: () => bring(FIRST), rest: () => rest ??= bring(Object.keys(KINDS).filter(n => !FIRST.includes(n))),
    /** They come up once their pictures are here. */
    grow(dt) { for (const s of up) if (s.value < 1) s.value = Math.min(1, s.value + dt * Math.max(0.15, (1 - s.value) * 2.4)); },
    dress(look) { light.sunlight.value.set(...look.sun).multiplyScalar(look.sunPower / Math.PI); light.skylight.value.set(...look.sky); },
    /** Rough crowns, for the shade under them. */
    crowns: ({ at, half }) => Object.entries(all).flatMap(([name, l]) => l.filter(s => Math.abs(s.x - at[0]) < half && Math.abs(s.y - at[1]) < half).map(s => { const [z, r] = KINDS[name].crown; return new THREE.IcosahedronGeometry(1, 1).scale(r * s.h * 0.8, r * s.h * 0.8, r * s.h * 0.55).translate(s.x, s.y, s.z + z * s.h); })),
  };
}
