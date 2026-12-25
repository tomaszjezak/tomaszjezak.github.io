// The three places, built from the kit. Simplified from the general shape of the real buildings; about one to seven.
import * as THREE from 'three';
import { Kit, TINT } from './kit.js';
import { outline } from './world.js';
import { works } from './boston.js';

const T = TINT, row = (n, from, to, w, z0, z1, arch) => Array.from({ length: n }, (_, i) => ({ s: from + (to - from) * (i + 0.5) / n, w, z0, z1, arch }));
const square = (cx, cy, h, cut = 0) => cut ? [[-h, -h + cut], [-h + cut, -h], [h - cut, -h], [h, -h + cut], [h, h - cut], [h - cut, h], [-h + cut, h], [-h, h - cut]].map(([x, y]) => [cx + x, cy + y]) : [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [cx + x, cy + y]);

/** Royce Hall: a gabled front between two unequal-looking towers, arcades, long tiled wings. Its front faces south, at y. */
function royce(x, y) {
  const k = new Kit(5.6), w = 2.15, d = 3.4, tower = 1.5, more = { tint: T.sand, thick: 0.24, trim: T.stone };
  // Middle: three portals, a row of arches, a round window under the gable.
  k.wall([x - w, y], [x + w, y], 0, 3.3, { ...more, holes: [...row(3, 0.35, 2 * w - 0.35, 0.78, 0, 1.25, true), ...row(3, 0.35, 2 * w - 0.35, 0.84, 1.62, 2.98, true)] });
  for (const i of [0, 1, 2, 3]) { const px = x - w + 0.35 + (2 * w - 0.7) * i / 3; k.pillar(px, y - 0.1, 0, 1.38, 0.06, T.stone); k.pillar(px, y - 0.1, 1.5, 3.05, 0.05, T.stone); }
  k.wall([x + w, y + d], [x - w, y + d], 0, 3.3, { ...more, holes: row(6, 0.3, 2 * w - 0.3, 0.4, 0.8, 2.3, true) });
  k.gable(x - w, y, x + w, y + d, 3.3, 0.95, T.roof, 'y', 0.06, T.sand);
  k.teeth([x - w, y - 0.05], [x + w, y - 0.05], 3.2, 0.1, T.stone); k.rake(x - w - 0.06, x + w + 0.06, y - 0.09, 3.3, 0.95, T.stone);
  k.rose(x, y - 0.075, 3.66, 0.26, T.stone);
  for (const [z, h] of [[1.42, 0.09], [3.12, 0.06]]) k.put(new THREE.BoxGeometry(2 * w, 0.12, h), new THREE.Matrix4().makeTranslation(x, y - 0.08, z), T.stone);
  k.put(new THREE.BoxGeometry(2 * w, 0.5, 0.06), new THREE.Matrix4().makeTranslation(x, y - 0.25, 0.03), T.stone);
  for (const s of [-1, 1]) {
    const a = x + s * (w + tower / 2), h = tower / 2, H = 5.0;
    const side = [...row(1, 0, tower, 0.42, 0.5, 1.5, true), ...row(2, 0.25, tower - 0.25, 0.2, 2.1, 2.9, true), ...row(3, 0.2, tower - 0.2, 0.27, 3.75, 4.6, true)];
    k.room(a - h, y - 0.18, a + h, y - 0.18 + tower, 0, H, { ...more, sides: [side, side, side, side] });
    for (const [dx, dy] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) for (const [z0, z1] of [[0, 1.76], [1.84, 3.36], [3.44, 4.7]]) k.put(new THREE.BoxGeometry(0.2, 0.2, z1 - z0), new THREE.Matrix4().makeTranslation(a + dx * (h - 0.03), y - 0.18 + dy * tower + (dy ? -1 : 1) * 0.03, (z0 + z1) / 2), T.sand); // corner piers
    for (const [p, q] of [[[a - h, y - 0.23], [a + h, y - 0.23]], [[a - h, y + tower - 0.13], [a + h, y + tower - 0.13]]]) k.teeth(p, q, 4.72, 0.1, T.stone);
    for (const px of [a - h - 0.05, a + h + 0.05]) k.teeth([px, y - 0.18], [px, y - 0.18 + tower], 4.72, 0.1, T.stone);
    for (const [z, o, t] of [[0.11, 0.17, 0.22], [1.8, 0.15, 0.06], [3.4, 0.15, 0.06], [4.84, 0.24, 0.1]]) k.put(new THREE.BoxGeometry(tower + o, tower + o, t), new THREE.Matrix4().makeTranslation(a, y - 0.18 + h, z), T.stone);
    k.hip(a, y - 0.18 + h, h * 1.52, H, 0.62, T.roof);
    // Wings.
    const x0 = s < 0 ? x - w - tower - 3.7 : x + w + tower, x1 = x0 + 3.7, base = y + 0.05;
    k.wall([x1, base + 2.4], [x0, base + 2.4], 0, 2.44, { ...more, holes: row(5, 0.2, 3.5, 0.4, 0.7, 1.9, true) });
    k.wall(s < 0 ? [x0, base + 2.4] : [x1, base], s < 0 ? [x0, base] : [x1, base + 2.4], 0, 2.44, { ...more, holes: row(3, 0.2, 2.2, 0.4, 0.7, 1.9, true) });
    if (s > 0) { // the right wing gets its arches once the robot has closed the wall behind them
      k.late = true; const f = base - 0.12, q = [x0 + 0.02, x0 + 3.68]; k.wall([q[0], f], [q[1], f], 0, 2.44, { ...more, thick: 0.13, steel: false, line: false, holes: [...row(5, 0.1, 3.56, 0.52, 0, 1.15, true), ...row(5, 0.1, 3.56, 0.36, 1.48, 2.22, true)] });
      k.put(new THREE.BoxGeometry(3.66, 0.1, 0.05), new THREE.Matrix4().makeTranslation((q[0] + q[1]) / 2, f - 0.06, 1.34), T.stone); for (let i = 0; i <= 5; i++) k.pillar(q[0] + 0.1 + 3.46 * i / 5, f - 0.08, 0, 1.0, 0.045, T.stone); k.teeth([q[0], f - 0.06], [q[1], f - 0.06], 2.38, 0.1, T.stone); k.late = false;
    }
    if (s < 0) k.wall([x0, base], [x1, base], 0, 2.44, { ...more, holes: [...row(5, 0.15, 3.55, 0.52, 0, 1.15, true), ...row(5, 0.15, 3.55, 0.34, 1.5, 2.2, true)] });
    if (s < 0) { k.put(new THREE.BoxGeometry(3.7, 0.1, 0.05), new THREE.Matrix4().makeTranslation((x0 + x1) / 2, base - 0.07, 1.36), T.stone); for (let i = 0; i <= 5; i++) k.pillar(x0 + 0.15 + 3.4 * i / 5, base - 0.09, 0, 1.0, 0.045, T.stone); k.teeth([x0, base - 0.05], [x1, base - 0.05], 2.38, 0.1, T.stone); }
    k.gable(x0, base, x1, base + 2.4, 2.46, 0.6, T.roof, 'x', 0.12, T.sand);
  }
  return k;
}

