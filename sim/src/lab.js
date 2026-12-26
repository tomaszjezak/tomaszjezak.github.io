// The robotics lab on the quay: a long glass front, a dark core, a white portal the robot finishes, and inside a line of arms,
// a gantry, a treadmill, a gallery and docks. Our own design; it shows no real building and no real product.
import * as THREE from 'three';
import { C, LAMPS, Rig, Shape, arm, carrier, enamel, hound, person, rooms, rover, tops, walker } from './machines.js';
import { MATTER, NOISE, dressed } from './matter.js';

const X0 = 68.4, X1 = 73.0, Y0 = 15.0, YA = 16.5, YP = 19.15, YQ = 21.35, Y1 = 27.3, H = 3.3, STRIPS = [69.35, 70.7, 72.05];
const smooth = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;
const bell = v => Math.exp(-v * v), lit = (c, v) => [...c.slice(0, 5), v], glass = { value: 0 };
const WHITE = [0.70, 0.705, 0.70, 0.42, 0, 0], DARK = [0.030, 0.033, 0.038, 0.38, 0.35, 0], FRAME = [0.022, 0.024, 0.028, 0.35, 0.4, 0], WALL = [0.40, 0.41, 0.42, 0.7, 0, 0], ROOF = [0.17, 0.175, 0.18, 0.8, 0, 0], SOLAR = [0.012, 0.022, 0.055, 0.12, 0.1, 0];

