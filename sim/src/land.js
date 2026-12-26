// The ground: the lie of the land with its mountains and cliffs, what grows or is laid on it, the road, and the sea round it.
import * as THREE from 'three';
import { CORNERS, LEAN, MATTER, NOISE, dressed, load } from './matter.js';
import { grounds } from './places.js';
import { road } from './world.js';

export const DROP = 2.3; // from the map down to the sea
const LEFT = -100, LOW = -62.5, WIDE = 200, HIGH = 125; // what the pictures from tools/land.py cover
const FIELD = 'const vec4 FIELD = vec4(-100.0, -62.5, 200.0, 125.0);';
const image = async url => createImageBitmap(await (await load(url)).blob(), { colorSpaceConversion: 'none', imageOrientation: 'flipY' });
const texture = (source, more) => Object.assign(new THREE.Texture(source), { flipY: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true }, more);

/** The four places share one picture, a quarter each: what is laid there, and how much sky each spot sees. */
export const quarter = `
  uniform vec3 plots[4]; uniform float grown[4]; float risen = 0.0; int which = -1;
  vec3 plot(vec2 at) { // the place whose middle is nearest, where two squares overlap
    float near = 0.985; vec2 in4 = vec2(0.0); for (int i = 0; i < 4; i++) { vec2 d = (at - plots[i].xy) / plots[i].z; float m = max(abs(d.x), abs(d.y)); if (m < near) { near = m; which = i; in4 = (d * 0.5 + 0.5 + vec2(i & 1, i >> 1)) * 0.5; } }
    if (which < 0) return vec3(0.0); risen = grown[which]; return vec3(in4, 1.0 - smoothstep(0.8, 0.97, near)); }`;
export const plots = { value: grounds.map(g => new THREE.Vector3(...g.at, g.half)) };

/** Draws the plans of the places: green for lawn, red for paving, blue for planted beds. */
function plan(size) {
  const c = new OffscreenCanvas(size, size), g = c.getContext('2d'), q = size / 2;
  g.fillStyle = '#000'; g.fillRect(0, 0, size, size); g.lineCap = 'butt'; g.lineJoin = 'round';
  grounds.forEach(({ at, half, lay }, i) => {
    const k = q / half / 2; g.save(); g.beginPath(); g.rect((i & 1) * q, (i >> 1) * q, q, q); g.clip(); g.setTransform(k, 0, 0, k, (i & 1) * q + q / 2 - at[0] * k, (i >> 1) * q + q / 2 - at[1] * k);
    for (const [kind, points, wide, soft] of lay) {
      g.fillStyle = g.strokeStyle = { lawn: '#0f0', paving: '#f00', bed: '#00f', walk: '#f0f', yard: '#0ff', bare: '#000' }[kind]; g.beginPath(); points.forEach(p => g.lineTo(...p)); g.lineCap = 'round'; if (soft) { g.closePath(); g.globalAlpha = 0.16; for (let k = 1; k <= 12; k++) { g.lineWidth = soft * k / 6; g.stroke(); } g.globalAlpha = 1; g.fill(); continue; } if (wide) { g.lineWidth = wide; g.stroke(); } else { g.closePath(); g.fill(); }
    }
    g.restore();
  });
  return texture(c, { colorSpace: THREE.NoColorSpace });
}

const GROUND = `
  uniform sampler2D slope, earth, laid, sky4; uniform float wide; varying vec3 vPlace; ${FIELD} ${quarter}
  void weigh(int k, float w, inout int one, inout int two, inout float w1, inout float w2) { if (w > w1) { two = one; w2 = w1; one = k; w1 = w; } else if (w > w2) { two = k; w2 = w; } }
  const vec3 MEAN[15] = vec3[](vec3(0.35, 0.215, 0.138), vec3(0.235, 0.095, 0.062), vec3(0.56, 0.47, 0.355), vec3(0.33, 0.135, 0.075), vec3(0.105, 0.115, 0.13), vec3(0.41, 0.375, 0.325), vec3(0.112), vec3(0.075, 0.115, 0.03), vec3(0.33, 0.255, 0.155), vec3(0.49, 0.40, 0.28), vec3(0.32, 0.255, 0.185), vec3(0.37, 0.315, 0.25), vec3(0.25, 0.195, 0.14), vec3(0.145, 0.14, 0.065), vec3(0.66, 0.64, 0.60));`;
