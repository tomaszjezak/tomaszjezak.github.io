// The picture: the country from the air in clear daylight or at dusk, the road, and the places that grow out of their floor plans.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BOARD, SHEET, run } from './drywall.js';
import { buildings, grounds, quay, walls } from './places.js';
import { borders, place, road, stops } from './world.js';
import { assemble, lay as layOut } from './kit.js';
import { DROP, createLand } from './land.js';
import { CORNERS, LEAN, MATTER, NOISE, dressed, layer, loadMatter, loadSky, shared, solid } from './matter.js';
import { createFlora } from './flora.js';
import { SUN } from './flora-frames.js';
import { createShade } from './shade.js';

const LOOKS = {
  light: { haze: 0xe3e9ec, ink: 0x1c2740, chalk: 0xf6f3ea, sun: 0xffeed6, sunPower: 5.4, env: 1.05, sky: [0.40, 0.46, 0.56], exposure: 0.78, blue: 0x254bfa, night: 0 },
  dark: { haze: 0x131c30, ink: 0xd9e3fa, chalk: 0x93a5cc, sun: 0xa9c0ff, sunPower: 0.95, env: 1.15, sky: [0.05, 0.075, 0.14], exposure: 1.5, blue: 0x7c9bff, night: 1 },
};
const rise = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6.5 * t) * Math.cos(5.2 * t) * (1 - t) ** 0.6;
const Z = new THREE.Vector3(0, 0, 1), FLAT = new THREE.Matrix4().makeRotationX(Math.PI / 2);
const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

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
function lettering(labels, anisotropy, halo) {
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d'), px = 96, row = 128;
  canvas.width = 2048; canvas.height = 1024;
  g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = 'rgba(12, 20, 36, 0.62)'; g.font = `600 ${px}px "IBM Plex Mono", ui-monospace, monospace`; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  const pos = [], uv = [];
  let x = 8, y = 0;
  for (const [text, cx, cy, size, turn = 0] of labels) {
    const w = g.measureText(text).width + 16;
    if (x + w > canvas.width) { x = 8; y += row; }
    if (halo) g.strokeText(text, x + 8, y + row / 2);
    g.fillText(text, x + 8, y + row / 2);
    const hw = w / px * size / 2, hh = row / px * size / 2, c = Math.cos(turn), s = Math.sin(turn);
    const corner = (a, b) => { pos.push(cx + a * hw * c - b * hh * s, cy + a * hw * s + b * hh * c, 0); uv.push((x + (a + 1) / 2 * w) / canvas.width, 1 - (y + (1 - b) / 2 * row) / canvas.height); };
    corner(-1, -1); corner(1, -1); corner(1, 1); corner(-1, -1); corner(1, 1); corner(-1, 1);
    x += w + 8;
  }
  const map = new THREE.CanvasTexture(canvas); map.anisotropy = anisotropy;
  return new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)), new THREE.MeshBasicMaterial({ [halo ? 'map' : 'alphaMap']: map, transparent: true, depthTest: !halo, depthWrite: false, toneMapped: false }));
}

/** Light gauge steel, unit size -1 to 1: an open C with returned lips, standing (stud) or lying (track). */
export function channel(kind) {
  const t = 0.12, box = (w, d, h, x, y, z) => new THREE.BoxGeometry(w, d, h).translate(x, y, z);
  if (kind === 'stud') return mergeGeometries([box(t, 2, 2, -1 + t / 2, 0, 0), box(2, 0.05, 2, 0, -0.975, 0), box(2, 0.05, 2, 0, 0.975, 0), box(t, 0.2, 2, 1 - t / 2, -0.9, 0), box(t, 0.2, 2, 1 - t / 2, 0.9, 0)]);
  return mergeGeometries([box(2, 2, t, 0, 0, -1 + t / 2), box(2, 0.05, 2, 0, -0.975, 0), box(2, 0.05, 2, 0, 0.975, 0)]);
}
/** Zinc, with the punched service holes in the web. */
export function steel() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.36, metalness: 0.85 });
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

