// Photographs a tree from many sides: colour, outline, how the sun falls on it and how much sky each leaf sees.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { FRAMES, GRID, SUN, view } from '../src/flora-frames.js';
const DOTS = 320, FINE = 4, renderer = new THREE.WebGLRenderer(); renderer.setSize(16, 16); document.body.append(renderer.domElement);
let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, V = (x, y, z) => new THREE.Vector3(x, y, z);

/** Made here, height 1, z up: colour in the corners. */
function strip(points, radii, color, sides = 7) {
  const p = [], c = [], n = []; let u = V(1, 0, 0);
  const rings = points.map((a, i) => { const d = (points[i + 1] ?? a).clone().sub(points[i - 1] ?? a).normalize(); u = u.clone().addScaledVector(d, -u.dot(d)).normalize(); const w = d.clone().cross(u); return Array.from({ length: sides }, (_, k) => { const t = k / sides * 2 * Math.PI, o = u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w, Math.sin(t)); return [a.clone().addScaledVector(o, radii[i]), o]; }); });
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < sides; k++) { const q = (k + 1) % sides, shade = 0.8 + 0.4 * rnd(); for (const [a, b] of [[i, k], [i + 1, k], [i + 1, q], [i, k], [i + 1, q], [i, q]]) { p.push(...rings[a][b][0]); n.push(...rings[a][b][1]); c.push(...color(points[a], a / rings.length).map(v => v * shade)); } }
  return { p, c, n };
}
const join = list => { const g = new THREE.BufferGeometry(); for (const [k, name] of [['p', 'position'], ['n', 'normal'], ['c', 'color']]) g.setAttribute(name, new THREE.Float32BufferAttribute(list.flatMap(l => l[k]), 3)); return g; };
const leaf = (at, dir, side, l, w, color, bend = 0) => { const n = dir.clone().cross(side).normalize(), tip = at.clone().addScaledVector(dir, l).add(V(0, 0, -bend)), m = at.clone().addScaledVector(dir, l * 0.45).add(V(0, 0, -bend * 0.2)), a = m.clone().addScaledVector(side, w), b = m.clone().addScaledVector(side, -w); const p = [], N = [], c = []; for (const v of [at, a, tip, at, tip, b]) { p.push(...v); N.push(...n); c.push(...color); } return { p, n: N, c }; };
function palm() {
  const parts = [], bend = 0.03, trunk = Array.from({ length: 14 }, (_, i) => V(bend * (i / 13) ** 2, 0, 0.86 * i / 13)); parts.push(strip(trunk, trunk.map((_, i) => 0.017 - 0.006 * (i / 13) + (i === 0 ? 0.006 : 0)), (_, t) => { const k = 0.8 + 0.3 * Math.sin(t * 160); return [0.27 * k, 0.215 * k, 0.16 * k]; }, 9));
  const top = trunk[13];
  const fan = (el, az, dead) => {
    const d = V(Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el)), side = V(-Math.sin(az), Math.cos(az), 0), stem = 0.075 + rnd() * 0.035, base = top.clone().addScaledVector(d, stem).add(V(0, 0, dead ? -0.02 : 0)), up = d.clone().cross(side);
    parts.push(strip([top, base], [0.0025, 0.0018], () => dead ? [0.22, 0.16, 0.09] : [0.16, 0.2, 0.05], 4));
    for (let i = 0; i < 24; i++) { const a = (i / 23 - 0.5) * 3.1, l = (0.082 + rnd() * 0.012) * (1 - 0.16 * Math.abs(a / 1.75) ** 2) * (dead ? 0.85 : 1), q = d.clone().multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a)).addScaledVector(up, 0.12 * (i % 2 ? 1 : -1) + 0.1).normalize(), k = 0.75 + rnd() * 0.5; parts.push(leaf(base, q, d.clone().cross(q).cross(q).normalize().multiplyScalar(-1).add(side.clone().multiplyScalar(0.2)).normalize(), l, 0.0042, dead ? [0.30 * k, 0.21 * k, 0.11 * k] : [0.105 * k, 0.17 * k, 0.045 * k], 0.03 + rnd() * 0.035)); }
  };
  for (let i = 0; i < 30; i++) fan(1.3 - 1.8 * (i / 30) ** 0.85 + rnd() * 0.2, i * 2.39996 + rnd() * 0.3, false);
  for (let i = 0; i < 18; i++) fan(-0.95 - 0.5 * rnd(), i * 2.39996, true);
  return join(parts);
}
function gum() {
  const parts = [], ends = [], bark = p => { const k = 0.75 + 0.5 * Math.abs(Math.sin(p.z * 47 + p.x * 90) * Math.sin(p.z * 19)); return [0.46 * k, 0.40 * k, 0.32 * k]; };
  const grow = (from, dir, l, r, level) => {
    const pts = [from], rs = [r]; let d = dir.clone(); for (let i = 1; i <= 6; i++) { d.add(V((rnd() - 0.5) * 0.26, (rnd() - 0.5) * 0.26, level ? 0.1 : 0.06)).normalize(); pts.push(pts[i - 1].clone().addScaledVector(d, l / 6)); rs.push(r * (1 - 0.4 * i / 6)); }
    parts.push(strip(pts, rs, bark, level > 1 ? 5 : 8)); const tip = pts[6];
    if (level >= 3) { ends.push(tip); if (rnd() > 0.4) ends.push(pts[4]); return; }
    const n = level ? 3 : 4; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rnd() * 1.3, s = level ? 0.75 : 0.5; grow(pts[level ? 6 : 3 + (i % 4)], d.clone().add(V(Math.cos(a) * s, Math.sin(a) * s, 0.25)).normalize(), l * (level ? 0.62 : 0.46) * (0.8 + rnd() * 0.4), r * 0.52, level + 1); }
  };
  grow(V(0, 0, 0), V(0.05, 0.02, 1), 0.56, 0.019, 0);
  for (const e of ends) { const s = 0.045 + rnd() * 0.035, tone = 0.8 + rnd() * 0.45; for (let i = 0; i < 330; i++) { const q = V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize().multiplyScalar(s * rnd() ** 0.4), a = rnd() * 6.28, k = tone * (0.7 + rnd() * 0.6), d = V(Math.cos(a) * 0.5, Math.sin(a) * 0.5, -1 + rnd() * 0.7).normalize(); parts.push(leaf(e.clone().add(V(q.x * 1.25, q.y * 1.25, q.z * 0.8)), d, V(-Math.sin(a), Math.cos(a), 0), 0.017 + rnd() * 0.009, 0.0022, [0.125 * k, 0.158 * k, 0.075 * k], 0)); } }
  return join(parts);
}

