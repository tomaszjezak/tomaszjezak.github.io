// Physics: MuJoCo carries the robot on its springs, turns its joints, and lets it push loose things about.
import { robot } from './robot.js';
import { reach } from './arm.js';

const STEP = 0.005, GRIP = 0.85, FAST = 6; // FAST: above this speed (m/s) it crosses the map and touches nothing
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

function sceneXml(props) {
  const quat = a => `${Math.cos(a / 2)} 0 0 ${Math.sin(a / 2)}`, { body, lift, chain } = robot, [hx, hy] = body.half, n = chain.length;
  // What touches what: floor 1, the robot's body and loose things 2, the tool and its load 4 (loose things only).
  const loose = props.map((p, i) => `<body name="prop${i}" pos="${p.x} ${p.y} ${p.z + 0.002}" quat="${quat(p.yaw)}"><freejoint/><geom type="${p.kind === 'bucket' ? 'cylinder' : 'box'}" size="${p.size.join(' ')}" mass="${p.mass}" contype="2" conaffinity="7" friction="0.45 0.01 0.001" condim="4" solref="0.012 1"/></body>`).join('');
  const casters = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => `<body pos="${a * hx * 0.8} ${b * hy * 0.85} 0.05"><joint type="slide" axis="0 0 1" stiffness="70000" damping="4600" range="-0.05 0.05" springref="-0.018"/><geom type="sphere" size="0.05" mass="2" contype="0" conaffinity="1" condim="1" priority="2"/></body>`).join('');
  const arm = chain.reduceRight((inner, j, i) => {
    const next = chain[i + 1]?.p ?? robot.tips.stud.p, half = next.map(v => v / 2), l = Math.max(0.12, Math.hypot(...next)), m = j.mass, I = m * (l * l / 12 + 0.004);
    return `<body name="link${i + 1}" gravcomp="1" pos="${j.p.join(' ')}" quat="${j.q.join(' ')}"><inertial mass="${m}" pos="${half.join(' ')}" diaginertia="${I} ${I} ${I}"/><joint name="joint${i + 1}" axis="${j.axis.join(' ')}" armature="0.4" damping="3"/>${inner}</body>`;
  }, `<body name="hand"><geom type="sphere" size="0.07" pos="${robot.tips.stud.p.map(v => v * 0.7).join(' ')}" mass="1" contype="4" conaffinity="0"/></body><body name="load" gravcomp="0"><geom name="load" type="sphere" size="0.05" pos="${robot.tips.board.p.join(' ')}" mass="0.05" contype="0" conaffinity="0"/></body>`);
  return `<mujoco><compiler angle="radian" autolimits="true"/><option timestep="${STEP}" integrator="implicitfast" iterations="30" ls_iterations="20"><flag sleep="enable"/></option><worldbody>
    <geom name="floor" type="plane" size="0 0 .01" contype="1" conaffinity="0" friction="0.7"/>
    <body name="base"><freejoint/><geom name="body" type="box" size="${hx} ${hy} ${(body.high - body.low) / 2}" pos="0 0 ${(body.high + body.low) / 2}" mass="${body.mass}" contype="2" conaffinity="3" friction="0.3"/><geom type="box" size="${hx * 0.8} ${hy * 0.8} 0.06" pos="0 0 0.14" mass="${body.battery}" contype="0" conaffinity="0"/>${casters}
      <body name="deck" pos="${lift.p.join(' ')}"><joint name="lift" type="slide" axis="0 0 1" range="-0.02 ${lift.rise}" armature="4"/><geom type="sphere" size="0.15" mass="${lift.mass}" contype="0" conaffinity="0"/>${arm}</body></body>
    ${loose}</worldbody><actuator><position joint="lift" kp="45000" kv="4200" forcerange="-7000 7000"/>
    ${chain.map((_, i) => { const kp = [9000, 9000, 7000, 4000, 4000, 2000, 2000][i]; return `<position joint="joint${i + 1}" kp="${kp}" kv="${kp * 0.06}"/>`; }).join('')}</actuator></mujoco>`;
}
const LAG = 0.06; // kv / kp of the arm: how far ahead to aim so that it arrives on time

