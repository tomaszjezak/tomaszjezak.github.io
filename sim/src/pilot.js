// Who drives: a person, a place that was clicked, or the machine itself, which looks for the next wall.
import { distances, free, route } from './route.js';
import { wrap } from './sim.js';
import { BODY } from './robot.js';

export function createPilot(sim, house, work) {
  const { state, want } = sim;
  let path = null, then = null, park = null, idle = 0, rest = 0.1, stuck = 0, finished = 0, beat = 0, hold = state.heading;

  const travel = (to, action) => { path = route([state.x, state.y], to); then = path ? action : null; stuck = 0; return !!path; };

  /** Where to stop for a section: alongside, the arm level with its middle, nose where there is room. */
  function spot(panel, i) {
    const s = panel.sections[i], along = Math.atan2(panel.uy, panel.ux);
    const options = [along, along + Math.PI].map(h => {
      const c = Math.cos(h), n = Math.sin(h), at = [s.x + panel.nx * 0.86 - c * BODY.foot, s.y + panel.ny * 0.86 - n * BODY.foot];
      return { panel, i, at, heading: h, cost: Math.abs(wrap(h - state.heading)) + (free(at[0] + c * 0.6, at[1] + n * 0.6, 0.2) ? 0 : 6) + (free(at[0] - c * 0.6, at[1] - n * 0.6, 0.2) ? 0 : 6) };
    });
    return options[0].cost < options[1].cost ? options[0] : options[1];
  }
  /** The next wall worth driving to: near, and rather in the room it is in. */
  function nextPanel() {
    const far = distances([state.x, state.y]);
    let best = null, least = Infinity;
    for (const panel of house.panels) {
      if (panel.done || panel.self) continue;
      const middle = (panel.sections.length - 1) / 2;
      panel.sections.forEach((s, i) => {
        const whole = s.boards.flat().reduce((n, r) => n + (r.b - r.a) * (r.z1 - r.z0), 0) / ((s.b - s.a) * panel.h);
        const p = spot(panel, i), cost = far(p.at) + Math.abs(i - middle) * 0.8 + (1 - whole) * 3 + p.cost * 0.25;
        if (cost < least) { least = cost; best = p; }
      });
    }
    return best;
  }

  // `x`, `y`: the way a person steers, on the sheet; nothing when nobody does.
  function steer(dt, x, y) {
    want.x = x; want.y = y; want.face = null; want.back = false; want.fast = 1.7;
    if (x || y) {
      path = park = then = null; hold = null;
      idle = 0; rest = 0.7;
      return;
    }
    if (path) {
      const goal = path[0], dx = goal[0] - state.x, dy = goal[1] - state.y, d = Math.hypot(dx, dy), last = path.length === 1;
      stuck = Math.abs(state.speed) < 0.08 && Math.abs(state.spin) < 0.15 ? stuck + dt : 0;
      if (d < (last ? 0.1 : 0.35) || stuck > 3) { path.shift(); stuck = 0; if (!path.length) { path = null; idle = 0; const f = then; then = null; f?.(); } return; }
      hold = null;
      const v = Math.min(1, (last ? 0.15 : 0.45) + d * 0.9);
      want.x = dx / d * v; want.y = dy / d * v; want.fast = 1.6; want.back = last && d < 0.8;
      return;
    }
    if (park) {
      want.face = hold = park.heading;
      const off = Math.abs(wrap(park.heading - state.heading));
      if (off < 0.07 && Math.abs(state.speed) < 0.15 || (stuck += dt) > 3) { const p = park; park = null; if (!p.panel.done && !p.panel.self) work.begin(p.panel, p.i); }
      return;
    }
    // Standing: keep the heading, whatever the arm's weight does.
    if (hold === null && Math.abs(state.spin) < 0.3) hold = state.heading;
    want.face = hold;
    if (work.busy) { idle = 0; rest = Math.min(rest, 0.15); return; }
    if ((idle += dt) < rest) return;
    rest = 0.15;
    const near = work.within();
    if (near) { work.begin(near.panel, near.i); return; }
    const next = nextPanel();
    if (next) { if (!travel(next.at, () => { park = next; stuck = 0; })) house.finish(next.panel, state.x, state.y); }
    else if (house.panels.every(p => p.done) && (finished += dt) > 25) { finished = 0; house.clear(); for (const b of sim.boxes) sim.wall(b, false); } // and again from the empty sheet
  }

  // Hurry past a wall and it finishes by itself.
  function hurry(dt) {
    if (!(want.x || want.y) || path || park || Math.abs(state.speed) < 0.4) return;
    for (const p of house.panels) {
      if (p.self || p.done || p === work.panel) continue;
      if (p.sections.some(s => Math.hypot(s.x - state.x, s.y - state.y) < 1.7 && (state.x - s.x) * p.nx + (state.y - s.y) * p.ny > 0.25) && (p.seen += dt) > 0.35) house.finish(p, state.x, state.y);
    }
  }

  return {
    /** The wall in work, or the one it is about to start. */
    get panel() { return work.panel ?? park?.panel ?? null; },
    /** Where a click sent it, until it is there. */
    get goal() { return rest > 2 && path ? path[path.length - 1] : null; },
    tick(dt, x, y) {
      steer(dt, x, y); hurry(dt);
      sim.step(Math.min(dt, 1 / 24));
      house.tick(dt);
      if (++beat % 12 === 0) for (const b of sim.boxes) if (!b.up && house.standing(b) && sim.clear(b)) sim.wall(b, true);
    },
    /** Somebody points at a place or at a loose thing. */
    send(place, prop) {
      if (work.panel) { const { panel } = work; work.stop(); house.finish(panel, state.x, state.y); }
      path = park = null; idle = 0; rest = 3;
      if (prop === undefined) { travel(place); return; }
      const at = sim.point(sim.firstProp + prop), dx = state.x - at[0], dy = state.y - at[1], l = Math.hypot(dx, dy) || 1;
      if (l < 1.05) work.shove(prop); else travel([at[0] + dx / l * 0.95, at[1] + dy / l * 0.95], () => work.shove(prop));
    },
  };
}