function bare() { // a street tree in November
  const parts = [], bark = p => { const k = 0.75 + 0.5 * Math.abs(Math.sin(p.z * 61 + p.x * 80)); return [0.20 * k, 0.165 * k, 0.135 * k]; };
  const grow = (from, dir, l, r, level) => { const pts = [from], rs = [r]; let d = dir.clone(); for (let i = 1; i <= 5; i++) { d.add(V((rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.3, level ? 0.07 : 0.05)).normalize(); pts.push(pts[i - 1].clone().addScaledVector(d, l / 5)); rs.push(Math.max(0.0006, r * (1 - 0.45 * i / 5))); } parts.push(strip(pts, rs, bark, level > 2 ? 3 : level > 1 ? 4 : 8));
    if (level >= 6) return; const n = level ? (level > 3 ? 3 : 4) : 6; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rnd() * 1.5, s = level ? 0.7 : 0.75; grow(pts[Math.min(5, (level ? 1 : 2) + Math.round((i + 1) / n * 4))], d.clone().add(V(Math.cos(a) * s, Math.sin(a) * s, 0.12)).normalize(), l * (level ? 0.68 : 0.74) * (0.75 + rnd() * 0.4), Math.max(0.0007, r * 0.56), level + 1); } };
  grow(V(0, 0, 0), V(0.02, 0.01, 1), 0.34, 0.02, 0); return join(parts);
}