const SOIL = `
  vec2 field = (vPlace.xy - FIELD.xy) / FIELD.zw; vec3 face = vec3(texture2D(slope, field * vec2(1.0, 0.5)).r, texture2D(slope, field * vec2(1.0, 0.5) + vec2(0.0, 0.5)).r, 0.0) * 2.0 - 1.0; // the lower panel lies on top: pictures are read upwards
  face.xy = face.yx; face.z = sqrt(max(0.02, 1.0 - dot(face.xy, face.xy))); face = normalize(face);
  vec3 tint = texture2D(earth, field * vec2(1.0, 0.5) + vec2(0.0, 0.5)).rgb; float open = texture2D(earth, field * vec2(1.0, 0.5)).r;
  float patchy = noise(vPlace.xy * 1.3) * 0.5 + noise(vPlace.xy * 4.7) * 0.3 + noise(vPlace.xy * 13.0) * 0.2, green = smoothstep(-0.02, 0.05, tint.g - tint.r);
  vec3 q = plot(vPlace.xy); vec4 floorPlan = vec4(0.0); float kerb = 0.0, brink = 0.0, walk = 0.0, yard = 0.0, tufts = wide < 1.9 ? noise(vPlace.xy * 9.0) * 0.6 + noise(vPlace.xy * 23.0) * 0.4 : 0.5; bool quay = vPlace.x > 28.0 && vPlace.x < 84.0 && vPlace.y > 3.5 && vPlace.y < 44.0, soft = false;
  if (q.z > 0.0) { // five looks close together, so that an edge is a straight slope and can be cut cleanly
    float s = 0.034 / plots[which].z * 0.25; vec4 p = textureLod(laid, q.xy, 0.0); if (wide < 1.9) for (int i = 0; i < 4; i++) p += textureLod(laid, q.xy + vec2(i < 2 ? s : -s, i % 2 == 0 ? s : -s), 0.0); if (wide < 1.9) p *= 0.2;
    float ashore = smoothstep(-0.16, -0.04, vPlace.z); walk = smoothstep(0.55, 0.8, min(p.r, p.b)); yard = smoothstep(0.55, 0.8, min(p.g, p.b)); float grass = p.g * (1.0 - yard), stone = p.r, px = clamp(length(fwidth(vPlace.xy)) * 6.0, 0.03, 0.25); soft = stone < 0.02 && yard < 0.02 && grass < 0.97;
    kerb = smoothstep(0.42 - px, 0.42 + px, stone) * (1.0 - smoothstep(0.93 - px, 0.93 + px * 0.5, stone)) * step(0.02, grass); brink = smoothstep(0.02, 0.4, stone) * step(stone, 0.42);
    float far = noise(vPlace.xy * 0.42 + 3.0), lush = smoothstep(0.08, 0.92, grass + ((far - 0.5) * 0.9 + (tufts - 0.5) * 0.75) * (1.0 - smoothstep(0.85, 1.0, grass)) * smoothstep(0.0, 0.12, grass));
    floorPlan = vec4(smoothstep(0.42 - px, 0.42 + px, stone), soft ? lush : smoothstep(0.3, 0.55, grass), smoothstep(0.5, 0.75, p.b - p.r - p.g), 0.0) * q.z * ashore; yard *= q.z * ashore; kerb *= ashore * (1.0 - walk); brink *= ashore; }
  float low = smoothstep(-0.12, -0.5, vPlace.z), steep = smoothstep(0.86, 0.66, face.z + 0.1 * (patchy - 0.5)), laidOut = clamp(floorPlan.r + floorPlan.g + floorPlan.b + yard, 0.0, 1.0), wild = (1.0 - low) * (1.0 - steep) * (1.0 - laidOut);
  // The two that weigh most.
  int one = 7, two = 8; float w1 = 0.0, w2 = 0.0;
  weigh(7, floorPlan.g * 1.6 + wild * green * (0.55 + 0.5 * patchy), one, two, w1, w2); weigh(8, wild * (1.0 - green) * (0.75 + 0.35 * (1.0 - patchy)), one, two, w1, w2); weigh(13, wild * (0.25 + smoothstep(0.42, 0.75, patchy) * 0.9) + floorPlan.b * 1.6, one, two, w1, w2);
  weigh(11, floorPlan.r * 1.6, one, two, w1, w2); weigh(6, yard * 1.7, one, two, w1, w2); weigh(9, low * (1.0 - steep) * (quay ? 0.0 : 1.4), one, two, w1, w2); weigh(10, quay ? low * 1.6 : steep * 1.5, one, two, w1, w2);
  vec2 upright = vec2(abs(face.x) > abs(face.y) ? vPlace.y : vPlace.x, vPlace.z); if (quay) { if (one == 10) one = 2; if (two == 10) two = 2; } if (walk > 0.5) { if (one == 11) one = 1; if (two == 11) two = 1; }
  vec2 side = one == 10 || one == 2 ? upright : vPlace.xy, other = two == 10 || two == 2 ? upright : vPlace.xy;
  vec2 px = dFdx(side), py = dFdy(side); vec3 c1 = tone(one, side, px, py), c2 = c1, far1 = c1, b1 = vec3(0.5, 0.5, 0.9), b2 = b1; bool both = w2 > 0.02, close = wide < 1.9; // from high up no grain is seen
  if (close) { far1 = tone(one, side.yx * 0.23 + 0.37, px.yx * 0.23, py.yx * 0.23); b1 = relief(one, side, px, py); } if (both) { c2 = tone(two, other, px, py); if (close) b2 = relief(two, other, px, py); } else two = one;
  c1 = mix(c1, far1, 0.35);
  // Each keeps its grain, the wild ones take their colour from the map.
  if (one == 7 && floorPlan.g < 0.5 || one == 8 || one == 13 && floorPlan.b < 0.5) c1 = c1 / MEAN[one] * tint; if (two == 7 && floorPlan.g < 0.5 || two == 8 || two == 13 && floorPlan.b < 0.5) c2 = c2 / MEAN[two] * tint;
  if (one == 2) { vec2 cell = vec2(0.0, side.y / 0.27); cell.x = side.x / 0.66 + 0.5 * mod(floor(cell.y), 2.0); vec2 e = (0.5 - abs(fract(cell) - 0.5)) * vec2(0.66, 0.27); float joint = smoothstep(0.004, 0.02, min(e.x, e.y) - 0.006 * noise(side * 30.0));
    c1 = vec3(0.235, 0.225, 0.205) * (0.72 + 0.5 * hash(floor(cell))) * (0.8 + 0.4 * noise(side * 24.0)) * (0.75 + 0.45 * noise(side * vec2(2.3, 0.5))) * mix(0.32, 1.0, joint) * mix(vec3(0.42, 0.47, 0.36), vec3(1.0), smoothstep(-1.95, -1.3, vPlace.z)); b1 = vec3(0.5, 0.5, 0.85); } if (two == 2) { c2 *= vec3(0.44, 0.49, 0.56); } if (one == 1) c1 = mix(c1, vec3(0.30, 0.2, 0.15), 0.35) * 1.15; // granite of the quay; weed at the tide line; walks of old brick
  if (one == 7) c1 *= mix(vec3(1.0), vec3(1.55, 1.18, 0.95), smoothstep(0.52, 0.8, noise(vPlace.xy * 0.55 + 20.0) * 0.65 + 0.35 * patchy)); // dry patches
  float grain = dot(c1 / MEAN[one], vec3(0.33)) - dot(c2 / MEAN[two], vec3(0.33)), reach = soft ? (wide < 1.9 ? 0.62 : 1.3) : 0.2, blend = both ? smoothstep(-reach, reach, w1 - w2 + 0.22 * grain + (soft ? (0.9 * (tufts - 0.5) + 1.5 * (noise(vPlace.xy * 2.6 + 11.0) - 0.5) * (wide < 1.9 ? 1.0 : 0.25)) * (one == 7 ? 1.0 : two == 7 ? -1.0 : 0.0) : 0.0)) : 1.0;
  vec3 c = mix(c2, c1, blend), bump = mix(b2, b1, blend); c *= 0.84 + 0.32 * noise(vPlace.xy * 0.33 + 7.0) * 0.6 + 0.13 * patchy;
  c = mix(c, vec3(0.47, 0.45, 0.41) * (0.8 + 0.35 * patchy), kerb * 0.85); c *= 1.0 - 0.45 * brink * (0.6 + 0.6 * noise(vPlace.xy * 21.0)); bump.xy = mix(bump.xy, vec2(0.5), kerb);
  if (one == 6) c *= 0.75 + 0.3 * noise(vPlace.xy * 0.9) + 0.18 * noise(vPlace.xy * 6.0); // oil and tyres
  if (one == 11 || one == 1) c *= 1.0 - 0.3 * smoothstep(0.55, 0.8, noise(vPlace.xy * 0.8 + 40.0) * 0.6 + noise(vPlace.xy * 3.0) * 0.4); // stains
  c = mix(c, c * vec3(0.42, 0.40, 0.38), smoothstep(-1.75, -2.2, vPlace.z)); // wet at the waterline
  float seen = q.z > 0.0 ? mix(1.0, textureLod(sky4, q.xy, 0.0).r, q.z * risen) : 1.0; open *= seen; c *= mix(0.8, 1.0, seen);
  diffuseColor.rgb = c;`;