/** Powell Library: an arched portal, low wings and the eight-sided tower with its dome. Its front faces north, at y. */
function powell(x, y) {
  const k = new Kit(4.6), w = 1.5, d = 3, more = { tint: T.sand, thick: 0.2, trim: T.stone };
  k.room(x - w, y - d, x + w, y, 0, 2.7, { ...more, sides: [row(4, 0.2, 2.8, 0.36, 0.7, 1.9, true), [], [{ s: w, w: 1.15, z0: 0, z1: 1.75, arch: true }, ...row(5, 0.2, 2.8, 0.26, 2.02, 2.45, true)], []] });
  k.teeth([x - w, y + 0.05], [x + w, y + 0.05], 2.62, 0.1, T.stone); k.teeth([x - w, y - d - 0.05], [x + w, y - d - 0.05], 2.62, 0.1, T.stone); for (const px of [x - w - 0.05, x + w + 0.05]) k.teeth([px, y - d], [px, y], 2.62, 0.1, T.stone);
  k.slab([[x - w - 0.08, y - d - 0.08], [x + w + 0.08, y - d - 0.08], [x + w + 0.08, y + 0.08], [x - w - 0.08, y + 0.08]], 2.7, 0.08, T.stone);
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? x - w - 3 : x + w, x1 = x0 + 3;
    k.room(x0, y - d + 0.4, x1, y - 0.3, 0, 1.75, { ...more, skip: [s < 0 ? 1 : 3], sides: [row(5, 0.1, 2.9, 0.32, 0.4, 1.35, true), row(3, 0.2, 2.1, 0.32, 0.4, 1.35, true), row(5, 0.1, 2.9, 0.32, 0.4, 1.35, true), row(3, 0.2, 2.1, 0.32, 0.4, 1.35, true)] });
    k.gable(x0, y - d + 0.4, x1, y - 0.3, 1.77, 0.5, T.roof, 'x', 0.12, T.sand);
    for (const py of [y - d + 0.35, y - 0.25]) k.teeth([x0, py], [x1, py], 1.68, 0.09, T.stone);
  }
  // Tower: eight sides, an arch in each, then the dome and its lantern.
  const c = [x, y - 1.5], r = 1.12, at = i => [c[0] + r * Math.cos((i + 0.5) * Math.PI / 4), c[1] + r * Math.sin((i + 0.5) * Math.PI / 4)], side = 2 * r * Math.sin(Math.PI / 8);
  for (let i = 0; i < 8; i++) k.wall(at(i), at(i + 1), 2.78, 3.75, { tint: T.sand, thick: 0.12, trim: T.stone, line: false, holes: [{ s: side / 2, w: 0.4, z0: 2.98, z1: 3.55, arch: true }] });
  k.put(new THREE.CylinderGeometry(r + 0.1, r + 0.1, 0.08, 8), new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeRotationZ(0)).setPosition(c[0], c[1], 3.79), T.stone);
  k.put(new THREE.SphereGeometry(r * 0.98, 32, 10, 0, 2 * Math.PI, 0, Math.PI / 2), new THREE.Matrix4().makeRotationX(Math.PI / 2).multiply(new THREE.Matrix4().makeScale(1, 0.62, 1)).setPosition(c[0], c[1], 3.83), T.roof);
  k.put(new THREE.CylinderGeometry(0.13, 0.16, 0.26, 12), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(c[0], c[1], 4.6), T.stone);
  return k;
}

/** Geisel Library: glass floors that widen to the middle and narrow again, held up by bent concrete piers. The rest of the
 *  library lies half underground: a low terrace with light wells, planting, stairs, and an entrance the robot builds. */
