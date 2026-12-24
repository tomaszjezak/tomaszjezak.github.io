// The drawing: one invented house, in metres. Everything on the sheet, every stud and every board comes from this table.
export const BOARD = 1.22, SHEET = 0.0125;
const STUD = 0.038, PITCH = 0.4064, HEAD = 2.1, OUT = 0.14, IN = 0.09, LOW = 2 * BOARD, TALL = 3 * BOARD;

// from, to: wall centre line. door: [centre, width], window: [centre, width, sill], measured from `from`.
// sides: which faces get board; 1 is the left of from -> to. trim: what the crossing walls hide at both ends. Outer walls are finished inside only.
export const walls = [
  { from: [-6.07, -4.2], to: [-1.7, -4.2], t: OUT, h: LOW, sides: [1], trim: [0.14, 0], doors: [], windows: [[2.2, 1.6, 0.9]] },
  { from: [-1.7, -4.2], to: [6.07, -4.2], t: OUT, h: LOW, sides: [1], trim: [0, 0.14], doors: [[4.2, 1.8]], windows: [[6.4, 1.6, 0.6]] },
  { from: [6, -4.13], to: [6, 0.9], t: OUT, h: LOW, sides: [1], doors: [[2.6, 1.8]], windows: [] },
  { from: [6, 0.9], to: [6, 4.13], t: OUT, h: LOW, sides: [1], doors: [], windows: [[1.6, 1.0, 1.1]] },
  { from: [6.07, 4.2], to: [2.745, 4.2], t: OUT, h: LOW, sides: [1], trim: [0.14, 0], doors: [], windows: [[1.7, 1.0, 1.2]] },
  { from: [2.745, 4.2], to: [-1.745, 4.2], t: OUT, h: TALL, sides: [1], doors: [], windows: [] },
  { from: [-1.745, 4.2], to: [-6.07, 4.2], t: OUT, h: LOW, sides: [1], trim: [0, 0.14], doors: [], windows: [[2.1, 1.6, 0.9]] },
  { from: [-6, 4.13], to: [-6, 0], t: OUT, h: LOW, sides: [1], doors: [], windows: [[2.1, 1.4, 0.9]] },
  { from: [-6, 0], to: [-6, -4.13], t: OUT, h: LOW, sides: [1], doors: [], windows: [[2.1, 1.4, 0.9]] },
  { from: [-1.7, -4.13], to: [-1.7, 0], t: IN, h: LOW, sides: [1, -1], doors: [[2.7, 1.6]], windows: [] },
  { from: [-1.7, 0], to: [-1.7, 4.13], t: IN, h: LOW, sides: [1, -1], doors: [[2.0, 1.6]], windows: [] },
  { from: [-5.93, 0], to: [-1.745, 0], t: IN, h: LOW, sides: [1, -1], doors: [], windows: [] },
  { from: [2.7, 0.9], to: [2.7, 4.13], t: IN, h: LOW, sides: [1, -1], doors: [[1.6, 1.6]], windows: [] },
  { from: [2.745, 0.9], to: [5.93, 0.9], t: IN, h: LOW, sides: [1, -1], doors: [], windows: [] },
];

export const rooms = [
  { name: 'BEDROOM', at: [-3.9, 2.4] },
  { name: 'STUDY', at: [-3.9, -2.4] },
  { name: 'LIVING', at: [0.5, 1.7] },
  { name: 'KITCHEN', at: [3.4, -2.3] },
  { name: 'BATH', at: [4.4, 2.9] },
];

export const start = { at: [0.89, 3.27], heading: 0 };

export const run = w => {
  const dx = w.to[0] - w.from[0], dy = w.to[1] - w.from[1], length = Math.hypot(dx, dy);
  const ux = dx / length, uy = dy / length;
  return { length, ux, uy, angle: Math.atan2(uy, ux), at: s => [w.from[0] + ux * s, w.from[1] + uy * s] };
};
const holes = w => [...w.doors.map(([c, d]) => ({ a: c - d / 2, b: c + d / 2, sill: 0 })), ...w.windows.map(([c, d, sill]) => ({ a: c - d / 2, b: c + d / 2, sill }))];