const ROAD = `
  varying vec2 vWay; uniform sampler2D sky4; varying vec3 vPlace; ${quarter}`;
const ASPHALT = `
  float across = abs(vWay.y), wear = noise(vPlace.xy * 2.1), fine = noise(vPlace.xy * 11.0), px = fwidth(vWay.y) + 0.002, edge = 0.72 + (fine - 0.5) * 0.05 + (wear - 0.5) * 0.05;
  vec3 face = vec3(0, 0, 1), bump = relief(6, vPlace.xy), c = tone(6, vPlace.xy); c = mix(c, tone(6, vPlace.yx * 0.31), 0.4) * (0.95 + 0.35 * wear);
  c *= 1.0 + 0.22 * exp(-pow((across - 0.34) / 0.13, 2.0)) - 0.12 * exp(-pow(across / 0.08, 2.0)); // where wheels run it is polished
  float seam = abs(vWay.x - (floor(vWay.x / 7.3) + hash1(floor(vWay.x / 7.3)) * 0.8) * 7.3 + 0.03 * sin(vWay.y * 9.0)); c *= 1.0 - 0.35 * (1.0 - smoothstep(0.004, 0.008 + px, seam));
  float dash = smoothstep(0.0, 0.02, 0.5 - abs(fract(vWay.x / 1.25) - 0.5) * 1.25 - 0.13), line = max((1.0 - smoothstep(0.018, 0.018 + px, across)) * dash, 1.0 - smoothstep(0.016, 0.016 + px, abs(across - 0.62))), worn = smoothstep(0.18, 0.5, fine * 0.6 + wear * 0.5);
  c = mix(c, across < 0.3 ? vec3(0.62, 0.43, 0.09) : vec3(0.60, 0.59, 0.56), line * worn * 0.9); float rough = 0.82 - 0.2 * line;
  c = mix(c, vec3(0.30, 0.26, 0.19) * (0.7 + 0.6 * fine), smoothstep(edge - 0.05, edge + 0.01, across)); vec3 q = plot(vPlace.xy); float open = q.z > 0.0 ? mix(1.0, textureLod(sky4, q.xy, 0.0).r, q.z * risen) : 1.0;
  diffuseColor = vec4(c, 1.0 - smoothstep(edge, edge + 0.22, across + (fine - 0.5) * 0.16));`;

