// The picture: a map cut from card, low sun, the road as a plan line, and the places that grow out of their floor plans.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BOARD, SHEET, run } from './drywall.js';
import { buildings, trees, walls } from './places.js';
import { borders, outline, place, road, shore, stops } from './world.js';
import { assemble } from './kit.js';

const LOOKS = {
  light: { paper: 0xefeee9, glow: 0xfaf8f3, sea: 0xb9d0dc, deep: 0xdce5e8, shade: 0x7f8aa6, ink: 0x26324a, grid: 0x5b78c8, gridAlpha: 0.13, sun: 0xffefd6, sunPower: 3.0, sky: 0xdfe8ff, ground: 0xe8dcc8, fill: 1.15, env: 0.34, blue: 0x254bfa, card: 0xe8d9bf },
  dark: { paper: 0x14203a, glow: 0x1d2e52, sea: 0x0b1322, deep: 0x0d1524, shade: 0x050a14, ink: 0xb9cdf5, grid: 0x7fa2f5, gridAlpha: 0.12, sun: 0xffe2bd, sunPower: 2.7, sky: 0x7f9ee0, ground: 0x182033, fill: 0.75, env: 0.2, blue: 0x7c9bff, card: 0x24345a },
};
const rise = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6.5 * t) * Math.cos(5.2 * t) * (1 - t) ** 0.6;
const Z = new THREE.Vector3(0, 0, 1), FLAT = new THREE.Matrix4().makeRotationX(Math.PI / 2);
const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const DROP = 2.3; // from the map down to the sea

/** Flat strokes, gathered into one mesh. */
class Pen {
  constructor() { this.xy = []; }
  line(x0, y0, x1, y1, w = 0.018) {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l * w / 2, ny = (x1 - x0) / l * w / 2;
    this.xy.push(x0 + nx, y0 + ny, x0 - nx, y0 - ny, x1 - nx, y1 - ny, x0 + nx, y0 + ny, x1 - nx, y1 - ny, x1 + nx, y1 + ny);
  }
  path(points, w, closed) { for (let i = 0; i + (closed ? 0 : 1) < points.length; i++) { const a = points[i], b = points[(i + 1) % points.length]; this.line(a[0], a[1], b[0], b[1], w); } }
  arc(x, y, r, a, b, w = 0.012) { const n = Math.ceil(Math.abs(b - a) * 12); for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n; this.line(x + r * Math.cos(p), y + r * Math.sin(p), x + r * Math.cos(q), y + r * Math.sin(q), w); } }
  geometry() { const n = this.xy.length / 2, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = this.xy[i * 2]; p[i * 3 + 1] = this.xy[i * 2 + 1]; } return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)); }
}

/** Lettering on the sheet: one texture with every label, one mesh of quads. */
function lettering(labels, anisotropy) {
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d'), px = 96, row = 128;
  canvas.width = 2048; canvas.height = 1024;
  g.font = `500 ${px}px "IBM Plex Mono", ui-monospace, monospace`; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  const pos = [], uv = [];
  let x = 8, y = 0;
  for (const [text, cx, cy, size, turn = 0] of labels) {
    const w = g.measureText(text).width + 16;
    if (x + w > canvas.width) { x = 8; y += row; }
    g.fillText(text, x + 8, y + row / 2);
    const hw = w / px * size / 2, hh = row / px * size / 2, c = Math.cos(turn), s = Math.sin(turn);
    const corner = (a, b) => { pos.push(cx + a * hw * c - b * hh * s, cy + a * hw * s + b * hh * c, 0); uv.push((x + (a + 1) / 2 * w) / canvas.width, 1 - (y + (1 - b) / 2 * row) / canvas.height); };
    corner(-1, -1); corner(1, -1); corner(1, 1); corner(-1, -1); corner(1, 1); corner(-1, 1);
    x += w + 8;
  }
  const map = new THREE.CanvasTexture(canvas); map.anisotropy = anisotropy;
  return new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)), new THREE.MeshBasicMaterial({ alphaMap: map, transparent: true, depthWrite: false, toneMapped: false }));
}

