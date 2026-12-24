// Finds a way through the doors: a flood over a 20 cm grid, then the straightest line down it.
import { solids } from './plan.js';

const CELL = 0.2, W = 104, H = 86, X0 = -10.4, Y0 = -8.6, ROOM = 0.66;
const boxes = solids().map(b => ({ ...b, c: Math.cos(b.angle), s: Math.sin(b.angle) }));
export const free = (x, y, room = ROOM) => boxes.every(b => { const dx = x - b.x, dy = y - b.y; return Math.abs(dx * b.c + dy * b.s) > b.hs + room || Math.abs(dy * b.c - dx * b.s) > b.hd + room; });
const blocked = new Uint8Array(W * H);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) blocked[j * W + i] = free(X0 + i * CELL, Y0 + j * CELL) ? 0 : 1;

const cell = ([x, y]) => {
  const ci = Math.round((x - X0) / CELL), cj = Math.round((y - Y0) / CELL);
  let best = -1, near = Infinity;
  for (let j = Math.max(0, cj - 5); j <= Math.min(H - 1, cj + 5); j++) for (let i = Math.max(0, ci - 5); i <= Math.min(W - 1, ci + 5); i++) {
    const d = (i - ci) ** 2 + (j - cj) ** 2;
    if (!blocked[j * W + i] && d < near) { near = d; best = j * W + i; }
  }
  return best;
};
const point = k => [X0 + (k % W) * CELL, Y0 + Math.floor(k / W) * CELL];
const straight = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1); for (let i = 1; i < n; i++) if (!free(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, ROOM - 0.06)) return false; return true; };

function flood(to) {
  const goal = cell(to), dist = new Int32Array(W * H).fill(-1);
  if (goal < 0) return dist;
  const queue = [goal];
  dist[goal] = 0;
  for (let h = 0; h < queue.length; h++) {
    const k = queue[h], i = k % W;
    for (const n of [i > 0 ? k - 1 : -1, i < W - 1 ? k + 1 : -1, k - W, k + W]) if (n >= 0 && n < W * H && !blocked[n] && dist[n] < 0) { dist[n] = dist[k] + 1; queue.push(n); }
  }
  return dist;
}

/** How far it is to drive from here to any other place, in metres. */
export function distances(from) { const dist = flood(from); return to => { const k = cell(to); return k < 0 || dist[k] < 0 ? Infinity : dist[k] * CELL; }; }

/** Corner points on the way, ending exactly at `to`, or null when there is none. */
export function route(from, to) {
  const dist = flood(to), start = cell(from);
  if (start < 0 || dist[start] < 0) return null;
  const path = [from];
  for (let k = start; dist[k] > 0;) {
    let next = k;
    const i = k % W;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const n = k + dj * W + di; if (i + di >= 0 && i + di < W && n >= 0 && n < W * H && dist[n] >= 0 && dist[n] < dist[next]) next = n; }
    path.push(point(k = next));
  }
  if (free(...to)) path.push(to);
  const corners = [];
  for (let a = 0; a < path.length - 1;) { let b = path.length - 1; while (b > a + 1 && !straight(path[a], path[b])) b--; corners.push(path[a = b]); }
  return corners.length ? corners : [to];
}