const WATER = `
  varying vec3 vPlace; uniform sampler2D height, ripples; uniform float clock, wide; ${FIELD}
  vec2 wave(vec2 p) { return texture2D(ripples, p).rg - 0.5; }`;
const SEA = `
  vec2 field = (vPlace.xy - FIELD.xy) / FIELD.zw, p = vPlace.xy; float t = clock, inside = step(max(abs(field.x - 0.5), abs(field.y - 0.5)), 0.499), floorAt = mix(-3.2, texture2D(height, field).r * 7.4 - 3.2, inside), depth = max(0.0, -${DROP.toFixed(1)} - mix(-3.2, floorAt, smoothstep(0.5, 0.47, max(abs(field.x - 0.5), abs(field.y - 0.5)))));
  vec2 s = wave(p * 0.19 + t * vec2(0.012, 0.007)) + wave(p.yx * 0.31 - t * vec2(0.011, 0.016)) * 0.8 + wave(p * 0.83 + t * vec2(-0.03, 0.02)) * 0.5 + wave(p * 0.043 + t * 0.003) * 0.9; float calm = 1.0 / (1.0 + wide * 0.16);
  vec3 face = normalize(vec3(-s * 0.34 * (0.1 + 0.9 * calm), 1.0));
  float swell = sin(depth * 9.0 - t * 0.9 + 3.0 * noise(p * 0.5)), lace = noise(p * 5.0 + s * 3.0 + t * 0.1) * 0.6 + noise(p * 13.0 - t * 0.2) * 0.4;
  float foam = smoothstep(0.17, 0.0, depth + 0.1 * (lace - 0.5)) * 0.85 + smoothstep(0.62, 0.98, swell) * smoothstep(0.62, 0.12, depth) * smoothstep(0.42, 0.62, lace) * 0.75;
  vec3 deep = mix(vec3(0.012, 0.045, 0.062), vec3(0.03, 0.14, 0.15), exp(-depth * 1.7)); deep = mix(deep, vec3(0.15, 0.27, 0.32), smoothstep(1.6, 8.0, wide)) * (0.94 + 0.12 * noise(p * 0.06)) * mix(1.0, 0.35, night);
  foam = clamp(foam, 0.0, 1.0) * inside; diffuseColor = vec4(mix(deep, vec3(0.78), foam), max(foam, 1.0 - exp(-depth * 2.6 - 0.12))); diffuseColor.a = mix(diffuseColor.a, 1.0, smoothstep(0.45, 0.49, max(abs(field.x - 0.5), abs(field.y - 0.5))));`;

