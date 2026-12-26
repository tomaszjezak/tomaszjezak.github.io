// Inside the fulfilment hall: shelves that are carried about by drive units, arms that pick from them, a belt. The units plan
// their way cell by cell and never share one. They can be called to a spot, and they can stand in letters.
import * as THREE from 'three';
import { C, Rig, Shape, arm, enamel, rooms, tops } from './machines.js';

const COLS = 8, ROWS = 5, X = c => 55.8 + 0.93 * c, Y = r => 15.05 + 0.9 * r, COUNT = 15, DESKS = [0, 2, 4], BELT = 54.12, FOOT = 54.86, STEP = 1.35; // cells a second
const LETTERS = [[0, 4], [1, 4], [2, 4], [1, 3], [1, 2], [1, 1], [1, 0], [6, 4], [6, 3], [6, 2], [6, 1], [6, 0], [5, 0], [4, 0], [4, 1]];
const smooth = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, mix = (a, b, t) => a + (b - a) * t;

function fittings() {
  const g = new Shape(); for (const y of [15.6, 17.4, 19.2]) { g.box(58.5, y, 3.2, 8.8, 0.07, 0.02, C.light); g.box(58.5, y, 3.225, 8.9, 0.1, 0.03, C.graphite); for (const x of [55, 58.5, 62]) g.box(x, y, 3.45, 0.012, 0.012, 0.45, C.graphite); }
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { g.box(X(c), Y(r), 0.0285, 0.12, 0.12, 0.003, C.black); g.box(X(c), Y(r), 0.0305, 0.05, 0.05, 0.002, C.panel); } // the marks the units find their way by
  g.box(BELT, 17.5, 0.42, 0.42, 5.8, 0.05, C.black); for (const e of [-0.23, 0.23]) { g.box(BELT + e, 17.5, 0.44, 0.035, 5.84, 0.1, C.alu); g.box(BELT + e * 1.085, 17.5, 0.43, 0.006, 5.7, 0.018, C.ring); } for (let i = 0; i < 6; i++) for (const e of [-0.18, 0.18]) g.box(BELT + e, 14.8 + i * 1.08, 0.21, 0.045, 0.045, 0.38, C.graphite);
  g.soft(BELT, 19.75, 0.98, 0.66, 0.42, 0.2, 0.04, C.shell); for (const e of [-0.3, 0.3]) g.box(BELT + e, 19.75, 0.62, 0.05, 0.24, 0.7, C.shell); g.box(BELT, 19.75, 0.875, 0.46, 0.3, 0.01, C.ring);
  for (const r of DESKS) { const y = Y(r); g.box(FOOT, y, 0.08, 0.4, 0.46, 0.13, C.graphite); g.box(FOOT + 0.32, y, 0.03, 0.035, 0.8, 0.006, C.yellow); for (const e of [-0.41, 0.41]) g.box(FOOT, y + e, 0.03, 0.6, 0.035, 0.006, C.yellow); g.bar([FOOT - 0.3, y + 0.4, 0], [FOOT - 0.3, y + 0.4, 1.5], 0.03, 0.03, C.graphite); g.box(FOOT - 0.28, y + 0.4, 1.55, 0.02, 0.32, 0.22, C.black); g.box(FOOT - 0.268, y + 0.4, 1.55, 0.004, 0.29, 0.19, C.screen); }
  return g.mesh();
}