function geisel(x, y, half) {
  const k = new Kit(5.6, 1), P = 0.42, T1 = T.concrete, rectangle = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; k.glow = 0.5; // the pale terrace in the sun lights the floors above it
  // Terrace, with wells cut into it, glass round their edges and green inside.
  const wells = [[-3.75, -3.7, -1.6, -2.75], [1.3, -3.7, 3.6, -2.75], [-3.75, 2.75, -1.2, 3.7], [1.7, 2.75, 3.6, 3.7], [-3.8, -1.5, -2.95, 1.5]].map(w => [x + w[0], y + w[1], x + w[2], y + w[3]]);
  k.room(x - half, y - half, x + half, y + half, 0, P, { tint: T1, sides: [[1.4, 3.1, 5.6, 7.3].map(s => ({ s, w: 1.3, z0: 0.1, z1: 0.34 })), [], [1.4, 3.1, 5.6, 7.3].map(s => ({ s, w: 1.3, z0: 0.1, z1: 0.34 })), []] });
  k.slab(square(x, y, half + 0.05), P, 0.07, T1, wells.map(w => rectangle(...w)));
  for (const [x0, y0, x1, y1] of wells) {
    k.put(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.12), new THREE.Matrix4().makeTranslation((x0 + x1) / 2, (y0 + y1) / 2, 0.16), T.leaf);
    for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); k.put(new THREE.BoxGeometry(b[0] === a[0] ? 0.015 : l, b[0] === a[0] ? l : 0.015, 0.15), new THREE.Matrix4().makeTranslation((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, P + 0.15), null, { into: k.glass }); }
  }
  // Broad stairs down to the road on both sides of the entrance, and to the south.
  for (const [cx, cy, w, along] of [[half, -3.25, 1.7, true], [half, 3.25, 1.7, true], [0, -half, 2.6, false]]) for (let i = 0; i < 4; i++) { const d = 0.22 * (4 - i), h = (P + 0.07) * (i + 1) / 5; k.put(new THREE.BoxGeometry(along ? d : w, along ? w : d, h), new THREE.Matrix4().makeTranslation(x + cx + (along ? d / 2 : 0), y + cy - (along ? 0 : d / 2), h / 2), T1); }
  // Entrance: glass sides, a thin roof; its front is the robot's work.
  const e = x + half, f = e + 1.48;
  for (const s of [-1, 1]) k.wall([s < 0 ? e : f, y + s * 1.9], [s < 0 ? f : e, y + s * 1.9], 0, 1.22, { tint: T1, thick: 0.07, holes: [{ s: 0.74, w: 1.24, z0: 0.08, z1: 1.1 }] });
  k.slab(rectangle(e - 0.1, y - 2.02, f + 0.07, y + 2.02), 1.22, 0.07, T1, [rectangle(e + 0.3, y - 1.5, e + 0.95, y + 1.5)]);
  k.put(new THREE.BoxGeometry(0.65, 3, 0.03), new THREE.Matrix4().makeTranslation(e + 0.625, y, 1.27), null, { into: k.glass });
  // Core and floors: half width and underside; the widest floor lies in the middle.
  k.room(x - 0.9, y - 0.9, x + 0.9, y + 0.9, P + 0.07, 1.8, { tint: T1, line: false });
  const up = 0.66, floors = [2.05, 3.1, 4.0, 3.2, 2.2].map((h, i) => [h, 1.72 + i * up]), plate = 0.12;
  floors.forEach(([h, z], i) => {
    const cut = h * 0.25, edge = square(x, y, h + 0.14, cut), wall = square(x, y, h - 0.2, cut);
    k.slab(edge, z, plate, T1);
    for (let j = 0; j < 8; j++) {
      const a = wall[j], b = wall[(j + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(l / 0.36));
      k.wall(a, b, z + plate, z + up, { tint: T.metal, thick: 0.04, line: false, holes: row(n, 0.01, l - 0.01, l / n - 0.035, z + plate + 0.02, z + up - 0.02) });
    }
    if (i === floors.length - 1) k.slab(edge, z + up, plate, T1);
  });
  const roof = floors[4][1] + up + plate; k.room(x - 0.8, y - 0.8, x + 0.8, y + 0.8, roof, roof + 0.3, { tint: T1, line: false }); k.slab(square(x, y, 0.86), roof + 0.3, 0.05, T1);
  // Piers: four on each side, a short upright foot, then bent outwards up to the widest floor.
  const pier = (dx, dy, t) => {
    const w = 0.13, out = [1.5, 1.6, 3.88], zs = [P + 0.07, 1.0, floors[2][1]], q = (o, z, s, u) => { const c = o + s * (z === zs[2] ? 0.36 : 0.17); return [x + dx * c + (dy ? t : 0) + (dy ? u * w : 0), y + dy * c + (dx ? t : 0) + (dx ? u * w : 0), z]; };
    for (let i = 0; i < 2; i++) {
      const [a, b] = [[out[i], zs[i]], [out[i + 1], zs[i + 1]]], A = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => q(...a, s, u)), B = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => q(...b, s, u)), turn = dx + dy > 0 !== !!dy;
      k.faces([0, 1, 2, 3].map(j => { const g = [A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j]]; return turn ? g : g.reverse(); }), T1, 0.08 + 0.2 * i);
      const m = v => [0, 1, 2].map(c => v.reduce((n, p) => n + p[c], 0) / 4); k.bar(m(A), m(B), 0.05, 0.05);
    }
  };
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const t of [-1.6, -0.55, 0.55, 1.6]) pier(dx, dy, t);
  // Plan of the widest floor, dashed on the sheet.
  const wide = square(x, y, 4.14, 1); wide.forEach((a, i) => { const b = wide[(i + 1) % 8], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.4); for (let j = 0; j < n; j++) k.ink.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[0] + (b[0] - a[0]) * (j + 0.6) / n, a[1] + (b[1] - a[1]) * (j + 0.6) / n, 0.012]); });
  return k;
}