function house() {
  const g = new Shape(), at = w => { g.when = w; return g; };
  // The dark core: ribbed metal, a slot of light, a door, plant on its roof.
  at(0.05).box((X0 + X1) / 2, (Y0 + YA) / 2, 2.02, X1 - X0, YA - Y0, 4.04, DARK); for (let i = 0; i <= 12; i++) g.box(X1 + 0.02, Y0 + 0.03 + i * (YA - Y0 - 0.06) / 12, 2.02, 0.04, 0.035, 4.0, FRAME); for (let i = 0; i <= 36; i++) g.box(X0 + i * (X1 - X0) / 36, Y0 - 0.02, 2.02, 0.035, 0.04, 4.0, FRAME);
  at(0.75).box(X1 + 0.045, YA - 0.2, 2.0, 0.02, 0.05, 3.5, C.cool); g.box(X1 + 0.03, Y0 + 0.62, 0.45, 0.04, 0.44, 0.9, C.panel); g.box(X1 + 0.052, Y0 + 0.62, 0.5, 0.01, 0.36, 0.76, [0.02, 0.03, 0.04, 0.1, 0, 0]); g.box(X1 + 0.16, Y0 + 0.62, 0.99, 0.34, 0.66, 0.035, WHITE); g.box(X1 + 0.16, Y0 + 0.62, 0.966, 0.26, 0.5, 0.01, C.light);
  at(0.5).box((X0 + X1) / 2, (Y0 + YA) / 2, 4.07, X1 - X0 + 0.1, YA - Y0 + 0.1, 0.07, FRAME); for (const [x, y, w, d, h] of [[69.4, 15.6, 0.9, 0.7, 0.5], [70.8, 15.8, 0.7, 0.8, 0.36], [72.1, 15.6, 0.6, 0.6, 0.6]]) { g.soft(x, y, 4.1 + h / 2, w, d, h, 0.03, C.grey); for (let i = 0; i < 5; i++) g.box(x + w / 2 + 0.004, y, 4.16 + i * h / 6, 0.01, d * 0.8, 0.02, C.black); g.drum(x, y, 4.12 + h, Math.min(w, d) * 0.3, 0.05, 'z', C.black); }
  g.drum(71.5, 16.2, 4.9, 0.014, 1.6, 'z', C.alu, 0.006, 8); for (const z of [5.0, 5.3]) g.drum(71.5, 16.2, z, 0.05, 0.14, 'z', C.shell, 0.05, 10);
  // Floor plate, back wall, north end.
  at(0.0).box((X0 + X1) / 2, (YA + Y1) / 2, 0.02, X1 - X0 + 0.1, Y1 - YA, 0.04, WALL);
  at(0.15).box(X0, (YA + Y1) / 2, H / 2, 0.12, Y1 - YA, H, WALL); for (let i = 0; i < 9; i++) g.box(X0 + 0.066, YA + 0.6 + i * 1.2, H / 2, 0.012, 0.025, H, C.grey);
  // Columns, trusses, the thin roof with its edge of light.
  const bays = [16.6, 19.1, 21.4, 23.35, 25.3, 27.2];
  for (const [i, y] of bays.entries()) { at(0.12 + i * 0.03); for (const x of [X1 - 0.3, X0 + 0.16]) g.box(x, y, H / 2, 0.1, 0.1, H, C.shell); g.box((X0 + X1) / 2, y, H - 0.04, X1 - X0 - 0.2, 0.07, 0.06, C.shell); g.box((X0 + X1) / 2, y, H - 0.42, X1 - X0 - 0.4, 0.05, 0.045, C.shell); for (let k = 0; k < 10; k++) g.box(X0 + 0.42 + k * 0.42, y, H - 0.23, 0.03, 0.03, 0.5, C.shell, [0, k % 2 ? 0.85 : -0.85, 0]); }
  at(0.42).box((X0 + X1) / 2 + 0.2, (YA + Y1) / 2 + 0.15, H + 0.11, X1 - X0 + 0.75, Y1 - YA + 0.5, 0.16, WHITE); g.box((X0 + X1) / 2 + 0.2, (YA + Y1) / 2 + 0.15, H + 0.2, X1 - X0 + 0.55, Y1 - YA + 0.3, 0.02, ROOF);
  at(0.8).box(X1 + 0.578, (YA + Y1) / 2 + 0.15, H + 0.1, 0.012, Y1 - YA + 0.46, 0.035, C.cool); g.box(X1 + 0.3, (YA + Y1) / 2 + 0.15, H + 0.024, 0.05, Y1 - YA + 0.2, 0.012, C.light);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { at(0.55 + 0.02 * i); if (j === 1 && i % 3 === 1) { g.box(69.55 + j * 1.35, 17.5 + i * 1.42, H + 0.3, 1.0, 1.0, 0.2, WHITE); g.box(69.55 + j * 1.35, 17.5 + i * 1.42, H + 0.405, 0.86, 0.86, 0.02, [0.18, 0.24, 0.28, 0.08, 0, 0.5]); continue; } for (const d of [-0.33, 0.33]) { g.box(69.55 + j * 1.35, 17.5 + i * 1.42 + d, H + 0.34, 1.12, 0.6, 0.025, SOLAR, [0.24, 0, 0]); g.box(69.55 + j * 1.35, 17.5 + i * 1.42 + d, H + 0.332, 1.15, 0.63, 0.02, C.alu, [0.24, 0, 0]); for (const e of [-0.2, 0.2]) g.box(69.55 + j * 1.35 + e, 17.5 + i * 1.42 + d - 0.003, H + 0.354, 0.008, 0.6, 0.004, C.alu, [0.24, 0, 0]); } }
  // The glass front: posts and rails.
  const front = (a, b) => { const n = Math.round((b - a) / 0.98); for (let i = 0; i <= n; i++) { at(0.3 + 0.02 * i); g.box(X1, a + (b - a) * i / n, H / 2, 0.05, 0.016, H, FRAME); } at(0.35); for (const [z, h] of [[0.06, 0.08], [H - 0.04, 0.09]]) g.box(X1, (a + b) / 2, z, 0.07, b - a, h, FRAME); };
  front(YA + 0.03, YP); front(YQ, Y1); for (let i = 0; i <= 6; i++) { at(0.4); g.box(X0 + 0.1 + (X1 - X0 - 0.1) * i / 6, Y1, H / 2, 0.016, 0.05, H, FRAME); } for (const [z, h] of [[0.06, 0.08], [H - 0.04, 0.09]]) g.box((X0 + X1) / 2, Y1, z, X1 - X0, 0.075, h, FRAME);
  // The white portal; its gate is rolled up, a ring of light says where the robot stops.
  at(0.25); for (const y of [YP + 0.035, YQ - 0.035]) g.soft(X1 + 0.06, y, 1.86, 0.62, 0.12, 3.72, 0.02, WHITE); g.soft(X1 + 0.06, (YP + YQ) / 2, 3.08, 0.62, YQ - YP + 0.05, 1.28, 0.02, WHITE); at(0.82); for (const y of [YP + 0.1, YQ - 0.1]) g.box(X1 + 0.36, y, 1.26, 0.012, 0.022, 2.4, C.cool); g.box(X1 + 0.36, (YP + YQ) / 2, 2.45, 0.012, YQ - YP - 0.18, 0.022, C.cool);
  at(0.6).drum(X1 - 0.2, (YP + YQ) / 2, 2.6, 0.13, YQ - YP - 0.16, 'y', C.alu); g.box(X1 - 0.2, (YP + YQ) / 2, 2.4, 0.04, YQ - YP - 0.16, 0.12, C.amber); for (const y of [YP + 0.12, YQ - 0.12]) g.box(X1 - 0.2, y, 1.2, 0.08, 0.05, 2.4, C.graphite); at(0.85).hoop(71.7, 20.25, 0.043, 0.66, 0.014, 'z', C.ring); for (let i = 0; i < 5; i++) for (const e of [-0.46, 0.46]) g.box(72.55 + i * 0.28, 20.25 + e, 0.043, 0.16, 0.03, 0.006, C.ring);
  // Lamps under the roof.
  at(0.7); for (const x of STRIPS) { g.box(x, (YA + Y1) / 2, H - 0.5, 0.07, Y1 - YA - 0.4, 0.02, C.light); g.box(x, (YA + Y1) / 2, H - 0.475, 0.1, Y1 - YA - 0.36, 0.03, C.graphite); }
  // Gallery at the back: glass rail, desks with screens; below it docks and tool walls.
  at(0.5).box(69.1, 24.6, 1.52, 1.3, 5.2, 0.08, WHITE); for (const y of [22.1, 23.7, 25.4, 27.0]) g.box(69.68, y, 0.76, 0.06, 0.06, 1.5, C.shell); g.box(69.75, 24.6, 1.505, 0.012, 5.2, 0.03, C.cool); g.box(69.74, 24.6, 1.84, 0.02, 5.2, 0.02, C.alu);
  for (let i = 0; i < 11; i++) g.box(69.0, 21.98 - i * 0.12, 1.46 - i * 0.13, 0.62, 0.14, 0.025, C.wood); for (const x of [68.7, 69.3]) g.bar([x, 22.0, 1.4], [x, 20.7, 0.05], 0.03, 0.09, C.shell);
  for (let i = 0; i < 3; i++) { const y = 22.9 + i * 1.6; g.box(68.95, y, 1.88, 0.36, 0.9, 0.02, C.wood); for (const e of [-0.4, 0.4]) g.box(68.95, y + e, 1.72, 0.3, 0.02, 0.32, C.graphite); for (const e of [-0.22, 0.22]) { g.box(68.84, y + e, 2.06, 0.015, 0.36, 0.22, C.black); g.box(68.849, y + e, 2.06, 0.006, 0.33, 0.19, i === 1 && e > 0 ? lit(C.warm, 0.5) : C.screen); } }
  g.box(68.49, 24.6, 2.72, 0.03, 3.4, 0.5, C.black); for (let i = 0; i < 5; i++) { g.box(68.51, 23.24 + i * 0.68, 2.72, 0.01, 0.62, 0.42, lit(C.screen, 0.5 + 0.14 * (i % 3))); for (let k = 0; k < 6; k++) g.box(68.517, 23.02 + i * 0.68 + k * 0.088, 2.6 + 0.02 * ((k * 7 + i * 5) % 6), 0.004, 0.05, 0.06 + 0.04 * ((k * 7 + i * 5) % 6), k % 3 ? C.cool : C.go); }
  at(0.6); for (let i = 0; i < 5; i++) { const y = 22.5 + i * 0.62; g.box(68.56, y, 0.36, 0.2, 0.5, 0.72, C.graphite); g.box(68.665, y, 0.62, 0.008, 0.36, 0.022, i % 4 === 3 ? C.warm : C.go); g.box(68.95, y, 0.043, 0.5, 0.5, 0.004, C.grey); } // docks
  g.box(68.5, 26.35, 0.85, 0.04, 1.3, 1.0, C.graphite); for (let i = 0; i < 9; i++) { const y = 25.84 + i * 0.13, h = 0.16 + 0.05 * (i * 5 % 4); g.box(68.54, y, 1.2 - h / 2, 0.03, 0.03, h, i % 3 ? C.alu : C.amber); g.box(68.54, y, 1.2 - h - 0.05, 0.04, 0.045, 0.09, i % 2 ? C.red : C.blue); } g.box(68.7, 26.35, 0.42, 0.4, 1.3, 0.03, C.wood); for (const e of [-0.6, 0.6]) g.box(68.7, 26.35 + e, 0.21, 0.36, 0.04, 0.4, C.graphite); for (let i = 0; i < 4; i++) g.box(68.72, 25.9 + i * 0.3, 0.47, 0.12, 0.14, 0.07, [C.blue, C.alu, C.amber, C.grey][i]);
  g.box(68.5, 17.9, 1.5, 0.04, 2.2, 1.7, C.graphite); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const y = 16.95 + i * 0.17, h = 0.12 + 0.05 * ((i * 3 + r * 5) % 4), t = [C.alu, C.amber, C.alu, C.blue, C.alu, C.yellow][(i + r * 2) % 6]; g.box(68.54, y, 2.22 - r * 0.42 - h / 2, 0.025, 0.03 + 0.02 * (i % 2), h, t); g.box(68.54, y, 2.22 - r * 0.42 - h, 0.035, 0.05, 0.05, C.black); }
  // The line: belt on legs, pedestals for the arms, fences of glass with yellow feet; lanes on the floor.
  at(0.62).box(71.95, 24.3, 0.37, 0.46, 5.6, 0.06, C.black); for (const e of [-0.25, 0.25]) { g.box(71.95 + e, 24.3, 0.39, 0.035, 5.64, 0.11, C.alu); g.box(71.95 + e * 1.09, 24.3, 0.375, 0.006, 5.5, 0.02, C.ring); } for (let i = 0; i < 6; i++) for (const e of [-0.2, 0.2]) g.box(71.95 + e, 21.7 + i * 1.04, 0.18, 0.045, 0.045, 0.34, C.graphite); for (const y of [21.5, 27.1]) g.drum(71.95, y, 0.36, 0.055, 0.46, 'x', C.graphite);
  g.soft(71.95, 24.98, 0.98, 0.7, 0.36, 0.16, 0.04, C.shell); for (const e of [-0.32, 0.32]) g.box(71.95 + e, 24.98, 0.65, 0.05, 0.26, 0.6, C.shell); g.box(71.95, 24.98, 0.894, 0.5, 0.28, 0.01, C.ring); // the eye over the belt
  for (const y of [22.85, 24.55, 26.25]) { g.box(70.98, y, 0.09, 0.5, 0.5, 0.14, C.graphite); for (const [a, b] of [[-0.29, 0], [0.29, 0]]) g.box(70.98 + a, y + b, 0.044, 0.03, 0.62, 0.006, C.yellow); for (const b of [-0.31, 0.31]) g.box(70.98, y + b, 0.044, 0.6, 0.03, 0.006, C.yellow); }
  for (const x of [69.78, 70.42]) g.box(x, 24.0, 0.043, 0.03, 6.4, 0.005, C.yellow); for (let i = 0; i < 9; i++) g.box(70.1, 21.0 + i * 0.75, 0.043, 0.025, 0.3, 0.005, WHITE); g.box(72.62, 24.3, 0.043, 0.03, 5.8, 0.005, C.blue); g.box(71.0, 19.35, 0.043, 3.6, 0.03, 0.005, C.yellow);
  // The south cell: rails of the gantry on posts, a treadmill, a bench with a frame being built.
  at(0.58); for (const [x, y] of [[69.2, 16.75], [72.75, 16.75], [69.2, 19.0], [72.75, 19.0]]) g.box(x, y, 1.2, 0.09, 0.09, 2.4, C.amber); for (const x of [69.2, 72.75]) { g.box(x, 17.87, 2.42, 0.1, 2.4, 0.1, C.graphite); g.box(x, 17.87, 2.475, 0.03, 2.4, 0.02, C.alu); }
  g.soft(72.15, 17.7, 0.13, 0.5, 1.3, 0.16, 0.03, C.graphite); g.box(72.15, 17.7, 0.212, 0.36, 1.2, 0.006, C.black); for (const e of [-0.24, 0.24]) { g.box(72.15 + e, 17.7, 0.215, 0.012, 1.2, 0.012, C.ring); g.bar([72.15 + e, 18.2, 0.2], [72.15 + e, 18.3, 1.0], 0.03, 0.03, C.alu); } g.box(72.15, 18.31, 1.02, 0.52, 0.03, 0.16, C.black); g.box(72.15, 18.292, 1.02, 0.44, 0.004, 0.11, C.screen);
  g.box(70.3, 17.7, 0.4, 0.8, 1.3, 0.05, C.alu); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.box(70.3 + a * 0.35, 17.7 + b * 0.6, 0.2, 0.05, 0.05, 0.36, C.graphite); for (let i = 0; i < 3; i++) g.soft(70.3, 17.3 + i * 0.4, 0.51, 0.5, 0.3, 0.16, 0.04, i === 1 ? C.graphite : C.shell);
  // Before the house: planters, seats, low lights in the paving.
  at(0.9); for (const y of [17.8, 23.0, 25.4]) { g.soft(73.38, y, 0.12, 0.24, 1.0, 0.24, 0.02, C.grey); for (let i = 0; i < 9; i++) g.ball(73.38 + 0.03 * (i % 3 - 1), y - 0.42 + i * 0.105, 0.28 + 0.03 * (i * 7 % 3), 0.075, C.leaf, [1, 1, 1.1]); } for (let i = 0; i < 13; i++) if (i < 4 || i > 6) g.box(73.58, 16.7 + i * 0.86, 0.014, 0.03, 0.2, 0.012, C.cool);
  return g.mesh();
}

