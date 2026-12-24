// Physics: MuJoCo carries the machine on its springs, turns its joints, and lets it bump into loose things and walls.
import { props, solids } from './plan.js';
import { BODY, LAG, TOOL, actuators, robotXml } from './robot.js';
import { forward, reach } from './arm.js';

const STEP = 0.005;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

function sceneXml() {
  const quat = a => `${Math.cos(a / 2)} 0 0 ${Math.sin(a / 2)}`;
  // What touches what: floor 1, base and loose things 2, walls 4, the tool and its load 8 (loose things only).
  const walls = solids().map((b, i) => `<geom name="wall${i}" type="box" pos="${b.x} ${b.y} ${b.h / 2}" quat="${quat(b.angle)}" size="${b.hs} ${b.hd} ${b.h / 2}" contype="4" conaffinity="0" friction="0.3"/>`);
  const loose = props.map((p, i) => `<body name="prop${i}" pos="${p.x} ${p.y} ${p.z + 0.002}" quat="${quat(p.yaw)}"><freejoint/><geom type="${p.kind === 'bucket' ? 'cylinder' : 'box'}" size="${p.size.join(' ')}" mass="${p.mass}" contype="2" conaffinity="15" friction="0.45 0.01 0.001" condim="4" solref="0.012 1"/></body>`);
  return `<mujoco><compiler angle="radian" autolimits="true"/><option timestep="${STEP}" integrator="implicitfast" iterations="30" ls_iterations="20"><flag sleep="enable"/></option>
    <worldbody><geom name="floor" type="plane" size="0 0 .01" contype="1" conaffinity="0" friction="0.7"/>${robotXml()}${walls.join('')}${loose.join('')}</worldbody>
    <actuator>${actuators}</actuator></mujoco>`;
}

