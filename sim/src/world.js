// The map: one sheet, coast to coast. Metres, x east, y north. The outline is the United States, stretched where the places
// need room; the places are models at about one to seven, so the map is not to scale, like any good pictorial map.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const WEST = [[25, -60], [32.5, -53], [33.3, -31], [34, -19], [34.6, -4], [36, 1], [38, 6], [42, 20], [49.1, 47]]; // latitude to y: Southern California is drawn large
const bend = (table, v) => { for (let i = 1; i < table.length; i++) if (v <= table[i][0] || i === table.length - 1) { const [a, p] = table[i - 1], [b, q] = table[i]; return p + (q - p) * (v - a) / (b - a); } };
export const place = (lon, lat) => { const t = 1 - smooth(-117, -97, lon); return [(lon + 96) * 3.3, (lat - 38) * 4.2 * (1 - t) + bend(WEST, lat) * t]; };

const COAST = [
  -124.7, 48.4, -124.1, 46.9, -124, 45, -124.5, 42.8, -124.2, 41, -123.8, 39.3, -122.6, 37.9, -121.9, 36.6, -120.7, 35, -119.6, 34.4, -118.7, 34.05, -118.4, 33.75, -117.9, 33.55, -116.75, 33.2, -116.45, 33, -116.4, 32.8, -117, 32.5,
  -114.7, 32.7, -111.1, 31.4, -108.2, 31.5, -106.5, 31.8, -104.6, 29.7, -103.1, 29, -102.3, 29.8, -101.3, 29.7, -99.5, 27.5, -97.3, 25.9, -97.4, 27.4, -95.2, 29, -93.8, 29.7, -91.3, 29.4, -89.4, 29.2, -89.4, 30.2, -88, 30.4, -86, 30.4, -84.2, 30,
  -82.8, 29, -82.7, 27.8, -81.8, 26.1, -81, 25.2, -80.2, 25.7, -80.1, 27, -81.2, 29.6, -81.2, 31.5, -79.3, 33.2, -77.9, 33.9, -76.5, 34.7, -75.5, 35.3, -75.9, 36.9, -75.1, 38.3, -74.1, 39.5, -73.6, 40.5, -72.2, 41, -71, 41.3, -71.5, 41.25, -71.85, 41.6,
  -72.05, 42.1, -72.15, 42.6, -72, 43, -71.2, 43.4, -70.3, 43.55, -69.6, 43.9, -67, 44.8, -67.8, 47.1, -69.2, 47.4, -70.3, 45.9, -71.5, 45, -74.7, 45, -76.4, 44.1, -76.6, 43.5, -79.7, 43.9, -80.6, 43.5, -82.0, 43.3, -83.1, 42.5, -82.5, 43.4, -83.5, 44, -83.4, 45.2, -84.7, 45.7,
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
      out.push([f(0) * 0.8 + (b[0] + (c[0] - b[0]) * t) * 0.2 + (w - Math.floor(w) - 0.5) * 0.35, f(1) * 0.8 + (b[1] + (c[1] - b[1]) * t) * 0.2]);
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

// The road: one line through his timeline, newest first. Straight where the robot works.
const WAY = [
  [-71, -11.25], [-67, -11.25], [-61, -11.25], [-55, -11.25], [-49, -10.8], [-38, -4], [-18, 9], [6, 15], [32, 15], [47, 13.35], [54, 13.25], [59, 13.25], [63.6, 13.1],
  [66.5, 11], [65, 7.5], [58, 4.5], [40, 1.5], [14, -6], [-14, -14], [-34, -23], [-46, -29], [-50.8, -33], [-51.77, -37], [-51.77, -40], [-51.2, -44],
  [-47.4, -46], [-39, -41.5], [-18, -31.5], [8, -23], [32, -23], [50, -15], [61, -4], [69, 6], [73.4, 12], [74.25, 16], [74.25, 20], [74.25, 24], [74.25, 27],
].reverse();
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

/** Mountains: a line of longitudes and latitudes, how far they spread, how high they rise, and the size of a ridge, in metres. */
export const ranges = [
  { line: [[-114, 48], [-110.5, 44.5], [-107, 40.5], [-106, 37.5], [-106, 34]], wide: 9, tall: 4, grain: 7 },
  { line: [[-121.6, 48], [-121.8, 43.5], [-120, 39], [-118.4, 36.6]], wide: 5, tall: 3.4, grain: 5 },
  { line: [[-83.5, 35.5], [-80.5, 37.6], [-78, 40.3], [-74.5, 43.6]], wide: 6, tall: 1.7, grain: 3.6 },
  { line: [[-119.4, 35.6], [-117.2, 35.2], [-114.5, 35.6], [-111, 36]], wide: 5, tall: 2.1, grain: 4 },
];

/** State lines, roughly, as longitude and latitude: only a whisper on the map. */
export const borders = [
  [-124, 46.2, -119, 45.9, -117, 46], [-117, 49, -117, 46, -116.5, 45.5, -117, 44.2, -117, 42], [-124.2, 42, -111, 42], [-120, 42, -120, 39, -114.6, 35, -114.5, 34, -114.7, 32.7], [-114, 42, -114, 36.2, -114.6, 35], [-114, 37, -94.6, 37], [-109, 41, -109, 31.4],
  [-111, 42, -111, 41, -102, 41, -102, 37], [-111, 42, -111, 44.5, -113, 44.5, -114.5, 45.6, -114.6, 46.7, -116, 48, -116, 49], [-111, 45, -104, 45], [-104, 49, -104, 41], [-102, 40, -95.3, 40], [-104, 45.94, -96.6, 45.94], [-104, 43, -98.5, 43, -96.5, 42.5],
  [-97.2, 49, -96.6, 46, -96.5, 43.5, -96.5, 42.5, -95.8, 40.6, -94.6, 39.1, -94.6, 36.5, -94.4, 33.5, -94, 33, -94, 31, -93.7, 29.8], [-96.5, 43.5, -91.2, 43.5], [-95.8, 40.6, -91.5, 40.6], [-94.6, 36.5, -89.5, 36.5, -81.7, 36.6, -76, 36.55],
  [-103, 37, -103, 32, -106.6, 32], [-103, 36.5, -100, 36.5, -100, 34.6, -96, 33.8, -94.4, 33.5], [-94, 33, -91.2, 33], [-90.2, 35, -83.1, 35, -81, 35.1, -78.6, 33.9], [-88.2, 35, -88.4, 30.4], [-85.6, 35, -85, 32.3, -85, 31], [-87.6, 31, -85, 31, -84.9, 30.7, -82, 30.5, -81.5, 30.7],
  [-83.1, 35, -81.2, 32.2], [-87.5, 41.6, -87.5, 38], [-84.8, 41.7, -84.8, 39.1], [-80.5, 42, -80.5, 40.6, -82, 38.6, -84.8, 39.1, -87.5, 37.9, -89.2, 37], [-80.5, 39.7, -75.8, 39.7], [-79.8, 42, -75.4, 42, -74.7, 41.4], [-82, 37.5, -80.3, 37.5, -78.3, 39.4],
  [-73.3, 45, -73.3, 41.2], [-73.3, 42.05, -72.2, 42.05], [-90.6, 42.5, -87.8, 42.5], [-92.2, 46.6, -92.8, 45, -91.2, 43.5], [-90.4, 46.5, -87.8, 45.2], [-87, 41.75, -83.4, 41.75],
];

// Where the robot stops, newest first. `air`: how far one sees. `eye`: how the picture is taken there: turn, tilt, distance, and what it looks at.
export const stops = [
  { id: 'harbour', at: [74.25, 20.2], air: 62, eye: { turn: -1.12, tilt: 0.2, far: 25, look: [74.2, 21.4, 2.7] } },
  { id: 'la-jolla', at: [-51.77, -38.4], name: 'LA JOLLA', label: [-60, -48.4], eye: { turn: -1.16, tilt: 0.22, far: 22, look: [-57.4, -38, 2.5] } },
  { id: 'boston', at: [61.4, 13.25], name: 'BOSTON', label: [50, 9.4], air: 62, eye: { turn: -0.52, tilt: 0.19, far: 19, look: [58.5, 15.4, 2.55] } },
  { id: 'ucla', at: [-55, -11.25], name: 'LOS ANGELES', label: [-60, -26.5], eye: { turn: 0.36, tilt: 0.4, far: 24, look: [-60.4, -11.4, 2.9] } },
].map(s => ({ ...s, s: road.near(...s.at) }));