/** Gypsum board: ivory paper, then screws, then tape and compound along the joints, then smooth and finished, nothing showing through. */
function gypsum() {
  return dressed(new THREE.MeshStandardMaterial(), 'gypsum', s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 rect; attribute vec3 front; attribute vec4 span; attribute vec4 paint; varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying vec4 vPaint; varying float vSide; varying vec3 vFace, vPlace;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAt = vec2(mix(rect.x, rect.y, position.x * 0.5 + 0.5), mix(rect.z, rect.w, position.z * 0.5 + 0.5)); vFront = front; vSpan = span; vPaint = paint; vSide = normal.y * span.w; vPlace = (instanceMatrix * vec4(position, 1.0)).xyz; vFace = normalize(mat3(instanceMatrix) * (normal / max(vec3(1e-6), vec3(dot(instanceMatrix[0], instanceMatrix[0]), dot(instanceMatrix[1], instanceMatrix[1]), dot(instanceMatrix[2], instanceMatrix[2])))));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying vec4 vPaint; varying float vSide; varying vec3 vFace, vPlace; ${NOISE} ${MATTER} ${LEAN}`)
      .replace('#include <color_fragment>', `
        vec3 face = normalize(vFace), U = abs(face.z) > 0.985 ? vec3(1, 0, 0) : normalize(cross(vec3(0, 0, 1), face)), V = cross(face, U); vec2 slope = vec2(0.5); float rough = 0.88, open = mix(0.55, 1.0, smoothstep(0.0, 0.3, vAt.y));
        vec3 tone1 = vec3(0.60, 0.572, 0.51) * (0.955 + 0.06 * noise(vAt * vec2(60.0, 9.0)) + 0.05 * noise(vAt * vec2(1.7, 0.8)));
        if (vSide > 0.5) {
          float s = vAt.x - vSpan.x, wide = vSpan.y - vSpan.x, z = vAt.y, top = vSpan.z, stud = wide / 2.0;
          float column = clamp(clamp(floor(s / stud + 0.5), 0.0, 2.0) * stud, 0.035, wide - 0.035);
          float row = clamp((floor(z / 0.244) + 0.5) * 0.244, 0.05, top - 0.05), screw = length(vec2(s - column, z - row)), px = fwidth(z);
          float course = floor(z / ${BOARD.toFixed(2)} + 0.5) * ${BOARD.toFixed(2)}, level = course > 0.1 && course < top - 0.1 ? abs(z - course) : 9.0;
          float joint = min(min(s, wide - s), level);
          tone1 *= 1.0 - 0.45 * (1.0 - smoothstep(0.003, 0.003 + px, joint)); // the gap between boards
          tone1 *= 1.0 - 0.06 * (1.0 - smoothstep(0.0, 0.05, joint)); // pressed edges
          float driven = step(vFront.x, z), taped = step(z, vFront.y), coated = 1.0 - smoothstep(-0.1, 0.02, z - vFront.y + 0.22 + 0.05 * noise(vAt * 23.0));
          float head = driven * (1.0 - smoothstep(0.011, 0.011 + px, screw)); tone1 = mix(tone1, vec3(0.13, 0.135, 0.15), head);
          float tape = taped * (1.0 - smoothstep(0.027, 0.027 + px, joint)); tone1 = mix(tone1, vec3(0.82, 0.80, 0.73), tape);
          float ragged = 0.02 * noise(vAt * vec2(38.0, 7.0)) + 0.012 * noise(vAt * 90.0);
          float mud = coated * max(1.0 - smoothstep(0.115, 0.135, joint + ragged), 1.0 - smoothstep(0.04, 0.052, screw + ragged * 0.6));
          vec2 stroke = vAt * vec2(11.0, 120.0); slope += mud * vec2(0.0, noise(stroke) - 0.5) * 0.35; // the knife leaves fine strokes
          tone1 = mix(tone1, vec3(0.80, 0.79, 0.755) * (0.95 + 0.08 * noise(vAt * vec2(9.0, 70.0))), mud); rough = mix(rough, 0.72, mud);
        }
        float coat = smoothstep(-0.02, 0.06, vAt.y - vFront.z) * step(-0.5, vSide); int k = int(vPaint.w + 0.5); vec2 on = vec2(dot(vPlace, U), dot(vPlace, V)); vec3 r = relief(k, on);
        float age = noise(on * 0.7 + 3.0) * 0.5 + noise(on * vec2(3.1, 0.6) + 9.0) * 0.5; diffuseColor.rgb = mix(tone1, tone(k, on) * vPaint.rgb * (0.86 + 0.28 * age), coat); slope = mix(slope, r.xy, coat); rough = mix(rough, r.z, coat);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rough, 0.25, 1.0);').replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize((viewMatrix * vec4(lean(face, U, V, slope, 1.0), 0.0)).xyz), nonPerturbedNormal = normal;').replace('#include <normal_fragment_maps>', '').replace('#include <aomap_fragment>', CORNERS);
  });
}