async function model(name) { // Poly Haven tree: meshes in metres, y up, outlines of the leaves in a picture of their own
  const g = await new GLTFLoader().loadAsync(`/src/${name}/${name}.gltf`), alpha = new THREE.TextureLoader(), masks = {}; g.scene.updateMatrixWorld(true); const out = [];
  const meshes = []; g.scene.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const map = o.material.map, leafy = /leaves|leaf|twig|lucida/.test(o.material.name) || /leaves|lucida/.test(map?.name ?? ''); let mask = null;
    if (leafy) { const f = name === 'searsia_lucida' ? 'Alpha' : 'leaves_alpha'; mask = masks[f] ??= await alpha.loadAsync(`/src/${name}/${f}.png`); mask.flipY = false; mask.wrapS = mask.wrapT = THREE.RepeatWrapping; }
    const geo = o.geometry.clone().applyMatrix4(o.matrixWorld).applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2)); out.push({ geo, map, mask, name: o.name });
  }
  return out;
}

const DEPTH = `out vec4 o; in vec2 vUv; uniform sampler2D mask; uniform float cut; void main() { if (cut > 0.5 && texture(mask, vUv).r < 0.45) discard; o = vec4(gl_FragCoord.z); }`;
const FLAT = `layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; layout(location = 2) out vec4 c; in vec2 vUv; in vec3 vP, vN, vC; uniform sampler2D mask, map; uniform float cut, own;
  void main() { if (cut > 0.5 && texture(mask, vUv).r < 0.45) discard; a = vec4(vP, 1.0); b = vec4(normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0), cut + own * 0.5); vec3 t = own > 0.5 ? vC : texture(map, vUv).rgb; c = vec4(t, 1.0); }`;
const LIGHT = `precision highp sampler2DArray; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; in vec2 at; uniform sampler2D P, N, C; uniform sampler2DArray D; uniform mat4 M[49]; uniform vec3 dir[49]; uniform int fine;
  void main() { ivec2 o = ivec2(gl_FragCoord.xy) * fine; vec3 tint = vec3(0.0); float sun = 0.0, sky = 0.0, n = 0.0;
    for (int y = 0; y < fine; y++) for (int x = 0; x < fine; x++) { ivec2 q = o + ivec2(x, y); vec4 p = texelFetch(P, q, 0); if (p.a < 0.5) continue; vec4 m = texelFetch(N, q, 0); tint += texelFetch(C, q, 0).rgb; n += 1.0; float s = 0.0, w = 0.0;
      for (int k = 0; k < 49; k++) { vec4 h = M[k] * vec4(p.xyz, 1.0); float seen = step(h.z * 0.5 + 0.5 - 0.004, texture(D, vec3(h.xy * 0.5 + 0.5, float(k))).r); if (k == 48) { float l = dot(m.xyz, dir[k]), leafy = step(0.4, m.a); sun += seen * mix(max(l, 0.0), 0.3 + 0.5 * max(l, 0.0) + 0.35 * max(-l, 0.0), leafy); } else { s += seen; w += 1.0; } }
      sky += s / w; }
    float g = max(n, 1.0); a = vec4(tint / g, n / float(fine * fine)); b = vec4(sun / g, sky / g, 0.0, 1.0); }`;
