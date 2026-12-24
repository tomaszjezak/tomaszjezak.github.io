// The three places, built from the kit. Simplified from the general shape of the real buildings; about one to seven.
import * as THREE from 'three';
import { Kit, TINT } from './kit.js';

const T = TINT, row = (n, from, to, w, z0, z1, arch) => Array.from({ length: n }, (_, i) => ({ s: from + (to - from) * (i + 0.5) / n, w, z0, z1, arch }));
const square = (cx, cy, h, cut = 0) => cut ? [[-h, -h + cut], [-h + cut, -h], [h - cut, -h], [h, -h + cut], [h, h - cut], [h - cut, h], [-h + cut, h], [-h, h - cut]].map(([x, y]) => [cx + x, cy + y]) : [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [cx + x, cy + y]);

/** Royce Hall: a gabled front between two unequal-looking towers, arcades, long tiled wings. Its front faces south, at y. */
function royce(x, y) {
  const k = new Kit(5.6), w = 2.15, d = 3.4, tower = 1.5;
  // Middle: three portals, a row of arches, a round window under the gable.
  k.wall([x - w, y], [x + w, y], 0, 3.3, { tint: T.stone, holes: [...row(3, 0.35, 2 * w - 0.35, 0.72, 0, 1.25, true), ...row(7, 0.3, 2 * w - 0.3, 0.34, 1.65, 2.6, true)] });
  k.wall([x + w, y + d], [x - w, y + d], 0, 3.3, { tint: T.stone, holes: row(6, 0.3, 2 * w - 0.3, 0.4, 0.8, 2.3, true) });
  k.gable(x - w, y, x + w, y + d, 3.3, 0.95, T.roof, 'y', 0.06);
  k.put(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 28), new THREE.Matrix4().makeRotationX(0).setPosition(x, y - 0.075, 3.62), T.dark);
  for (const z of [1.42, 2.82]) k.put(new THREE.BoxGeometry(2 * w, 0.1, 0.07), new THREE.Matrix4().makeTranslation(x, y - 0.08, z), T.white);
  for (const s of [-1, 1]) {
    const a = x + s * (w + tower / 2), h = tower / 2, H = 5.0;
    const side = [...row(1, 0, tower, 0.42, 0.5, 1.5, true), ...row(2, 0.25, tower - 0.25, 0.2, 2.1, 2.9, true), ...row(3, 0.2, tower - 0.2, 0.27, 3.75, 4.6, true)];
    k.room(a - h, y - 0.18, a + h, y - 0.18 + tower, 0, H, { tint: T.stone, sides: [side, side, side, side] });
    for (const z of [1.8, 3.4, 4.82]) k.put(new THREE.BoxGeometry(tower + 0.16, tower + 0.16, 0.08), new THREE.Matrix4().makeTranslation(a, y - 0.18 + h, z), T.white);
    k.hip(a, y - 0.18 + h, h * 1.52, H, 0.62, T.roof);
    // Wings.
    const x0 = s < 0 ? x - w - tower - 3.7 : x + w + tower, x1 = x0 + 3.7, base = y + 0.05;
    k.wall([x1, base + 2.4], [x0, base + 2.4], 0, 2.44, { tint: T.stone, holes: row(5, 0.2, 3.5, 0.4, 0.7, 1.9, true) });
    k.wall(s < 0 ? [x0, base + 2.4] : [x1, base], s < 0 ? [x0, base] : [x1, base + 2.4], 0, 2.44, { tint: T.stone, holes: row(3, 0.2, 2.2, 0.4, 0.7, 1.9, true) });
    if (s > 0) k.wall([x0, base], [x1, base], 0, 2.44, { tint: T.stone, holes: [...row(5, 0.15, 3.55, 0.5, 0, 1.15, true), ...row(5, 0.15, 3.55, 0.3, 1.5, 2.15, true)] });
    k.gable(x0, base, x1, base + 2.4, 2.46, 0.6, T.roof, 'x');
  }
  return k;
}