export function createSwarm(scene) {
  const still = new THREE.Mesh(fittings(), enamel('hall')); still.castShadow = still.receiveShadow = true; scene.add(still);
  let seed = 19; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, TONES = [C.yellow, C.blue, C.panel, C.amber, C.grey];
  const rig = new Rig(scene), arms = DESKS.map((c, i) => arm(rig, FOOT, Y(c), 0.14, 1.0, i === 1 ? C.blue : C.shell));
  const pod = v => g => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.box(a * 0.34, b * 0.34, 0.86, 0.028, 0.028, 1.36, C.alu); for (let k = 0; k < 5; k++) g.box(0, 0, 0.26 + k * 0.31, 0.71, 0.71, 0.018, C.alu); let s = 7 + v * 31; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let k = 0; k < 4; k++) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (r() > 0.14) { const h = 0.15 + r() * 0.07; g.soft(a * 0.17, b * 0.17, 0.27 + k * 0.31 + h / 2, 0.29, 0.29, h, 0.02, TONES[r() * 5 | 0]); } };
  const units = Array.from({ length: COUNT }, (_, i) => ({ c: i % COLS, r: i < COLS ? 0 : 2, pc: 0, pr: 0, t: 1, goal: null, rest: rnd() * 3, turn: 0, body: rig.joint(null, 'drive unit', g => { g.soft(0, 0, 0.115, 0.56, 0.46, 0.15, 0.05, C.blue); g.drum(0, 0, 0.2, 0.17, 0.03, 'z', C.graphite); g.box(0.281, 0, 0.12, 0.004, 0.24, 0.022, C.light); g.box(-0.281, 0, 0.12, 0.004, 0.2, 0.016, C.warm); for (const e of [-1, 1]) g.drum(0, e * 0.2, 0.06, 0.06, 0.05, 'y', C.tyre); }), pod: rig.joint(null, `pod${i % 4}`, pod(i % 4)) }));
  for (const u of units) u.lamp = rig.joint(u.pod, 'lamp', g => { g.box(0, 0, 1.56, 0.74, 0.74, 0.02, [0.03, 0.12, 1.0, 0.5, 0, 2.4]); });
  for (const u of units) { u.pc = u.c; u.pr = u.r; }
  const parcels = Array.from({ length: 9 }, (_, i) => ({ x: 99, tone: i, node: rig.joint(null, `parcel${i % 3}`, g => { g.soft(0, 0, 0.08, 0.24, 0.22, 0.16, 0.02, [C.card, C.blue, C.yellow][i % 3]); g.box(0, 0, 0.162, 0.05, 0.224, 0.004, C.panel); }) })), marker = rig.joint(null, 'call', g => { g.hoop(0, 0, 0, 0.62, 0.02, 'z', C.ring); g.hoop(0, 0, 0, 0.36, 0.014, 'z', C.ring); });
  rig.finish(); rooms.value[1].set(53.68, 14.4, -0.1, 0); tops.value[1].set(63.24, 20.68, 3.6, 0);

  const key = (c, r) => c + r * COLS, held = new Map(); units.forEach((u, i) => held.set(key(u.c, u.r), i));
  let mode = 'work', glow = 0, left = 0, power = 0, clock = 0, place = null; const work = arms.map((_, i) => ({ u: i * 1.1, busy: false, parcel: null }));
  const free = () => { for (let k = 0; k < 60; k++) { const c = 1 + rnd() * (COLS - 1) | 0, r = rnd() * ROWS | 0; if (!units.some(u => u.goal && u.goal[0] === c && u.goal[1] === r)) return [c, r]; } return null; };
  const assign = cells => { const open = [...cells]; for (const u of units) { let b = 0; open.forEach((p, i) => { if (Math.hypot(p[0] - u.c, p[1] - u.r) < Math.hypot(open[b][0] - u.c, open[b][1] - u.r)) b = i; }); u.goal = open.splice(b, 1)[0]; u.rest = 0; } };
  function choose(u, i) {
    if (mode === 'work' && !u.goal) { if (u.rest > 0) return; const desk = DESKS.find(r => !units.some(o => o.goal && o.goal[0] === 0 && o.goal[1] === r || o.c === 0 && o.r === r)); u.goal = desk !== undefined && rnd() < 0.7 ? [0, desk] : free(); }
    if (!u.goal) return; if (u.c === u.goal[0] && u.r === u.goal[1]) { if (mode === 'work') { u.rest = u.c === 0 && DESKS.includes(u.r) ? 4.6 : 1.5 + rnd() * 5; u.goal = null; } return; }
    const d = (c, r) => Math.abs(c - u.goal[0]) + Math.abs(r - u.goal[1]), here = d(u.c, u.r), ways = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [u.c + a, u.r + b]).filter(([c, r]) => c >= 0 && r >= 0 && c < COLS && r < ROWS).sort((a, b) => d(...a) - d(...b) || rnd() - 0.5);
    for (const [c, r] of ways) { const o = held.get(key(c, r)); if (o === undefined) { if (d(c, r) > here && rnd() > 0.25) return; held.set(key(c, r), i); [u.pc, u.pr, u.c, u.r, u.t] = [u.c, u.r, c, r, 0]; return; }
      const other = units[o]; if (d(c, r) < here && other.t >= 1) { if (mode !== 'work') { [u.goal, other.goal] = [other.goal, u.goal]; return; } if (!other.goal && other.c > 0) other.rest = 0; } } // whoever stands in the way takes over the errand, or moves on
  }
  return {
    arms, meshes: [still, rig.batch], COUNT,
    /** Everybody to this spot on the floor. */
    call(x, y) { const c = Math.min(COLS - 1, Math.max(0, Math.round((x - X(0)) / 0.93))), r = Math.min(ROWS - 1, Math.max(0, Math.round((y - Y(0)) / 0.9))), all = []; for (let i = 0; i < COLS; i++) for (let j = 0; j < ROWS; j++) all.push([i, j]); assign(all.sort((a, b) => Math.hypot(a[0] - c, a[1] - r) - Math.hypot(b[0] - c, b[1] - r)).slice(0, COUNT)); mode = 'call'; left = 7; place = [X(c), Y(r)]; },
    spell() { assign(LETTERS); mode = 'letters'; left = 13; place = null; }, get mode() { return mode; },
    inside: (x, y) => x > 55.2 && x < 62.8 && y > 14.4 && y < 19.4,
    tick(dt, state, night) {
      const on = state > 0.62; still.visible = rig.batch.visible = state > 0.5; if (!still.visible) { power = 0; rooms.value[1].w = 0; return; } power = on ? Math.min(1, power + dt / 1.4) : 0; rooms.value[1].w = power; clock += dt;
      if (left > 0 && (left -= dt) <= 0) { mode = 'work'; place = null; for (const u of units) { u.goal = null; u.rest = rnd() * 2; } }
      const quick = mode === 'work' ? 1 : 2.1, show = smooth(0.55, 0.85, state);
      units.forEach((u, i) => {
        u.rest -= dt; if (u.t < 1) { u.t = Math.min(1, u.t + dt * STEP * quick); if (u.t >= 1) held.delete(key(u.pc, u.pr)); } if (u.t >= 1 && on) choose(u, i);
        const k = u.t < 1 ? smooth(0, 1, u.t) * 0.5 + u.t * 0.5 : 1, x = mix(X(u.pc), X(u.c), k), y = mix(Y(u.pr), Y(u.r), k), want = u.t < 1 ? Math.atan2(u.r - u.pr, u.c - u.pc) : u.turn; u.turn += Math.atan2(Math.sin(want - u.turn), Math.cos(want - u.turn)) * Math.min(1, dt * 9);
        const lift = u.t < 1 || u.goal ? 0.05 : 0.02; u.pod.position.set(x, y, lift); u.pod.scale.set(1, 1, Math.max(0.001, show)); u.body.position.set(x, y, 0.028); u.body.rotation.z = u.turn; u.body.scale.setScalar(Math.max(0.001, show));
      });
      arms.forEach((a, i) => {
        const w = work[i], y = Y(DESKS[i]), here = units.find(u => u.t >= 1 && u.c === 0 && u.r === DESKS[i] && u.rest > 0); if (!w.busy) { if (here && on && here.rest > 2.6) { w.busy = true; w.u = 0; w.parcel = parcels.find(p => p.x > 90) ?? null; if (w.parcel) w.parcel.x = 80; } } else w.u += dt;
        const rest = [FOOT - 0.45, y + 0.25, 1.3], shelf = [FOOT + 0.5, y, 0.98], keys = [[0, ...rest], [0.6, FOOT + 0.4, y + 0.1, 1.4], [0.95, ...shelf], [1.1, ...shelf], [1.5, FOOT + 0.35, y + 0.1, 1.45], [2.1, BELT + 0.05, y + 0.15, 1.2], [2.4, BELT, y + 0.1, 0.8], [2.5, BELT, y + 0.1, 0.8], [3.0, ...rest]]; let p = rest; if (w.busy) { let k = 0; while (k + 2 < keys.length && w.u > keys[k + 1][0]) k++; const [m, n] = [keys[k], keys[k + 1]], t = smooth(m[0], n[0], w.u); p = [1, 2, 3].map(q => mix(m[q], n[q], t)); } else p = [rest[0] + Math.sin(clock * 0.7 + i) * 0.08, rest[1], rest[2] + Math.sin(clock * 0.9 + i * 2) * 0.05];
        [a.at.x, a.at.y, a.at.z] = p; a.at.grip = w.busy && w.u > 1.02 && w.u < 2.45 ? 0.11 : 0.15; a.pose();
        if (w.parcel) { const n = w.parcel.node; if (w.u > 1.02 && w.u <= 2.45) { n.position.set(p[0], p[1], p[2] - 0.23); n.scale.setScalar(1); } else if (w.u > 2.45) { w.parcel.x = p[1]; w.parcel = null; } }
        if (w.busy && w.u > 3.0) w.busy = false;
      });
      for (const p of parcels) { if (p.x < 70) { p.x += dt * 0.55; if (p.x > 20.3) p.x = 99; p.node.position.set(BELT, p.x, 0.445); p.node.scale.setScalar(p.x > 90 ? 0 : 1); } else if (p.x > 90) p.node.scale.setScalar(0); }
      glow += ((mode === 'letters' ? 1 : 0) - glow) * Math.min(1, dt * 3); for (const u of units) u.lamp.scale.set(glow > 0.02 ? 1 : 0, glow > 0.02 ? glow : 0, 1); const beat = place ? 1 + 0.12 * Math.sin(clock * 6) : 0.001; marker.position.set(place?.[0] ?? 58, place?.[1] ?? 17, place ? 0.05 : -1); marker.scale.set(beat, beat, 1); rig.update();
    },
  };
}
