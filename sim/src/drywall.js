// The walls the robot builds itself, piece by piece: steel track and studs, gypsum boards, and the state of both.
import { walls } from './places.js';

export const BOARD = 1.22, WIDE = 0.61, SHEET = 0.0125;
const FLANGE = 0.041, PITCH = 0.305;

export const run = w => {
  const dx = w.to[0] - w.from[0], dy = w.to[1] - w.from[1], length = Math.hypot(dx, dy), ux = dx / length, uy = dy / length;
  return { length, ux, uy, angle: Math.atan2(uy, ux), at: s => [w.from[0] + ux * s, w.from[1] + uy * s] };
};

/** Every piece of steel: centre, place `s` along its wall, half size along, across and up. Track lies, studs stand. */
function framing() {
  const pieces = [];
  walls.forEach((w, wall) => {
    const r = run(w), add = (kind, s, z, hs, hz) => { const [x, y] = r.at(s); pieces.push({ kind, wall, s, x, y, z, hs, hd: w.t / 2, hz, angle: r.angle }); };
    const n = Math.max(1, Math.round(r.length / 1.25));
    for (let i = 0; i < n; i++) for (const [kind, z] of [['track', 0.02], ['top', w.h - 0.02]]) add(kind, r.length * (i + 0.5) / n, z, r.length / n / 2, 0.02);
    const count = Math.round(r.length / PITCH);
    for (let i = 0; i <= count; i++) add('stud', Math.min(r.length - FLANGE / 2, Math.max(FLANGE / 2, r.length * i / count)), w.h / 2, FLANGE / 2, w.h / 2 - 0.004);
  });
  return pieces;
}

export function createDrywall() {
  const pieces = framing().map(p => ({ ...p, time: -1, wait: null })), parts = [], tasks = [];
  const list = walls.map((w, wall) => {
    const r = run(w), n = Math.max(1, Math.round(r.length / WIDE)), wide = r.length / n, side = w.sides[0], nx = -r.uy * side, ny = r.ux * side, out = w.t / 2, courses = Math.round(w.h / BOARD);
    const panel = { id: wall, stop: w.stop, wall, side, nx, ny, angle: r.angle, h: w.h, a: 0, b: r.length, tint: w.tint, step: 0, self: false, done: false, state: 0, at: s => { const [x, y] = r.at(s); return [x + nx * out, y + ny * out]; } };
    panel.steps = ['frame', ...Array.from({ length: courses }, (_, c) => `board${c}`), 'screw', 'tape', 'sand'];
    panel.sections = Array.from({ length: n }, (_, i) => {
      const a = i * wide, b = a + wide, [x, y] = panel.at((a + b) / 2), section = { panel, a, b, x, y, screw: w.h + 0.1, tape: -0.1, smooth: w.h + 0.1, dirty: true };
      section.boards = Array.from({ length: courses }, (_, c) => { const part = { section, course: c, a, b, z0: c * BOARD, z1: (c + 1) * BOARD, time: -1 }; parts.push(part); return part; });
      return section;
    });
    return panel;
  });
  const during = (wait, length, tick) => tasks.push({ t: -wait, length, tick });

  const drywall = {
    pieces, parts, panels: list,
    /** Lets the steel grow, starting at `s` along the wall; the stud the arm just set stands already. */
    frame(panel, s, set) {
      for (const p of pieces) if (p.wall === panel.wall && p.time < 0 && p.wait === null) p.wait = Math.abs(p.s - s) * 0.17;
      if (set) { set.time = 9; set.wait = null; }
    },
    /** One step on one section, by itself; the arm uses it for the sections beside its own. */
    work(section, step, wait = 0, pace = 1) {
      const h = section.panel.h, sweep = (key, from, to, length) => during(wait, length * pace, k => { section[key] = from + (to - from) * k; section.dirty = true; });
      if (step.startsWith('board')) { const part = section.boards[+step.slice(5)]; if (part.time < 0) during(wait, 0.45 * pace, k => { part.time = Math.max(part.time, k); }); }
      else if (step === 'screw') sweep('screw', h + 0.1, 0, 0.35 * h);
      else if (step === 'tape') sweep('tape', -0.1, h + 0.4, 0.33 * h);
      else if (step === 'sand') sweep('smooth', h + 0.1, -0.1, 0.33 * h);
    },
    set(section, course) { section.boards[course].time = 1; },
    next(panel) { panel.step++; panel.done = panel.step >= panel.steps.length; },
    /** The rest of a panel, by itself, in the same order. */
    finish(panel) {
      if (panel.self || panel.done) return;
      panel.self = true;
      const mid = (panel.a + panel.b) / 2;
      let at = 0;
      for (let i = panel.step; i < panel.steps.length; i++) {
        const step = panel.steps[i];
        during(at, 0.01, () => { panel.step = i; if (step === 'frame') drywall.frame(panel, mid); });
        if (step === 'frame') at += 1.3; else { for (const s of panel.sections) drywall.work(s, step, at + Math.abs((s.a + s.b) / 2 - mid) * 0.12, 0.8); at += step.startsWith('board') ? 0.4 : 0.6; }
      }
      during(at + 0.9, 0.01, () => { panel.step = panel.steps.length; panel.done = true; });
    },
    tick(dt) {
      for (let i = tasks.length - 1; i >= 0; i--) { const t = tasks[i]; t.t += dt; if (t.t < 0) continue; t.tick(Math.min(1, t.t / t.length)); if (t.t >= t.length) tasks.splice(i, 1); }
      for (const p of pieces) if (p.wait !== null && (p.wait -= dt) <= 0) { p.wait = null; p.time = 0; }
      // The rest of the building keeps step with the robot's wall: steel, boards, joints, smooth.
      for (const p of list) {
        const n = p.steps.length, goal = p.done ? 1 : p.step === 0 ? (pieces.some(q => q.wall === p.wall && q.time >= 0) ? 0.2 : 0) : p.step >= n - 1 ? 0.89 : p.step >= n - 2 ? 0.76 : p.step >= n - 3 ? 0.66 : 0.24 + 0.4 * p.step / (n - 3);
        if (p.state < goal) p.state = Math.min(goal, p.state + dt * Math.max(0.075, (goal - p.state) * 0.9));
      }
    },
  };
  return drywall;
}