/** Waves that fit together at the edges, as slopes. */
function ripples() {
  const n = 128, d = new Uint8Array(n * n * 4), w = []; let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) { const r = 1.5 + 9 * rnd() ** 1.4, a = 0.5 + (rnd() - 0.5) * 2.1, x = Math.round(r * Math.cos(a)), y = Math.round(r * Math.sin(a)); if (x || y) w.push([x * 2 * Math.PI / n, y * 2 * Math.PI / n, rnd() * 7, 1 / Math.hypot(x, y) ** 0.75]); }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let u = 0, v = 0; for (const [x, y, p, a] of w) { const c = Math.cos(i * x + j * y + p) * a / Math.hypot(x, y); u += c * x; v += c * y; } d.set([128 + u * 27, 128 + v * 27, 0, 255], (j * n + i) * 4); }
  const t = texture(null, {}); return Object.assign(new THREE.DataTexture(d, n, n), { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: t.magFilter, minFilter: t.minFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true });
}

/** A mesh over the height picture: fine where it bends, coarse where it is flat. */
function relief(bitmap) {
  const w = bitmap.width, h = bitmap.height, c = new OffscreenCanvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bitmap, 0, 0);
  const d = g.getImageData(0, 0, w, h).data, flat = Math.round(3.2 / 7.4 * 255), Z = new Float32Array(w * h); for (let i = 0; i < Z.length; i++) { const v = d[i * 4]; Z[i] = Math.abs(v - flat) < 1.5 ? 0 : v / 255 * 7.4 - 3.2; }
  for (let i = w; i < Z.length - w; i++) if (Z[i] && Z[i] > -0.02) Z[i] = Math.max(0, (Z[i] * 2 + Z[i - 1] + Z[i + 1] + Z[i - w] + Z[i + w]) / 6);
  const pos = [], index = [], ids = new Int32Array(w * h).fill(-1), at = (x, y) => { const i = y * w + x; if (ids[i] < 0) { ids[i] = pos.length / 3; pos.push(LEFT + (x + 0.5) / w * WIDE, LOW + (y + 0.5) / h * HIGH, Z[i]); } return ids[i]; };
  const cut = (x, y, s) => {
    const X = Math.min(w - 1, x + s), Y = Math.min(h - 1, y + s); if (X <= x || Y <= y) return;
    let low = Infinity, high = -Infinity; for (let j = y; j <= Y; j++) for (let i = x; i <= X; i++) { const v = Z[j * w + i]; low = Math.min(low, v); high = Math.max(high, v); }
    if (high < -3.15 && s > 1 || high - low < 1e-4 || s === 1) { const [a, b, c, e] = [at(x, y), at(X, y), at(X, Y), at(x, Y)]; index.push(a, b, c, a, c, e); return; }
    const k = s >> 1; cut(x, y, k); cut(x + k, y, k); cut(x, y + k, k); cut(x + k, y + k, k);
  };
  for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) cut(x, y, 32);
  const m = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 2 ? 1 : 0), 3)); m.setIndex(index);
  m.at = (x, y) => { const u = Math.min(w - 1.001, Math.max(0, (x - LEFT) / WIDE * w - 0.5)), v = Math.min(h - 1.001, Math.max(0, (y - LOW) / HIGH * h - 0.5)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * w + i; return (Z[k] * (1 - a) + Z[k + 1] * a) * (1 - b) + (Z[k + w] * (1 - a) + Z[k + w + 1] * a) * b; };
  return m;
}