/** Outside on the grass: a course for walkers and rovers. */
function course() {
  const g = new Shape(); g.soft(77.35, 19.4, 0.025, 1.0, 5.4, 0.05, 0.02, [0.22, 0.225, 0.23, 0.85, 0, 0]); for (const e of [-0.46, 0.46]) g.box(77.35 + e, 19.4, 0.052, 0.025, 5.3, 0.004, C.yellow); for (let i = 0; i < 6; i++) g.box(77.35, 17.0 + i * 0.96, 0.052, 0.5, 0.02, 0.004, WHITE);
  for (let i = 0; i < 4; i++) g.box(77.35, 20.2 + i * 0.13, 0.05 + 0.035 * (i + 1), 0.86, 0.13, 0.07 * (i + 1), i % 2 ? C.panel : C.grey); g.box(77.35, 20.86, 0.19, 0.86, 0.4, 0.28, C.panel); g.box(77.35, 21.32, 0.178, 0.86, 0.6, 0.025, C.grey, [-0.5, 0, 0]); for (let i = 0; i < 3; i++) g.box(77.35, 21.14 + i * 0.16, 0.285 - i * 0.087, 0.86, 0.03, 0.012, C.yellow, [-0.5, 0, 0]);
  for (const [x, y] of [[76.7, 17.2], [78.0, 17.2], [76.7, 22.2], [78.0, 22.2]]) { g.drum(x, y, 0.16, 0.055, 0.3, 'z', C.amber, 0.012, 14); g.drum(x, y, 0.17, 0.042, 0.05, 'z', WHITE, 0.034, 14); g.box(x, y, 0.012, 0.15, 0.15, 0.024, C.amber); g.drum(x, y, 0.325, 0.014, 0.03, 'z', C.warm, 0.014, 8); }
  for (const y of [16.8, 22.4]) { g.drum(78.2, y, 0.55, 0.018, 1.1, 'z', C.graphite, 0.018, 8); g.box(78.13, y, 1.08, 0.18, 0.05, 0.03, C.graphite); g.box(78.09, y, 1.063, 0.12, 0.04, 0.01, C.light); }
  const m = g.mesh(); m.translate(-0.75, 0, 0); return m;
}