/** Light gauge steel, unit size -1 to 1: an open C with returned lips, standing (stud) or lying (track). */
export function channel(kind) {
  const t = 0.12, box = (w, d, h, x, y, z) => new THREE.BoxGeometry(w, d, h).translate(x, y, z);
  if (kind === 'stud') return mergeGeometries([box(t, 2, 2, -1 + t / 2, 0, 0), box(2, 0.05, 2, 0, -0.975, 0), box(2, 0.05, 2, 0, 0.975, 0), box(t, 0.2, 2, 1 - t / 2, -0.9, 0), box(t, 0.2, 2, 1 - t / 2, 0.9, 0)]);
  return mergeGeometries([box(2, 2, t, 0, 0, -1 + t / 2), box(2, 0.05, 2, 0, -0.975, 0), box(2, 0.05, 2, 0, 0.975, 0)]);
}
/** Zinc, with the punched service holes in the web. */
export function steel() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.5 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWeb;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vec3 size = vec3(1.0);
      #ifdef USE_INSTANCING
        size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      #endif
      vWeb = vec3(position.y * size.y, (position.z + 1.0) * size.z, abs(normal.x) > 0.5 && size.z > size.x && abs(position.y) < 1.01 ? 1.0 : 0.0);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWeb;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      vec2 slot = vec2(vWeb.x, mod(vWeb.y, 0.61) - 0.305); slot.y -= clamp(slot.y, -0.032, 0.032);
      if (vWeb.z > 0.99 && length(slot) < 0.0185) discard;`);
  };
  return m;
}

/** Gypsum board: grey paper, then screws, then tape and compound along the joints, then smooth and painted, nothing showing through. */
function gypsum() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 rect; attribute vec3 front; attribute vec4 span; attribute vec3 paint; varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying vec3 vPaint; varying float vFace;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAt = vec2(mix(rect.x, rect.y, position.x * 0.5 + 0.5), mix(rect.z, rect.w, position.z * 0.5 + 0.5)); vFront = front; vSpan = span; vPaint = paint; vFace = normal.y * span.w;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying vec3 vPaint; varying float vFace;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.0), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 tone = vec3(0.66, 0.615, 0.53) * (0.965 + 0.07 * n2(vAt * vec2(60.0, 9.0)));
        if (vFace > 0.5) {
          float s = vAt.x - vSpan.x, wide = vSpan.y - vSpan.x, z = vAt.y, top = vSpan.z, stud = wide / 2.0;
          float column = clamp(clamp(floor(s / stud + 0.5), 0.0, 2.0) * stud, 0.035, wide - 0.035);
          float row = clamp((floor(z / 0.244) + 0.5) * 0.244, 0.05, top - 0.05), screw = length(vec2(s - column, z - row)), px = fwidth(z);
          float course = floor(z / ${BOARD.toFixed(2)} + 0.5) * ${BOARD.toFixed(2)}, level = course > 0.1 && course < top - 0.1 ? abs(z - course) : 9.0;
          float joint = min(min(s, wide - s), level);
          tone *= 1.0 - 0.35 * (1.0 - smoothstep(0.003, 0.003 + px, joint)); // the gap between boards
          float driven = step(vFront.x, z), taped = step(z, vFront.y), coated = 1.0 - smoothstep(-0.1, 0.02, z - vFront.y + 0.22 + 0.05 * n2(vAt * 23.0));
          tone = mix(tone, vec3(0.16, 0.17, 0.2), driven * (1.0 - smoothstep(0.011, 0.011 + px, screw)));
          tone = mix(tone, vec3(0.86, 0.84, 0.76), taped * (1.0 - smoothstep(0.027, 0.027 + px, joint)));
          float rough = 0.02 * n2(vAt * vec2(38.0, 7.0)) + 0.012 * n2(vAt * 90.0);
          float mud = max(1.0 - smoothstep(0.115, 0.135, joint + rough), 1.0 - smoothstep(0.04, 0.052, screw + rough * 0.6));
          tone = mix(tone, vec3(0.83, 0.82, 0.785) * (0.97 + 0.05 * n2(vAt * vec2(9.0, 70.0))), coated * mud);
        }
        tone = mix(tone, vPaint, smoothstep(-0.02, 0.06, vAt.y - vFront.z) * step(-0.5, vFace));
        diffuseColor.rgb = tone;`);
  };
  return m;
}

const color = new THREE.Color(), mat = new THREE.Matrix4(), spin = new THREE.Quaternion(), at = new THREE.Vector3(), size = new THREE.Vector3();