const LATE = 2.1, LAST = 1.15; // comes when the robot has finished the wall behind it
/** Fits things on a wall the robot has built: `at` turns a place along it, out from it and up into the world. */
function fittings(k, at, turned) {
  const box = (s, o, z, w, d, h, tint) => k.put(new THREE.BoxGeometry(turned ? d : w, turned ? w : d, h), new THREE.Matrix4().makeTranslation(...at(s, o, z)), tint, { order: LATE });
  const pane = (s, z0, w, h) => k.put(new THREE.PlaneGeometry(w, h), new THREE.Matrix4().makeBasis(new THREE.Vector3(turned ? 0 : 1, turned ? 1 : 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(turned ? 1 : 0, turned ? 0 : -1, 0)).setPosition(...at(s, 0.012, z0 + h / 2)), null, { into: k.glass, order: LAST, map: (x, y) => turned ? y : x, pane: [at(s, 0, 0)[turned ? 1 : 0] - w / 2, z0, w, h] });
  /** A frame that stands out from the wall, so that the pane lies in its shadow. */
  const frame = (s, z0, w, h, t, d, tint, sill = true) => { for (const e of [-1, 1]) box(s + e * (w + t) / 2, d / 2, z0 + h / 2, t, d, h, tint); box(s, d / 2, z0 + h + t / 2, w + 2 * t, d, t, tint); if (sill) box(s, d * 0.7, z0 - t / 2, w + 2.6 * t, d * 1.4, t, tint); };
  return { box, pane, frame };
}

/** A fulfilment hall, cut open to the south: a tall front wall for the robot, steel frames, shelves inside. */
function hall(x, y, w, d, front) {
  const k = new Kit(4.2, 1), H = 3.66;
  k.wall([x + w, y], [x + w, y + d], 0, H, { trim: T.steel, sill: false, holes: row(3, 0.4, d - 0.4, 1.0, 2.35, 3.05) });
  k.wall([x + w, y + d], [x, y + d], 0, H, { holes: row(4, 0.5, w - 0.5, 1.6, 2.35, 3.05) });
  k.wall([x, y + d], [x, y], 0, H, { holes: [{ s: d - 1.6, w: 1.5, z0: 0, z1: 1.8 }] });
  for (let i = 0; i <= 5; i++) { // frames across the hall stay open, so one sees in
    const fx = x + 0.1 + (w - 0.2) * i / 5;
    for (const fy of [y + 0.06, y + d - 0.12]) k.bar([fx, fy, 0], [fx, fy, H + 0.05], 0.1, 0.1);
  }
  k.slab([[x + 0.05, y - 0.02], [x + w - 0.05, y - 0.02], [x + w - 0.05, y + d - 0.05], [x + 0.05, y + d - 0.05]], 0, 0.024, T.white);
  for (const [px, py, sx, sy] of [[x + w * 0.5, y + 2.24, w - 2, 0.05], [x + w * 0.5, y + 5.42, w - 2, 0.05], [x + 1.0, y + 3.83, 0.05, 3.2], [x + w - 1.05, y + 3.83, 0.05, 3.2]]) k.put(new THREE.BoxGeometry(sx, sy, 0.004), new THREE.Matrix4().makeTranslation(px, py, 0.027), T.yellow, { order: 0.3 });
  // Parapet, a dark band below it, girders under the open sky, roller doors with their bumpers to the west.
  for (const [cx, cy, sx, sy] of [[x + w, y + d / 2, 0.18, d + 0.18], [x + w / 2, y + d, w + 0.18, 0.18], [x, y + d / 2, 0.18, d + 0.18]]) { k.put(new THREE.BoxGeometry(sx, sy, 0.06), new THREE.Matrix4().makeTranslation(cx, cy, H + 0.03), T.steel); k.put(new THREE.BoxGeometry(sx - 0.05, sy - 0.05, 0.22), new THREE.Matrix4().makeTranslation(cx, cy, H - 0.3), T.navy); }
  for (let i = 0; i <= 5; i++) { const fx = x + 0.1 + (w - 0.2) * i / 5; for (const fy of [y + 0.06, y + d - 0.12]) k.put(new THREE.BoxGeometry(0.09, 0.09, H), new THREE.Matrix4().makeTranslation(fx, fy, H / 2), T.steel);
    k.put(new THREE.BoxGeometry(0.07, d - 0.1, 0.035), new THREE.Matrix4().makeTranslation(fx, y + d / 2, H + 0.02), T.steel); k.put(new THREE.BoxGeometry(0.05, d - 0.1, 0.03), new THREE.Matrix4().makeTranslation(fx, y + d / 2, H - 0.26), T.steel);
    for (let j = 0; j < 16; j++) k.put(new THREE.BoxGeometry(0.025, 0.46, 0.025), new THREE.Matrix4().makeRotationX(j % 2 ? 0.62 : -0.62).setPosition(fx, y + 0.3 + (d - 0.6) * (j + 0.5) / 16, H - 0.12), T.steel); }
  k.put(new THREE.BoxGeometry(0.03, 1.5, 1.8), new THREE.Matrix4().makeTranslation(x - 0.02, y + 1.6, 0.9), T.steel); for (const s of [-1, 1]) k.put(new THREE.BoxGeometry(0.1, 0.1, 1.9), new THREE.Matrix4().makeTranslation(x - 0.08, y + 1.6 + s * 0.8, 0.95), T.metal);
  // On the wall the robot built: panel joints, the band and the cap of the others, a dock with its rubber seal and bumpers, a door.
  { const { box, pane, frame } = fittings(k, (s, o, z) => [s, y - 0.058 - o, z]); for (const s of [60.78, 62.02]) box(s, 0.001, 1.65, 0.022, 0.004, 3.3, T.metal); box(61.4, 0.001, 2.62, 3.7, 0.004, 0.022, T.metal); box(61.4, 0.012, H - 0.3, 3.7, 0.024, 0.22, T.navy); box(61.4, 0.03, H + 0.03, 3.74, 0.2, 0.06, T.steel);
    frame(60.2, 0.34, 0.86, 1.2, 0.13, 0.09, T.rubber, false); for (let i = 0; i < 6; i++) box(60.2, 0.008, 0.44 + i * 0.2, 0.86, 0.016 + 0.004 * (i % 2), 0.19, T.steel); box(60.2, 0.09, 0.29, 0.9, 0.18, 0.1, T.steel); for (const e of [-1, 1]) box(60.2 + e * 0.36, 0.13, 0.27, 0.12, 0.09, 0.2, T.rubber); box(60.2, 0.17, 1.78, 1.24, 0.34, 0.04, T.navy);
    frame(62.62, 0.02, 0.4, 0.92, 0.045, 0.03, T.metal, false); box(62.62, 0.008, 0.48, 0.4, 0.014, 0.92, T.navy); box(62.77, 0.03, 0.46, 0.02, 0.03, 0.09, T.steel); pane(62.62, 0.6, 0.2, 0.24); box(62.62, 0.12, 1.06, 0.6, 0.24, 0.03, T.steel); box(62.62, 0.05, 1.2, 0.12, 0.08, 0.05, T.metal); for (const s of [59.72, 60.68]) box(s, 0.32, 0.17, 0.05, 0.05, 0.34, T.yellow); }
  k.front = front;
  return k;
}

/** One brick town house with a rounded bay, tall windows and a slate roof. Its front faces east, at x. */
function house(k, x, y, w, h, bay) {
  const d = 3, sides = row(2, 0.15, w - 0.15, 0.42, 0.55, 1.15).concat(row(2, 0.15, w - 0.15, 0.42, 1.55, 2.2), h > 3 ? row(2, 0.15, w - 0.15, 0.42, 2.55, 3.05) : []);
  k.wall([x, y], [x, y + w], 0, h, { tint: T.brick, thick: 0.18, trim: T.stone, holes: bay ? [] : sides }); k.put(new THREE.BoxGeometry(0.1, w, 0.34), new THREE.Matrix4().makeTranslation(x + 0.06, y + w / 2, 0.17), T.stone);
  k.teeth([x + 0.08, y], [x + 0.08, y + w], h - 0.1, 0.1, T.stone);
  k.wall([x, y + w], [x - d, y + w], 0, h, { tint: T.brick }); k.wall([x - d, y + w], [x - d, y], 0, h, { tint: T.brick, trim: T.stone, holes: sides }); k.wall([x - d, y], [x, y], 0, h, { tint: T.brick });
  if (bay) {
    const c = y + w / 2, r = w * 0.36, p = i => [x + 0.02 + Math.cos(-Math.PI / 2 + i * Math.PI / 5) * r * 0.75, c + Math.sin(-Math.PI / 2 + i * Math.PI / 5) * r];
    for (let i = 0; i < 5; i++) { const a = p(i), b = p(i + 1), l = Math.hypot(a[0] - b[0], a[1] - b[1]); k.wall(a, b, 0, h - 0.25, { tint: T.brick, thick: 0.12, trim: T.stone, holes: [[0.5, 1.15], [1.5, 2.2], ...(h > 3 ? [[2.5, 3.0]] : [])].map(([z0, z1]) => ({ s: l / 2, w: l * 0.6, z0, z1 })) }); }
    k.slab([0, 1, 2, 3, 4, 5].map(p), h - 0.25, 0.06, T.stone);
  }
  k.put(new THREE.BoxGeometry(0.18, w + 0.04, 0.12), new THREE.Matrix4().makeTranslation(x + 0.05, y + w / 2, h), T.stone);
  k.faces([[[x, y, h], [x, y + w, h], [x - 0.35, y + w, h + 0.6], [x - 0.35, y, h + 0.6]], [[x - 0.35, y, h + 0.6], [x - 0.35, y + w, h + 0.6], [x - d + 0.35, y + w, h + 0.6], [x - d + 0.35, y, h + 0.6]], [[x - d, y + w, h], [x - d, y, h], [x - d + 0.35, y, h + 0.6], [x - d + 0.35, y + w, h + 0.6]], [[x - d, y, h], [x, y, h], [x - 0.35, y, h + 0.6], [x - d + 0.35, y, h + 0.6]], [[x, y + w, h], [x - d, y + w, h], [x - d + 0.35, y + w, h + 0.6], [x - 0.35, y + w, h + 0.6]]], T.dark);
  k.put(new THREE.BoxGeometry(0.3, 0.55, 0.7), new THREE.Matrix4().makeTranslation(x - d / 2, y + w, h + 0.75), T.brick); k.put(new THREE.BoxGeometry(0.36, 0.61, 0.06), new THREE.Matrix4().makeTranslation(x - d / 2, y + w, h + 1.1), T.stone);
  for (const p of [-0.16, 0, 0.16]) k.put(new THREE.CylinderGeometry(0.045, 0.055, 0.16, 9), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x - d / 2, y + w + p, h + 1.2), T.roof);
  if (h > 3) for (const p of bay ? [0.3] : [0.27, 0.73]) { const wy = y + w * (bay ? 0.5 : p); k.put(new THREE.BoxGeometry(0.34, 0.42, 0.4), new THREE.Matrix4().makeTranslation(x - 0.2, wy, h + 0.28), T.stone); k.put(new THREE.PlaneGeometry(0.3, 0.3), new THREE.Matrix4().makeRotationY(Math.PI / 2).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)).setPosition(x - 0.02, wy, h + 0.28), null, { into: k.glass, map: (a, b) => b, pane: [wy - 0.15, h + 0.13, 0.3, 0.3] }); k.put(new THREE.BoxGeometry(0.4, 0.5, 0.05), new THREE.Matrix4().makeTranslation(x - 0.18, wy, h + 0.5), T.dark); } // dormers
}
function terrace(x, y) {
  const k = new Kit(4.4);
  house(k, x, y - 4.2, 2, 3.3, true); house(k, x, y - 2.2, 2, 3.0, false);
  house(k, x, y + 1.9, 2, 3.3, true); house(k, x, y + 3.9, 2, 3.0, true); house(k, x, y + 5.9, 2, 3.4, false);
  // The house in the middle: its front is the robot's work.
  const d = 3; k.wall([x, y + 1.85], [x - d, y + 1.85], 0, 2.44, { tint: T.brick }); k.wall([x - d, y + 1.85], [x - d, y - 0.15], 0, 2.44, { tint: T.brick }); k.wall([x - d, y - 0.15], [x, y - 0.15], 0, 2.44, { tint: T.brick });
  k.slab([[x + 0.12, y - 0.2], [x + 0.12, y + 1.9], [x - d, y + 1.9], [x - d, y - 0.2]], 2.44, 0.1, T.stone);
  k.teeth([x + 0.1, y - 0.2], [x + 0.1, y + 1.9], 2.36, 0.1, T.stone); k.put(new THREE.BoxGeometry(0.12, 2.04, 0.24), new THREE.Matrix4().makeTranslation(x + 0.04, y + 0.85, 2.64), T.brick); k.put(new THREE.BoxGeometry(0.18, 2.1, 0.05), new THREE.Matrix4().makeTranslation(x + 0.04, y + 0.85, 2.78), T.stone);
  // Door and windows in the front the robot built.
  { const { box, pane, frame } = fittings(k, (s, o, z) => [x + 0.0585 + o, y + s, z], true); for (const [s, z, w, h] of [[1.32, 0.62, 0.44, 0.66], [0.38, 1.56, 0.4, 0.6], [1.32, 1.56, 0.4, 0.6]]) { pane(s, z, w, h); frame(s, z, w, h, 0.06, 0.05, T.stone); }
    frame(0.38, 0.12, 0.42, 0.9, 0.07, 0.07, T.stone, false); box(0.38, 0.012, 0.5, 0.42, 0.024, 0.76, T.door); pane(0.38, 0.88, 0.42, 0.14); for (const [e, z] of [[-1, 0.33], [1, 0.33], [-1, 0.66], [1, 0.66]]) box(0.38 + e * 0.095, 0.028, z, 0.13, 0.012, 0.24, T.door); box(0.38, 0.1, 0.05, 0.62, 0.2, 0.1, T.stone); box(0.38, 0.05, 0.09, 0.5, 0.1, 0.06, T.stone); box(0.85, 0.012, 0.13, 2.02, 0.024, 0.26, T.stone); }
  return k;
}
/** A clock tower by the harbour, stepped, with a steep pointed top. */
function clock(x, y) {
  const k = new Kit(7.6, 1), W = row(3, 0.2, 1.8, 0.26, 0.5, 1.3), up = [[0.5, 1.2], [1.6, 2.3], [2.7, 3.4], [3.8, 4.4]].flatMap(([a, b]) => row(3, 0.15, 1.35, 0.22, a + 1.5, b + 1.5));
  k.room(x - 1, y - 1, x + 1, y + 1, 0, 1.7, { tint: T.stone, thick: 0.18, trim: T.stone, sides: [W, W, W, W] }); k.slab(square(x, y, 1.08), 1.7, 0.08, T.white);
  k.room(x - 0.75, y - 0.75, x + 0.75, y + 0.75, 1.78, 6.0, { tint: T.stone, thick: 0.16, trim: T.stone, line: false, sides: [up, up, up, up] });
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.put(new THREE.BoxGeometry(0.2, 0.2, 4.2), new THREE.Matrix4().makeTranslation(x + a * 0.74, y + b * 0.74, 3.88), T.stone);
  for (const z of [1.86, 5.62, 6.02]) k.put(new THREE.BoxGeometry(1.76, 1.76, 0.07), new THREE.Matrix4().makeTranslation(x, y, z), T.stone);
  for (const s of [-1, 1]) { k.teeth([x - 0.82, y + s * 0.82], [x + 0.82, y + s * 0.82], 6.48, 0.1, T.stone); k.teeth([x + s * 0.82, y - 0.82], [x + s * 0.82, y + 0.82], 6.48, 0.1, T.stone); }
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = new THREE.Matrix4().makeRotationZ(Math.atan2(dy, dx)), on = (g, t, side, z, spin = 0) => k.put(g, new THREE.Matrix4().makeTranslation(x, y, 6.25).multiply(q).multiply(new THREE.Matrix4().makeTranslation(0.85, side, z)).multiply(new THREE.Matrix4().makeRotationX(spin)), t); on(new THREE.BoxGeometry(0.012, 0.03, 0.25), T.metal, 0.04, 0.1, -0.4); on(new THREE.BoxGeometry(0.012, 0.035, 0.17), T.metal, -0.05, 0.05, 1.0); on(new THREE.TorusGeometry(0.34, 0.03, 6, 32).rotateY(Math.PI / 2), T.steel, 0, 0); for (let i = 0; i < 12; i++) on(new THREE.BoxGeometry(0.012, 0.018, 0.05).translate(0, 0, 0.28), T.metal, 0, 0, i * Math.PI / 6); }
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) k.put(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 32), new THREE.Matrix4().makeRotationZ(dx ? Math.PI / 2 : 0).setPosition(x + dx * 0.81, y + dy * 0.81, 6.25), T.white);
  k.room(x - 0.75, y - 0.75, x + 0.75, y + 0.75, 6.0, 6.55, { tint: T.stone, line: false }); k.slab(square(x, y, 0.86), 6.55, 0.09, T.white);
  k.hip(x, y, 1.08, 6.64, 1.5, T.copper);
  return k;
}

