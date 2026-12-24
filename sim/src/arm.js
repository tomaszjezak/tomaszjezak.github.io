// Kinematics of any arm given as data: where its tool is for given joint angles, and which angles bring it somewhere.
// A chain is a list of joints { p, q, axis, min, max, easy, pull }: place and turn in the frame of the joint before, the axis
// it turns about, its limits, the angle it likes, and how much it likes it. A tip is { p, z, x }: tool point, direction, upright.
export const rotate = (q, v) => { // v turned by q = (w, x, y, z)
  const [w, x, y, z] = q, a = 2 * (y * v[2] - z * v[1]), b = 2 * (z * v[0] - x * v[2]), c = 2 * (x * v[1] - y * v[0]);
  return [v[0] + w * a + y * c - z * b, v[1] + w * b + z * a - x * c, v[2] + w * c + x * b - y * a];
};
const times = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Joint origins and axes, and the tip, in the frame that carries the first joint. */
export function forward(chain, tip, angles) {
  let p = [0, 0, 0], q = [1, 0, 0, 0];
  const at = [], axis = [];
  chain.forEach((j, i) => {
    p = add(p, rotate(q, j.p)); q = times(q, j.q);
    at.push(p); axis.push(rotate(q, j.axis));
    const s = Math.sin(angles[i] / 2);
    q = times(q, [Math.cos(angles[i] / 2), j.axis[0] * s, j.axis[1] * s, j.axis[2] * s]);
  });
  return { at, axis, p: add(p, rotate(q, tip.p)), z: rotate(q, tip.z), x: rotate(q, tip.x) };
}

/** Moves `angles` a few steps so that the tip comes to point p, direction z, upright x. Returns the distance left in metres. */
export function reach(chain, tip, angles, p, z, x, rounds = 4) {
  const n = chain.length, y = cross(z, x), A = Array.from({ length: n }, () => new Float64Array(n + 1)), W = 0.3;
  let left = 0;
  for (let round = 0; round < rounds; round++) {
    const f = forward(chain, tip, angles), e = [p[0] - f.p[0], p[1] - f.p[1], p[2] - f.p[2]];
    left = Math.hypot(...e);
    const most = Math.min(1, 0.12 / (left || 1)), a = cross(f.x, x), b = cross(cross(f.z, f.x), y), c = cross(f.z, z);
    const err = [...e.map(v => v * most), ...a.map((v, k) => (v + b[k] + c[k]) * 0.5 * W)];
    const J = f.at.map((o, i) => { const u = f.axis[i]; return [...cross(u, [f.p[0] - o[0], f.p[1] - o[1], f.p[2] - o[2]]), u[0] * W, u[1] * W, u[2] * W]; });
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) { let s = 0; for (let k = 0; k < 6; k++) s += J[i][k] * J[j][k]; A[i][j] = s; }
      A[i][i] += 0.0004 + chain[i].pull;
      A[i][n] = chain[i].pull * (chain[i].easy - angles[i]);
      for (let k = 0; k < 6; k++) A[i][n] += J[i][k] * err[k];
    }
    for (let i = 0; i < n; i++) for (let r = i + 1; r < n; r++) { const m = A[r][i] / A[i][i]; for (let c2 = i; c2 <= n; c2++) A[r][c2] -= m * A[i][c2]; }
    const d = new Float64Array(n);
    for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let c2 = i + 1; c2 < n; c2++) s -= A[i][c2] * d[c2]; d[i] = s / A[i][i]; }
    for (let i = 0; i < n; i++) angles[i] = clamp(angles[i] + clamp(d[i], -0.25, 0.25), chain[i].min, chain[i].max);
  }
  return left;
}