export function createSim(mujoco, start) {
  const model = mujoco.MjModel.from_xml_string(sceneXml()), data = new mujoco.MjData(model);
  const find = (kind, name) => { const o = model[kind](name), n = o.id; o.delete(); return n; };
  const body = name => find('body', name), geom = name => find('geom', name);
  const adr = name => { const j = model.jnt(name), n = j.id; j.delete(); return [model.jnt_qposadr[n], model.jnt_dofadr[n]]; };
  const base = body('base'), deck = body('deck'), tool = body('tool'), load = body('load'), loadGeom = geom('load'), firstProp = body('prop0');
  const [liftQ] = adr('lift'), [armQ] = adr('joint1');
  const boxes = solids().map((b, i) => ({ ...b, geom: geom(`wall${i}`), up: false, cos: Math.cos(b.angle), sin: Math.sin(b.angle) }));
  const REST = [0, -0.3, 0, -2, 0, 0.2, Math.PI];
  const angles = Float64Array.from(REST), before = Float64Array.from(REST);
  const want = { x: 0, y: 0, face: null, fast: 1.5 };
  const state = { x: 0, y: 0, heading: 0, speed: 0, spin: 0, lift: 0, off: 0, tipped: 0 };
  let tick = 0, spare = 0, v = 0, w = 0;

  function place([x, y], heading) {
    mujoco.mj_resetData(model, data);
    data.qpos.set([x, y, 0.005, Math.cos(heading / 2), 0, 0, Math.sin(heading / 2)]);
    angles.set(REST); before.set(REST);
    for (let i = 0; i < 7; i++) { data.qpos[armQ + i] = REST[i]; data.ctrl[3 + i] = REST[i]; }
    v = w = 0; tick = 0; state.tipped = 0;
    mujoco.mj_forward(model, data);
    read();
  }

  function read() {
    const q = data.qpos, d = data.qvel;
    state.x = q[0]; state.y = q[1];
    state.heading = Math.atan2(2 * (q[3] * q[6] + q[4] * q[5]), 1 - 2 * (q[5] ** 2 + q[6] ** 2));
    state.speed = d[0] * Math.cos(state.heading) + d[1] * Math.sin(state.heading);
    state.spin = d[5]; state.lift = q[liftQ];
    state.tipped = 1 - 2 * (q[4] ** 2 + q[5] ** 2) < 0.6 ? state.tipped + STEP : 0;
  }

  // Turns a wish ("go that way on the sheet") into wheel speeds, and slides along walls instead of into them.
  function drive(dt) {
    let { x, y } = want;
    const size = Math.hypot(x, y);
    if (size > 1) { x /= size; y /= size; }
    if (size > 0) for (const b of boxes) {
      if (!b.up) continue;
      const dx = state.x - b.x, dy = state.y - b.y, s = clamp(dx * b.cos + dy * b.sin, -b.hs, b.hs), d = clamp(-dx * b.sin + dy * b.cos, -b.hd, b.hd);
      const nx = dx - s * b.cos + d * b.sin, ny = dy - s * b.sin - d * b.cos, gap = Math.hypot(nx, ny);
      if (gap > 0.78 || gap < 1e-3) continue;
      const into = (x * nx + y * ny) / gap, near = clamp((0.78 - gap) / 0.14, 0, 1);
      if (into < 0) { x -= nx / gap * into * near; y -= ny / gap * into * near; }
      if (gap < 0.6) { x += nx / gap * 0.3; y += ny / gap * 0.3; }
    }
    const go = Math.hypot(x, y), face = go > 0.04 ? Math.atan2(y, x) : want.face ?? state.heading;
    let off = wrap(face - state.heading), ahead = 1;
    if (go > 0.04 && want.back && Math.abs(off) > Math.PI / 2) { off = wrap(off + Math.PI); ahead = -1; }
    const v1 = go * want.fast * Math.max(0, Math.cos(off)) ** 2 * ahead * (state.lift > 0.9 ? 0.6 : 1), w1 = clamp(off * 4.5, -2.4, 2.4);
    v += clamp(v1 - v, -3 * dt, 2.1 * dt); w += clamp(w1 - w, -7 * dt, 7 * dt);
    data.ctrl[0] = (v - w * BODY.track) / BODY.wheel; data.ctrl[1] = (v + w * BODY.track) / BODY.wheel;
  }

  const sim = {
    model, data, boxes, state, want, firstProp, body,
    ids: { base, deck, tool, load, first: body('link1'), left: body('left_roll'), right: body('right_roll'), casters: [0, 1, 2, 3].map(i => body(`caster${i}`)) },
    /** The arm's wish in the frame of the lift's deck: tool point, direction, upright, and the lift's height. Set by work.js. */
    aim: { p: [0.3, 0, 0.45], z: [1, 0, 0], x: [0, 0, 1], lift: 0 },
    before: () => {}, // called before every control step
    place,
    step(seconds) {
      spare = Math.min(spare + seconds, 0.05);
      while (spare >= STEP) {
        spare -= STEP;
        if (tick++ % 2 === 0) {
          const dt = 2 * STEP, { p, z, x } = sim.aim;
          sim.before(dt); drive(dt);
          state.off = reach(angles, [p[0] - z[0] * TOOL, p[1] - z[1] * TOOL, p[2] - z[2] * TOOL], z, x);
          for (let i = 0; i < 7; i++) { data.ctrl[3 + i] = angles[i] + clamp((angles[i] - before[i]) / dt, -6, 6) * LAG; before[i] = angles[i]; }
          data.ctrl[2] = sim.aim.lift;
        }
        mujoco.mj_step(model, data); read();
        if (state.tipped > 1.5) place([state.x, state.y], state.heading);
      }
    },
    /** Weight on the tool: a stud, a board, or nothing. */
    carry(kind) {
      const size = { stud: [1.15, 0.019, 0.045], board: [0.6, 0.6, 0.0063] }[kind] ?? [0.01, 0.01, 0.01];
      model.geom_size.set(size, loadGeom * 3);
      model.body_mass[load] = { stud: 3.4, board: 11 }[kind] ?? 0.05;
    },
    wall(box, up) { box.up = up; model.geom_contype[box.geom] = up ? 4 : 0; },
    /** Is anything loose, or the machine, standing where this wall goes? */
    clear(b) {
      const inside = (x, y, r) => { const dx = x - b.x, dy = y - b.y; return Math.abs(dx * b.cos + dy * b.sin) < b.hs + r && Math.abs(dy * b.cos - dx * b.sin) < b.hd + r; };
      if (inside(state.x, state.y, 0.5)) return false;
      const p = data.xpos;
      return props.every((_, i) => !inside(p[(firstProp + i) * 3], p[(firstProp + i) * 3 + 1], 0.25));
    },
    /** A world point and direction in the deck's frame. */
    onDeck(p, d) {
      const o = data.xpos, R = data.xmat, a = deck * 3, m = deck * 9, r = [p[0] - o[a], p[1] - o[a + 1], p[2] - o[a + 2]];
      const into = u => [0, 1, 2].map(k => R[m + k] * u[0] + R[m + 3 + k] * u[1] + R[m + 6 + k] * u[2]);
      return { p: into(r), d: into(d) };
    },
    fromBase(p, d) {
      const o = data.xpos, R = data.xmat, a = base * 3, m = base * 9, out = u => [0, 3, 6].map(k => R[m + k] * u[0] + R[m + k + 1] * u[1] + R[m + k + 2] * u[2]);
      return { p: out(p).map((c, k) => c + o[a + k]), d: out(d) };
    },
    point(b, local = [0, 0, 0]) { const o = data.xpos, R = data.xmat, a = b * 3, m = b * 9; return [0, 1, 2].map(k => o[a + k] + R[m + k * 3] * local[0] + R[m + k * 3 + 1] * local[1] + R[m + k * 3 + 2] * local[2]); },
  };
  for (const b of boxes) sim.wall(b, false);
  place(start.at, start.heading);
  const f = forward(angles); // rest pose of the tool, so nothing jumps at the start
  sim.aim.p = f.p.map((c, k) => c + f.z[k] * TOOL); sim.aim.z = f.z; sim.aim.x = f.x;
  return sim;
}
