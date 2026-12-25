// Who drives: scrolling, a chapter, a click or the keys. All of them move the same robot along the same road.
import { road, stops } from './world.js';
import { robot } from './robot.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createPilot(sim, drywall, work) {
  const { lead } = sim, { ahead } = robot.stand;
  // At a stop the arm stands level with the middle of the wall, so the robot itself is a little behind.
  const marks = stops.map(({ s, at }, i) => {
    const panel = drywall.panels.find(p => p.stop === i); if (!panel) return { s }; // it only drives in here
    const h = road.point(s).heading, middle = panel.sections[Math.floor(panel.sections.length / 2)];
    return { s: s + (middle.x - at[0]) * Math.cos(h) + (middle.y - at[1]) * Math.sin(h) - ahead, panel, i: Math.floor(panel.sections.length / 2) };
  });
  let s = marks[0].s, v = 0, goal = s, errand = null, held = 0;
  const near = () => marks.reduce((b, m, i) => Math.abs(m.s - s) < Math.abs(marks[b].s - s) ? i : b, 0);

  const pilot = {
    marks, wait: false, hold: false, // while one looks at the whole map nothing begins and nothing is finished
    /** Straight to a few metres before a stop, for somebody who comes from the map. */
    land(i) { s = clamp(marks[i].s - (i ? 7 : 2.5), 1, road.length - 1); v = 0; goal = marks[i].s; errand = null; work.stop(); const p = road.point(s); sim.place(p.x, p.y, p.heading, true); },
    get s() { return s; }, get speed() { return v; }, get stop() { return near(); },
    /** Metres to the nearest stop. */
    get away() { return Math.abs(marks[near()].s - s); },
    go(to) { goal = clamp(to, 1, road.length - 1); errand = null; },
    /** Drive up to a loose thing and push it. */
    push(prop) {
      const p = sim.point(sim.firstProp + prop), n = road.near(p[0], p[1], s, 12), on = road.point(n), aside = Math.hypot(on.x - p[0], on.y - p[1]);
      // An arm's length short of what stands in the way, on the side the robot is on.
      goal = clamp(n - Math.sign(n - s || 1) * Math.sqrt(Math.max(0, 1.1 - aside * aside)), 1, road.length - 1); errand = prop;
    },
    /** `keys`: 1 forward along the road, -1 back, 0 nobody steers. */
    tick(dt, keys) {
      const away = pilot.away;
      let want;
      if (keys) { // slow in the places, fast across the country
        held += dt; errand = null; goal = clamp(s + v * 0.35, 1, road.length - 1);
        want = keys * Math.min(48, 2.4 + Math.max(0, away - 7) * 1.5) * Math.min(1, 0.4 + held);
      } else {
        held = 0;
        const d = goal - s, l = Math.abs(d), most = clamp(Math.abs(d) / 1.6, 34, 120);
        want = Math.sign(d) * (l < 0.01 ? 0 : l < 7 ? Math.min(6.5, Math.sqrt(5 * l)) : Math.min(most, 6.5 + (l - 7) * 1.7));
      }
      if (pilot.wait) want = clamp(want, -7, 7); // until the map lies over it
      const pull = Math.abs(want) > Math.abs(v) ? 3.2 + Math.abs(v) * 2.2 : 6 + Math.abs(v) * 3.4;
      v += clamp(want - v, -pull * dt, pull * dt);
      if (!keys && Math.abs(goal - s) < Math.abs(v) * dt) { s = goal; v = 0; } else s = clamp(s + v * dt, 1, road.length - 1);
      const p = road.point(s);
      Object.assign(lead, { x: p.x, y: p.y, heading: p.heading, vx: Math.cos(p.heading) * v, vy: Math.sin(p.heading) * v });

      if (!pilot.hold) marks.forEach((m, i) => {
        const d = Math.abs(m.s - s), { panel } = m;
        if (!panel || panel.done || panel.self) return;
        const here = !keys && Math.abs(goal - m.s) < 0.6;
        if (here && d < 0.05 && Math.abs(v) < 0.1) { if (work.panel !== panel && errand === null) work.begin(panel, m.i); }
        else if (!here && d < 9 || work.panel === panel && d > 0.35) { if (work.panel === panel) work.stop(); drywall.finish(panel); } // driven past: it finishes by itself
      });
      if (work.panel && work.panel !== marks[near()].panel) work.stop();
      if (errand !== null && Math.abs(goal - s) < 0.05 && !work.busy) { const prop = errand; errand = null; work.shove(prop); }
      sim.step(Math.min(dt, 1 / 24)); drywall.tick(dt);
    },
  };
  const p = road.point(s); sim.place(p.x, p.y, p.heading);
  return pilot;
}