/** Powell Library: an arched portal, low wings and the eight-sided tower with its dome. Its front faces north, at y. */
function powell(x, y) {
  const k = new Kit(4.6), w = 1.5, d = 3;
  k.room(x - w, y - d, x + w, y, 0, 2.7, { tint: T.brick, sides: [row(4, 0.2, 2.8, 0.36, 0.7, 1.9, true), [], [{ s: w, w: 1.15, z0: 0, z1: 1.75, arch: true }, ...row(5, 0.2, 2.8, 0.26, 2.02, 2.45, true)], []] });
  k.slab([[x - w - 0.08, y - d - 0.08], [x + w + 0.08, y - d - 0.08], [x + w + 0.08, y + 0.08], [x - w - 0.08, y + 0.08]], 2.7, 0.08, T.stone);
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? x - w - 3 : x + w, x1 = x0 + 3;
    k.room(x0, y - d + 0.4, x1, y - 0.3, 0, 1.75, { tint: T.brick, skip: [s < 0 ? 1 : 3], sides: [row(5, 0.1, 2.9, 0.32, 0.4, 1.35, true), row(3, 0.2, 2.1, 0.32, 0.4, 1.35, true), row(5, 0.1, 2.9, 0.32, 0.4, 1.35, true), row(3, 0.2, 2.1, 0.32, 0.4, 1.35, true)] });
    k.gable(x0, y - d + 0.4, x1, y - 0.3, 1.77, 0.5, T.roof, 'x');
  }
  // Tower: eight sides, an arch in each, then the dome and its lantern.
  const c = [x, y - 1.5], r = 1.12, at = i => [c[0] + r * Math.cos((i + 0.5) * Math.PI / 4), c[1] + r * Math.sin((i + 0.5) * Math.PI / 4)], side = 2 * r * Math.sin(Math.PI / 8);
  for (let i = 0; i < 8; i++) k.wall(at(i), at(i + 1), 2.78, 3.75, { tint: T.brick, thick: 0.07, line: false, holes: [{ s: side / 2, w: 0.4, z0: 2.98, z1: 3.55, arch: true }] });
  k.put(new THREE.CylinderGeometry(r + 0.1, r + 0.1, 0.08, 8), new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeRotationZ(0)).setPosition(c[0], c[1], 3.79), T.stone);
  k.put(new THREE.SphereGeometry(r * 0.98, 32, 10, 0, 2 * Math.PI, 0, Math.PI / 2), new THREE.Matrix4().makeRotationX(Math.PI / 2).multiply(new THREE.Matrix4().makeScale(1, 0.62, 1)).setPosition(c[0], c[1], 3.83), T.roof);
  k.put(new THREE.CylinderGeometry(0.13, 0.16, 0.26, 12), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(c[0], c[1], 4.6), T.stone);
  return k;
}

