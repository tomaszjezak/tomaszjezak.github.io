// The map: one sheet, coast to coast. Metres, x east, y north. The outline is the United States, stretched where the places
// need room; the places are models at about one to seven, so the map is not to scale, like any good pictorial map.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const WEST = [[25, -60], [32.5, -53], [33.3, -31], [34, -19], [34.6, -4], [36, 1], [38, 6], [42, 20], [49.1, 47]]; // latitude to y: Southern California is drawn large
const bend = (table, v) => { for (let i = 1; i < table.length; i++) if (v <= table[i][0] || i === table.length - 1) { const [a, p] = table[i - 1], [b, q] = table[i]; return p + (q - p) * (v - a) / (b - a); } };
export const place = (lon, lat) => { const t = 1 - smooth(-117, -97, lon); return [(lon + 96) * 3.3, (lat - 38) * 4.2 * (1 - t) + bend(WEST, lat) * t]; };

const COAST = [
  -124.7, 48.4, -124.1, 46.9, -124, 45, -124.5, 42.8, -124.2, 41, -123.8, 39.3, -122.6, 37.9, -121.9, 36.6, -120.7, 35, -119.6, 34.4, -118.7, 34.05, -118.4, 33.75, -117.9, 33.55, -117.35, 33.15, -117.3, 32.85, -117.2, 32.5,
  -114.7, 32.7, -111.1, 31.4, -108.2, 31.5, -106.5, 31.8, -104.6, 29.7, -103.1, 29, -102.3, 29.8, -101.3, 29.7, -99.5, 27.5, -97.3, 25.9, -97.4, 27.4, -95.2, 29, -93.8, 29.7, -91.3, 29.4, -89.4, 29.2, -89.4, 30.2, -88, 30.4, -86, 30.4, -84.2, 30,
  -82.8, 29, -82.7, 27.8, -81.8, 26.1, -81, 25.2, -80.2, 25.7, -80.1, 27, -81.2, 29.6, -81.2, 31.5, -79.3, 33.2, -77.9, 33.9, -76.5, 34.7, -75.5, 35.3, -75.9, 36.9, -75.1, 38.3, -74.1, 39.5, -73.6, 40.5, -72.2, 41, -71, 41.3, -70, 41.5, -69.8, 42, -70.2, 42.1, -71.5, 41.9,
  -72.05, 42.1, -72.15, 42.6, -72, 43, -71.2, 43.4, -70.3, 43.55, -69.6, 43.9, -67, 44.8, -67.8, 47.1, -69.2, 47.4, -70.3, 45.9, -71.5, 45, -74.7, 45, -76.4, 44.1, -76.6, 43.5, -79, 43.3, -79, 42.8, -81.5, 41.8, -83.2, 41.8, -82.5, 43, -83.5, 44, -83.4, 45.2, -84.7, 45.7,
  -86.1, 44.8, -86.4, 43.2, -87.1, 41.8, -87.8, 42.3, -87.7, 43.8, -87.2, 45.1, -85, 46, -84.8, 46.5, -87.5, 46.6, -90.4, 46.7, -92, 46.8, -90, 47.8, -93, 48.6, -95.2, 49, -104, 49, -114, 49, -122.7, 49, -122.4, 47.6, -123.1, 48.1,
];

/** The land's edge as a smooth closed line, seen from above counter-clockwise or not: `side` says which way is out. */
export const outline = (() => {
  const p = []; for (let i = 0; i < COAST.length; i += 2) p.push(place(COAST[i], COAST[i + 1]));
  const out = [], n = p.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]], steps = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 1.6));
    for (let k = 0; k < steps; k++) {
      const t = k / steps, f = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3), w = Math.sin(out.length * 12.9898) * 43758.5453;
      out.push([f(0) * 0.4 + (b[0] + (c[0] - b[0]) * t) * 0.6 + (w - Math.floor(w) - 0.5) * 0.35, f(1) * 0.4 + (b[1] + (c[1] - b[1]) * t) * 0.6]);
    }
  }
  return out;
})();
const area = outline.reduce((s, [x, y], i) => { const [u, v] = outline[(i + 1) % outline.length]; return s + x * v - u * y; }, 0);
/** The same line, moved `d` metres out to sea. */
export function shore(d) {
  const n = outline.length, side = Math.sign(area), span = Math.max(1, Math.round(d));
  return outline.map(([x, y], i) => { const [a, b] = outline[(i + n - span) % n], [u, v] = outline[(i + span) % n], l = Math.hypot(u - a, v - b) || 1; return [x + (v - b) / l * d * side, y - (u - a) / l * d * side]; });
}