/** Every piece of lumber: centre (x, y, z), place `s` along its wall, half size along, across and up, and the wall's angle. */
export function framing() {
  const pieces = [];
  walls.forEach((w, wall) => {
    const r = run(w), half = STUD / 2, H = w.h, open = holes(w);
    const add = (s, z, hs, hz, stud = false) => { const [x, y] = r.at(s); pieces.push({ wall, s, x, y, z, hs, hd: w.t / 2, hz, angle: r.angle, stud }); };
    const post = (s, z0, z1, stud) => add(s, (z0 + z1) / 2, half, (z1 - z0) / 2, stud);
    const spans = [0];
    for (let s = PITCH * 3; s < r.length - 0.5; s += PITCH * 3) spans.push(s);
    spans.push(r.length);
    for (let i = 0; i + 1 < spans.length; i++) { // plates: one below, not across doors, and two above
      const a = spans[i], b = spans[i + 1];
      let low = [[a, b]];
      for (const h of open) if (!h.sill) low = low.flatMap(([p, q]) => h.b <= p || h.a >= q ? [[p, q]] : [[p, h.a], [h.b, q]].filter(([m, n]) => n - m > 0.02));
      for (const [p, q] of low) add((p + q) / 2, half, (q - p) / 2 - 0.001, half);
      for (const z of [H - 3 * half, H - half]) add((a + b) / 2, z, (b - a) / 2 - 0.001, half);
    }
    const low = STUD, high = H - 2 * STUD, near = s => open.some(h => s > h.a - STUD * 2.6 && s < h.b + STUD * 2.6);
    for (let s = half; s < r.length - PITCH / 3; s += PITCH) if (!near(s)) post(s, low, high, true);
    post(r.length - half, low, high, true);
    for (const h of open) {
      for (const [edge, side] of [[h.a, -1], [h.b, 1]]) { post(edge + side * half, h.sill ? low : 0, HEAD); post(edge + side * half * 3, low, high); }
      const c = (h.a + h.b) / 2, hw = (h.b - h.a) / 2, n = Math.max(1, Math.round((h.b - h.a) / PITCH) - 1);
      add(c, HEAD + 0.095, hw + STUD, 0.095);
      if (h.sill) add(c, h.sill - half, hw, half);
      for (let i = 1; i <= n; i++) { const s = h.a + (h.b - h.a) * i / (n + 1); post(s, HEAD + 0.19, high); if (h.sill) post(s, low, h.sill - STUD); }
    }
  });
  return pieces;
}

/** The work, wall by wall: a panel is up to three board widths of one face, from corner to corner or part of it. */
export function panels() {
  const list = [];
  walls.forEach((w, wall) => {
    const r = run(w), open = holes(w), from = w.trim?.[0] ?? 0, to = r.length - (w.trim?.[1] ?? 0), n = Math.max(1, Math.round((to - from) / BOARD)), wide = (to - from) / n;
    const lots = Math.ceil(n / 3);
    for (const side of w.sides) {
      const nx = -r.uy * side, ny = r.ux * side, out = w.t / 2;
      for (let l = 0, i = 0; l < lots; l++) {
        const count = Math.ceil((n - i) / (lots - l)), sections = [];
        for (let k = 0; k < count; k++, i++) {
          const a = from + i * wide, b = a + wide, [x, y] = r.at((a + b) / 2), boards = [];
          for (let c = 0; c < Math.round(w.h / BOARD); c++) {
            let parts = [[a, b, c * BOARD, (c + 1) * BOARD]];
            for (const h of open) parts = parts.flatMap(([p, q, z0, z1]) => {
              const s0 = Math.max(p, h.a), s1 = Math.min(q, h.b), y0 = Math.max(z0, h.sill), y1 = Math.min(z1, HEAD);
              if (s0 >= s1 || y0 >= y1) return [[p, q, z0, z1]];
              return [[p, s0, z0, z1], [s1, q, z0, z1], [s0, s1, z0, y0], [s0, s1, y1, z1]].filter(([m, o, e, f]) => o - m > 0.004 && f - e > 0.004);
            });
            boards.push(parts);
          }
          sections.push({ a, b, x: x + nx * out, y: y + ny * out, boards });
        }
        list.push({ wall, side, nx, ny, ux: r.ux, uy: r.uy, angle: r.angle, h: w.h, a: sections[0].a, b: sections[count - 1].b, sections, at: s => { const [x, y] = r.at(s); return [x + nx * out, y + ny * out]; } });
      }
    }
  });
  return list;
}

/** Solid parts of the walls as short boxes: what the robot and the loose things can hit. */
export function solids() {
  const boxes = [];
  walls.forEach((w, wall) => {
    const r = run(w);
    let free = [[0, r.length]];
    for (const [c, d] of w.doors) free = free.flatMap(([p, q]) => [[p, Math.min(q, c - d / 2)], [Math.max(p, c + d / 2), q]].filter(([m, n]) => n - m > 0.02));
    for (const [p, q] of free) {
      const n = Math.ceil((q - p) / 0.8), hs = (q - p) / n / 2;
      for (let i = 0; i < n; i++) { const s = p + hs * (2 * i + 1), [x, y] = r.at(s); boxes.push({ wall, s, x, y, hs, hd: w.t / 2, h: w.h, angle: r.angle }); }
    }
  });
  return boxes;
}

/** Loose things: half sizes in metres, mass in kilograms. */
export const props = [
  ...[[2.5, -5.6, 0.2], [2.95, -6.0, 0.9], [0.4, 0.3, 0.4], [4.4, -2.7, 0.15], [-3.6, -2.0, 0.5], [-3.2, 2.2, 0.1]]
    .map(([x, y, yaw], i) => ({ kind: 'box', x, y, z: 0.17 + i % 2 * 0.03, yaw, size: [0.2 + i % 2 * 0.05, 0.17 + i % 3 * 0.03, 0.17 + i % 2 * 0.03], mass: 3 })),
  { kind: 'box', x: 2.53, y: -5.62, z: 0.51, yaw: 0.5, size: [0.16, 0.14, 0.14], mass: 2 },
  ...[[1.2, 1.4], [3.6, -1.6], [7.6, -2.6], [-2.6, -5.6]].map(([x, y]) => ({ kind: 'bucket', x, y, z: 0.15, yaw: 0, size: [0.13, 0.15], mass: 2 })),
];