/** Stands under the lamps of the hall. */
const lit = m => dressed(m, 'lit', s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float night;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vec3(0.34, 0.26, 0.17) * night;'); });
const color = new THREE.Color(), mat = new THREE.Matrix4(), spin = new THREE.Quaternion(), at = new THREE.Vector3(), size = new THREE.Vector3();

/** What stands around: jetties, boats, shelves with their drive units. */
function scenery(scene) {
  const many = (geometry, material, list) => { const m = new THREE.InstancedMesh(geometry, material, list.length); list.forEach((l, i) => { m.setMatrixAt(i, mat.compose(at.set(...l.p), spin.setFromAxisAngle(l.axis ?? Z, l.turn ?? 0), size.set(...(l.s ?? [1, 1, 1])))); if (l.c) m.setColorAt(i, color.set(l.c)); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); scene.add(m); return m; };
  const std = (c, r = 0.9, more) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...more }), rnd = random(7);

  // Boston harbour: jetties and boats, down on the water. La Jolla: a few sails far out.
  const planks = [], hulls = [], sails = [];
  for (const y of [15.4, 19.6, 23.8]) { planks.push({ p: [81.4, y, -0.6], s: [4.8, 0.55, 0.07] }); for (let i = 0; i < 5; i++) for (const k of [-0.24, 0.24]) planks.push({ p: [79.6 + i, y + k, -1.4], s: [0.08, 0.08, 1.8] }); }
  for (const [x, y, t, s] of [[81.4, 16.9, 0.1, 1], [82.6, 21.3, 0.05, 1.15], [85.6, 18.6, 1.2, 1.3], [88.4, 23.4, 2.1, 1.1], [-73.6, -34.2, 0.8, 1.25], [-79.5, -40.6, 1.9, 1.5], [-84, -30.5, 2.6, 1.3], [-91, -36.4, 0.5, 1.4]]) { hulls.push({ p: [x, y, -DROP + 0.12], turn: t, s: [s, s, s] }); sails.push({ p: [x, y, -DROP + 0.2], turn: t, s: [s, s, s] }); }
  // The quay ends in a course of granite, with bollards on it.
  const caps = [], posts = []; for (const line of quay) for (let i = 0; i + 1 < line.length; i++) { const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = Math.atan2(b[1] - a[1], b[0] - a[0]), [nx, ny] = [Math.sin(t) * 0.1, -Math.cos(t) * 0.1]; caps.push({ p: [(a[0] + b[0]) / 2 + nx, (a[1] + b[1]) / 2 + ny, -0.05], s: [l + 0.05, 0.56, 0.24], turn: t }); if (i % 2) posts.push({ p: [a[0] - nx * 0.4, a[1] - ny * 0.4, 0.15] }); }
  many(new THREE.BoxGeometry(1, 1, 1), solid('concrete', [0.62, 0.62, 0.63]), caps); many(new THREE.LatheGeometry([[0, 0.12], [0.06, 0.12], [0.075, 0.09], [0.05, 0.05], [0.045, -0.08], [0.07, -0.1]].map(v => new THREE.Vector2(...v)), 14).applyMatrix4(FLAT), std(0x1c1f22, 0.5, { metalness: 0.4 }), posts);
  // Two trailers in the yard of the hall.
  const vans = [[57.87, 9.0], [55.97, 8.95]], bodies = [], blue = [], dark = [], tyres = []; for (const [x, y] of vans) { bodies.push({ p: [x, y, 0.72], s: [0.7, 2.5, 0.82] }); for (let i = 0; i < 13; i++) for (const s of [-1, 1]) bodies.push({ p: [x + s * 0.352, y - 1.2 + i * 0.2, 0.72], s: [0.012, 0.025, 0.8] }); for (let i = 0; i < 9; i++) bodies.push({ p: [x, y - 1.15 + i * 0.29, 1.133], s: [0.66, 0.03, 0.012] }); blue.push({ p: [x, y, 0.4], s: [0.712, 2.512, 0.14] }); dark.push({ p: [x, y - 0.75, 0.26], s: [0.5, 0.8, 0.09] }, { p: [x, y + 1.251, 0.72], s: [0.012, 0.012, 0.76] }, { p: [x, y - 1.24, 0.24], s: [0.62, 0.04, 0.05] }); for (const s of [-1, 1]) { dark.push({ p: [x + s * 0.2, y + 0.75, 0.16], s: [0.04, 0.04, 0.32] }); for (const v of [-0.95, -0.62]) tyres.push({ p: [x + s * 0.27, y + v, 0.13] }); } }
  many(new THREE.BoxGeometry(1, 1, 1), std(0x8f9696, 0.42, { metalness: 0.1 }), bodies); many(new THREE.BoxGeometry(1, 1, 1), std(0x14284a, 0.5), blue); many(new THREE.BoxGeometry(1, 1, 1), std(0x23262a, 0.6), dark); many(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 20).rotateZ(Math.PI / 2), std(0x141516, 0.85), tyres);
  many(new THREE.BoxGeometry(1, 1, 1), solid('planks', [1.5, 1.45, 1.4]), planks);
  const hull = new THREE.SphereGeometry(0.62, 18, 8, 0, 2 * Math.PI, Math.PI / 2, Math.PI / 2).applyMatrix4(FLAT).scale(1, 0.34, 0.42).translate(0, 0, 0.1);
  many(hull, std(0xfaf8f3, 0.6, { side: THREE.DoubleSide }), hulls);
  const sail = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0.04, 0, 0.12, -0.52, 0, 0.16, 0.04, 0, 1.5, 0.1, 0, 0.12, 0.1, 0, 1.25, 0.56, 0, 0.14], 3)); sail.computeVertexNormals();
  many(sail, std(0xffffff, 0.9, { side: THREE.DoubleSide }), sails);

  // Inside the hall, where lamps burn at night: shelves on legs, some of them carried about by low drive units.
  const bins = ['#d2a21c', '#2f58b8', '#c9c5ba', '#c4692f', '#8f9aa6'], shelf = [], bin = [], bays = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if (j !== 1 && i !== 4) bays.push([55 + i * 1.02, 15.5 + j * 1.25]);
  const pods = bays.map(([x, y], n) => { const first = [shelf.length, bin.length]; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) shelf.push({ p: [x + a * 0.36, y + b * 0.36, 0.95], s: [0.03, 0.03, 1.7] }); for (let k = 0; k < 5; k++) shelf.push({ p: [x, y, 0.36 + k * 0.34], s: [0.76, 0.76, 0.02] }); for (let k = 0; k < 4; k++) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (rnd() > 0.2) bin.push({ p: [x + a * 0.18, y + b * 0.18, 0.36 + k * 0.34 + 0.12], s: [0.3, 0.3, 0.16 + rnd() * 0.06], c: bins[Math.floor(rnd() * 5)] }); return { x, y, shelf: [first[0], shelf.length], bin: [first[1], bin.length] }; });
  const racks = many(new THREE.BoxGeometry(1, 1, 1), lit(std(0xaab2ba, 0.42, { metalness: 0.6 })), shelf), goods = many(new THREE.BoxGeometry(1, 1, 1), lit(std(0xffffff, 0.6)), bin);
  const puck = many(new RoundedBoxGeometry(0.52, 0.44, 0.17, 4, 0.06), std(0x254bfa, 0.45), Array.from({ length: 6 }, () => ({ p: [0, 0, 0.12] })));
  puck.frustumCulled = racks.frustumCulled = goods.frustumCulled = false;
  const store = [racks, goods, puck], full = [...shelf.map(s => s.p), ...bin.map(b => b.p)];
  const loop = t => { const [x0, x1, y0, y1] = [55, 62.14, 16.75, 19.9], a = x1 - x0, b = y1 - y0, l = ((t % (2 * (a + b))) + 2 * (a + b)) % (2 * (a + b)); return l < a ? [x0 + l, y0, 0] : l < a + b ? [x1, y0 + l - a, Math.PI / 2] : l < 2 * a + b ? [x1 - (l - a - b), y1, 0] : [x0, y1 - (l - 2 * a - b), Math.PI / 2]; };
  return {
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

export async function createView(canvas, look, drywall, props, base) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; const small = Math.min(innerWidth, innerHeight) < 600, url = name => new URL(name, base).href;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.5, 700);
  camera.up.copy(Z);
  scene.fog = new THREE.Fog(0xffffff, 1, 100); scene.environmentRotation.x = Math.PI / 2; // the photographed sky has its height along y
  const [better, skies] = await Promise.all([loadMatter(renderer, url), loadSky(renderer, url)]);

  const sun = new THREE.DirectionalLight();
  sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 2048 : 4096); sun.shadow.radius = small ? 1.5 : 2.4; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  // Ink and chalk: the floor plans, borders, rivers and the chart.
  const pen = new Pen(), rivers = new Pen(), bounds = new Pen(), chart = new Pen(), kits = buildings.map(b => b.kit());
  for (const k of kits) for (const l of k.ink) pen.line(...l.slice(0, 4), l[4] ?? 0.022);
  for (const w of walls) { const r = run(w); for (const d of [-w.t / 2, w.t / 2]) { const [a, b] = [r.at(0), r.at(r.length)]; pen.line(a[0] - r.uy * d, a[1] + r.ux * d, b[0] - r.uy * d, b[1] + r.ux * d, 0.028); } }
  for (const s of stops) { pen.arc(s.at[0], s.at[1], 0.34, 0, 2 * Math.PI, 0.03); pen.line(s.at[0] - 0.5, s.at[1], s.at[0] + 0.5, s.at[1], 0.014); pen.line(s.at[0], s.at[1] - 0.5, s.at[0], s.at[1] + 0.5, 0.014); }
  const river = [[-93.3, 46], [-92.6, 44.4], [-91.2, 43], [-90.4, 41.5], [-91.2, 40], [-90.2, 38.7], [-89.2, 37], [-90, 35], [-91.1, 33.2], [-91.5, 31.3], [-90, 29.7]].map(p => place(...p)), missouri = [[-111.5, 46.5], [-104, 47.9], [-100.6, 46], [-98, 42.8], [-95.8, 41], [-94.6, 39.1], [-90.3, 38.8]].map(p => place(...p));
  // Paint on the yard: bays, a hatched strip to keep free, a line to stop at.
  const paint = new Pen(), gold = new Pen(); for (let i = 0; i < 9; i++) paint.line(53.6 + i * 0.95, 7.7, 53.6 + i * 0.95, 10.3, 0.05); paint.line(53.6, 7.7, 61.2, 7.7, 0.05); paint.line(51.75, 11.85, 53.25, 11.85, 0.12); for (let i = 0; i < 16; i++) gold.line(53.7 + i * 0.5, 10.65, 54.0 + i * 0.5, 11.05, 0.05); gold.path([[53.6, 10.65], [61.7, 10.65], [61.7, 11.05], [53.6, 11.05]], 0.045, true);
  for (const [p, c] of [[paint, 0xd8d5cb], [gold, 0xc58f1c]]) { const g = p.geometry(), n = new Float32Array(g.attributes.position.count * 3); for (let i = 2; i < n.length; i += 3) n[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); const m = new THREE.Mesh(g, dressed(new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, transparent: true, depthWrite: false, side: THREE.DoubleSide }), 'paint', s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = position.xy;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vOn; ${NOISE}`).replace('#include <color_fragment>', 'diffuseColor.a *= 0.35 + 0.6 * smoothstep(0.2, 0.55, noise(vOn * 9.0) * 0.6 + noise(vOn * 31.0) * 0.4);'); })); m.position.z = 0.011; m.receiveShadow = true; scene.add(m); }
  const curve = points => new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(points.length * 8).map(v => [v.x, v.y]);
  for (const r of [river, missouri]) rivers.path(curve(r), 0.34);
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
  const lines = inkOf(pen, 0.012, 0.6), faint = inkOf(bounds, 0.004, 0.2), key = inkOf(chart, -DROP + 0.03, 0.7);
  { const g = rivers.geometry(), n = new Float32Array(g.attributes.position.count * 3).fill(0); for (let i = 2; i < n.length; i += 3) n[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x24444c, roughness: 0.12, side: THREE.DoubleSide })); m.position.z = 0.006; m.receiveShadow = true; scene.add(m); }
  const sharp = renderer.capabilities.getMaxAnisotropy();
  // Town names for the view from above; they fade when one comes close. The buildings' names are small and stay.
  const names = lettering([...stops.filter(s => s.name).map(s => [s.name, ...s.label, 3.6]), ['PACIFIC', -84, -14, 2.6, Math.PI / 2], ['ATLANTIC', 88, -9, 2.6, Math.PI / 2.6], ['N', 33, -43.6, 2], ['0', 40, -50.2, 1.3], ['20 m', 60, -50.2, 1.3]], sharp, true);
  const letters = lettering([['ROYCE HALL', -60.5, -5.3, 0.42], ['POWELL LIBRARY', -53.4, -22, 0.42], ['GEISEL LIBRARY', -57.6, -44, 0.42]], sharp);
  letters.position.z = 0.013; names.position.z = 0.02; names.renderOrder = 4; scene.add(letters, names);
  // The way so far, in blue.
  const trail = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false, side: THREE.DoubleSide })); trail.position.z = 0.016; trail.frustumCulled = false; scene.add(trail);
  { const p = []; for (let i = 0; i + 1 < road.at.length; i++) { const a = road.at[i], b = road.at[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l; for (const [q, s] of [[a, 1], [a, -1], [b, -1], [a, 1], [b, -1], [b, 1]]) p.push(q[0] + x * s * 0.5, q[1] + y * s * 0.5, 0); }
    trail.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }


  // Buildings.
  layOut(kits, small ? 1024 : 2048);
  const corners = { value: null }, sky4 = { value: null }, states = kits.map(() => ({ value: 0 })), blocks = kits.map((k, i) => { const g = assemble(k, states[i], corners); scene.add(g); return g; });
  const around = scenery(scene), land = await createLand(scene, url, small, renderer.capabilities.getMaxAnisotropy(), sky4), flora = createFlora(scene, camera, renderer, url, small, land);
  // What gives shade to the sky: the buildings, the robot's walls, the crowns of the trees.
  const own = walls.map(w => { const r = run(w), [x, y] = r.at(r.length / 2); return new THREE.BoxGeometry(r.length, w.t, w.h).applyMatrix4(new THREE.Matrix4().makeRotationZ(r.angle).setPosition(x, y, w.h / 2)); });
  const shade = createShade(renderer, grounds.map((g, stop) => ({ ...g, blocks: blocks.filter((_, i) => buildings[i].stop === stop), others: [...walls.flatMap((w, i) => w.stop === stop ? [own[i]] : []), ...flora.crowns(g)] })), { size: small ? 1024 : 2048, sides: small ? 56 : 96 });
  corners.value = shade.corners.value; sky4.value = shade.ground.value;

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
  parts.forEach(p => { const { panel, a, b } = p.section; rect.push(p.a, p.b, p.z0, p.z1); span.push(a, b, panel.h, panel.side); coat.push(...panel.tint.c, panel.tint.k); p.turn = new THREE.Quaternion().setFromAxisAngle(Z, panel.angle); p.drawn = -2; });
  const fronts = new THREE.InstancedBufferAttribute(front, 3), instanced = (list, n) => new THREE.InstancedBufferAttribute(new Float32Array(list), n);
  slab.setAttribute('rect', instanced(rect, 4)); slab.setAttribute('span', instanced(span, 4)); slab.setAttribute('paint', instanced(coat, 4)); slab.setAttribute('front', fronts);
  const hang = (p, i) => {
    const { panel } = p.section, e = p.time < 0 ? 0 : 1 - (1 - Math.min(1, p.time)) ** 3, [x, y] = panel.at((p.a + p.b) / 2), hz = (p.z1 - p.z0) / 2 * e;
    mat.compose(at.set(x + panel.nx * SHEET / 2, y + panel.ny * SHEET / 2, p.z0 + hz), p.turn, e ? size.set((p.b - p.a) / 2, SHEET / 2, hz) : size.set(0, 0, 0)); skin.setMatrixAt(i, mat); skin.instanceMatrix.needsUpdate = true;
  };

  // Loose things to push.
  const box = new THREE.MeshStandardMaterial({ color: 0xb08a5c, roughness: 0.88 }), tape = new THREE.MeshStandardMaterial({ color: 0xcdb88f, roughness: 0.35 }), pail = new THREE.MeshStandardMaterial({ color: 0x254bfa, roughness: 0.38, side: THREE.DoubleSide });
  const things = props.map((p, i) => {
    const group = new THREE.Group(), add = (geometry, material) => { const m = new THREE.Mesh(geometry, material); m.castShadow = m.receiveShadow = true; m.userData.prop = i; group.add(m); return m; };
    if (p.kind === 'bucket') { const [r, h] = p.size; add(new THREE.LatheGeometry([[0, -h], [r * 0.86, -h], [r, h], [r * 0.93, h], [r * 0.8, -h + 0.02], [0, -h + 0.02]].map(v => new THREE.Vector2(...v)), 40), pail).rotation.x = Math.PI / 2; }
    else { const [x, y, z] = p.size; add(new RoundedBoxGeometry(x * 2, y * 2, z * 2, 2, 0.008), box); add(new THREE.BoxGeometry(x * 2 + 0.002, 0.05, z * 2 + 0.002), tape).castShadow = false; }
    scene.add(group); return group;
  });
  // Under everything that moves: the dark where it nearly touches the ground.
  const under = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 at; void main() { vec2 d = max(abs(at) - 0.42, 0.0) / 0.58; float k = 1.0 - min(1.0, length(d)); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.62 * k * k); }' }), props.length + 1); under.frustumCulled = false; under.renderOrder = -1; scene.add(under);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); ring.renderOrder = 5; scene.add(ring);

  const dark = (i, x, y, turn, w, d, z) => { const k = Math.max(0.001, 1 - Math.max(0, z - 0.3) * 2); under.setMatrixAt(i, mat.compose(at.set(x, y, 0.017), spin.setFromAxisAngle(Z, turn), size.set(w * k, d * k, 1))); };
  const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const view = {
    scene, renderer, wide: 1, ratio: Math.min(devicePixelRatio, 2), eye: { turn: 0, tilt: 1, far: 200, x: 0, y: 0, z: 0, dx: 0, dy: 0 },
    dress(name) {
      const l = light = LOOKS[name];
      scene.background = new THREE.Color(l.haze); scene.fog.color.set(l.haze); scene.environment = skies[l.night]; scene.environmentIntensity = l.env; shared.night.value = l.night;
      for (const m of [letters, faint]) m.material.color.set(l.ink); for (const m of [names, key]) m.material.color.set(l.chalk); lines.material.color.set(l.chalk); trail.material.color.set(l.blue); ring.material.color.set(l.blue); inkColor.set(l.chalk); pail.color.set(l.blue);
      sun.color.set(l.sun); sun.intensity = l.sunPower; flora.dress({ sun: sun.color.toArray(), sunPower: l.sunPower, sky: l.sky });
      pieces.forEach(lay); parts.forEach(hang);
    },
    size() {
      const w = canvas.clientWidth, h = canvas.clientHeight, card = document.querySelector('.note')?.getBoundingClientRect(), beside = w > 900 && card ? card.right + 12 : 0;
      renderer.setPixelRatio(view.ratio); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.fov = beside ? 30 : 46;
      // The picture sits in what the words leave free: beside the card; on small windows below the name, then (`below` = 1) above the card.
      view.settle = below => { shared.mist.value.set(canvas.width, canvas.height, Math.max(0, 1 - below * 1.6), beside ? 1 : 0); camera.setViewOffset(w, h, -beside / 2, h * (beside ? -0.02 : 0.31 * below - 0.08), w, h); }; view.settle(0);
      view.wide = beside ? Math.max(1, 1.02 / ((w - beside) / h)) : Math.max(0.8, 0.62 * h / w);
    },
    /** No words to make room for: the still pictures. */
    centre(bank = 0) { view.settle = () => {}; shared.mist.value.set(canvas.width, canvas.height, bank, canvas.width > canvas.height ? 1 : 0); camera.clearViewOffset(); },
    /** Draws what has been built: only what changed. */
    grow(dt, time, progress) {
      for (const p of pieces) { if (p.time >= 0 && p.time < 1.3) p.time += dt; const now = p.time < 0 ? -1 : Math.min(p.time, 1.3); if (now !== p.drawn) { p.drawn = now; lay(p); } }
      let painted = false;
      parts.forEach((p, i) => { if (p.time !== p.drawn) { p.drawn = p.time; hang(p, i); } if (p.section.dirty) { front.set([p.section.screw, p.section.tape, p.section.smooth], i * 3); painted = true; } });
      for (const { section } of parts) section.dirty = false;
      if (painted) fronts.needsUpdate = true;
      buildings.forEach((b, i) => { const s = progress[b.stop]; states[i].value = b.wait ? Math.max(0, Math.min(1, (s - b.wait) / (1 - b.wait))) : s; if (blocks[i].steel) blocks[i].steel.visible = states[i].value > 0 && states[i].value < 1; });
      grounds.forEach((_, i) => { land.uniforms.grown.value[i] = Math.max(0, Math.min(1, (progress[i] - 0.3) / 0.5)); });
      shared.clock.value = time; flora.grow(dt); around.tick(time, progress[1]);
    },
    things(sim) { const p = sim.data.xpos, q = sim.data.xquat; things.forEach((g, i) => { const b = sim.firstProp + i; g.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); g.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]); const [w, d] = props[i].size, r = props[i].kind === 'box' ? d : w; dark(i, p[b * 3], p[b * 3 + 1], g.rotation.z, w * 1.5, r * 1.5, p[b * 3 + 2]); });
      const { x, y, heading } = sim.state; dark(props.length, x, y, heading, 0.74, 0.58, 0); under.instanceMatrix.needsUpdate = true;
    },
    /** `x`, `y`: where the robot is; `s`: how much of the road it has driven. */
    shoot(x, y, s) {
      const { eye } = view, turn = eye.turn + eye.dx, tilt = THREE.MathUtils.clamp(eye.tilt + eye.dy, 0.1, 1.55), f = Math.cos(tilt) * eye.far, pull = Math.max(1, eye.far / 22);
      camera.position.set(eye.x - Math.sin(turn) * f, eye.y - Math.cos(turn) * f, eye.z + Math.sin(tilt) * eye.far);
      camera.near = Math.max(0.4, eye.far * 0.04); camera.far = eye.far * 6 + 260;
      camera.lookAt(eye.x, eye.y, eye.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      land.uniforms.wide.value = pull; scene.fog.near = eye.far * 1.05; renderer.toneMappingExposure = light.exposure * (1 + light.night * 0.9 * THREE.MathUtils.smoothstep(eye.far, 40, 180)); scene.fog.far = 40 * Math.max(1, eye.far / 24) ** 1.35;
      const half = Math.min(110, 13 * Math.max(1, eye.far / 24)), c = sun.shadow.camera;
      if (Math.abs(c.right - half) > half * 0.02) { Object.assign(c, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 60 + half * 4 }); c.updateProjectionMatrix(); sun.shadow.normalBias = 0.02 * half / 13; }
      const step = half * 2 / sun.shadow.mapSize.x * 8, sx = Math.round(eye.x / step) * step, sy = Math.round(eye.y / step) * step, k = 18 + half * 1.6; // whole steps, so shadows do not crawl
      sun.target.position.set(sx, sy, 0); sun.position.set(...SUN).multiplyScalar(k).add(sun.target.position);
      trail.geometry.setDrawRange(0, Math.max(0, road.at.length * s / road.length | 0) * 6); trail.material.opacity = THREE.MathUtils.clamp((eye.far - 24) / 50, 0.06, 0.92);
      names.material.opacity = THREE.MathUtils.clamp((eye.far - 45) / 45, 0, 1); names.visible = names.material.opacity > 0;
      faint.visible = eye.far > 30;
      const big = eye.far * 0.011; ring.scale.setScalar(big * (1 + 0.15 * Math.sin(performance.now() / 260))); ring.position.set(x, y, 0.3); ring.material.opacity = THREE.MathUtils.clamp((eye.far - 40) / 30, 0, 1); ring.visible = ring.material.opacity > 0;
    },
    /** What is under the pointer: a loose thing, or a place on the map. */
    pick(px, py) {
      const b = canvas.getBoundingClientRect(); pointer.set((px - b.left) / b.width * 2 - 1, 1 - (py - b.top) / b.height * 2); ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(things, true)[0]; if (hit) return { prop: hit.object.userData.prop };
      const o = ray.ray.origin, d = ray.ray.direction, t = -o.z / d.z; return t > 0 ? { place: [o.x + d.x * t, o.y + d.y * t] } : {};
    },
    draw(now = true) { renderer.shadowMap.needsUpdate = now || (odd = !odd); if (shading) { shading = shade.look(small ? 3 : 6); if (!shading) { corners.value = shade.corners.value; sky4.value = shade.ground.value; } } renderer.render(scene, camera); },
    /** The full pictures, once the page runs, and all the shade at once: for stills. */
    async better() { await Promise.all([better(), flora.first()]); while (shade.look(24)); shading = false; corners.value = shade.corners.value; sky4.value = shade.ground.value; },
    rest: () => flora.rest(),
    /** Prepares everything once, also what is still hidden, so that nothing stutters when it first appears. */
    async warm() {
      const hidden = []; scene.traverse(o => { if (!o.visible) { hidden.push(o); o.visible = true; } });
      await renderer.compileAsync(scene, camera); view.draw();
      for (const o of hidden) o.visible = false;
    },
  };
  let shading = true, odd = false, light = LOOKS[look];
  view.dress(look); view.size();
  return view;
}
