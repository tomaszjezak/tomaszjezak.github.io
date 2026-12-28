// The robot drives in the yard. A collision removes the component into a wall, not the one along it.
import { road, stops } from './world.js';
import { robot } from './robot.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const approach = (v, target, step) => v + clamp(target - v, -step, step);

export function createPilot(sim, drywall, work) {
  const { lead } = sim;
  let speed = 0, turn = 0;
  function reset(index, driving) {
    work.stop(); speed = turn = 0;
    const stop = stops[index], panel = drywall.panels.find(p => p.stop === index);
    if (!panel) {
      const p = road.point(stop.s + (driving ? 4.7 : 0));
      sim.place(p.x, p.y, p.heading);
      return;
    }
    // In chapter pictures the robot is working at the middle section of its wall.
    const i = Math.floor(panel.sections.length / 2), middle = panel.sections[i], h = road.point(stop.s).heading;
    const along = (middle.x - stop.at[0]) * Math.cos(h) + (middle.y - stop.at[1]) * Math.sin(h) - robot.stand.ahead;
    const p = road.point(stop.s + along);
    sim.place(p.x, p.y, p.heading);
    work.begin(panel, i);
  }
  function drive(dt, keys) {
    const down = (key, arrow) => Number(keys.has(key) || keys.has(arrow));
    const throttle = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown');
    const side = down('KeyA', 'ArrowLeft') - down('KeyD', 'ArrowRight');
    const top = down('ShiftLeft', 'ShiftRight') ? 4.6 : 2.9;
    speed = approach(speed, throttle * top, dt * (throttle && throttle * speed >= 0 ? 7.5 : 14));
    turn = approach(turn, side * 1.95, dt * 17);
    lead.yawRate = turn;
    lead.heading += turn * dt;
    // Limit the velocity normal to each edge to what the tyres can stop in the
    // remaining distance. Tangential motion, including reverse, is unchanged.
    const { x, y } = sim.state;
    let vx = Math.cos(lead.heading) * speed, vy = Math.sin(lead.heading) * speed;
    const edge = (nx, ny, distance) => {
      const inward = vx * nx + vy * ny;
      const limit = distance > 0 ? -Math.min(6 * distance, Math.sqrt(11 * distance)) : Math.min(1, -distance * 6);
      if (inward < limit) { vx += (limit - inward) * nx; vy += (limit - inward) * ny; }
    };
    edge(-1, 0, 78.1 - x); edge(1, 0, x - 66);
    edge(0, -1, 28.5 - y); edge(0, 1, y - 8.5);
    edge(-0.8, 0.6, 0.6 * (y - 9) - 0.8 * (x - 72.3)); // waterfront
    const avoid = (dx, dy, radius) => {
      const d = Math.hypot(dx, dy);
      if (d > 0) edge(dx / d, dy / d, d - radius);
    };
    avoid(x - clamp(x, 68.1, 73.3), y - clamp(y, 15, 27.4), 0.8);
    avoid(x - 76.4, y - 25.8, 0.75);
    avoid(x - 76.2, y - 13.6, 0.75);
    lead.vx = vx; lead.vy = vy;
    sim.step(dt);
  }
  return { reset, drive, tick(dt) { sim.step(dt); drywall.tick(dt); } };
}