/** Polished floor: the lamps under the roof lie on it as soft streaks. */
const polished = () => dressed(new THREE.MeshStandardMaterial({ color: 0x85898c, roughness: 0.22 }), 'polished', s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = (modelMatrix * vec4(position, 1.0)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vOn; ${NOISE} ${MATTER} ${LAMPS}`).replace('#include <color_fragment>', '#include <color_fragment>\nfloat worn = noise(vOn.xy * 1.6) * 0.6 + noise(vOn.xy * 7.0) * 0.4, lamp = lamps(vOn); diffuseColor.rgb *= 0.86 + 0.2 * worn; { vec2 j = abs(fract(vOn.xy / 1.9) - 0.5) * 1.9; diffuseColor.rgb *= 1.0 - 0.35 * smoothstep(0.935, 0.945, max(j.x, j.y)); }')
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = 0.14 + 0.22 * worn;')
    .replace('#include <emissivemap_fragment>', `{ vec3 r = reflect(normalize(vOn - cameraPosition), vec3(0.0, 0.0, 1.0)); float t = (${(H - 0.5).toFixed(2)} - vOn.z) / max(r.z, 0.02), f = 0.10 + 0.75 * pow(1.0 - r.z, 4.0), w = 0.06 + 0.10 * worn; vec2 p = vOn.xy + r.xy * t; float l = 0.0; ${STRIPS.map(x => `l += exp(-pow((p.x - ${x.toFixed(2)}) / w, 2.0));`).join(' ')}
      l *= smoothstep(${YA.toFixed(1)}, ${(YA + 0.4).toFixed(1)}, p.y) * smoothstep(${Y1.toFixed(1)}, ${(Y1 - 0.4).toFixed(1)}, p.y); totalEmissiveRadiance += (vec3(1.0, 0.97, 0.9) * l * f * 1.7 + diffuseColor.rgb * vec3(0.95, 0.94, 0.92) * mix(0.34, 0.42, night)) * lamp; }`);
}, { rooms, tops });
/** Real glass: one sees through it, and the sky on it where one looks along it. */
const glazing = () => dressed(new THREE.MeshStandardMaterial({ color: 0x0a1416, roughness: 0.04, transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true }), 'glazing', s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOn, vTurn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = (modelMatrix * vec4(position, 1.0)).xyz; vTurn = mat3(modelMatrix) * normal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vOn, vTurn; uniform float night, clear; ${NOISE}`).replace('#include <opaque_fragment>', `
    vec3 look = normalize(vOn - cameraPosition), n = normalize(vTurn); n *= -sign(dot(n, look)); n = normalize(n + 0.012 * (vec3(noise(floor(vOn.yz / vec2(0.98, 2.25)) * 3.7), noise(floor(vOn.yz / vec2(0.98, 2.25)) * 5.1), 0.5) - 0.5)); vec3 r = reflect(look, n); r.z = abs(r.z) + 0.02; float f = 0.045 + 0.8 * pow(1.0 - abs(dot(n, look)), 4.0);
    vec3 sky = textureLod(envMap, envMapRotation * r, 0.5).rgb * envMapIntensity; float a = 0.05 + f * 0.4; gl_FragColor = vec4((sky * f + reflectedLight.directSpecular * 0.5) * clear, a * clear);`).replace('#include <premultiplied_alpha_fragment>', '');
}, { clear: glass });

