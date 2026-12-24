// The robot as data: what physics, reaching and the choreography need to know. How it looks is a separate file.
// Metres and kilograms. The base frame lies on the floor under the middle of the robot: x forward, y left, z up.
const I = [1, 0, 0, 0], X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
const joint = (p, axis, min, max, easy, pull, mass) => ({ p, q: I, axis, min, max, easy, pull, mass });
const FRONT = { p: [0.2, 0, 0], z: X, x: Z };

export const robot = {
  body: { half: [0.5, 0.38], low: 0.06, high: 0.8, mass: 250 },
  lift: { p: [0.12, 0, 0.95], rise: 1.7, mass: 30 }, // the frame that rises and carries the first joint
  chain: [
    joint([0, 0, 0], Z, -6.2, 6.2, 0, 0, 9),
    joint([0, 0, 0.05], Y, -2, 2.2, -0.5, 0.0003, 8),
    joint([0, 0, 0.62], Y, -0.2, 2.9, 1.9, 0.0003, 6),
    joint([0.3, 0, 0], X, -3, 3, 0, 0.003, 4),
    joint([0.28, 0, 0], Y, -2.3, 2.3, 0, 0, 3),
    joint([0.06, 0, 0], X, -6.2, 6.2, 0, 0.0004, 3),
  ],
  // One head, four tools: where each works, in the frame of the last joint.
  tips: { stud: FRONT, board: FRONT, screw: FRONT, finish: FRONT },
  // Where the hand takes a board and a stud, in the base frame.
  slots: { board: { p: [-0.42, 0, 0.95], yaw: Math.PI, pitch: -0.1 }, stud: { p: [0.1, 0.36, 0.86], yaw: 0, pitch: -Math.PI / 2 } },
  fold: { r: 0.42, z: 0.3, pitch: -0.5 }, // the hand while driving: distance and height from the first joint
  stand: { out: 0.95, ahead: 0.12 }, // where it works: so far from the wall, the arm so far in front of its middle
  far: 1.35, // how far the hand reaches from the first joint
};