// The road: one line through his timeline. Straight where the robot works.
const WAY = [
  [-71, -11], [-67, -11], [-61, -11], [-55, -11], [-49, -10.6], [-38, -4], [-18, 9], [6, 15], [32, 15], [47, 13.6], [54, 13.5], [59, 13.5], [64, 13.3],
  [66.5, 11], [65, 7.5], [58, 4.5], [40, 1.5], [14, -6], [-14, -14], [-34, -23], [-46, -29], [-51, -33], [-52, -37], [-52, -40], [-51.5, -44],
  [-47.4, -46], [-39, -41.5], [-18, -31.5], [8, -23], [32, -23], [50, -15], [61, -4], [69, 6], [73.2, 12], [74, 16], [74, 20], [74, 24],
];
export const road = (() => {
  const at = [], n = WAY.length;
  for (let i = 0; i < n - 1; i++) {
    const [a, b, c, d] = [WAY[Math.max(0, i - 1)], WAY[i], WAY[i + 1], WAY[Math.min(n - 1, i + 2)]], steps = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 0.25);
    for (let k = 0; k < steps; k++) { const t = k / steps, f = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); at.push([f(0), f(1)]); }
  }
  at.push(WAY[n - 1]);
  const far = [0]; for (let i = 1; i < at.length; i++) far.push(far[i - 1] + Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1]));
  const length = far[far.length - 1];
  return {
    at, far, length,
    /** Place and direction after `s` metres. */
    point(s) {
      s = clamp(s, 0, length - 0.01);
      let a = 0, b = far.length - 1; while (b - a > 1) { const m = a + b >> 1; if (far[m] <= s) a = m; else b = m; }
      const t = (s - far[a]) / (far[b] - far[a]), p = at[a], q = at[b], o = at[Math.max(0, a - 2)], e = at[Math.min(at.length - 1, b + 2)];
      return { x: p[0] + (q[0] - p[0]) * t, y: p[1] + (q[1] - p[1]) * t, heading: Math.atan2(e[1] - o[1], e[0] - o[0]) };
    },
    /** How far along the road the nearest point to (x, y) is, near `from` if given. */
    near(x, y, from, reach = Infinity) { let best = 0, least = Infinity; for (let i = 0; i < at.length; i++) { if (from !== undefined && Math.abs(far[i] - from) > reach) continue; const d = (at[i][0] - x) ** 2 + (at[i][1] - y) ** 2; if (d < least) { least = d; best = i; } } return far[best]; },
  };
})();

// Where the robot stops, in the order of his timeline. `eye`: how the picture is taken there: turn, tilt, distance, and what it looks at.
export const stops = [
  { id: 'ucla', at: [-55, -11], name: 'LOS ANGELES', label: [-60, -26.5], eye: { turn: 0.36, tilt: 0.4, far: 24, look: [-60.4, -11.4, 2.9] } },
  { id: 'boston', at: [61.4, 13.5], name: 'BOSTON', label: [50, 9.4], eye: { turn: 0.3, tilt: 0.5, far: 19.5, look: [58.8, 15.8, 1.4] } },
  { id: 'la-jolla', at: [-52, -38.4], name: 'LA JOLLA', label: [-60, -48.4], eye: { turn: -1.12, tilt: 0.3, far: 20.5, look: [-56.6, -38.3, 2.2] } },
  { id: 'harbour', at: [74, 19.4], eye: { turn: -0.62, tilt: 0.42, far: 24, look: [76, 20.2, 2.2] } },
].map(s => ({ ...s, s: road.near(...s.at) }));