const HALF = 4.3;
/** Everything that gets built, by stop. */
export const buildings = [
  { stop: 3, kit: () => royce(-60.5, -10.0) }, { stop: 3, kit: () => powell(-53.4, -18.2), wait: 0.16, aside: true },
  { stop: 2, kit: () => hall(53.7, 14.5, 9.6, 6.2) },
  { stop: 1, kit: () => geisel(-54.5 - HALF, -38.4, HALF) },
  { stop: 0, kit: () => terrace(72.98, 19.4) }, { stop: 0, kit: () => clock(69.6, 28.6), wait: 0.1 },
  ...works.map(kit => ({ stop: 2, kit, stands: true })), // round the hall, there before the robot comes
];

const LOW = 2.44;
/** The walls the robot builds with its own arm: from, to, thickness, height, and the finish. The front is the left side. */
export const walls = [
  { stop: 3, from: [-53.15, -9.95], to: [-56.85, -9.95], t: 0.09, h: LOW, tint: TINT.sand },
  { stop: 2, from: [63.25, 14.5], to: [59.55, 14.5], t: 0.09, h: 3.66, tint: TINT.white },
  { stop: 1, from: [-53.02, -40.3], to: [-53.02, -36.5], t: 0.09, h: 1.22, tint: TINT.concrete },
  { stop: 0, from: [72.98, 19.3], to: [72.98, 21.2], t: 0.09, h: LOW, tint: TINT.brick },
];
for (const w of walls) { w.sides = [w.stop > 1 ? 1 : -1]; w.doors = []; w.windows = []; }

