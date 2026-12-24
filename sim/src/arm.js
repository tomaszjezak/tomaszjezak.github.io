// Kinematics of the seven-joint arm: where the flange is for given joint angles, and which angles bring it somewhere.
const R2 = Math.SQRT1_2;
// Each link in the frame of the one before: position, and turn as a quaternion (w, x, y, z). Joints turn about z.
export const LINKS = [
  { p: [0, 0, 0.1575], q: [1, 0, 0, 0] },
  { p: [0, 0, 0.2025], q: [0, 0, R2, R2] },
  { p: [0, 0.2045, 0], q: [0, 0, R2, R2] },
  { p: [0, 0, 0.2155], q: [R2, R2, 0, 0] },
  { p: [0, 0.1845, 0], q: [0, 0, R2, R2] },
  { p: [0, 0, 0.2155], q: [R2, R2, 0, 0] },
  { p: [0, 0.081, 0], q: [0, 0, R2, R2] },
];
export const FLANGE = 0.045, SHOULDER = 0.36;
const LIMIT = [6.2, 2.05, 3, 2.4, 3, 2.2, 7];
// The posture it returns to when the task leaves freedom: elbow up. Joints 1 and 7 have no favourite.
const EASY = [0, 0.1, 0, -1.8, 0, 0, 0], PULL = [0, 0.0002, 0.004, 0.0002, 0.003, 0, 0];

const turn = (q, v) => { // rotate v by q
  const [w, x, y, z] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]);
  return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx];
};
const times = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Joint origins, joint axes, and the flange with its x and z directions, all in the frame of the arm's foot. */
export function forward(angles) {
  let p = [0, 0, 0], q = [1, 0, 0, 0];
  const at = [], axis = [];
  LINKS.forEach((l, i) => {
    const d = turn(q, l.p);
    p = [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
    q = times(q, l.q);
    at.push(p); axis.push(turn(q, [0, 0, 1]));
    q = times(q, [Math.cos(angles[i] / 2), 0, 0, Math.sin(angles[i] / 2)]);
  });
  const z = turn(q, [0, 0, 1]);
  return { at, axis, x: turn(q, [1, 0, 0]), z, p: p.map((v, k) => v + z[k] * FLANGE) };
}

/** Moves `angles` a few steps towards the flange pose (position, direction z, upright x). Returns the distance left in metres. */
export function reach(angles, p, z, x, rounds = 4) {
  const y = cross(z, x), A = Array.from({ length: 7 }, () => new Float64Array(8));
  let left = 0;
  for (let n = 0; n < rounds; n++) {
    const f = forward(angles), fy = cross(f.z, f.x);
    const e = [p[0] - f.p[0], p[1] - f.p[1], p[2] - f.p[2]];
    left = Math.hypot(...e);
    const spin = [cross(f.x, x), cross(fy, y), cross(f.z, z)], W = 0.3;
    const most = Math.min(1, 0.12 / (left || 1));
    const err = [...e.map(v => v * most), ...[0, 1, 2].map(k => (spin[0][k] + spin[1][k] + spin[2][k]) * 0.5 * W)];
    const J = f.at.map((o, i) => { const a = f.axis[i]; return [...cross(a, [f.p[0] - o[0], f.p[1] - o[1], f.p[2] - o[2]]), a[0] * W, a[1] * W, a[2] * W]; });
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 7; j++) { let s = 0; for (let k = 0; k < 6; k++) s += J[i][k] * J[j][k]; A[i][j] = s; }
      A[i][i] += 0.0004 + PULL[i];
      A[i][7] = PULL[i] * (EASY[i] - angles[i]);
      for (let k = 0; k < 6; k++) A[i][7] += J[i][k] * err[k];
    }
    for (let i = 0; i < 7; i++) for (let r = i + 1; r < 7; r++) { const m = A[r][i] / A[i][i]; for (let c = i; c < 8; c++) A[r][c] -= m * A[i][c]; }
    const d = new Float64Array(7);
    for (let i = 6; i >= 0; i--) { let s = A[i][7]; for (let c = i + 1; c < 7; c++) s -= A[i][c] * d[c]; d[i] = s / A[i][i]; }
    for (let i = 0; i < 7; i++) angles[i] = Math.min(LIMIT[i], Math.max(-LIMIT[i], angles[i] + Math.min(0.25, Math.max(-0.25, d[i]))));
  }
  return left;
}