export function createSim(mujoco, props) {
  const model = mujoco.MjModel.from_xml_string(sceneXml(props)), data = new mujoco.MjData(model), n = robot.chain.length;
  const find = (kind, name) => { const o = model[kind](name), i = o.id; o.delete(); return i; }, body = name => find('body', name);
  const base = body('base'), deck = body('deck'), load = body('load'), shell = find('geom', 'body');
  const joint = model.jnt('joint1'), armQ = model.jnt_qposadr[joint.id]; joint.delete();
  const slide = model.jnt('lift'), liftQ = model.jnt_qposadr[slide.id]; slide.delete();
  const angles = Float64Array.from(robot.drive), solved = new Float64Array(n), before = Float64Array.from(angles);
  const mass = robot.body.mass + robot.body.battery + robot.lift.mass + robot.chain.reduce((s, j) => s + j.mass, 0) + 9;
  // Where the base should be: set by the pilot, with its speed.
  const lead = { x: 0, y: 0, heading: 0, vx: 0, vy: 0 };
  const state = { x: 0, y: 0, heading: 0, lift: 0, speed: 0, off: 0 };
  let tick = 0, spare = 0;

  function read() {
    const q = data.qpos, v = data.qvel;
    state.x = q[0]; state.y = q[1]; state.lean = Math.acos(clamp(1 - 2 * (q[4] ** 2 + q[5] ** 2), -1, 1)); state.speed = Math.hypot(v[0], v[1]); state.lift = q[liftQ];
    state.heading = Math.atan2(2 * (q[3] * q[6] + q[4] * q[5]), 1 - 2 * (q[5] ** 2 + q[6] ** 2));
  }

  // The hidden wheels push in any direction, as hard as they can grip, down at the floor: so it leans when it brakes.
  function drive() {
    const f = data.xfrc_applied, at = base * 6, q = data.qpos, v = data.qvel, speed = Math.hypot(lead.vx, lead.vy), fast = speed > FAST;
    model.geom_contype[shell] = model.geom_conaffinity[shell] = fast ? 0 : 2;
    if (fast || Math.hypot(lead.x - q[0], lead.y - q[1]) > 2.5) {
      q[0] = lead.x; q[1] = lead.y; q[3] = Math.cos(lead.heading / 2); q[4] = q[5] = 0; q[6] = Math.sin(lead.heading / 2);
      v[0] = lead.vx; v[1] = lead.vy; v[3] = v[4] = v[5] = 0; f.fill(0, at, at + 6);
      return;
    }
    const most = GRIP * mass * 9.81, wish = (k, p, u) => lead[p] + clamp((lead[k] - q[k === 'x' ? 0 : 1]) * 7, -1.2, 1.2) - u;
    let fx = mass * 16 * wish('x', 'vx', v[0]), fy = mass * 16 * wish('y', 'vy', v[1]);
    const l = Math.hypot(fx, fy) / most; if (l > 1) { fx /= l; fy /= l; }
    const c = data.xipos, h = c[base * 3 + 2], turn = clamp(wrap(lead.heading - state.heading) * 6, -3, 3) - v[5];
    f[at] = fx; f[at + 1] = fy; f[at + 2] = 0;
    // Active springs lean against the arm's weight, as far as their strength goes: it still sways, but does not fall.
    const ux = 2 * (q[4] * q[6] + q[3] * q[5]), uy = 2 * (q[5] * q[6] - q[3] * q[4]), level = (tip, turn) => clamp(26000 * tip - 3400 * turn, -2600, 2600);
    const ch = Math.cos(state.heading), sh = Math.sin(state.heading); // the turning speeds are told in the robot's own frame
    f[at + 3] = h * fy + level(uy, ch * v[3] - sh * v[4]); f[at + 4] = -h * fx + level(-ux, sh * v[3] + ch * v[4]);
    f[at + 5] = clamp(mass * 0.35 * 16 * turn, -900, 900);
  }

  const sim = {
    model, data, state, lead, firstProp: props.length ? body('prop0') : -1,
    joint: i => data.qpos[armQ + i],
    ids: { base, deck, first: body('link1'), last: body(`link${n}`) },
    /** The arm's wish in the frame of the rising part: tool, tool point, direction, upright, and the lift's height. */
    aim: { tip: robot.tips.stud, p: [0.4, 0, 0.3], z: [1, 0, 0], x: [0, 0, 1], lift: 0, start: robot.drive, fold: 1 },
    before: () => {},
    /** Puts the robot down somewhere else, at rest; loose things stay where they are. */
    place(x, y, heading, keep = false) {
      const first = data.qpos.length - 7 * props.length, loose = keep && Float64Array.from(data.qpos.subarray(first));
      mujoco.mj_resetData(model, data); if (keep) data.qpos.set(loose, first);
      data.qpos.set([x, y, 0, Math.cos(heading / 2), 0, 0, Math.sin(heading / 2)]);
      Object.assign(lead, { x, y, heading, vx: 0, vy: 0 });
      for (let i = 0; i < n; i++) { data.qpos[armQ + i] = angles[i]; data.ctrl[1 + i] = angles[i]; }
      mujoco.mj_forward(model, data); read();
    },
    step(seconds) {
      spare = Math.min(spare + seconds, 0.05);
      while (spare >= STEP) {
        spare -= STEP;
        if (tick++ % 2 === 0) {
          const dt = 2 * STEP, { tip, p, z, x, start, fold } = sim.aim;
          sim.before(dt); drive();
          solved.set(start); state.off = reach(robot.chain, tip, solved, p, z, x, 5);
          for (let i = 0; i < n; i++) angles[i] = solved[i] + (robot.drive[i] - solved[i]) * fold; // folding goes joint by joint
          for (let i = 0; i < n; i++) { data.ctrl[1 + i] = angles[i] + clamp((angles[i] - before[i]) / dt, -6, 6) * LAG; before[i] = angles[i]; }
          data.ctrl[0] = sim.aim.lift;
        }
        mujoco.mj_step(model, data); read();
      }
    },
    /** Weight on the hand: a stud, a board, or nothing. */
    carry(kind) { model.body_mass[load] = { stud: 2.4, board: 11 }[kind] ?? 0.05; },
    /** A world point and direction in the frame of the rising part. */
    onDeck(p, d) {
      const o = data.xpos, R = data.xmat, a = deck * 3, m = deck * 9, r = [p[0] - o[a], p[1] - o[a + 1], p[2] - o[a + 2]], into = u => [0, 1, 2].map(k => R[m + k] * u[0] + R[m + 3 + k] * u[1] + R[m + 6 + k] * u[2]);
      return { p: into(r), d: into(d) };
    },
    /** A point and direction on the robot, in the world. */
    fromBase(p, d) {
      const o = data.xpos, R = data.xmat, a = base * 3, m = base * 9, out = u => [0, 3, 6].map(k => R[m + k] * u[0] + R[m + k + 1] * u[1] + R[m + k + 2] * u[2]);
      return { p: out(p).map((c, k) => c + o[a + k]), d: out(d) };
    },
    point(b, local = [0, 0, 0]) { const o = data.xpos, R = data.xmat, a = b * 3, m = b * 9; return [0, 1, 2].map(k => o[a + k] + R[m + k * 3] * local[0] + R[m + k * 3 + 1] * local[1] + R[m + k * 3 + 2] * local[2]); },
  };
  return sim;
}