/** Where trees stand at the places, with their height. Those behind a building close its picture. */
export const trees = {
  gum: [[-60.6, -31.4, 3.6], [-62.8, -32.4, 4.1], [-64.2, -34.2, 3.3], [-64.6, -42.8, 3.9], [-63.4, -45.2, 3.4], [-60.6, -45.8, 4.2], [-57.2, -46.4, 3.2], [-57.4, -30.8, 3.8], [-54.6, -31.4, 3.1], [-65.4, -30.6, 4], [-62, -47.6, 3.7], [-54.6, -45.6, 3.5], [-66.4, -38.6, 3.4], [-59, -29.4, 3.3], [-61.4, -28.8, 3.9], [-50.4, -47.4, 3.6]],
  oak: [[-69.6, -15, 2.1], [-63.6, -20.6, 2.3], [-69.4, -20.4, 2.4], [-46.4, -18, 2.2], [-71, -14.6, 2.0], [-62.6, -3.9, 2.3], [-58.4, -4.2, 2.6], [-55.4, -4.4, 2.2], [-66, -4.6, 2.1], [-59.8, -19.6, 1.9], [-46.2, -8.6, 2.0]],
  fig: [[-66.4, -18.6, 1.8], [-70.4, -8.6, 2.2], [-60.6, -3.2, 2.7], [-53.2, -3.6, 2.3], [-50.2, -6.2, 2.1], [-68.4, -5.8, 2.2], [-48.2, -21, 2.2], [-47.6, -14.4, 1.8], [-64.2, -3.6, 2.2]],
  jacaranda: [],
  // Late autumn in Boston: some still burn, most are bare.
  maple: [[76.4, 25.8, 1.8], [76.2, 13.6, 1.7], [70.8, 12.6, 1.9], [68.2, 11.4, 1.6], [48.6, 11.9, 1.7], [66.9, 13.2, 1.5]],
  bare: [[63.4, 11.9, 1.9], [46.4, 11.8, 2.0], [44.2, 12.2, 1.8], [78.0, 17.6, 1.7], [77.6, 22.4, 1.9], [69.4, 14.0, 2.0], [41.6, 11.6, 2.1], [52.2, 24.0, 1.8], [66.2, 9.6, 1.7]],
  palm: [[-68.6, -13.4, 3.3], [-64.6, -13.4, 3.0], [-50.4, -13.2, 3.2], [-49.4, -8.4, 3.5], [-72.4, -11.8, 3.1], [-70.2, -8.2, 3.6], [-47.8, -7.2, 3.1]],
};
/** Hedges: from, to, height and how close. */
export const beds = [[-67.9, -10.32, -64.3, -10.32, 0.3, 0.14], [-58.1, -18.3, -55.5, -18.3, 0.32, 0.15], [-51.3, -18.3, -48.7, -18.3, 0.32, 0.15], [-64.2, -7.1, -53.1, -7.1, 0.42, 0.22],
  [-63.85, -43.3, -63.85, -33.4, 0.5, 0.24], [-62.9, -43.2, -60.5, -43.2, 0.4, 0.2], [-57.1, -43.2, -53.1, -43.2, 0.4, 0.2], [-62.9, -33.6, -53.1, -33.6, 0.4, 0.2]];