/** Geisel Library: floors that widen and narrow again, held up by bent concrete piers over a terrace. The show piece. */
function geisel(x, y, half) {
  const k = new Kit(5.9), P = 1.22;
  // Terrace: the east front is the robot's work.
  k.room(x - half, y - half, x + half, y + half, 0, P, { tint: T.concrete, skip: [1], sides: [row(9, 0.4, 2 * half - 0.4, 0.6, 0.35, 0.95), [], row(9, 0.4, 2 * half - 0.4, 0.6, 0.35, 0.95), []] });
  k.wall([x + half, y - half], [x + half, y - 1.95], 0, P, { tint: T.concrete }); k.wall([x + half, y + 1.95], [x + half, y + half], 0, P, { tint: T.concrete });
  k.slab(square(x, y, half + 0.08), P, 0.1, T.concrete);
  // Core and floors: half width, underside.
  k.room(x - 0.95, y - 0.95, x + 0.95, y + 0.95, P + 0.1, 2.75, { tint: T.concrete, line: false });
  const floors = [[1.95, 2.55], [2.95, 3.12], [3.75, 3.69], [3.1, 4.26], [2.2, 4.83]], up = 0.57, plate = 0.13;
  floors.forEach(([h, z], i) => {
    const cut = h * 0.24, edge = square(x, y, h + 0.12, cut), wall = square(x, y, h - 0.16, cut);
    k.slab(edge, z, plate, T.concrete);
    for (let j = 0; j < 8; j++) {
      const a = wall[j], b = wall[(j + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(l / 0.34));
      k.wall(a, b, z + plate, z + up, { tint: T.dark, thick: 0.05, line: false, holes: row(n, 0.02, l - 0.02, l / n - 0.05, z + plate + 0.03, z + up - 0.03) });
    }
    if (i === floors.length - 1) k.slab(edge, z + up, plate, T.concrete);
  });
  k.room(x - 0.8, y - 0.8, x + 0.8, y + 0.8, 5.53, 5.85, { tint: T.concrete, line: false }); k.slab(square(x, y, 0.86), 5.85, 0.06, T.concrete);
  // Piers: four on each side, straight up and then bent outwards to carry the widest floor.
  const pier = (dx, dy, t) => {
    const w = 0.15, out = [1.55, 1.6, 3.62], zs = [P + 0.1, 1.75, 3.69], q = (o, z, s, u) => { const c = o + s * (z === zs[2] ? 0.34 : 0.16); return [x + dx * c + (dy ? t : 0) + (dy ? u * w : 0), y + dy * c + (dx ? t : 0) + (dx ? u * w : 0), z]; };
    for (let i = 0; i < 2; i++) {
      const [a, b] = [[out[i], zs[i]], [out[i + 1], zs[i + 1]]], A = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => q(...a, s, u)), B = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => q(...b, s, u));
      const turn = dx + dy > 0 !== !!dy;
      k.faces([0, 1, 2, 3].map(j => { const f = [A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j]]; return turn ? f : f.reverse(); }), T.concrete, 0.12 + 0.25 * i);
      const m = v => [0, 1, 2].map(c => v.reduce((s, p) => s + p[c], 0) / 4); k.bar(m(A), m(B), 0.05, 0.05);
    }
  };
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const t of [-1.5, -0.5, 0.5, 1.5]) pier(dx, dy, t);
  // Plan of the widest floor, dashed on the sheet.
  const wide = square(x, y, 3.87, 0.9); wide.forEach((a, i) => { const b = wide[(i + 1) % 8], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.4); for (let j = 0; j < n; j++) k.ink.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[0] + (b[0] - a[0]) * (j + 0.6) / n, a[1] + (b[1] - a[1]) * (j + 0.6) / n, 0.012]); });
  return k;
}

/** A fulfilment hall, cut open to the south: a tall front wall for the robot, steel frames, shelves inside. */
function hall(x, y, w, d, front) {
  const k = new Kit(4.2), H = 3.66;
  k.wall([x + w, y], [x + w, y + d], 0, H, { holes: row(3, 0.4, d - 0.4, 1.0, 2.5, 3.2) });
  k.wall([x + w, y + d], [x, y + d], 0, H, { holes: row(4, 0.5, w - 0.5, 1.6, 2.5, 3.2) });
  k.wall([x, y + d], [x, y], 0, H, { holes: [{ s: d - 1.6, w: 1.5, z0: 0, z1: 1.8 }] });
  for (let i = 0; i <= 5; i++) { // frames across the hall stay open, so one sees in
    const fx = x + 0.1 + (w - 0.2) * i / 5;
    for (const fy of [y + 0.06, y + d - 0.12]) k.bar([fx, fy, 0], [fx, fy, H + 0.05], 0.1, 0.1);
  }
  k.front = front;
  return k;
}

