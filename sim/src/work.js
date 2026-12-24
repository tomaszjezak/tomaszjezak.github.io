// What the arm does: fetch, set, press, drive screws, tape, sand. Each job is a list of moves, one after the other.
import { SHOULDER } from './arm.js';
import { BODY, DOCK, SLOTS } from './robot.js';
import { SHEET, walls } from './plan.js';
import { wrap } from './sim.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t * t * t * (t * (6 * t - 15) + 10);
const PACE = 0.85; // one for all moves: 1 is unhurried
const nearest = (a, to) => a + Math.round((to - a) / (2 * Math.PI)) * 2 * Math.PI;

export function createWork(sim, house) {
  // Tool point around the arm's foot: angle, radius, height; where it points: yaw and pitch; and the lift.
  const now = { az: 0, r: 0.3, z: 0.45, yaw: 0, pitch: -0.4, lift: 0 };
  const work = { tool: 'grip', load: null, open: 1, grip: 1, panel: null, busy: false, look: null, boards: 4, studs: 5, spin: 0, contact: 0, tcp: [0, 0, 0] };
  let job = null, move = null, lost = 0;

  // A place in the world, on the machine or on the deck, seen from the deck.
  function resolve(t) {
    const flat = [Math.cos(t.yaw), Math.sin(t.yaw), 0];
    let p, d;
    if (t.deck) { p = t.deck; d = flat; }
    else if (t.base) { const w = sim.fromBase(t.base, flat); ({ p, d } = sim.onDeck(w.p, w.d)); }
    else ({ p, d } = sim.onDeck(t.world, flat));
    let az = nearest(Math.atan2(p[1], p[0]), now.az);
    if (Math.abs(az) > 4) az -= Math.sign(az) * 2 * Math.PI; // never wind the arm up
    const height = t.lift ?? (t.world ? t.world[2] : t.base ? t.base[2] : BODY.deck + SHOULDER) - SHOULDER - BODY.deck;
    return { az, r: Math.min(0.97, Math.hypot(p[0], p[1])), z: p[2], yaw: az + wrap(Math.atan2(d[1], d[0]) - az), pitch: t.pitch ?? 0, lift: clamp(height, 0, BODY.rise) };
  }

  function follow(dt) {
    if (move) {
      move.t += dt / move.time;
      const to = resolve(move.to()), k = ease(Math.min(1, move.t));
      for (const key in now) now[key] = move.from[key] + (to[key] - move.from[key]) * k;
      const mid = Math.sin(Math.PI * Math.min(1, move.t));
      now.r = Math.max(0.2, now.r - (move.tuck ?? 0) * mid);
      if (move.t >= 1) { const end = move.end; move = null; end?.(); }
    } else { // nothing to do: fold while driving, look towards the pointer while standing
      const fast = Math.abs(sim.state.speed) > 0.35 || !work.look;
      let to = { deck: [0.34, 0, 0.5], yaw: 0, pitch: -0.35, lift: 0 };
      if (!fast) {
        const { p } = sim.onDeck([...work.look, 0.1], [1, 0, 0]), a = Math.atan2(p[1], p[0]);
        to = { deck: [Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.62], yaw: a, pitch: clamp(Math.atan2(p[2] - 0.62, Math.hypot(p[0], p[1]) - 0.4), -1.2, 0.3), lift: 0.12 };
      }
      const goal = resolve(to), k = 1 - Math.exp(-dt * (fast ? 5 : 6.5));
      for (const key in now) now[key] += (goal[key] - now[key]) * k;
    }
    const { aim } = sim, c = Math.cos(now.yaw), s = Math.sin(now.yaw), cp = Math.cos(now.pitch), sp = Math.sin(now.pitch);
    aim.p = [Math.cos(now.az) * now.r, Math.sin(now.az) * now.r, now.z]; aim.z = [cp * c, cp * s, sp]; aim.x = [-sp * c, -sp * s, cp]; aim.lift = now.lift;
    work.tcp = sim.point(sim.ids.tool, [0, 0, 0.15]);
  }

  const go = (time, to, more) => ({ time, to, ...more });
  const take = kind => { work.load = kind; sim.carry(kind); };

  function* change(tool) {
    if (work.tool === tool) return;
    const over = (y, z) => () => ({ deck: [DOCK, y, z], yaw: 0, pitch: -Math.PI / 2, lift: now.lift });
    const old = SLOTS[work.tool], fresh = SLOTS[tool];
    yield go(0.4, over(old, 0.3), { tuck: 0.1 }); work.open = 0;
    yield go(0.12, over(old, 0.16)); work.tool = null;
    yield go(0.1 + Math.abs(fresh - old) * 0.4, over(fresh, 0.16)); work.tool = tool;
    yield go(0.12, over(fresh, 0.32)); work.open = 1;
  }

  // One panel of wall. The arm works on section `i`; the sections beside it follow each of its steps.
  function* build(panel, i) {
    const sec = panel.sections[i], mid = (sec.a + sec.b) / 2, h = panel.h, yaw = Math.atan2(-panel.ny, -panel.nx);
    const at = (s, z, gap) => () => { const [x, y] = panel.at(s); return { world: [x + panel.nx * gap, y + panel.ny * gap, z], yaw }; };
    const others = step => panel.sections.forEach((s, k) => { if (k !== i) house.work(s, step, 0.12 + Math.abs(k - i) * 0.22); });

    if (panel.steps[panel.step] === 'frame') {
      const own = house.pieces.filter(p => p.wall === panel.wall && p.s > panel.a - 0.1 && p.s < panel.b + 0.1);
      if (own.some(p => p.time < 0 && p.wait === null)) {
        yield* change('grip');
        const near = own.filter(p => p.hz > 0.9 && p.time < 0), stud = near.reduce((b, p) => Math.abs(p.s - mid) < Math.abs(b.s - mid) ? p : b, near[0]);
        if (stud && Math.abs(stud.s - mid) < 0.7) {
          const over = z => () => ({ base: [BODY.foot, BODY.studs[0], z], yaw: 0, pitch: -Math.PI / 2 }), deep = walls[panel.wall].t / 2;
          work.grip = 1;
          yield go(0.36, over(0.62));
          yield go(0.16, over(BODY.studs[1] + 0.02), { end: () => { work.grip = 0; } });
          yield go(0.08, over(BODY.studs[1] + 0.02)); take('stud'); work.studs = Math.max(1, work.studs - 1);
          yield go(0.2, over(0.8));
          yield go(0.62, at(stud.s, h / 2 + 0.06, 0.2), { tuck: 0.06 });
          yield go(0.24, at(stud.s, h / 2, -deep)); take(null); work.grip = 1; work.contact = 1;
          house.frame(panel, stud.s, stud);
          yield go(0.2, at(stud.s, h / 2, 0.22));
        } else house.frame(panel, mid);
      }
      house.next(panel);
    }
    const reach = [BODY.rack + 0.02, 0, 0.93], rack = (out, up) => () => ({ base: [reach[0] + out, 0, reach[2] + up], yaw: Math.PI, pitch: -BODY.lean });
    for (let c = panel.step - 1; c < sec.boards.length; c++) {
      yield* change('cup');
      const z = (c + 0.5) * 1.22;
      yield go(c ? 0.42 : 0.36, rack(0.16, 0), { tuck: 0.08 });
      yield go(0.14, rack(0, 0)); take('board'); work.course = c; work.section = sec; work.boards--;
      yield go(0.2, rack(0.14, 0.2));
      yield go(0.62 + c * 0.1, at(mid, z + 0.03, 0.17), { tuck: 0.04 });
      yield go(0.17, at(mid, z, SHEET)); take(null); work.contact = 1; work.course = null;
      house.set(sec, c); others(`board${c}`); house.next(panel);
      if (!work.boards) work.boards = 4;
      yield go(0.1, at(mid, z, 0.12));
    }
    // The heads are half a metre tall, so the arm stops well above the floor.
    const top = h - 0.3, low = 0.48, sweeps = { screw: ['drive', top, low, 0.4, 'screw', h + 0.1, 0], tape: ['tape', low, top, 0.36, 'tape', -0.1, h + 0.4], sand: ['sand', top, low, 0.36, 'smooth', h + 0.1, -0.1] };
    for (const step of ['screw', 'tape', 'sand']) {
      if (panel.steps.indexOf(step) < panel.step) continue;
      const [tool, from, to, pace, key, first, last] = sweeps[step];
      yield* change(tool);
      yield go(0.3, at(mid, from, 0.1));
      yield go(0.08, at(mid, from, SHEET)); others(step);
      // The surface changes exactly where the tool is, not where it should be.
      work.press = () => { const k = clamp((work.tcp[2] - from) / (to - from), 0, 1); sec[key] = first + (last - first) * k; sec.dirty = true; };
      yield go(pace * (h - 0.6), at(mid, to, SHEET));
      work.press = null; sec[key] = last; sec.dirty = true;
      house.next(panel);
      yield go(0.1, at(mid, to, 0.12));
    }
  }

  function* shove(prop) {
    const p = () => sim.point(sim.firstProp + prop), from = p(), dx = from[0] - sim.state.x, dy = from[1] - sim.state.y, l = Math.hypot(dx, dy), u = [dx / l, dy / l], yaw = Math.atan2(u[1], u[0]);
    const at = (d, z) => () => ({ world: [from[0] + u[0] * d, from[1] + u[1] * d, z], yaw, pitch: -0.75, lift: 0 });
    yield* change('grip'); work.grip = 0;
    yield go(0.4, at(-0.42, 0.42));
    yield go(0.2, at(-0.3, 0.26));
    yield go(0.24, at(0.3, 0.26));
    yield go(0.25, at(-0.2, 0.5)); work.grip = 1;
  }

  const stop = () => { job = null; move = null; work.press = null; work.panel = null; work.busy = false; work.course = null; work.open = 1; work.tool ??= 'grip'; if (work.load) take(null); if (work.boards < 1) work.boards = 4; };
  const run = steps => { job = steps; work.busy = true; lost = 0; };

  Object.assign(work, {
    stop,
    begin(panel, i) { stop(); work.panel = panel; work.at = i; run(build(panel, i)); },
    shove(prop) { stop(); run(shove(prop)); },
    /** The section the arm could work on from here, if any. */
    within() {
      let best = null, off = 0.22;
      for (const panel of house.panels) {
        if (panel.done || panel.self) continue;
        panel.sections.forEach((s, i) => {
          const { p } = sim.onDeck([s.x, s.y, 0], [1, 0, 0]), r = Math.hypot(p[0], p[1]), facing = (sim.state.x - s.x) * panel.nx + (sim.state.y - s.y) * panel.ny;
          if (facing > 0.5 && Math.abs(r - 0.86) + (facing < r * 0.8 ? 1 : 0) < off) { off = Math.abs(r - 0.86); best = { panel, i }; }
        });
      }
      return best;
    },
    tick(dt) {
      if (job && !move) {
        const { value, done } = job.next();
        if (done) stop(); else move = { ...value, t: 0, from: { ...now }, time: value.time * PACE };
      }
      follow(dt);
      work.press?.();
      work.contact = Math.max(0, work.contact - dt * 3);
      // Driven away from the wall: the panel finishes by itself and the arm lets go.
      if (work.panel) {
        const s = work.panel.sections[work.at], { p } = sim.onDeck([s.x, s.y, 0], [1, 0, 0]);
        lost = Math.hypot(p[0], p[1]) > 1.12 ? lost + dt : 0;
        if (lost > 0.25) { const panel = work.panel; stop(); house.finish(panel, sim.state.x, sim.state.y); }
      }
    },
  });
  sim.before = work.tick;
  return work;
}