const HEAD = `in vec2 uv; in vec3 position, normal, color; uniform mat4 viewMatrix, projectionMatrix; out vec2 vUv; out vec3 vP, vN, vC; void main() { vUv = uv; vP = position; vN = normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`;
window.shoot = async (name, keep) => {
  let parts = name === 'palm' ? [{ geo: palm(), own: true }] : name === 'gum' ? [{ geo: gum(), own: true }] : name === 'bare' ? [{ geo: bare(), own: true }] : await model(name);
  if (keep) parts = parts.filter(p => new RegExp(keep).test(p.name));
  const box = new THREE.Box3(); for (const p of parts) { p.geo.computeBoundingBox(); box.union(p.geo.boundingBox); if (!p.geo.attributes.normal) p.geo.computeVertexNormals(); }
  // Root in the middle of its foot, height one.
  const foot = new THREE.Box3(), cut = box.min.z + (box.max.z - box.min.z) * 0.06, q = V(); for (const p of parts) { const a = p.geo.attributes.position; for (let i = 0; i < a.count; i += 7) { q.fromBufferAttribute(a, i); if (q.z < cut) foot.expandByPoint(q); } }
  const h = box.max.z - box.min.z, mid = foot.getCenter(V()), fit = new THREE.Matrix4().makeScale(1 / h, 1 / h, 1 / h).multiply(new THREE.Matrix4().makeTranslation(-mid.x, -mid.y, -box.min.z)); let reach = 0; const centre = V(0, 0, 0.5);
  for (const p of parts) { p.geo.applyMatrix4(fit); const a = p.geo.attributes.position; for (let i = 0; i < a.count; i += 5) reach = Math.max(reach, q.fromBufferAttribute(a, i).distanceTo(centre)); if (!p.geo.attributes.uv) p.geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(a.count * 2), 2)); if (!p.geo.attributes.color) p.geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(a.count * 3), 3)); }
  reach *= 1.01; const scenes = [DEPTH, FLAT].map(f => { const s = new THREE.Scene(); for (const p of parts) { const m = new THREE.Mesh(p.geo, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, vertexShader: `precision highp float; ${HEAD}`, fragmentShader: `precision highp float; ${f}`, uniforms: { mask: { value: p.mask ?? null }, map: { value: p.map ?? null }, cut: { value: p.mask ? 1 : 0 }, own: { value: p.own ? 1 : 0 } } })); m.frustumCulled = false; s.add(m); } return s; });
  const cam = new THREE.OrthographicCamera(-reach, reach, reach, -reach, 0.1, 6), aim = d => { cam.up.set(0, 0, 1); if (Math.abs(d.z) > 0.999) cam.up.set(0, 1, 0); cam.position.copy(centre).addScaledVector(d, 3); cam.lookAt(centre); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); };
  const K = 49, D = new THREE.WebGLArrayRenderTarget(1024, 1024, K, { type: THREE.FloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), M = [], dirs = [];
  renderer.setClearColor(0xffffff, 1); for (let k = 0; k < K; k++) { const z = Math.sqrt((k + 0.5) / 48 * 0.95 + 0.05), t = k * 2.399963, r = Math.sqrt(Math.max(0, 1 - z * z)), d = k === 48 ? V(...SUN).normalize() : V(r * Math.cos(t), r * Math.sin(t), z); aim(d); dirs.push(d); M.push(cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse)); renderer.setRenderTarget(D, k); renderer.clear(); renderer.render(scenes[0], cam); }
  const G = new THREE.WebGLRenderTarget(DOTS * FINE, DOTS * FINE, { count: 3, type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), L = new THREE.WebGLRenderTarget(DOTS, DOTS, { count: 2, type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const quad = new THREE.Scene(); quad.add(Object.assign(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'in vec3 position; out vec2 at; void main() { at = position.xy * 0.5 + 0.5; gl_Position = vec4(position, 1.0); }', fragmentShader: `precision highp float; precision highp sampler2D; ${LIGHT}`, uniforms: { P: { value: G.textures[0] }, N: { value: G.textures[1] }, C: { value: G.textures[2] }, D: { value: D.texture }, M: { value: M }, dir: { value: dirs }, fine: { value: FINE } }, depthTest: false })), { frustumCulled: false }));
  const W = GRID[0] * DOTS, H = GRID[1] * DOTS, tint = new Float32Array(W * H * 4), lit = new Float32Array(W * H * 4), buffer = new Float32Array(DOTS * DOTS * 4);
  for (let f = 0; f < FRAMES; f++) {
    aim(V(...view(f))); renderer.setClearColor(0, 0); renderer.setRenderTarget(G); renderer.clear(); renderer.render(scenes[1], cam); renderer.setRenderTarget(L); renderer.clear(); renderer.render(quad, cam);
    for (const [i, to] of [[0, tint], [1, lit]]) { await renderer.readRenderTargetPixelsAsync(L, 0, 0, DOTS, DOTS, buffer, undefined, i); for (let y = 0; y < DOTS; y++) to.set(buffer.subarray(y * DOTS * 4, (y + 1) * DOTS * 4), ((((f / GRID[0] | 0) * DOTS + y) * W) + (f % GRID[0]) * DOTS) * 4); }
  }
  renderer.setRenderTarget(null);
  return { reach, w: W, h: H, tint: b64(tint), lit: b64(lit), triangles: parts.reduce((n, p) => n + (p.geo.index?.count ?? p.geo.attributes.position.count) / 3, 0), names: parts.map(p => p.name) };
};
const b64 = a => { const h = new Uint16Array(a.length); for (let i = 0; i < a.length; i++) h[i] = Math.min(65535, Math.max(0, a[i] * 65535)); const b = new Uint8Array(h.buffer); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(s); };