/** One brick town house with a rounded bay, tall windows and a slate roof. Its front faces east, at x. */
function house(k, x, y, w, h, bay) {
  const d = 3, sides = row(2, 0.15, w - 0.15, 0.42, 0.55, 1.15).concat(row(2, 0.15, w - 0.15, 0.42, 1.55, 2.2), h > 3 ? row(2, 0.15, w - 0.15, 0.42, 2.55, 3.05) : []);
  k.wall([x, y], [x, y + w], 0, h, { tint: T.brick, holes: bay ? [] : sides });
  k.wall([x, y + w], [x - d, y + w], 0, h, { tint: T.brick }); k.wall([x - d, y + w], [x - d, y], 0, h, { tint: T.brick, holes: sides }); k.wall([x - d, y], [x, y], 0, h, { tint: T.brick });
  if (bay) {
    const c = y + w / 2, r = w * 0.36, p = i => [x + 0.02 + Math.cos(-Math.PI / 2 + i * Math.PI / 5) * r * 0.75, c + Math.sin(-Math.PI / 2 + i * Math.PI / 5) * r];
    for (let i = 0; i < 5; i++) { const a = p(i), b = p(i + 1), l = Math.hypot(a[0] - b[0], a[1] - b[1]); k.wall(a, b, 0, h - 0.25, { tint: T.brick, thick: 0.06, holes: [[0.5, 1.15], [1.5, 2.2], ...(h > 3 ? [[2.5, 3.0]] : [])].map(([z0, z1]) => ({ s: l / 2, w: l * 0.6, z0, z1 })) }); }
    k.slab([0, 1, 2, 3, 4, 5].map(p), h - 0.25, 0.06, T.stone);
  }
  k.put(new THREE.BoxGeometry(0.18, w + 0.04, 0.12), new THREE.Matrix4().makeTranslation(x + 0.05, y + w / 2, h), T.stone);
  k.faces([[[x, y, h], [x, y + w, h], [x - 0.35, y + w, h + 0.6], [x - 0.35, y, h + 0.6]], [[x - 0.35, y, h + 0.6], [x - 0.35, y + w, h + 0.6], [x - d + 0.35, y + w, h + 0.6], [x - d + 0.35, y, h + 0.6]], [[x - d, y + w, h], [x - d, y, h], [x - d + 0.35, y, h + 0.6], [x - d + 0.35, y + w, h + 0.6]], [[x - d, y, h], [x, y, h], [x - 0.35, y, h + 0.6], [x - d + 0.35, y, h + 0.6]], [[x, y + w, h], [x - d, y + w, h], [x - d + 0.35, y + w, h + 0.6], [x - 0.35, y + w, h + 0.6]]], T.dark);
  k.put(new THREE.BoxGeometry(0.3, 0.55, 0.7), new THREE.Matrix4().makeTranslation(x - d / 2, y + w, h + 0.75), T.brick);
}
function terrace(x, y) {
  const k = new Kit(4.4);
  house(k, x, y - 4.2, 2, 3.3, true); house(k, x, y - 2.2, 2, 3.0, false);
  house(k, x, y + 1.9, 2, 3.3, true); house(k, x, y + 3.9, 2, 3.0, true); house(k, x, y + 5.9, 2, 3.4, false);
  // The house in the middle: its front is the robot's work.
  const d = 3; k.wall([x, y + 1.85], [x - d, y + 1.85], 0, 2.44, { tint: T.brick }); k.wall([x - d, y + 1.85], [x - d, y - 0.15], 0, 2.44, { tint: T.brick }); k.wall([x - d, y - 0.15], [x, y - 0.15], 0, 2.44, { tint: T.brick });
  k.slab([[x + 0.12, y - 0.2], [x + 0.12, y + 1.9], [x - d, y + 1.9], [x - d, y - 0.2]], 2.44, 0.1, T.stone);
  return k;
}
/** A clock tower by the harbour, stepped, with a steep pointed top. */
function clock(x, y) {
  const k = new Kit(7.6), W = row(3, 0.2, 1.8, 0.26, 0.5, 1.3), up = [[0.5, 1.2], [1.6, 2.3], [2.7, 3.4], [3.8, 4.4]].flatMap(([a, b]) => row(3, 0.15, 1.35, 0.22, a + 1.5, b + 1.5));
  k.room(x - 1, y - 1, x + 1, y + 1, 0, 1.7, { tint: T.stone, sides: [W, W, W, W] }); k.slab(square(x, y, 1.08), 1.7, 0.08, T.white);
  k.room(x - 0.75, y - 0.75, x + 0.75, y + 0.75, 1.78, 6.0, { tint: T.stone, line: false, sides: [up, up, up, up] });
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) k.put(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 32), new THREE.Matrix4().makeRotationZ(dx ? Math.PI / 2 : 0).setPosition(x + dx * 0.81, y + dy * 0.81, 6.25), T.white);
  k.room(x - 0.75, y - 0.75, x + 0.75, y + 0.75, 6.0, 6.55, { tint: T.stone, line: false }); k.slab(square(x, y, 0.86), 6.55, 0.09, T.white);
  k.hip(x, y, 1.08, 6.64, 1.5, T.copper);
  return k;
}