/** What is laid on the ground at each place: the square it is drawn on, then lawns, paving and beds, later ones on top. */
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const soft = 2.6, edge = []; // the walk along Boston's quay: pieces of the shore that belong together
outline.forEach((p, i) => { if (p[0] < 74 || p[1] < 9 || p[1] > 33) return; if (edge.length && edge.at(-1).last === i - 1) { edge.at(-1).push(p); edge.at(-1).last = i; } else edge.push(Object.assign([p], { last: i })); });
export const quay = edge;
export const grounds = [
  { at: [73, 21], half: 15, lay: [['lawn', box(63, 11.2, 80, 31), 0, soft], ['paving', box(72.9, 14.4, 73.62, 28.6)], ['walk', box(74.95, 14.4, 75.75, 28.6)], ['paving', box(68, 27, 71.2, 30.2)], ['paving', box(73.55, 23.7, 74.95, 28.6)], ...edge.map(l => ['walk', l, 2.1])] },
  { at: [-57.5, -38.5], half: 15, lay: [['lawn', box(-65.6, -46.6, -51.8, -30.6), 0, soft], ['paving', box(-64.3, -43.6, -51, -33)], ['walk', [[-58.8, -47.6], [-58.8, -43]], 1.3], ['bed', box(-64.2, -43.5, -63.5, -33.2)], ['bed', box(-63, -43.5, -60.4, -42.95)], ['bed', box(-57.2, -43.5, -53, -42.95)], ['bed', box(-63, -33.9, -53, -33.3)], ['lawn', box(-50.6, -45.4, -48.4, -31.4), 0, soft]] },
  { at: [58.5, 15.5], half: 15.5, lay: [['yard', box(49, 5.4, 63.2, 11.5)], ['yard', box(51.6, 11.3, 53.4, 12.9)], ['yard', box(43.2, 15.2, 53.4, 23)], ['paving', box(52.6, 13.8, 66.6, 21.9)], ['yard', box(63.5, 14.2, 66.5, 21.8)], ['paving', box(53.5, 12.02, 64.4, 12.4)], ['yard', box(52.6, 20.9, 66.4, 23)]] },
  { at: [-60, -13], half: 20, lay: [['lawn', box(-72.4, -24.4, -46.8, -4.6), 0, soft], ['paving', box(-68.6, -10.6, -48.6, -5.6)], ['lawn', box(-68.2, -5.9, -52, -4)], ['bed', box(-68, -10.55, -64.2, -10.1)], ['bed', box(-64.4, -7.3, -52.9, -6.9)], ['paving', box(-72, -13.0, -46, -12.5)], ['paving', box(-73.6, -12.4, -70.9, -10.1)],
    ['walk', [[-72, -17.4], [-46, -17.4]], 0.62], ...[-68, -53.4].map(x => ['paving', [[x, -12.6], [x, -17.4]], 0.42]), ['walk', [[-60.5, -12.6], [-60.5, -17.4]], 0.7], ['paving', [[-68, -12.9], [-53.4, -17.4]], 0.34], ['paving', [[-68, -17.4], [-53.4, -12.9]], 0.34], ['walk', Array.from({ length: 24 }, (_, i) => [-60.7 + 0.75 * Math.cos(i * Math.PI / 12), -15.15 + 0.75 * Math.sin(i * Math.PI / 12)])],
    ['paving', box(-55.2, -18.3, -51.6, -17)], ['bed', box(-58.2, -18.6, -55.4, -18)], ['bed', box(-51.4, -18.6, -48.6, -18)]] },
];

/** Loose things to push, beside the stops: half sizes in metres, mass in kilograms. */
export const props = [
  ...[[-58.6, -11.9, 0.2], [-58.1, -12.3, 0.9], [-51.6, -12.1, 0.4], [57.6, 12.4, 0.15], [57.1, 12.1, 0.8], [-50.9, -41.2, 0.5], [-50.6, -35.2, 0.1], [75.2, 22.4, 0.3], [75.1, 16.6, 1.1]]
    .map(([x, y, yaw], i) => ({ kind: 'box', x, y, z: 0.17 + i % 2 * 0.03, yaw, size: [0.2 + i % 2 * 0.05, 0.17 + i % 3 * 0.03, 0.17 + i % 2 * 0.03], mass: 3 })),
  ...[[-61.6, -12.2], [59, 12.1], [-50.8, -36.6], [75.3, 20.4]].map(([x, y]) => ({ kind: 'bucket', x, y, z: 0.15, yaw: 0, size: [0.13, 0.15], mass: 2 })),
];
