// The robot as data, read from its model (fold.js): what physics, reaching and the choreography need to know.
// Here x is forward, y left and z up, in metres and kilograms; the model itself has z forward, x left and y up.
import * as THREE from 'three';
import { createRobot } from './fold.js';

export const model = createRobot(THREE);
const { joints, tools, group, carriage } = model, v = new THREE.Vector3();
const arm = [['yaw', 'y'], ['shoulder', 'x'], ['elbow', 'x'], ['forearm', 'y'], ['wrist', 'x'], ['roll', 'y']];
export const pivots = arm.map(([name]) => joints[name]);

const deg = Math.PI / 180, turned = ({ x, y, z }) => [z, x, y];
const where = (node, offset = [0, 0, 0]) => { group.updateMatrixWorld(true); return turned(v.set(...offset).applyMatrix4(node.matrixWorld)); };
const minus = (a, b) => a.map((c, i) => c - b[i]);

function read() {
  model.pose('drive');
  const drive = pivots.map(p => p.value);
  joints.lift.set(0); for (const p of pivots) p.set(0);
  const deck = where(carriage), at = pivots.map(p => where(p));
  joints.lift.set(1); const rise = where(carriage)[2] - deck[2]; joints.lift.set(0);
  // How each joint likes to be, how strongly, and what it weighs. The first and the last may turn on and on.
  const like = [[0, 0, 8], [0.5, 0.0003, 7], [1.35, 0.0003, 5], [0, 0.003, 3], [-0.3, 0.0001, 2.5], [0, 0.0005, 2]];
  const chain = pivots.map((p, i) => {
    const [min, max] = i === 0 || i === 5 ? [-6.2, 6.2] : p.limits, [easy, pull, mass] = like[i];
    return { p: minus(at[i], i ? at[i - 1] : deck), q: [1, 0, 0, 0], axis: arm[i][1] === 'y' ? [0, 0, 1] : [0, 1, 0], min, max, easy, pull, mass };
  });
  // Working point of each tool, seen from the last joint. With the arm stretched up, a tool points up and its upper side is behind.
  const tips = Object.fromEntries([['stud', 'grip', 0, [0, 0.112, 0]], ['board', 'vacuum', 1, [0, 0.131, 0]], ['screw', 'driver', 2, [0, 0.263, 0]], ['finish', 'blade', 3, [0, 0.1005, -0.137]]]
    .map(([name, tool, index, offset]) => { joints.turret.set(index); return [name, { index, p: minus(where(tools[tool], offset), at[5]), z: [0, 0, 1], x: [-1, 0, 0] }]; }));
  model.pose('drive');
  return {
    drive, chain, tips, body: { half: [0.55, 0.4], low: 0.06, high: 1, mass: 150, battery: 220 }, lift: { p: deck, rise, mass: 26 },
    // Boards and studs stand in the well behind the spine; the hand reaches over and takes them by their upper end, from the back.
    slots: { board: { p: [-0.472, 0, 1.24], yaw: Math.PI, pitch: -Math.PI, below: 0.41 }, stud: { p: [-0.41, 0, 1.3], yaw: Math.PI, pitch: -Math.PI, below: 0 } },
    stand: { ahead: at[0][0] }, far: 1.45,
  };
}
export const robot = read();

// Shoulder, elbow and wrist lie in one plane, so the joints for a pose straight ahead of the turning column are known exactly:
// elbow always up. Pose: `az` round the column, `r` away from it, `z` above the deck, `pitch` of the tool. The solver in arm.js
// starts from here and only corrects what is left, so the arm never flips from one posture into another.
const upper = robot.chain[2].p[2], fore = robot.chain[3].p[2] + robot.chain[4].p[2], [out, , up] = robot.chain[1].p.map((c, i) => c + robot.chain[0].p[i]), hand = robot.chain[5].p[2];
export function posture({ az, r, z, pitch }, tip) {
  const l = hand + tip.p[2], x = r - Math.cos(pitch) * l - out, y = z - Math.sin(pitch) * l - up, d = Math.min(upper + fore - 0.004, Math.max(0.17, Math.hypot(x, y)));
  const shoulder = Math.atan2(x, y) - Math.acos((upper ** 2 + d ** 2 - fore ** 2) / (2 * upper * d)), elbow = Math.PI - Math.acos((upper ** 2 + fore ** 2 - d ** 2) / (2 * upper * fore));
  return [az, shoulder, elbow, 0, Math.PI / 2 - pitch - shoulder - elbow, 0];
}