const place = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPlace;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPlace = (modelMatrix * vec4(position, 1.0)).xyz;'); };
const surface = (s, head, body, rough, turn, more = '') => {
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE} ${MATTER} ${LEAN} ${head}`).replace('#include <color_fragment>', body).replace('#include <roughnessmap_fragment>', `float roughnessFactor = ${rough};`)
    .replace('#include <normal_fragment_begin>', `float faceDirection = 1.0; vec3 normal = normalize((viewMatrix * vec4(${turn}, 0.0)).xyz), nonPerturbedNormal = normal;`).replace('#include <normal_fragment_maps>', '').replace('#include <aomap_fragment>', more);
};

export async function createLand(scene, url, small, most, sky4) {
  const [height, slopes, colours] = await Promise.all(['height', 'slope', 'earth'].map(n => image(url(`textures/${n}.webp`)))), clamp = { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, anisotropy: Math.min(8, most) };
  const uniforms = { slope: { value: texture(slopes, { ...clamp, generateMipmaps: false, minFilter: THREE.LinearFilter }) }, earth: { value: texture(colours, { ...clamp, colorSpace: THREE.NoColorSpace, generateMipmaps: false, minFilter: THREE.LinearFilter }) }, height: { value: texture(height, { ...clamp, generateMipmaps: false, minFilter: THREE.LinearFilter }) }, laid: { value: plan(small ? 1024 : 2048) }, sky4, plots, grown: { value: [0, 0, 0, 0] }, ripples: { value: ripples() }, wide: { value: 1 } };
  // The colours were written for the eye; light is reckoned straight.
  const body = SOIL.replace('float patchy', 'tint = pow(tint, vec3(2.2));\n  float patchy');
  const ground = new THREE.Mesh(relief(height), dressed(new THREE.MeshStandardMaterial(), 'ground', s => { place(s); surface(s, GROUND, body, 'clamp(bump.z, 0.5, 1.0)', 'lean(face, vec3(1, 0, 0), vec3(0, 1, 0), bump.xy, 0.9)', CORNERS); }, uniforms));
  ground.receiveShadow = true; ground.renderOrder = 0.5; // after the houses, so that nothing is painted twice
  ground.castShadow = false; scene.add(ground);

  const p = [], way = [], n = road.at.length, side = road.at.map((_, i) => { const q = road.at[Math.min(n - 1, i + 1)], o = road.at[Math.max(0, i - 1)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return [-(q[1] - o[1]) / l, (q[0] - o[0]) / l]; });
  for (let i = 0; i + 1 < n; i++) if (road.at[i][0] < 68 || road.at[i][0] > 73.06 || road.at[i][1] < 15) for (const [k, s] of [[i, 1], [i, -1], [i + 1, -1], [i, 1], [i + 1, -1], [i + 1, 1]]) { p.push(road.at[k][0] + side[k][0] * s, road.at[k][1] + side[k][1] * s, 0.008); way.push(road.far[k], s); }
  const strip = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 2 ? 1 : 0), 3)).setAttribute('way', new THREE.Float32BufferAttribute(way, 2));
  const tar = new THREE.Mesh(strip, dressed(new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), 'road', s => {
    place(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 way; varying vec2 vWay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWay = way;'); surface(s, ROAD, ASPHALT, 'rough', 'lean(face, vec3(1, 0, 0), vec3(0, 1, 0), bump.xy, 0.7)', CORNERS);
  }, uniforms)); tar.receiveShadow = true; tar.renderOrder = -2; scene.add(tar);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), dressed(new THREE.MeshStandardMaterial({ transparent: true }), 'sea', s => {
    place(s); surface(s, WATER, SEA, 'mix(0.09, 0.3, clamp(length(vViewPosition) / 160.0, 0.0, 1.0)) + 0.6 * foam', 'face');
  }, uniforms)); water.position.z = -DROP; water.receiveShadow = true; water.renderOrder = -3; water.material.defines = { ...water.material.defines, FAR: 1 }; scene.add(water);
  const small2 = new OffscreenCanvas(512, 320), pen = small2.getContext('2d', { willReadFrequently: true }); pen.drawImage(colours, 0, 0, colours.width, colours.height / 2, 0, 0, 512, 320); const seen = pen.getImageData(0, 0, 512, 320).data;
  return { uniforms, height: ground.geometry.at, /** How open to the sky, 0 in a gorge to 1 on a ridge. */ open: (x, y) => seen[(Math.min(319, Math.max(0, (y - LOW) / HIGH * 320 | 0)) * 512 + Math.min(511, Math.max(0, (x - LEFT) / WIDE * 512 | 0))) * 4] / 255 };
}