/** What stands around: trees, paper mountains, waves, boats, shelves with their drive units. */
function scenery(scene) {
  const still = [], many = (geometry, material, list) => { const m = new THREE.InstancedMesh(geometry, material, list.length); list.forEach((l, i) => { m.setMatrixAt(i, mat.compose(at.set(...l.p), spin.setFromAxisAngle(l.axis ?? Z, l.turn ?? 0), size.set(...(l.s ?? [1, 1, 1])))); if (l.c) m.setColorAt(i, color.set(l.c)); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); scene.add(m); still.push(m); return m; };
  const std = (c, r = 0.9, more) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...more }), rnd = random(7), trunk = [], crown = [], frond = [];
  for (const [x, y] of trees.gum) {
    const h = 2.4 + rnd() * 1.5, lean = (rnd() - 0.5) * 0.25;
    trunk.push({ p: [x + lean * 0.4, y, h / 2], s: [0.05, 0.05, h] });
    for (let i = 0; i < 6; i++) { const k = 0.45 + i * 0.11; crown.push({ p: [x + lean + (rnd() - 0.5) * 0.95, y + (rnd() - 0.5) * 0.95, h * k + 0.55], s: [0.3 + rnd() * 0.28, 0.3 + rnd() * 0.28, 0.2 + rnd() * 0.2], turn: rnd() * 6, c: ['#8fa28d', '#9dae98', '#7f9582'][i % 3] }); }
  }
  for (const [x, y] of trees.round) { const h = 0.55 + rnd() * 0.3, r = 0.5 + rnd() * 0.3; trunk.push({ p: [x, y, h / 2], s: [0.05, 0.05, h] }); for (let i = 0; i < 4; i++) crown.push({ p: [x + (rnd() - 0.5) * r, y + (rnd() - 0.5) * r, h + r * (0.5 + rnd() * 0.6)], s: [r * (0.6 + rnd() * 0.3), r * (0.6 + rnd() * 0.3), r * 0.62], turn: rnd() * 6, c: ['#9db28f', '#8ba482', '#aabd99'][i % 3] }); }
  for (const [x, y] of trees.palm) { const h = 2.6 + rnd() * 0.9; trunk.push({ p: [x, y, h / 2], s: [0.04, 0.04, h] }); for (let i = 0; i < 9; i++) frond.push({ p: [x, y, h], turn: i * 0.7 + rnd(), s: [0.75 + rnd() * 0.2, 1, 1], c: i % 2 ? '#86a07e' : '#93ab88' }); }
  many(new THREE.CylinderGeometry(0.75, 1, 1, 7).applyMatrix4(FLAT), std(0xc9bda8), trunk);
  many(new THREE.IcosahedronGeometry(1, 1), std(0xffffff, 0.95, { flatShading: true }), crown);
  const leaf = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.5, -0.1, 0.16, 0.5, 0.1, 0.16, 0.5, 0.1, 0.16, 0.5, -0.1, 0.16, 1, 0, -0.22], 3)); leaf.computeVertexNormals();
  many(leaf, std(0xffffff, 0.9, { side: THREE.DoubleSide }), frond);

  // Mountains, folded from paper. Not on the road, not in the places.
  const hills = [], clear = (x, y, r) => stops.every(s => Math.hypot(x - s.at[0], y - s.at[1]) > 17) && road.at.every((p, i) => i % 6 || Math.hypot(p[0] - x, p[1] - y) > r);
  const range = (points, count, width, tall) => { for (let i = 0; i < count; i++) { const t = rnd() * (points.length - 1), a = points[Math.floor(t)], b = points[Math.floor(t) + 1], f = t % 1, p = place(a[0] + (b[0] - a[0]) * f + (rnd() - 0.5) * width, a[1] + (b[1] - a[1]) * f + (rnd() - 0.5) * width * 0.5), h = tall * (0.45 + rnd() * 0.75), r = h * (0.75 + rnd() * 0.4); if (clear(p[0], p[1], r + 1)) hills.push({ p: [p[0], p[1], 0], s: [r, r * (0.8 + rnd() * 0.5), h], turn: rnd() * 6 }); } };
  range([[-114, 48], [-110.5, 44.5], [-107, 40.5], [-106, 37.5], [-106, 34]], 120, 4.4, 2.7);
  range([[-121.6, 48], [-121.8, 43.5], [-120, 39], [-118.4, 36.6]], 60, 1.4, 2.3);
  range([[-83.5, 35.5], [-80.5, 37.6], [-78, 40.3], [-74.5, 43.6]], 46, 2, 1.1);
  const fold = new THREE.ConeGeometry(1, 1, 5, 1, true).toNonIndexed().applyMatrix4(FLAT).translate(0, 0, 0.5); fold.computeVertexNormals();
  const paper = many(fold, std(0xf2efe8, 0.95), hills);

  // Boston harbour: jetties and boats, down on the water. La Jolla: a few sails far out.
  const planks = [], hulls = [], sails = [];
  for (const y of [15.4, 19.6, 23.8]) { planks.push({ p: [81.4, y, -0.6], s: [4.8, 0.55, 0.07] }); for (let i = 0; i < 5; i++) for (const k of [-0.24, 0.24]) planks.push({ p: [79.6 + i, y + k, -1.4], s: [0.08, 0.08, 1.8] }); }
  for (const [x, y, t, s] of [[81.4, 16.9, 0.1, 1], [82.6, 21.3, 0.05, 1.15], [85.6, 18.6, 1.2, 1.3], [88.4, 23.4, 2.1, 1.1], [-73.6, -34.2, 0.8, 1.25], [-79.5, -40.6, 1.9, 1.5], [-84, -30.5, 2.6, 1.3], [-91, -36.4, 0.5, 1.4]]) { hulls.push({ p: [x, y, -DROP + 0.12], turn: t, s: [s, s, s] }); sails.push({ p: [x, y, -DROP + 0.2], turn: t, s: [s, s, s] }); }
  many(new THREE.BoxGeometry(1, 1, 1), std(0xcdb48f), planks);
  const hull = new THREE.SphereGeometry(0.62, 18, 8, 0, 2 * Math.PI, Math.PI / 2, Math.PI / 2).applyMatrix4(FLAT).scale(1, 0.34, 0.42).translate(0, 0, 0.1);
  many(hull, std(0xfaf8f3, 0.6, { side: THREE.DoubleSide }), hulls);
  const sail = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0.04, 0, 0.12, -0.52, 0, 0.16, 0.04, 0, 1.5, 0.1, 0, 0.12, 0.1, 0, 1.25, 0.56, 0, 0.14], 3)); sail.computeVertexNormals();
  many(sail, std(0xffffff, 0.9, { side: THREE.DoubleSide }), sails);

  // Inside the hall: shelves on legs, some of them carried about by low drive units.
  const bins = ['#e8c14c', '#6f8fd8', '#e6e2d8', '#d98a5b', '#b9c4cf'], shelf = [], bin = [], bays = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if (j !== 1 && i !== 4) bays.push([55 + i * 1.02, 15.5 + j * 1.25]);
  const pods = bays.map(([x, y], n) => { const first = [shelf.length, bin.length]; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) shelf.push({ p: [x + a * 0.36, y + b * 0.36, 0.95], s: [0.03, 0.03, 1.7] }); for (let k = 0; k < 5; k++) shelf.push({ p: [x, y, 0.36 + k * 0.34], s: [0.76, 0.76, 0.02] }); for (let k = 0; k < 4; k++) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (rnd() > 0.2) bin.push({ p: [x + a * 0.18, y + b * 0.18, 0.36 + k * 0.34 + 0.12], s: [0.3, 0.3, 0.16 + rnd() * 0.06], c: bins[Math.floor(rnd() * 5)] }); return { x, y, shelf: [first[0], shelf.length], bin: [first[1], bin.length] }; });
  const racks = many(new THREE.BoxGeometry(1, 1, 1), std(0x9fb0c4, 0.5, { metalness: 0.3 }), shelf), goods = many(new THREE.BoxGeometry(1, 1, 1), std(0xffffff, 0.8), bin);
  const puck = many(new RoundedBoxGeometry(0.52, 0.44, 0.17, 4, 0.06), std(0x254bfa, 0.45), Array.from({ length: 6 }, () => ({ p: [0, 0, 0.12] })));
  puck.frustumCulled = racks.frustumCulled = goods.frustumCulled = false;
  const store = [racks, goods, puck], full = [...shelf.map(s => s.p), ...bin.map(b => b.p)];
  const loop = t => { const [x0, x1, y0, y1] = [55, 62.14, 16.75, 19.9], a = x1 - x0, b = y1 - y0, l = ((t % (2 * (a + b))) + 2 * (a + b)) % (2 * (a + b)); return l < a ? [x0 + l, y0, 0] : l < a + b ? [x1, y0 + l - a, Math.PI / 2] : l < 2 * a + b ? [x1 - (l - a - b), y1, 0] : [x0, y1 - (l - 2 * a - b), Math.PI / 2]; };
  return {
    paper,
    /** The hall comes to life with its building; units drive their round. */
    tick(time, state) {
      const on = state > 0.55 ? Math.min(1, (state - 0.55) * 4) : 0;
      for (const m of store) m.visible = on > 0;
      if (!on || !store[2].visible) return;
      for (let i = 0; i < 6; i++) { const [x, y, t] = loop(time * 0.55 + i * 3.4); puck.setMatrixAt(i, mat.compose(at.set(x, i % 2 ? 16.75 : y, 0.12), spin.setFromAxisAngle(Z, t), size.set(on, on, on))); }
      puck.instanceMatrix.needsUpdate = true;
    },
    full,
  };
}

