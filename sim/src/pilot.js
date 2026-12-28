// The robot drives in the yard. A collision removes the component into a wall, not the one along it.
import { road, stops } from './world.js';
import { robot } from './robot.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const approach = (v, target, step) => v + clamp(target - v, -step, step);

export function createPilot(sim, drywall, work) {
  const { lead } = sim;
  let speed = 0, turn = 0;
  function reset(index) {
    work.stop(); speed = turn = 0;
    const stop = stops[index], panel = drywall.panels.find(p => p.stop === index);
    if (!panel) {
      const p = road.point(stop.s + 3.6);
      sim.place(p.x, p.y, p.heading, true);
      return;
    }
    // In chapter pictures the robot is working at the middle section of its wall.
    const i = Math.floor(panel.sections.length / 2), middle = panel.sections[i], h = road.point(stop.s).heading;
    const along = (middle.x - stop.at[0]) * Math.cos(h) + (middle.y - stop.at[1]) * Math.sin(h) - robot.stand.ahead;
    const p = road.point(stop.s + along);
    sim.place(p.x, p.y, p.heading, true);
    work.begin(panel, i);
  }
  function drive(dt, keys) {
    const down = (key, arrow) => Number(keys.has(key) || keys.has(arrow));
    const throttle = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown');
    const side = down('KeyA', 'ArrowLeft') - down('KeyD', 'ArrowRight');
    const top = down('ShiftLeft', 'ShiftRight') ? 5.5 : 3.4;
    speed = approach(speed, throttle * top, dt * (throttle && throttle * speed >= 0 ? 9 : 16));
    turn = approach(turn, side * 2.1, dt * 18);
    lead.heading += turn * dt;
    // Leave room for the chassis along the lab front and both sides of the gate.
    const vx = Math.cos(lead.heading) * speed, vy = Math.sin(lead.heading) * speed;
    const inGate = lead.y > 19.7 && lead.y < 20.8;
    const x = clamp(lead.x + vx * dt, inGate ? 71.6 : 73.65, 78.7);
    const y = x < 73.65 ? clamp(lead.y + vy * dt, 19.71, 20.79) : clamp(lead.y + vy * dt, 14.6, 27.5);
    lead.vx = x === lead.x ? 0 : vx; lead.vy = y === lead.y ? 0 : vy;
    lead.x = x; lead.y = y;
    sim.step(dt);
  }
  return { reset, drive, tick(dt) { sim.step(dt); drywall.tick(dt); } };
}
