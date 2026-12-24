// What is built so far. Every panel goes through the same steps, by the arm or, when you hurry on, by itself.
import { framing, panels } from './plan.js';

export function createHouse() {
  const pieces = framing().map(p => ({ ...p, time: -1, wait: null }));
  const list = panels(), tasks = [];
  const parts = []; // board parts, for drawing
  list.forEach((panel, id) => {
    Object.assign(panel, { id, step: 0, self: false, done: false, seen: 0 });
    panel.steps = ['frame', ...panel.sections[0].boards.map((_, c) => `board${c}`), 'screw', 'tape', 'sand'];
    panel.sections.forEach(s => {
      s.panel = panel; s.screw = panel.h + 0.1; s.tape = -0.1; s.smooth = panel.h + 0.1; s.dirty = true;
      s.boards = s.boards.map((rects, c) => rects.map(([a, b, z0, z1]) => { const part = { section: s, course: c, a, b, z0, z1, time: -1 }; parts.push(part); return part; }));
    });
  });
  const during = (wait, length, tick) => tasks.push({ t: -wait, length, tick });
  const ends = p => p.done = p.step >= p.steps.length;

  const house = {
    pieces, parts, panels: list, changed: false,
    /** Lets the lumber of a panel grow, starting at `s` along the wall. */
    frame(panel, s, gone) {
      for (const p of pieces) if (p.wall === panel.wall && p.time < 0 && p.wait === null && p.s > panel.a - 0.2 && p.s < panel.b + 0.2) p.wait = p === gone ? 0 : Math.abs(p.s - s) * 0.17;
      if (gone) { gone.time = 9; gone.wait = null; }
    },
    /** One step on one section. Runs by itself; the arm uses it for the sections beside its own. */
    work(section, step, wait = 0, pace = 1) {
      const h = section.panel.h, sweep = (key, from, to, length) => during(wait, length * pace, k => { section[key] = from + (to - from) * k; section.dirty = true; });
      if (step.startsWith('board')) for (const part of section.boards[+step.slice(5)]) { if (part.time < 0) during(wait, 0.45 * pace, k => { part.time = Math.max(part.time, k); }); }
      else if (step === 'screw') sweep('screw', h + 0.1, 0, 0.35 * h);
      else if (step === 'tape') sweep('tape', -0.1, h + 0.4, 0.33 * h);
      else if (step === 'sand') sweep('smooth', h + 0.1, -0.1, 0.33 * h);
    },
    set(section, course) { for (const part of section.boards[course]) part.time = 1; },
    next(panel) { panel.step++; ends(panel); house.changed = true; },
    /** The rest of a panel, by itself, in the same order. */
    finish(panel, x, y) {
      if (panel.self || panel.done) return;
      panel.self = true;
      const near = panel.sections.reduce((b, s) => Math.hypot(s.x - x, s.y - y) < Math.hypot(b.x - x, b.y - y) ? s : b), s0 = (near.a + near.b) / 2;
      let at = 0;
      for (let i = panel.step; i < panel.steps.length; i++) {
        const step = panel.steps[i];
        if (step === 'frame') { during(0, 0.01, () => house.frame(panel, s0)); at += pieces.some(p => p.wall === panel.wall && p.s > panel.a && p.s < panel.b && p.time < 0) ? 1.5 : 0.1; }
        else { for (const s of panel.sections) house.work(s, step, at + Math.abs((s.a + s.b) / 2 - s0) * 0.12, 0.8); at += step.startsWith('board') ? 0.4 : 0.55; }
      }
      during(at + 1.2, 0.01, () => { panel.step = panel.steps.length; ends(panel); house.changed = true; });
    },
    tick(dt) {
      for (let i = tasks.length - 1; i >= 0; i--) {
        const t = tasks[i];
        t.t += dt;
        if (t.t < 0) continue;
        t.tick(Math.min(1, t.t / t.length));
        if (t.t >= t.length) tasks.splice(i, 1);
      }
      for (const p of pieces) if (p.wait !== null && (p.wait -= dt) <= 0) { p.wait = null; p.time = 0; }
    },
    clear() {
      tasks.length = 0;
      for (const p of pieces) { p.sink = p.time >= 0; p.time = -1; p.wait = null; p.fall = undefined; }
      for (const p of parts) if (p.time >= 0) during(0, 0.8, k => { p.time = k < 1 ? 1 - k : -1; });
      for (const p of list) { Object.assign(p, { step: 0, self: false, done: false, seen: 0 }); for (const s of p.sections) { s.screw = p.h + 0.1; s.tape = -0.1; s.smooth = p.h + 0.1; s.dirty = true; } }
    },
    /** Which solid boxes stand by now: those whose lumber is up. */
    standing(b) { return pieces.some(p => p.wall === b.wall && Math.abs(p.s - b.s) < b.hs + 0.25 && p.time > 0.6); },
  };
  return house;
}