export async function createView(canvas, look, drywall, props) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.5, 700);
  camera.up.copy(Z);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture; scene.environmentRotation.x = Math.PI / 2; pmrem.dispose();

  const sun = new THREE.DirectionalLight(), sky = new THREE.HemisphereLight();
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2.6; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  sky.position.copy(Z); scene.add(sun, sun.target, sky);

  // The map: top, two ledges under it and the sea, all unlit paper that takes shadows, so nothing has an edge at the horizon.
  const shared = Object.fromEntries(['paper', 'glow', 'sea', 'deep', 'shade', 'grid'].map(k => [k, { value: new THREE.Color() }]));
  Object.assign(shared, { gridAlpha: { value: 0 }, middle: { value: new THREE.Vector2() }, wide: { value: 1 } });
  const sheet = (kind, tone) => {
    const m = new THREE.ShadowMaterial({ toneMapped: false }); m.transparent = false;
    m.customProgramCacheKey = () => `sheet${kind}${tone}`;
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, shared);
      s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec2 vAt;\nvoid main() {').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvAt = (modelMatrix * vec4(position, 1.0)).xy;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', `uniform vec3 paper, glow, sea, deep, shade, grid; uniform float gridAlpha, wide; uniform vec2 middle; varying vec2 vAt;
        float rule(float every, float w) { vec2 p = vAt / every, d = fwidth(p), a = abs(fract(p - 0.5) - 0.5); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + 1.0, a / d); return max(l.x, l.y) * clamp(0.3 / max(d.x, d.y), 0.0, 1.0); }
        void main() {`)
        .replace('gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );', `
          float far = length(vAt - middle) / wide;
          vec3 c = ${kind === 'sea' ? 'mix(sea, deep, smoothstep(4.0, 42.0, far))' : `mix(glow, paper, smoothstep(3.0, 26.0, far)) * ${tone.toFixed(2)}`};
          ${kind === 'sea' ? `{ float y = vAt.y + 0.35 * sin(vAt.x * 0.55) + 0.2 * sin(vAt.x * 1.3 + 2.0), row = floor(y / 1.3), px = fwidth(y), run = sin(vAt.x * 0.42 + row * 2.4) + 0.6 * sin(vAt.x * 0.17 + row * 5.1);
            c = mix(c, mix(grid, vec3(1.0), 0.35), 0.4 * (1.0 - smoothstep(0.018, 0.018 + px, abs(fract(y / 1.3) - 0.5) * 1.3)) * smoothstep(0.55, 0.9, run) * clamp(0.12 / px, 0.0, 1.0)); }` : ''}
          ${kind === 'land' ? 'c = mix(c, grid, gridAlpha * max(max(rule(0.25, 0.0) * 0.4, rule(1.0, 0.1)) * (1.0 - smoothstep(1.6, 4.5, wide)), rule(10.0, 0.2) * smoothstep(1.4, 3.0, wide) * 0.9));' : ''}
          c = mix(c, shade, 0.6 * (1.0 - getShadowMask()));
          gl_FragColor = vec4(c, 1.0);`);
    };
    return m;
  };
  const cut = points => new THREE.Shape(points.map(p => new THREE.Vector2(...p))), flat = (geometry, material, z) => { const m = new THREE.Mesh(geometry, material); m.position.z = z; m.receiveShadow = true; scene.add(m); return m; };
  const edge = new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.DoubleSide });
  const card = (points, top, tone, depth) => {
    flat(new THREE.ShapeGeometry(cut(points)), sheet('land', tone), top);
    const p = [], n = points.length; for (let i = 0; i < n; i++) { const [a, b] = points[i], [c, d] = points[(i + 1) % n]; p.push(a, b, top, a, b, top - depth, c, d, top - depth, a, b, top, c, d, top - depth, c, d, top); }
    const side = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), edge); side.geometry.computeVertexNormals(); side.castShadow = side.receiveShadow = true; scene.add(side);
  };
  card(outline, 0, 1, DROP / 3); card(shore(0.6), -DROP / 3, 0.965, DROP / 3); card(shore(1.4), -DROP / 1.5, 0.93, DROP / 3);
  flat(new THREE.PlaneGeometry(1600, 1600), sheet('sea', 1), -DROP);

  // Ink: the road, the floor plans, the coast and the waves.
  const pen = new Pen(), blue = new Pen(), waves = new Pen(), rivers = new Pen(), bounds = new Pen(), chart = new Pen(), kits = buildings.map(b => b.kit());
  pen.path(outline, 0.07, true);
  for (const d of [-0.72, 0.72]) { const line = road.at.map((p, i) => { const q = road.at[Math.min(road.at.length - 1, i + 1)], o = road.at[Math.max(0, i - 1)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return [p[0] - (q[1] - o[1]) / l * d, p[1] + (q[0] - o[0]) / l * d]; }); for (let i = 0; i + 1 < line.length; i++) pen.line(...line[i], ...line[i + 1], 0.05); }
  road.at.forEach((p, i) => { if (i % 5 < 3 && i + 1 < road.at.length) pen.line(...p, ...road.at[i + 1], 0.04); });
  for (const k of kits) for (const l of k.ink) pen.line(...l.slice(0, 4), l[4] ?? 0.022);
  for (const w of walls) { const r = run(w); for (const d of [-w.t / 2, w.t / 2]) { const [a, b] = [r.at(0), r.at(r.length)]; pen.line(a[0] - r.uy * d, a[1] + r.ux * d, b[0] - r.uy * d, b[1] + r.ux * d, 0.028); } }
  for (const s of stops) { pen.arc(s.at[0], s.at[1], 0.34, 0, 2 * Math.PI, 0.03); pen.line(s.at[0] - 0.5, s.at[1], s.at[0] + 0.5, s.at[1], 0.014); pen.line(s.at[0], s.at[1] - 0.5, s.at[0], s.at[1] + 0.5, 0.014); }
  for (const [x0, y0, x1, y1] of [[-71.5, -17.4, -46.5, -17.4], [-71.5, -12.9, -46.5, -12.9]]) pen.line(x0, y0, x1, y1, 0.02); // the quad's paths
  for (const x of [-68, -60.5, -53.4]) pen.line(x, -12.9, x, -17.4, 0.014); pen.line(-68, -12.9, -53.4, -17.4, 0.014); pen.line(-68, -17.4, -53.4, -12.9, 0.014);
  [2.2, 3.6, 5.6, 8.4].forEach((d, i) => { const line = shore(d), open = line.map(p => outline.every(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 > (d * 0.8) ** 2)); for (let k = 0; k + 1 < line.length; k++) if ((k * 7 + i * 5) % 13 > 2 + i * 2 && open[k] && open[k + 1]) { const [a, b] = [line[k], line[k + 1]]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 5) waves.line(...a, ...b, 0.05 + 0.02 * i); } });
  const river = [[-93.3, 46], [-92.6, 44.4], [-91.2, 43], [-90.4, 41.5], [-91.2, 40], [-90.2, 38.7], [-89.2, 37], [-90, 35], [-91.1, 33.2], [-91.5, 31.3], [-90, 29.7]].map(p => place(...p)), missouri = [[-111.5, 46.5], [-104, 47.9], [-100.6, 46], [-98, 42.8], [-95.8, 41], [-94.6, 39.1], [-90.3, 38.8]].map(p => place(...p));
  const curve = points => new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(points.length * 8).map(v => [v.x, v.y]);
  for (const r of [river, missouri]) rivers.path(curve(r), 0.16);
  for (const b of borders) { // dashed, on land only by nature of the list
    const p = []; for (let i = 0; i < b.length; i += 2) p.push(place(b[i], b[i + 1]));
    for (let i = 0; i + 1 < p.length; i++) { const [a, c] = [p[i], p[i + 1]], l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.round(l / 1.5)); for (let k = 0; k < n; k++) { const f = k / n, g = (k + 0.62) / n; bounds.line(a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f, a[0] + (c[0] - a[0]) * g, a[1] + (c[1] - a[1]) * g, 0.11); } }
  }
  // North arrow and scale bar, out in the Gulf.
  const N = [33, -49], B = [40, -52];
  chart.arc(...N, 2.5, 0, 2 * Math.PI, 0.12); chart.line(N[0], N[1] - 3.3, N[0], N[1] + 3.6, 0.1); chart.line(N[0], N[1] + 3.6, N[0] - 0.9, N[1] - 1.2, 0.14); chart.line(N[0], N[1] + 3.6, N[0] + 0.9, N[1] - 1.2, 0.14); chart.line(N[0] - 0.9, N[1] - 1.2, N[0], N[1] - 0.3, 0.14); chart.line(N[0] + 0.9, N[1] - 1.2, N[0], N[1] - 0.3, 0.14);
  for (let i = 0; i < 4; i++) { chart.line(B[0] + i * 5, B[1], B[0] + (i + 1) * 5, B[1], i % 2 ? 0.12 : 0.55); chart.line(B[0] + i * 5, B[1] + 0.27, B[0] + (i + 1) * 5, B[1] + 0.27, 0.07); chart.line(B[0] + i * 5, B[1] - 0.27, B[0] + (i + 1) * 5, B[1] - 0.27, 0.07); }
  for (let i = 0; i <= 4; i++) chart.line(B[0] + i * 5, B[1] - 0.27, B[0] + i * 5, B[1] + 0.7, 0.08);
  const inkOf = (p, z, opacity) => { const m = new THREE.Mesh(p.geometry(), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, opacity })); m.position.z = z; scene.add(m); return m; };
  const lines = inkOf(pen, 0.004, 0.88), faint = inkOf(bounds, 0.003, 0.2), key = inkOf(chart, -DROP + 0.02, 0.7), water = [inkOf(rivers, 0.003, 0.4), inkOf(waves, -DROP + 0.01, 0.4)];
  const sharp = renderer.capabilities.getMaxAnisotropy();
  // Town names for the view from above; they fade when one comes close. The buildings' names are small and stay.
  const names = lettering([...stops.filter(s => s.name).map(s => [s.name, ...s.label, 3.6]), ['PACIFIC', -84, -14, 2.6, Math.PI / 2], ['ATLANTIC', 88, -9, 2.6, Math.PI / 2.6], ['N', 33, -43.6, 2], ['0', 40, -50.2, 1.3], ['20 m', 60, -50.2, 1.3]], sharp);
  const letters = lettering([['ROYCE HALL', -60.5, -5.3, 0.42], ['POWELL LIBRARY', -53.4, -22, 0.42], ['GEISEL LIBRARY', -57.6, -44, 0.42]], sharp);
  letters.position.z = 0.006; names.position.z = 0.02; names.renderOrder = 4; scene.add(letters, names);
  // The way so far, in blue.
  const trail = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false, side: THREE.DoubleSide })); trail.position.z = 0.005; trail.frustumCulled = false; scene.add(trail);
  { const p = []; for (let i = 0; i + 1 < road.at.length; i++) { const a = road.at[i], b = road.at[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l; for (const [q, s] of [[a, 1], [a, -1], [b, -1], [a, 1], [b, -1], [b, 1]]) p.push(q[0] + x * s * 0.5, q[1] + y * s * 0.5, 0); }
    trail.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }

  // From high up the road itself is a band of ink; near the ground only its edges are drawn.
  const way = new THREE.Mesh(trail.geometry.clone(), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false, side: THREE.DoubleSide })); way.position.z = 0.0045; scene.add(way);

  // Buildings.
  const states = kits.map(() => ({ value: 0 })), blocks = kits.map((k, i) => { const g = assemble(k, states[i]); scene.add(g); return g; });
  const around = scenery(scene);

  // The robot's own walls.
  const { pieces, parts } = drywall, zinc = steel(), kinds = { stud: [], track: [], top: [] }, inkColor = new THREE.Color(), ZINC = new THREE.Color(0xc3cad1);
  pieces.forEach(p => { p.slot = kinds[p.kind].push(p) - 1; p.drawn = -1; p.turn = new THREE.Quaternion().setFromAxisAngle(Z, p.angle); if (p.kind === 'top') p.turn.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI)); });
  const frames = Object.fromEntries(Object.entries(kinds).map(([kind, list]) => { const m = new THREE.InstancedMesh(channel(kind), zinc, list.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return [kind, m]; }));
  const lay = p => {
    const e = p.time < 0 ? 0 : rise(p.time / 1.3), m = frames[p.kind];
    mat.compose(at.set(p.x, p.y, Math.max(p.z * e, 0.001)), p.turn, e ? size.set(p.hs, p.hd, Math.max(p.hz * e, 0.0005)) : size.set(0, 0, 0));
    m.setMatrixAt(p.slot, mat); m.setColorAt(p.slot, color.copy(inkColor).lerp(ZINC, Math.min(1, e * 1.4)));
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true;
  };
  const slab = new THREE.BoxGeometry(2, 2, 2), rect = [], span = [], coat = [], front = new Float32Array(parts.length * 3);
  const skin = new THREE.InstancedMesh(slab, gypsum(), parts.length); skin.castShadow = skin.receiveShadow = true; skin.frustumCulled = false; scene.add(skin);
  parts.forEach(p => { const { panel, a, b } = p.section; rect.push(p.a, p.b, p.z0, p.z1); span.push(a, b, panel.h, panel.side); coat.push(...panel.tint); p.turn = new THREE.Quaternion().setFromAxisAngle(Z, panel.angle); p.drawn = -2; });
  const fronts = new THREE.InstancedBufferAttribute(front, 3), instanced = (list, n) => new THREE.InstancedBufferAttribute(new Float32Array(list), n);
  slab.setAttribute('rect', instanced(rect, 4)); slab.setAttribute('span', instanced(span, 4)); slab.setAttribute('paint', instanced(coat, 3)); slab.setAttribute('front', fronts);
  const hang = (p, i) => {
    const { panel } = p.section, e = p.time < 0 ? 0 : 1 - (1 - Math.min(1, p.time)) ** 3, [x, y] = panel.at((p.a + p.b) / 2), hz = (p.z1 - p.z0) / 2 * e;
    mat.compose(at.set(x + panel.nx * SHEET / 2, y + panel.ny * SHEET / 2, p.z0 + hz), p.turn, e ? size.set((p.b - p.a) / 2, SHEET / 2, hz) : size.set(0, 0, 0)); skin.setMatrixAt(i, mat); skin.instanceMatrix.needsUpdate = true;
  };

  // Loose things to push.
  const box = new THREE.MeshStandardMaterial({ color: 0xc79a63, roughness: 0.9 }), tape = new THREE.MeshStandardMaterial({ color: 0xe8d9b8, roughness: 0.6 }), pail = new THREE.MeshStandardMaterial({ color: 0x254bfa, roughness: 0.42, side: THREE.DoubleSide });
  const things = props.map((p, i) => {
    const group = new THREE.Group(), add = (geometry, material) => { const m = new THREE.Mesh(geometry, material); m.castShadow = m.receiveShadow = true; m.userData.prop = i; group.add(m); return m; };
    if (p.kind === 'bucket') { const [r, h] = p.size; add(new THREE.LatheGeometry([[0, -h], [r * 0.86, -h], [r, h], [r * 0.93, h], [r * 0.8, -h + 0.02], [0, -h + 0.02]].map(v => new THREE.Vector2(...v)), 40), pail).rotation.x = Math.PI / 2; }
    else { const [x, y, z] = p.size; add(new RoundedBoxGeometry(x * 2, y * 2, z * 2, 2, 0.008), box); add(new THREE.BoxGeometry(x * 2 + 0.002, 0.05, z * 2 + 0.002), tape).castShadow = false; }
    scene.add(group); return group;
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); ring.renderOrder = 5; scene.add(ring);

  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const view = {
    scene, renderer, wide: 1, ratio: Math.min(devicePixelRatio, 2), eye: { turn: 0, tilt: 1, far: 200, x: 0, y: 0, z: 0, dx: 0, dy: 0 },
    dress(name) {
      const l = LOOKS[name];
      for (const k of ['paper', 'glow', 'sea', 'deep', 'shade', 'grid']) shared[k].value.set(l[k]);
      shared.gridAlpha.value = l.gridAlpha; scene.background = new THREE.Color(l.deep); edge.color.set(l.card);
      for (const m of [lines, letters, names, faint, key, way]) m.material.color.set(l.ink); for (const m of water) m.material.color.set(l.blue); trail.material.color.set(l.blue); ring.material.color.set(l.blue); inkColor.set(l.ink);
      pail.color.set(l.blue);
      around.paper.material.color.set(l.card);
      sun.color.set(l.sun); sun.intensity = l.sunPower; sky.color.set(l.sky); sky.groundColor.set(l.ground); sky.intensity = l.fill; scene.environmentIntensity = l.env;
      pieces.forEach(lay); parts.forEach(hang);
    },
    size() {
      const w = canvas.clientWidth, h = canvas.clientHeight, card = document.querySelector('.note')?.getBoundingClientRect(), beside = w > 900 && card ? card.right + 12 : 0;
      renderer.setPixelRatio(view.ratio); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.fov = beside ? 30 : 46;
      // The picture sits in what the words leave free: beside the card; on small windows below the name, then (`below` = 1) above the card.
      view.settle = below => camera.setViewOffset(w, h, -beside / 2, h * (beside ? -0.02 : 0.31 * below - 0.08), w, h); view.settle(0);
      view.wide = beside ? Math.max(1, 1.02 / ((w - beside) / h)) : Math.max(0.8, 0.62 * h / w);
    },
    /** No words to make room for: the still pictures. */
    centre() { view.settle = () => {}; camera.clearViewOffset(); },
    /** Draws what has been built: only what changed. */
    grow(dt, time, progress) {
      for (const p of pieces) { if (p.time >= 0 && p.time < 1.3) p.time += dt; const now = p.time < 0 ? -1 : Math.min(p.time, 1.3); if (now !== p.drawn) { p.drawn = now; lay(p); } }
      let painted = false;
      parts.forEach((p, i) => { if (p.time !== p.drawn) { p.drawn = p.time; hang(p, i); } if (p.section.dirty) { front.set([p.section.screw, p.section.tape, p.section.smooth], i * 3); painted = true; } });
      for (const { section } of parts) section.dirty = false;
      if (painted) fronts.needsUpdate = true;
      buildings.forEach((b, i) => { const s = progress[b.stop]; states[i].value = b.wait ? Math.max(0, Math.min(1, (s - b.wait) / (1 - b.wait))) : s; if (blocks[i].steel) blocks[i].steel.visible = states[i].value > 0 && states[i].value < 1; });
      around.tick(time, progress[1]);
    },
    things(sim) { const p = sim.data.xpos, q = sim.data.xquat; things.forEach((g, i) => { const b = sim.firstProp + i; g.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); g.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]); }); },
    /** `x`, `y`: where the robot is; `s`: how much of the road it has driven. */
    shoot(x, y, s) {
      const { eye } = view, turn = eye.turn + eye.dx, tilt = THREE.MathUtils.clamp(eye.tilt + eye.dy, 0.1, 1.55), f = Math.cos(tilt) * eye.far, pull = Math.max(1, eye.far / 22);
      camera.position.set(eye.x - Math.sin(turn) * f, eye.y - Math.cos(turn) * f, eye.z + Math.sin(tilt) * eye.far);
      camera.near = Math.max(0.4, eye.far * 0.04); camera.far = eye.far * 6 + 260;
      camera.lookAt(eye.x, eye.y, eye.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      shared.middle.value.set(eye.x, eye.y); shared.wide.value = pull;
      const half = Math.min(110, 13 * Math.max(1, eye.far / 24)), c = sun.shadow.camera;
      if (Math.abs(c.right - half) > half * 0.02) { Object.assign(c, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 60 + half * 4 }); c.updateProjectionMatrix(); sun.shadow.normalBias = 0.03 * half / 13; }
      const step = half * 2 / 2048 * 8, sx = Math.round(eye.x / step) * step, sy = Math.round(eye.y / step) * step, k = 18 + half * 1.6; // whole steps, so shadows do not crawl
      sun.target.position.set(sx, sy, 0); sun.position.set(sx - 0.54 * k, sy - 0.47 * k, 0.7 * k);
      trail.geometry.setDrawRange(0, Math.max(0, road.at.length * s / road.length | 0) * 6); trail.material.opacity = THREE.MathUtils.clamp((eye.far - 24) / 50, 0.1, 0.95);
      names.material.opacity = THREE.MathUtils.clamp((eye.far - 45) / 45, 0, 1); names.visible = names.material.opacity > 0;
      way.material.opacity = THREE.MathUtils.clamp((eye.far - 35) / 70, 0, 1) * 0.55; way.visible = way.material.opacity > 0; faint.visible = eye.far > 30;
      const big = eye.far * 0.011; ring.scale.setScalar(big * (1 + 0.15 * Math.sin(performance.now() / 260))); ring.position.set(x, y, 0.3); ring.material.opacity = THREE.MathUtils.clamp((eye.far - 40) / 30, 0, 1); ring.visible = ring.material.opacity > 0;
    },
    /** What is under the pointer: a loose thing, or a place on the map. */
    pick(px, py) {
      const b = canvas.getBoundingClientRect(); pointer.set((px - b.left) / b.width * 2 - 1, 1 - (py - b.top) / b.height * 2); ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(things, true)[0]; if (hit) return { prop: hit.object.userData.prop };
      const o = ray.ray.origin, d = ray.ray.direction, t = -o.z / d.z; return t > 0 ? { place: [o.x + d.x * t, o.y + d.y * t] } : {};
    },
    draw() { renderer.render(scene, camera); },
    /** Prepares everything once, also what is still hidden, so that nothing stutters when it first appears. */
    async warm() {
      const hidden = []; scene.traverse(o => { if (!o.visible) { hidden.push(o); o.visible = true; } });
      await renderer.compileAsync(scene, camera); view.draw();
      for (const o of hidden) o.visible = false;
    },
  };
  view.dress(look); view.size();
  return view;
}
