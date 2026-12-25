// Carves valleys: every cell sends its water to its lowest neighbour; steep cells with much water wear down fastest.
// usage: node tools/rivers.mjs WIDTH HEIGHT PUSH OUT (32 bit floats, metres)
import { readFileSync, writeFileSync } from 'node:fs';
const [w, h, from, to] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5]], n = w * h, b = readFileSync(from), push = new Float32Array(b.buffer, b.byteOffset, n);
const z = new Float32Array(n), next = new Int32Array(n), away = new Float32Array(n), water = new Float32Array(n), busy = []; let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
for (let i = 0; i < n; i++) { const x = i % w, y = i / w | 0; if (push[i] > 0.02 && x > 1 && y > 1 && x < w - 2 && y < h - 2) { busy.push(i); z[i] = push[i] * 0.25 + rnd() * 0.02; } }
const D = [[-1, 0, 1], [1, 0, 1], [0, -1, 1], [0, 1, 1], [-1, -1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [1, 1, 1.4142]].map(([x, y, l]) => [y * w + x, l]), order = Int32Array.from(busy), rounds = 260;
for (let r = 0; r < rounds; r++) {
  for (const i of order) { let best = 0, k = i, l = 1; for (const [d, m] of D) { const s = (z[i] - z[i + d]) / m; if (s > best) { best = s; k = i + d; l = m; } } next[i] = k; away[i] = l; water[i] = 1; if (k === i) { let low = 1e9; for (const [d] of D) low = Math.min(low, z[i + d]); z[i] = low + 0.0008; } }
  order.sort((a, c) => z[c] - z[a]);
  for (const i of order) if (next[i] !== i) water[next[i]] += water[i];
  for (let q = order.length - 1; q >= 0; q--) { const i = order[q], k = next[i]; const up = z[i] + push[i] * 0.017; if (k === i) { z[i] = Math.min(up, push[i] * 2); continue; } const f = 0.0165 * Math.sqrt(water[i]) / away[i]; z[i] = Math.max((up + f * z[k]) / (1 + f), z[k]); if (z[i] - z[k] > 0.115 * away[i]) z[i] = z[k] + 0.115 * away[i]; }
}
writeFileSync(to, Buffer.from(z.buffer));