export function createLab(scene) {
  const grown = { value: 0 }, body = new THREE.Mesh(house(), enamel('house', { grown })), field = new THREE.Mesh(course(), enamel('field')), floor = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0 - 0.1, Y1 - YA), polished());
  body.castShadow = body.receiveShadow = field.castShadow = field.receiveShadow = floor.receiveShadow = true; body.frustumCulled = false; body.position.z = -0.028; floor.position.set((X0 + X1) / 2, (YA + Y1) / 2, 0.0135); // level with the road, so that one can drive in
  const pane = (w, h, x, y, z, turn) => { const g = new THREE.PlaneGeometry(w, h); g.rotateX(Math.PI / 2); g.rotateZ(turn); return g.translate(x, y, z); }, panes = [pane(YP - YA, H, X1, (YA + YP) / 2, H / 2, Math.PI / 2), pane(Y1 - YQ, H, X1, (YQ + Y1) / 2, H / 2, Math.PI / 2), pane(X1 - X0, H, (X0 + X1) / 2, Y1, H / 2, 0), pane(5.2, 0.3, 69.74, 24.6, 1.7, Math.PI / 2)].map(g => new THREE.Mesh(g, glazing()));
  for (const p of panes) p.renderOrder = 3; scene.add(body, field, floor, ...panes);
  // At night the light falls out on the paving.
  const spill = new THREE.Mesh(new THREE.PlaneGeometry(4.2, Y1 - YA + 2), dressed(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { night: { value: 0 }, power: { value: 0 } }, vertexShader: 'varying vec2 on; void main() { on = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `varying vec2 on; uniform float night, power; void main() { float a = exp(-on.x * 3.6) * smoothstep(0.0, 0.1, on.y) * smoothstep(1.0, 0.9, on.y); gl_FragColor = vec4(vec3(0.85, 0.86, 0.9) * a * night * power * 0.42, 1.0); }` }), 'spill'));
  spill.position.set(X1 + 2.1, (YA + Y1) / 2, 0.03); scene.add(spill);

  const rig = new Rig(scene); rig.root.position.z = -0.028; const LINE = [22.85, 24.55, 26.25], arms = LINE.map((y, i) => arm(rig, 70.98, y, 0.16, 1.12, i === 1 ? C.blue : C.shell)), STEP = 1.7, SPEED = 0.85, PERIOD = 3 * STEP / SPEED, LANE = 70.1, BELT = 0.4;
  const kinds = [['module', g => { g.soft(0, 0, 0.09, 0.24, 0.24, 0.18, 0.03, C.shell); g.box(0, 0, 0.09, 0.244, 0.244, 0.03, C.graphite); g.drum(0, 0, 0.185, 0.05, 0.02, 'z', C.blue); }], ['drive', g => { g.drum(0, 0, 0.09, 0.12, 0.18, 'z', C.graphite); g.hoop(0, 0, 0.13, 0.121, 0.008, 'z', C.ring); g.drum(0, 0, 0.185, 0.06, 0.02, 'z', C.alu); }], ['crate', g => { g.soft(0, 0, 0.09, 0.26, 0.22, 0.18, 0.02, C.amber); g.box(0, 0, 0.183, 0.18, 0.14, 0.01, C.black); }]];
  const pool = kinds.map(([name, make]) => Array.from({ length: 9 }, () => rig.joint(null, name, make))), carriers = Array.from({ length: 6 }, () => carrier(rig, 0.04));
  const bridge = rig.joint(null, 'bridge', g => { g.box(1.775, 0, 0.09, 3.7, 0.16, 0.14, C.shell); g.box(1.775, 0.082, 0.09, 3.3, 0.006, 0.02, C.ring); for (const x of [0, 3.55]) g.box(x, 0, 0.03, 0.16, 0.34, 0.1, C.graphite); }, 69.2, 17.8, 2.47), trolley = rig.joint(bridge, 'trolley', g => { g.soft(0, 0, 0.05, 0.3, 0.3, 0.26, 0.04, C.amber); g.drum(0, 0, -0.12, 0.05, 0.12, 'z', C.graphite); }), mast = rig.joint(trolley, 'mast', g => { g.box(0, 0, 0.62, 0.07, 0.07, 1.3, C.alu); g.soft(0, 0, -0.04, 0.2, 0.2, 0.08, 0.02, C.graphite); g.hoop(0, 0, -0.02, 0.09, 0.008, 'z', C.ring); }), load = rig.joint(mast, 'torso', g => { g.soft(0, 0, -0.18, 0.3, 0.22, 0.2, 0.05, C.shell); g.box(0, 0.112, -0.18, 0.18, 0.005, 0.05, C.ring); });
  const runner = walker(rig, 0.72), dogs = [hound(rig, 0.8), hound(rig, 0.68)], truck = rover(rig), scout = walker(rig, 0.68);
  const people = [person(rig, 69.4, 23.3, 1.56, 0), person(rig, 69.35, 25.7, 1.56, 0.6, C.panel), person(rig, 72.6, 26.7, 0.04, 2.6, C.panel), person(rig, 71.3, 18.5, 0.04, -0.7), person(rig, 74.35, 24.5, 0, -1.0, C.red), person(rig, 74.5, 24.95, 0, -1.6), person(rig, 73.45, 26.6, 0.0, 1.9)];
  rig.finish();
  rooms.value[0].set(X0 - 0.08, YA - 0.05, -0.1, 0); tops.value[0].set(X1 + 0.02, Y1 + 0.02, H + 0.02, 0);

  const missed = new Set(), hold = [0, 0, 0], v = new THREE.Vector3(); let clock = 0, power = 0, taken = -1;
  const path = (t, pts) => { const n = pts.length, i = Math.floor(t * n) % n, f = t * n - Math.floor(t * n), p = k => pts[(i + k + n) % n], q = c => { const [a, b, d, e] = [p(-1)[c], p(0)[c], p(1)[c], p(2)[c]]; return b + 0.5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); }; return [q(0), q(1)]; };
  const LOOP = [[77.35, 17.0], [77.35, 18.2], [77.35, 19.4], [77.35, 20.6], [77.35, 21.8], [77.0, 22.7], [76.4, 22.2], [76.35, 20.6], [76.4, 19.0], [76.4, 17.4], [76.8, 16.6]].map(([x, y]) => [x - 0.75, y]), ROUND = [[78.4, 18.0], [78.5, 19.6], [78.45, 21.2], [77.9, 23.0], [76.6, 23.6], [76.1, 21.8], [76.1, 19.4], [76.1, 17.0], [77.2, 16.0], [78.2, 16.5]].map(([x, y]) => [x - 0.6, y]);
  const height = (x, y) => Math.abs(x - 76.6) > 0.5 ? 0 : y < 20.13 ? 0.05 : y < 20.66 ? 0.05 + 0.07 * Math.ceil((y - 20.13) / 0.13) : y < 21.06 ? 0.33 : y < 21.6 ? 0.33 - (y - 21.06) * 0.52 : y < 22.1 ? 0.05 : 0, rise = dogs.map(() => 0);
  /** Where the hand of arm `i` is in its round: `u` seconds since it took its piece. */
  const round = (i, u) => {
    const y = LINE[i], cart = [LANE, y, 0.04 + 0.19 + i * 0.185 + 0.2], over = [71.95, y - 0.12, BELT + 0.62], keys = [[-1.0, ...over], [-0.35, 71.95, y - 0.35 * SPEED, BELT + 0.34], [0, 71.95, y, BELT + 0.19], [0.12, 71.95, y + 0.1, BELT + 0.21], [0.6, 71.6, y + 0.1, BELT + 0.8], [1.25, LANE, y, cart[2] + 0.3], [1.6, ...cart], [1.75, ...cart], [2.2, LANE + 0.1, y, cart[2] + 0.42], [3.2, 71.5, y - 0.2, BELT + 0.9], [PERIOD - 1.0, ...over]];
    let k = 0; while (k + 2 < keys.length && u > keys[k + 1][0]) k++; const [a, b] = [keys[k], keys[k + 1]], t = smooth(a[0], b[0], u); return [mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)];
  };

  return {
    grown, arms, dogs, walkers: [runner, scout], house: [body, floor, ...panes, rig.batch], /** The house by itself, for its small model. */ alone() { for (const o of [...dogs.map(d => d.body), scout.body, truck, ...people.filter(p => p.position.x > X1)]) o.scale.setScalar(0); rig.update(); }, PERIOD,
    /** `near`: 0 to 1, how much one is there; `want`: how far the house may be; `hand`: a point in the room an arm should follow. */
    tick(dt, want, night, hand) {
      grown.value += Math.max(-1, Math.min(dt / 4.2, want - grown.value)); if (want === 0) grown.value = 0; rig.batch.visible = field.visible = spill.visible = want > 0; if (!want) { for (const m of [body, floor, ...panes]) m.visible = false; power = rooms.value[0].w = 0; return; } const g = grown.value; body.visible = g > 0.001; floor.visible = g > 0.02; glass.value = smooth(0.55, 0.8, g); for (const p of panes) p.visible = glass.value > 0;
      power = g < 0.6 ? 0 : Math.min(1, power + dt / 1.6); rooms.value[0].w = power; spill.material.uniforms.night.value = night; spill.material.uniforms.power.value = power; const on = g > 0.62; clock += dt * (on ? 1 : 0);
      const T = clock + 2.4, n = Math.floor(T / PERIOD), counts = [0, 0, 0], used = (kind, x, y, z, turn) => { const o = pool[kind][counts[kind]++]; if (!o) return; o.visible = true; o.position.set(x, y, z); o.rotation.z = turn; o.scale.setScalar(1); };
      // Which arm follows the hand.
      let near = -1; if (hand) { let d = 1e9; arms.forEach((a, i) => { const q = Math.hypot(hand[1] - a.y, (hand[0] - a.x) * 0.5); if (q < d) { d = q; near = i; } }); }
      const step = (m, slot) => m - slot; // a carrier that stood at arm 0 in round m stands at arm k in round m + k
      const slide = u => smooth(2.6, 4.6, u);
      arms.forEach((a, i) => {
        const lag = i * 0.3, u = ((T - lag) % PERIOD + PERIOD) % PERIOD, m = Math.floor((T - lag) / PERIOD), w = u > PERIOD - 1 ? u - PERIOD : u, [x, y, z] = round(i, w); hold[i] += ((near === i ? 1 : 0) - hold[i]) * Math.min(1, dt * 6);
        const h = hold[i]; let tx = x, ty = y, tz = z; if (h > 0.001 && hand) { v.set(hand[0] - a.x, hand[1] - a.y, hand[2] - 0.6); const far = v.length(), k = Math.min(1, a.reach / far); a.hx = a.x + v.x * k; a.hy = a.y + v.y * k; a.hz = Math.max(0.5, 0.6 + v.z * k); }
        if (a.hx !== undefined) { tx = mix(x, a.hx, h); ty = mix(y, a.hy, h); tz = mix(z, a.hz, h); } a.at.x = tx; a.at.y = ty; a.at.z = tz; a.at.grip = w > -0.05 && w < 1.68 && h < 0.3 ? 0.118 : 0.15; a.at.turn = 0; a.pose();
        // Its pieces: on the belt, in the hand, on the carriers.
        for (let r = m - 3; r <= m + 1; r++) {
          const s = T - lag - r * PERIOD, kind = ((r * 3 + i) % 3 + 3) % 3, id = r * 3 + i; if (s > -0.02 && s < 0.1 && h > 0.3) missed.add(id);
          if (s < 0 || missed.has(id)) { const py = LINE[i] + SPEED * s; if (py > 21.45 && py < 27.15) used(kind, 71.95, py, BELT, 0); }
          else if (s < 1.68) used(kind, a.at.x, a.at.y, a.at.z - 0.18, 0);
          else { const passed = Math.floor((T - r * PERIOD) / PERIOD), py = LINE[i] + STEP * (passed + slide(T - Math.floor(T / PERIOD) * PERIOD)); if (py < 27.9) used(kind, LANE, py, 0.04 + 0.19 + i * 0.185, 0); }
        }
      });
      for (const [k, list] of pool.entries()) for (let i = counts[k]; i < list.length; i++) list[i].scale.setScalar(0);
      if (missed.size > 40) missed.clear();
      carriers.forEach((c, i) => { const y = LINE[0] + STEP * (i - 2 + slide(T - n * PERIOD)); c.position.set(LANE, y, 0.04); c.scale.setScalar(y > 27.9 || y < 19.6 ? 0 : 1); c.rotation.z = Math.PI / 2; });
      // The gantry carries a body from the bench to the treadmill side and back.
      { const t = (clock * 0.11) % 1, k = smooth(0.12, 0.36, t) - smooth(0.62, 0.86, t), dip = bell(((t + 0.03) % 1 - 0.05) / 0.035) + bell((t - 0.49) / 0.045); bridge.position.y = mix(17.3, 18.45, k); trolley.position.x = mix(1.1, 2.0, smooth(0.16, 0.4, t) - smooth(0.6, 0.84, t)); mast.position.z = -0.35 - 1.1 * Math.min(1, dip); load.scale.setScalar(t > 0.02 && t < 0.49 ? 1 : 0.001); }
      runner.go(72.15, runner.at.y - dt * 0.3 * (on ? 1 : 0), -Math.PI / 2, 0.21, dt); runner.body.position.y = 17.75;
      for (const [i, d] of dogs.entries()) { const s = clock * (i ? 0.045 : 0.052) + i * 0.45, t = i ? 1 - s % 1 : s % 1, way = i ? ROUND : LOOP, [x, y] = path((t + 1) % 1, way), [x2, y2] = path((t + (i ? -0.004 : 0.004) + 1) % 1, way), z = height(x, y); rise[i] += (z - rise[i]) * Math.min(1, dt * 9); d.go(x, y, Math.atan2(y2 - y, x2 - x), rise[i], dt); }
      { const s = clock * 0.03, [x, y] = path((s + 0.2) % 1, ROUND), [x2, y2] = path((s + 0.205) % 1, ROUND); truck.position.set(x, y, 0.005); truck.rotation.z = Math.atan2(y2 - y, x2 - x); for (const w of truck.wheels) w.rotation.y += dt * 4.4; }
      { const s = (clock * 0.035) % 2, k = s < 1 ? s : 2 - s; scout.go(75.3, mix(19.8, 25.8, k), (s < 1 ? 1 : -1) * Math.PI / 2, 0.02, dt); }
      rig.update();
    },
  };
}