const HALF = 4.6;
/** Everything that gets built, by stop. */
export const buildings = [
  { stop: 0, kit: () => royce(-60.5, -10.0) }, { stop: 0, kit: () => powell(-53.4, -18.2), wait: 0.16 },
  { stop: 1, kit: () => hall(53.7, 14.5, 9.6, 6.2) },
  { stop: 2, kit: () => geisel(-53.02 - HALF, -38.4, HALF) },
  { stop: 3, kit: () => terrace(72.98, 19.4) }, { stop: 3, kit: () => clock(69.6, 28.6), wait: 0.1 },
];

const LOW = 2.44;
/** The walls the robot builds with its own arm: from, to, thickness, height, and the finish. The front is the left side. */
export const walls = [
  { stop: 0, from: [-62.65 - 1.5, -9.95], to: [-62.65 - 1.5 - 3.7, -9.95], t: 0.09, h: LOW, tint: TINT.stone },
  { stop: 1, from: [57.45, 14.5], to: [53.75, 14.5], t: 0.09, h: 3.66, tint: TINT.white },
  { stop: 2, from: [-53.02, -40.3], to: [-53.02, -36.5], t: 0.09, h: 1.22, tint: TINT.concrete },
  { stop: 3, from: [72.98, 19.3], to: [72.98, 21.2], t: 0.09, h: LOW, tint: TINT.brick },
];
for (const w of walls) { w.sides = [w.stop < 2 ? 1 : -1]; w.doors = []; w.windows = []; }

export const trees = {
  // Tall, bare trunks and loose grey-green crowns.
  gum: [[-61, -30.6], [-63.5, -31.8], [-65.4, -34.4], [-66.6, -37], [-65.8, -40.4], [-66.9, -43.2], [-63.4, -45.6], [-60, -46.2], [-56.6, -46.8], [-50, -31.5], [-48.6, -34.6], [-48.8, -42.6], [-57.6, -30.4], [-68.4, -35.6], [-64.2, -47.6], [-68, -40.2]],
  round: [[-66.5, -14], [-63, -14.6], [-59.6, -14.2], [-56.4, -14.6], [-67.5, -17.5], [-64, -19.5], [-60.2, -18.4], [-47.6, -14], [-46.6, -18], [-70.4, -8.6], [-71, -14.6], [66.6, 17], [67.4, 20], [70.8, 12.6], [52, 10.6], [57, 9.8], [62.6, 9.6], [48.4, 17.6], [47.6, 11], [68.6, 24.4], [76.4, 25.8], [76.2, 13.6]],
  palm: [[-68.6, -12.8], [-65.4, -12.7], [-55, -12.8], [-51.4, -12.7], [-48.6, -8.6], [-72.4, -11.8]],
};

/** Loose things to push, beside the stops: half sizes in metres, mass in kilograms. */
export const props = [
  ...[[-60.2, -11.9, 0.2], [-59.7, -12.3, 0.9], [-68.6, -12.1, 0.4], [60.6, 12.4, 0.15], [61.2, 12.1, 0.8], [-50.9, -41.2, 0.5], [-50.6, -35.2, 0.1], [75.2, 22.4, 0.3], [75.1, 16.6, 1.1]]
    .map(([x, y, yaw], i) => ({ kind: 'box', x, y, z: 0.17 + i % 2 * 0.03, yaw, size: [0.2 + i % 2 * 0.05, 0.17 + i % 3 * 0.03, 0.17 + i % 2 * 0.03], mass: 3 })),
  ...[[-62.6, -12.3], [58.4, 12.1], [-50.8, -36.6], [75.3, 20.4]].map(([x, y]) => ({ kind: 'bucket', x, y, z: 0.15, yaw: 0, size: [0.13, 0.15], mass: 2 })),
];
