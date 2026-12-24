// What the arm does: fetch, set, press, drive screws, tape, sand. Each job is a list of moves, one after the other.
import { posture, robot } from './robot.js';
import { SHEET } from './drywall.js';
import { walls } from './places.js';
import { wrap } from './sim.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t * t * t * (t * (6 * t - 15) + 10);
const PACE = 0.85; // one for all moves: 1 is unhurried
const nearest = (a, to) => a + Math.round((to - a) / (2 * Math.PI)) * 2 * Math.PI;

export function createWork(sim, drywall) {
  const { slots } = robot, floor = robot.lift.p[2], HOME = { az: 0, r: 0.95, z: 0.3, yaw: 0, pitch: -0.5, lift: 0 };
  // Tool point around the first joint: angle, distance, height; where it points: yaw and pitch; and the lift.
  const now = { ...HOME };
  const work = { tool: 'stud', load: null, grip: 1, panel: null, at: 0, busy: false, look: null, course: 0, tcp: [0, 0, 0], fold: 1, below: 0 };
  let job = null, move = null;

  // A place in the world or on the robot, seen from the part that rises.
  function resolve(t) {
    const flat = [Math.cos(t.yaw), Math.sin(t.yaw), 0], w = t.base ? sim.fromBase(t.base, flat) : { p: t.world, d: flat }, { p, d } = t.deck ? { p: t.deck, d: flat } : sim.onDeck(w.p, w.d);
    let az = nearest(Math.atan2(p[1], p[0]), now.az);
    if (Math.abs(az) > 4) az -= Math.sign(az) * 2 * Math.PI; // never wind the arm up
    const lift = t.lift ?? (t.deck ? 0 : clamp(w.p[2] - floor + 0.1, 0, robot.lift.rise));
    return { az, r: Math.min(robot.far, Math.hypot(p[0], p[1])), z: p[2], yaw: az + wrap(Math.atan2(d[1], d[0]) - az), pitch: t.pitch ?? 0, lift };
  }

  const looking = () => work.look && Math.hypot(sim.lead.vx, sim.lead.vy) < 0.3;
  function follow(dt) {
    const open = job || looking() ? 0 : 1; // folded into the body unless there is something to do
    work.fold += clamp(open - work.fold, -dt / 0.42, dt / 0.6);
    if (move) {
      move.t += dt / move.time;
      const to = resolve(move.to()), k = ease(Math.min(1, move.t));
      for (const key in now) now[key] = move.from[key] + (to[key] - move.from[key]) * k;
      now.r = Math.max(0.25, now.r - (move.tuck ?? 0) * Math.sin(Math.PI * Math.min(1, move.t)));
      move.also?.(k);
      if (move.t >= 1) { const { end } = move; move = null; end?.(); }
    } else { // nothing to do: folded while driving, a look towards the pointer while standing
      let goal = HOME;
      if (looking()) {
        const { p } = sim.onDeck([...work.look, 0.1], [1, 0, 0]), a = Math.atan2(p[1], p[0]), z = 0.45;
        goal = resolve({ deck: [Math.cos(a) * 0.8, Math.sin(a) * 0.8, z], yaw: a, pitch: clamp(Math.atan2(p[2] - z, Math.hypot(p[0], p[1]) - 0.8), -1.2, 0.3), lift: 0.12 });
      }
      const k = 1 - Math.exp(-dt * 6);
      for (const key in now) now[key] += (goal[key] - now[key]) * k;
    }
    const { aim } = sim, c = Math.cos(now.yaw), s = Math.sin(now.yaw), cp = Math.cos(now.pitch), sp = Math.sin(now.pitch);
    aim.tip = robot.tips[work.tool]; aim.lift = now.lift * (1 - work.fold); aim.fold = ease(work.fold); aim.start = posture(now, aim.tip);
    aim.p = [Math.cos(now.az) * now.r, Math.sin(now.az) * now.r, now.z]; aim.z = [cp * c, cp * s, sp]; aim.x = [-sp * c, -sp * s, cp];
    work.tcp = sim.point(sim.ids.last, aim.tip.p);
  }

  const go = (time, to, more) => ({ time, to, ...more });
  const take = kind => { work.load = kind; sim.carry(kind); };
  const slot = (kind, out = 0, up = 0) => { const { p, yaw, pitch } = slots[kind], c = Math.cos(pitch); return () => ({ base: [p[0] - Math.cos(yaw) * c * out, p[1] - Math.sin(yaw) * c * out, p[2] - Math.sin(pitch) * out + up], yaw, pitch, lift: up }); };
  /** The head turns its next tool to the front, on the way to wherever the next move goes. */
  const turnTo = tool => { work.tool = tool; };

  // One wall. The arm works on section `i`; the sections beside it follow each of its steps.
  function* build(panel, i) {
    const sec = panel.sections[i], mid = (sec.a + sec.b) / 2, h = panel.h, yaw = Math.atan2(-panel.ny, -panel.nx);
    const at = (s, z, gap) => () => { const [x, y] = panel.at(s); return { world: [x + panel.nx * gap, y + panel.ny * gap, z], yaw }; };
    const others = step => panel.sections.forEach((s, k) => { if (k !== i) drywall.work(s, step, 0.12 + Math.abs(k - i) * 0.22); });
    if (panel.step === 0) {
      const stud = drywall.pieces.filter(p => p.wall === panel.wall && p.kind === 'stud').reduce((b, p) => Math.abs(p.s - mid) < Math.abs(b.s - mid) ? p : b);
      turnTo('stud'); work.grip = 1;
      yield go(0.62, slot('stud', 0.25));
      yield go(0.16, slot('stud'), { end: () => { work.grip = 0; } });
      yield go(0.08, slot('stud')); take('stud');
      yield go(0.3, slot('stud', 0.35, 0.5));
      yield go(0.75, at(stud.s, h / 2 + 0.06, 0.24));
      yield go(0.24, at(stud.s, h / 2, -walls[panel.wall].t / 2)); take(null); work.grip = 1;
      drywall.frame(panel, stud.s, stud);
      yield go(0.2, at(stud.s, h / 2, 0.24));
      drywall.next(panel);
    }
    for (let c = panel.step - 1; c < sec.boards.length; c++) {
      const z = (c + 0.5) * 1.22;
      turnTo('board');
      yield go(0.62, slot('board', 0.25));
      yield go(0.14, slot('board')); work.course = c; work.section = sec; take('board'); work.below = slots.board.below;
      yield go(0.3, slot('board', 0.35, 0.5));
      yield go(0.8 + c * 0.1, at(mid, z + 0.03, 0.2), { also: k => { work.below = slots.board.below * (1 - k); } });
      yield go(0.17, at(mid, z, SHEET)); take(null);
      drywall.set(sec, c); others(`board${c}`); drywall.next(panel);
      yield go(0.1, at(mid, z, 0.14));
    }
    // The heads are half a metre tall, so the arm stops above the floor.
    const top = h - 0.3, low = Math.min(0.48, h / 2), sweeps = { screw: ['screw', top, low, 0.4, 'screw', h + 0.1, 0], tape: ['finish', low, top, 0.36, 'tape', -0.1, h + 0.4], sand: ['finish', top, low, 0.36, 'smooth', h + 0.1, -0.1] };
    for (const step of ['screw', 'tape', 'sand']) {
      if (panel.steps.indexOf(step) < panel.step) continue;
      const [tool, from, to, pace, key, first, last] = sweeps[step];
      turnTo(tool);
      yield go(0.42, at(mid, from, 0.14));
      yield go(0.1, at(mid, from, SHEET)); others(step);
      // The surface changes exactly where the tool is, not where it should be.
      work.press = () => { const k = clamp((work.tcp[2] - from) / (to - from), 0, 1); sec[key] = first + (last - first) * k; sec.dirty = true; };
      yield go(pace * Math.max(1, h - 0.6), at(mid, to, SHEET));
      work.press = null; sec[key] = last; sec.dirty = true;
      drywall.next(panel);
      yield go(0.12, at(mid, to, 0.14));
    }
  }

  function* shove(prop) {
    const from = sim.point(sim.firstProp + prop), dx = from[0] - sim.state.x, dy = from[1] - sim.state.y, l = Math.hypot(dx, dy) || 1, u = [dx / l, dy / l], yaw = Math.atan2(u[1], u[0]);
    const at = (d, z) => () => ({ world: [from[0] + u[0] * d, from[1] + u[1] * d, z], yaw, pitch: -0.75, lift: 0 });
    turnTo('stud'); work.grip = 0;
    yield go(0.45, at(-0.42, 0.5)); yield go(0.2, at(-0.3, 0.28)); yield go(0.24, at(0.35, 0.28)); yield go(0.25, at(-0.2, 0.55)); work.grip = 1;
  }

  const stop = () => { job = null; move = null; work.press = null; work.panel = null; work.busy = false; if (work.load) take(null); };
  Object.assign(work, {
    stop,
    begin(panel, i) { stop(); work.panel = panel; work.at = i; work.busy = true; job = build(panel, i); },
    shove(prop) { stop(); work.busy = true; job = shove(prop); },
  });
  sim.before = dt => {
    if (job && !move) { const { value, done } = job.next(); if (done) stop(); else move = { ...value, t: 0, from: { ...now }, time: value.time * PACE }; }
    follow(dt); work.press?.();
  };
  return work;
}
