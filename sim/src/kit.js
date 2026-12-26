// A building kit: walls, slabs, roofs and domes that know how they were built. One number per building, 0 to 1, brings it
// from the plan line through steel and grey board to its finished surface; the graphics card does the work.
import * as THREE from 'three';
import { LAMPS, rooms, tops } from './machines.js';
import { CORNERS, LEAN, MATTER, NOISE, dressed, layer } from './matter.js';

export const CELL = [0.72, 0.6]; // one board of the model
const of = (name, c = [1, 1, 1], base = [0.5, 0.45, 0.4]) => ({ k: layer(name), c, base });
/** Finishes: the photographed surface, a tint on it. */
export const TINT = {
  white: of('plaster', [1.02, 1.0, 0.97]), stone: of('stone', [1.05, 1.05, 1.06]), sand: of('brick'), brick: of('redbrick'), roof: of('tile'), concrete: of('concrete', [1.12, 1.1, 1.06]),
  dark: of('slate'), copper: of('plaster', [0.42, 0.66, 0.56]), wood: of('planks'), leaf: of('scrub', [0.55, 0.8, 0.5]), metal: of('plaster', [0.16, 0.165, 0.17]), steel: of('plaster', [0.62, 0.65, 0.68]), yellow: of('plaster', [1.0, 0.62, 0.05]), yellow2: of('plaster', [0.62, 0.17, 0.08]), sheet: of('plaster', [0.36, 0.44, 0.47]), sheet2: of('plaster', [0.50, 0.47, 0.42]), rust: of('rock', [0.75, 0.42, 0.26]), rubber: of('plaster', [0.025, 0.026, 0.028]), navy: of('plaster', [0.05, 0.10, 0.22]), door: of('planks', [0.35, 0.16, 0.12]),
};
const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
/** Directions along a face: sideways and up its slope. The shaders do the same. */
const along = n => { const u = Math.abs(n.z) > 0.985 ? X.clone() : Z.clone().cross(n).normalize(); return [u, n.clone().cross(u)]; };

export class Kit {
  constructor(height, raw = 0) { this.height = height; this.raw = raw; this.glow = 0; this.late = false; // raw: bare boards (0) or bare concrete (1) before the finish; glow: light thrown up from the ground below
    this.skin = { p: [], n: [], a: [], s: [], t: [] }; this.steel = { p: [], n: [], a: [] }; this.glass = { p: [], n: [], a: [], pane: [] }; this.ink = []; this.charts = []; }
  order(z) { return Math.min(1, Math.max(0, z / this.height)); }
  /** Any geometry. `map` gives each corner its place on the boards; without it the height and the way round are used. */
  put(geometry, matrix, tint, { into = this.skin, map, order, pane } = {}) {
    let g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (matrix) g = g.clone().applyMatrix4(matrix);
    const p = g.attributes.position, n = g.attributes.normal, corner = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], e = new THREE.Vector3(), face = new THREE.Vector3(), sheets = new Map();
    for (let i = 0; i < p.count; i++) {
      if (into === this.skin && i % 3 === 0) {
        corner.forEach((c, k) => c.fromBufferAttribute(p, i + k)); face.subVectors(corner[1], corner[0]).cross(e.subVectors(corner[2], corner[0])).normalize();
        const [u, v] = along(face), key = [face.x, face.y, face.z].map(c => Math.round(c * 1.3)).join();
        for (const c of corner) into.s.push(c.dot(u), c.dot(v), tint.k);
        if (!sheets.has(key)) { const k = new THREE.Vector3(...key.split(',').map(Number)), flat = Math.max(Math.abs(k.x), Math.abs(k.y)) === 0 || k.lengthSq() === 0 ? Z.clone() : k.normalize(); sheets.set(key, { dir: g.index === undefined ? face.clone() : flat, list: [] }); }
        sheets.get(key).list.push(into.p.length / 3);
      }
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n.getX(i), ny = n.getY(i);
      into.p.push(x, y, z); into.n.push(nx, ny, n.getZ(i));
      const s = map ? map(x, y, z) : Math.abs(nx) > Math.abs(ny) ? y : x;
      into.a.push(s, z, order ?? (this.late ? (into === this.glass ? 1.15 : 2.1) : this.order(z))); into.t?.push(...tint.c); into.pane?.push(...(pane ? [s - pane[0], z - pane[1], pane[2], pane[3]] : [0, 0, 0, 0]));
    }
    for (const { dir, list } of sheets.values()) this.charts.push({ dir, list });
    return this;
  }
  /** A straight wall from a to b with holes { s, w, z0, z1, arch }, steel inside, glass in the holes unless `open`. */
  wall(a, b, z0, z1, { tint = TINT.white, holes = [], thick = 0.1, open = false, steel = true, line = true, trim, sill = true } = {}) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(ux, uy, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(uy, -ux, 0)).setPosition(a[0] + uy * (Math.min(0.1, thick) / 2 - thick), a[1] - ux * (Math.min(0.1, thick) / 2 - thick), 0); // thicker walls grow inwards
    const path = (P, h, grow = 0) => {
      const x0 = h.s - h.w / 2 - grow, x1 = h.s + h.w / 2 + grow, y0 = h.z0 - grow, r = h.w / 2 + grow, y1 = h.arch ? h.z1 + grow - r : h.z1 + grow;
      P.moveTo(x0, y0); P.lineTo(x1, y0); P.lineTo(x1, y1); if (h.arch) P.absarc(h.s, y1, r, 0, Math.PI, false); else P.lineTo(x0, y1); P.closePath(); return P;
    };
    const shape = new THREE.Shape([new THREE.Vector2(0, z0), new THREE.Vector2(l, z0), new THREE.Vector2(l, z1), new THREE.Vector2(0, z1)]);
    for (const h of holes) shape.holes.push(path(new THREE.Path(), h));
    const along = (x, y) => (x - a[0]) * ux + (y - a[1]) * uy;
    this.put(new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 10 }), m, tint, { map: along });
    if (!open) for (const h of holes) this.put(new THREE.ShapeGeometry(path(new THREE.Shape(), h), 10), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, Math.max(0.01, Math.min(thick * 0.35, thick - 0.1)))), null, { into: this.glass, map: along, pane: [h.s - h.w / 2, h.z0, h.w, h.z1 - h.z0] });
    if (trim) for (const h of holes) { // a dressed stone edge round the opening, and a sill
      const w = Math.min(0.075, h.w * 0.16), ring = path(new THREE.Shape(), { ...h, z0: h.z0 - (h.z0 > z0 + 0.05 ? 0 : -w) }, w); ring.holes.push(path(new THREE.Path(), h));
      this.put(new THREE.ExtrudeGeometry(ring, { depth: 0.028, bevelEnabled: false, curveSegments: 10 }), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, thick)), trim, { map: along });
      if (sill && h.z0 > z0 + 0.05) this.put(new THREE.BoxGeometry(h.w + w * 2.6, 0.05, 0.07), m.clone().multiply(new THREE.Matrix4().makeTranslation(h.s, h.z0 - w * 0.6, thick + 0.03)), trim, { map: along });
    }
    if (steel) {
      const n = Math.max(1, Math.round(l / 0.42));
      for (let i = 0; i <= n; i++) { const s = l * i / n; if (holes.some(h => s > h.s - h.w / 2 && s < h.s + h.w / 2)) continue; this.bar([a[0] + ux * s, a[1] + uy * s, z0], [a[0] + ux * s, a[1] + uy * s, z1], 0.026, 0.05, ux, uy); }
      for (const z of [z0 + 0.015, z1 - 0.015]) this.bar([a[0], a[1], z], [b[0], b[1], z], 0.05, 0.03, ux, uy);
      for (const h of holes) for (const s of [h.s - h.w / 2 - 0.02, h.s + h.w / 2 + 0.02]) this.bar([a[0] + ux * s, a[1] + uy * s, z0], [a[0] + ux * s, a[1] + uy * s, z1], 0.026, 0.05, ux, uy);
    }
    if (line) this.ink.push([a[0] - uy * thick / 2, a[1] + ux * thick / 2, b[0] - uy * thick / 2, b[1] + ux * thick / 2], [a[0] + uy * thick / 2, a[1] - ux * thick / 2, b[0] + uy * thick / 2, b[1] - ux * thick / 2]);
    return this;
  }
  /** A round shaft with a foot and a wider head. */
  pillar(x, y, z0, z1, r, tint) {
    const turned = (a, b, h, z) => this.put(new THREE.CylinderGeometry(a, b, h, 10, 1), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x, y, z), tint);
    turned(r * 0.86, r, z1 - z0, (z0 + z1) / 2); turned(r * 1.7, r * 0.95, r * 1.6, z1); turned(r * 1.25, r * 1.5, r, z0 + r / 2); return this;
  }
  /** A row of small stone blocks under an eave, from a to b. */
  teeth(a, b, z, gap, tint) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / gap), across = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; this.put(new THREE.BoxGeometry(across ? gap * 0.5 : 0.06, across ? 0.06 : gap * 0.5, 0.09), new THREE.Matrix4().makeTranslation(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z), tint); }
    return this;
  }
  /** Stone along the two slopes of a gable that looks south. */
  rake(x0, x1, y, z, rise, tint) {
    const m = (x0 + x1) / 2, l = Math.hypot(m - x0, rise), t = Math.atan2(rise, m - x0);
    for (const s of [-1, 1]) this.put(new THREE.BoxGeometry(l + 0.04, 0.14, 0.07), new THREE.Matrix4().makeRotationY(s * t).setPosition(m + s * (m - x0) / 2, y + 0.04, z + rise / 2 + 0.01), tint);
    return this;
  }
  /** A round window with stone spokes, looking south. */
  rose(x, y, z, r, tint) {
    const up = new THREE.Matrix4().makeRotationX(Math.PI / 2);
    this.put(new THREE.TorusGeometry(r, r * 0.13, 6, 28), up.clone().setPosition(x, y, z), tint); this.put(new THREE.TorusGeometry(r * 0.42, r * 0.06, 5, 20), up.clone().setPosition(x, y, z), tint);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; this.put(new THREE.BoxGeometry(r * 0.55, 0.03, 0.022), new THREE.Matrix4().makeRotationY(-a).setPosition(x + Math.cos(a) * r * 0.7, y, z + Math.sin(a) * r * 0.7), tint); }
    return this.put(new THREE.CircleGeometry(r, 28), up.clone().setPosition(x, y + 0.012, z), null, { into: this.glass });
  }
  /** A steel bar between two points. */
  bar(a, b, w, d, ux = 1, uy = 0) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B), z = B.clone().sub(A).divideScalar(l), side = Math.abs(z.z) > 0.9 ? new THREE.Vector3(ux, uy, 0) : new THREE.Vector3(0, 0, 1), y = z.clone().cross(side).normalize(), x = y.clone().cross(z);
    return this.put(new THREE.BoxGeometry(w, d, l), new THREE.Matrix4().makeBasis(x, y, z).setPosition(A.add(B).multiplyScalar(0.5)), null, { into: this.steel });
  }
  /** Four walls round a rectangle, with holes per side: south, east, north, west. */
  room(x0, y0, x1, y1, z0, z1, { sides = [], skip = [], ...more } = {}) {
    [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]].forEach(([a, b], i) => { if (!skip.includes(i)) this.wall(a, b, z0, z1, { ...more, holes: sides[i] ?? [] }); });
    return this;
  }
  /** A flat plate over a polygon. */
  slab(points, z, thick, tint = TINT.concrete, holes = []) {
    const shape = new THREE.Shape(points.map(p => new THREE.Vector2(...p))); for (const h of holes) shape.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(...p))));
    return this.put(new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, z), tint, { order: this.late ? 2.1 : this.order(z) });
  }
  /** Flat faces given by their corners, for roofs. */
  faces(list, tint, order) {
    for (const f of list) {
      const p = []; for (let i = 1; i + 1 < f.length; i++) p.push(...f[0], ...f[i], ...f[i + 1]);
      const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); this.put(g, null, tint, { order });
    }
    return this;
  }
  /** A ridge roof over a rectangle; `along` x or y. Rafters included. */
  gable(x0, y0, x1, y1, z, rise, tint, along = 'x', over = 0.12, end = tint) {
    x0 -= over; x1 += over; y0 -= over; y1 += over;
    const t = 0.05, m = along === 'x' ? (y0 + y1) / 2 : (x0 + x1) / 2, R = (p, q, r, s) => [p, q, r, s];
    const top = along === 'x'
      ? [R([x0, y0, z], [x1, y0, z], [x1, m, z + rise], [x0, m, z + rise]), R([x1, y1, z], [x0, y1, z], [x0, m, z + rise], [x1, m, z + rise]), [[x1, y0, z], [x1, y1, z], [x1, m, z + rise]], [[x0, y1, z], [x0, y0, z], [x0, m, z + rise]]]
      : [R([x1, y0, z], [x1, y1, z], [m, y1, z + rise], [m, y0, z + rise]), R([x0, y1, z], [x0, y0, z], [m, y0, z + rise], [m, y1, z + rise]), [[x0, y0, z], [x1, y0, z], [m, y0, z + rise]], [[x1, y1, z], [x0, y1, z], [m, y1, z + rise]]];
    this.faces(top.slice(0, 2), tint); this.faces(top.slice(2), end); this.faces([[[x0, y1, z - t], [x1, y1, z - t], [x1, y0, z - t], [x0, y0, z - t]]], tint);
    const n = Math.round((along === 'x' ? x1 - x0 : y1 - y0) / 0.5);
    for (let i = 0; i <= n; i++) { const k = i / n; if (along === 'x') { const x = x0 + (x1 - x0) * k; this.bar([x, y0, z - 0.03], [x, m, z + rise - 0.03], 0.03, 0.03); this.bar([x, y1, z - 0.03], [x, m, z + rise - 0.03], 0.03, 0.03); } else { const y = y0 + (y1 - y0) * k; this.bar([x0, y, z - 0.03], [m, y, z + rise - 0.03], 0.03, 0.03); this.bar([x1, y, z - 0.03], [m, y, z + rise - 0.03], 0.03, 0.03); } }
    return this;
  }
  /** A roof with four or more equal sides up to a point or a smaller top. */
  hip(cx, cy, r, z, rise, tint, sides = 4, top = 0, turn = Math.PI / 4) {
    return this.put(new THREE.CylinderGeometry(top, r, rise, sides, 1, false).toNonIndexed(), new THREE.Matrix4().makeRotationZ(turn - Math.PI / 2 + (sides === 4 ? 0 : 0)).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).setPosition(cx, cy, z + rise / 2), tint);
  }
  geometry(part) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(part.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(part.n, 3)); g.setAttribute('built', new THREE.Float32BufferAttribute(part.a, 3));
    if (part.t) { g.setAttribute('tint', new THREE.Float32BufferAttribute(part.t, 3)); g.setAttribute('surf', new THREE.Float32BufferAttribute(part.s, 3)); g.setAttribute('spot', new THREE.Float32BufferAttribute(this.spots, 2)); }
    if (part.pane) g.setAttribute('pane', new THREE.Float32BufferAttribute(part.pane, 4));
    return g;
  }
}

// How far the building is: steel up to 0.22, boards from there to 0.62, joints to 0.75, smooth and coloured at 1.
const STAGES = `
  float cellAt(vec3 b) { vec2 c = floor(b.xy / vec2(${CELL.join(', ')})); return b.z * 0.88 + 0.12 * fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
  bool missing(vec3 b, float done) { float f = clamp((done - 0.2 - 0.38 * cellAt(b)) / 0.045, 0.0, 1.0); return f <= 0.0 || (f < 1.0 && fract(b.y / ${CELL[1]}) > f); }`;
const GROW = `transformed.z *= clamp(done / 0.2, 0.0, 1.0) < 1.0 ? (1.0 - pow(1.0 - clamp(done / 0.2, 0.0, 1.0), 3.0)) : 1.0;`;


/** Gives every face of all kits its own patch in one square picture of `size` dots, where the shade of its corners is kept. */
export function lay(kits, size) {
  const all = kits.flatMap(kit => { kit.spots = new Float32Array(kit.skin.p.length / 3 * 2); return kit.charts.map(c => ({ ...c, kit })); }), P = new THREE.Vector3();
  for (const c of all) {
    const [u, v] = along(c.dir); c.at = []; c.x0 = c.y0 = Infinity; c.x1 = c.y1 = -Infinity;
    for (const i of c.list) for (let k = i; k < i + 3; k++) { P.fromArray(c.kit.skin.p, k * 3); const x = P.dot(u), y = P.dot(v); c.at.push([k, x, y]); c.x0 = Math.min(c.x0, x); c.x1 = Math.max(c.x1, x); c.y0 = Math.min(c.y0, y); c.y1 = Math.max(c.y1, y); }
  }
  for (let dots = 48; ; dots *= 0.93) { // as fine as fits
    for (const c of all) { c.w = Math.max(1, Math.ceil((c.x1 - c.x0) * dots)) + 3; c.h = Math.max(1, Math.ceil((c.y1 - c.y0) * dots)) + 3; }
    all.sort((a, b) => b.h - a.h);
    let x = 0, y = 0, row = 0, fits = true;
    for (const c of all) { if (x + c.w > size) { x = 0; y += row; row = 0; } c.x = x; c.y = y; x += c.w; row = Math.max(row, c.h); if (y + row > size || c.w > size) { fits = false; break; } }
    if (!fits) continue;
    for (const c of all) for (const [k, px, py] of c.at) { c.kit.spots[k * 2] = (c.x + 1.5 + (px - c.x0) / Math.max(1e-6, c.x1 - c.x0) * (c.w - 3)) / size; c.kit.spots[k * 2 + 1] = (c.y + 1.5 + (py - c.y0) / Math.max(1e-6, c.y1 - c.y0) * (c.h - 3)) / size; }
    return dots;
  }
}

const GONE = { skin: 'if (missing(vBuilt, done)) discard;', glass: 'if (done < 0.7 + 0.25 * vBuilt.z) discard;', steel: 'if (done <= 0.0 || done >= 1.0) discard;' };
const HEAD = { skin: ['attribute vec3 tint, surf; attribute vec2 spot; varying vec3 vTint, vSurf, vFace, vPlace; varying vec2 vSpot;', 'vPlace = position; vTint = tint; vSurf = surf; vSpot = spot; vFace = normal;', 'varying vec3 vTint, vSurf, vFace, vPlace; varying vec2 vSpot; uniform sampler2D corners; uniform float raw, glow;'], glass: ['attribute vec4 pane; varying vec4 vPane; varying vec3 vFace, vPlace;', 'vPane = pane; vFace = normal; vPlace = position;', 'varying vec4 vPane; varying vec3 vFace, vPlace;'], steel: ['', GROW, ''] };
/** The shadow of a building that is half done has the same gaps. */
function veil(material, done, kind) {
  material.customProgramCacheKey = () => `veil${kind}`;
  material.onBeforeCompile = s => {
    s.uniforms.done = done;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 built; varying vec3 vBuilt; uniform float done;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvBuilt = built; ${kind === 'steel' ? GROW : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBuilt; uniform float done; ${STAGES}`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${GONE[kind]}`);
  };
  return material;
}
/** Bare board or bare concrete, then the finish from the top down. */
const SKIN = `
  vec3 face = normalize(vFace) * faceDirection, U = abs(face.z) > 0.985 ? vec3(1, 0, 0) : normalize(cross(vec3(0, 0, 1), face)), V = cross(face, U);
  int k = int(vSurf.z + 0.5); vec3 bump = relief(k, vSurf.xy); float rough = bump.z, open = mix(1.0, 0.2 + 0.8 * texture2D(corners, vSpot).r, smoothstep(0.55, 1.0, done));
  { vec2 size = vec2(${CELL.join(', ')}), c = fract(vBuilt.xy / size), m = min(c, 1.0 - c) * size;
    float joint = min(m.x, m.y), wide = max(fwidth(vBuilt.x), fwidth(vBuilt.y)), n = noise(vBuilt.xy * 14.0), late = 0.74 + 0.22 * (1.0 - vBuilt.z);
    vec2 cell = floor(vBuilt.xy / size), q = vBuilt.xy + hash(cell) * 7.0; vec3 paper; float tape = smoothstep(0.6, 0.64, done - 0.1 * vBuilt.z);
    if (raw > 0.5) { // concrete as it comes out of the forms: panel seams, tie holes, runs of water
      paper = tone(5, vSurf.xy) * vec3(0.60, 0.61, 0.62) * (0.78 + 0.3 * hash(cell)) * (0.85 + 0.3 * noise(q * vec2(5.0, 0.8))); vec2 h = abs(fract(vBuilt.xy / vec2(0.36, 0.3)) - 0.5) * vec2(0.36, 0.3);
      paper *= (1.0 - 0.4 * (1.0 - smoothstep(0.003, 0.006 + wide, joint))) * (1.0 - 0.6 * (1.0 - smoothstep(0.009, 0.011 + wide, length(h)))); }
    else { // strand board on the studs, its seams taped before the finish
      float flakes = noise(vec2(q.x * 48.0 + q.y * 18.0, q.y * 124.0 - q.x * 26.0)) * 0.5 + noise(vec2(q.x * 122.0 - q.y * 44.0, q.y * 50.0 + q.x * 22.0)) * 0.5; flakes = mix(flakes, 0.5, smoothstep(0.003, 0.014, wide) * 0.8); // too fine to see from afar
      paper = mix(vec3(0.25, 0.16, 0.085), vec3(0.46, 0.325, 0.185), smoothstep(0.2, 0.8, flakes)) * (0.8 + 0.35 * hash(cell)); paper *= 1.0 - 0.6 * (1.0 - smoothstep(0.004, 0.006 + wide, joint));
      paper = mix(paper, vec3(0.075, 0.09, 0.085), tape * (1.0 - smoothstep(0.026, 0.028 + wide, joint))); }
    float finish = smoothstep(0.0, 0.03, done - late - 0.02 * noise(vBuilt.xy * 5.0));
    // The finish: broad patches of age, dirt in the corners and a darker foot where rain splashes up.
    vec3 c1 = tone(k, vSurf.xy) * vTint; float age = noise(vSurf.xy * 0.7 + 3.0) * 0.5 + noise(vSurf.xy * vec2(3.1, 0.6) + 9.0) * 0.5;
    c1 *= (0.86 + 0.28 * age) * mix(0.74, 1.0, smoothstep(0.25, 0.8, open)) * mix(vec3(0.80, 0.78, 0.74), vec3(1.0), smoothstep(0.0, 0.35, vBuilt.y + 0.12 * n));
    diffuseColor.rgb = mix(paper, c1, finish); rough = mix(0.86, rough, finish); bump.xy = mix(vec2(0.5), bump.xy, finish); }`;
/** Rooms behind the panes, glazing bars in front of them, and the sky on the glass. */
const PANE = `
  vec3 face = normalize(vFace) * faceDirection, U = abs(face.z) > 0.985 ? vec3(1, 0, 0) : normalize(cross(vec3(0, 0, 1), face)), V = cross(face, U), look = normalize(vPlace - cameraPosition), inside; float bar = 0.0, open = 1.0;
  { vec3 d = vec3(dot(look, U), dot(look, V), max(0.05, -dot(look, face))), room = vec3(0.62, 0.55, 0.5); vec2 q = vec2(dot(vPlace, U), dot(vPlace, V)), id = floor(q / room.xy); vec3 o = vec3(q - id * room.xy, 0.0);
    vec3 t = (mix(vec3(0.0), room, step(0.0, d)) - o) / (d + vec3(1e-4) * sign(d + 1e-6)); float near = min(t.x, min(t.y, t.z)); vec3 hit = o + d * near;
    float h = hash(id + floor(dot(face.xy, vec2(3.0, 7.0)))), deep = 1.0 - 0.75 * hit.z / room.z; vec3 wall = near == t.z ? vec3(0.32, 0.29, 0.25) : near == t.y ? (d.y > 0.0 ? vec3(0.6, 0.58, 0.54) : vec3(0.16, 0.12, 0.09)) : vec3(0.42, 0.39, 0.34);
    if (h > 0.72) { wall = vec3(0.62, 0.58, 0.5); deep = 0.8 * step(o.y / room.y, 1.0) * smoothstep(0.35 + 0.4 * h, 0.36 + 0.4 * h, o.y / room.y) + 0.25; } // a blind half drawn
    float lamp = step(0.42, fract(h * 7.13)); inside = wall * deep * mix(vec3(0.16), vec3(2.6, 1.55, 0.72) * lamp * (0.45 + 0.75 * fract(h * 31.7)) + 0.015, night);
    inside *= step(0.001, vPane.z); if (vPane.z > 0.0) { vec2 px = fwidth(vPane.xy), n = max(vec2(1.0), floor(vPane.zw / vec2(0.27, 0.36) + 0.5)), g = vPane.zw / n, e = abs(fract(vPane.xy / g + 0.5) - 0.5) * g, w = vec2(0.009);
      vec2 l = 1.0 - smoothstep(w, w + px, e); vec2 b = min(vPane.xy, vPane.zw - vPane.xy); bar = max(max(l.x, l.y), 1.0 - smoothstep(0.02, 0.02 + px.x, min(b.x, b.y))); } }
  diffuseColor.rgb = mix(vec3(0.01), vec3(0.055, 0.05, 0.045), bar);`;

function patch(material, done, kind, corners, kit) {
  const [head, main, frag] = HEAD[kind];
  return dressed(material, `kit${kind}`, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 built; varying vec3 vBuilt; uniform float done; ${head}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvBuilt = built; ${main}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBuilt; uniform float done; ${frag} ${STAGES} ${NOISE} ${MATTER} ${LEAN} ${LAMPS}`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${GONE[kind]}`);
    if (kind === 'skin') s.fragmentShader = s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity ); float faceDirection = gl_FrontFacing ? 1.0 : -1.0;').replace('#include <color_fragment>', SKIN).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rough, 0.25, 1.0);')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize((viewMatrix * vec4(lean(face, U, V, bump.xy, k < 2 ? 0.55 : 0.85), 0.0)).xyz), nonPerturbedNormal = normal;').replace('#include <normal_fragment_maps>', '').replace('#include <aomap_fragment>', CORNERS)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(0.95, 0.84, 0.68), vec3(0.55, 0.36, 0.18), night) * glow * smoothstep(0.55, 1.0, done) * step(0.5, vPlace.z) * smoothstep(4.6, 0.6, vPlace.z) * (1.0 - 0.75 * open) * (0.42 + 0.58 * clamp(-face.z, 0.0, 1.0)); { float lamp = lamps(vPlace); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.95, 0.88) * lamp * open * (0.35 + 0.5 * smoothstep(0.0, 3.4, vPlace.z)) * mix(0.42, 0.8, night); }'); // inside the open hall lamps burn
    if (kind === 'glass') s.fragmentShader = s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity ); float faceDirection = gl_FrontFacing ? 1.0 : -1.0;').replace('#include <color_fragment>', PANE).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.06, 0.6, bar);')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize((viewMatrix * vec4(face, 0.0)).xyz), nonPerturbedNormal = normal;').replace('#include <normal_fragment_maps>', '')
      .replace('#include <aomap_fragment>', `{ vec3 w = normalize(face + U * (hash(floor(vPlace.xy * 1.7) + floor(vPlace.z * 1.8)) - 0.5) * 0.09 + V * 0.03), r = reflect(look, w); r.z = abs(r.z) * 0.8 + 0.06; float f = mix(0.34, 0.16, night) + 0.66 * pow(1.0 - max(0.0, dot(-look, w)), 5.0);
        reflectedLight.indirectSpecular = mix(textureLod(envMap, envMapRotation * normalize(r), 0.6).rgb * envMapIntensity * f, reflectedLight.indirectSpecular, bar); totalEmissiveRadiance += inside * (1.0 - bar) * (1.0 - f); }`);
  }, { done, corners, raw: { value: kit.raw }, glow: { value: kit.glow }, rooms, tops });
}

/** Meshes for one building. `done.value` is its state, `corners` the picture of its shaded corners. */
export function assemble(kit, done, corners) {
  const group = new THREE.Group();
  const add = (part, material, kind) => {
    if (!part.p.length) return;
    const mesh = new THREE.Mesh(kit.geometry(part), patch(material, done, kind, corners, kit));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.customDepthMaterial = veil(new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), done, kind);
    group.add(mesh);
    return mesh;
  };
  group.skin = add(kit.skin, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide }), 'skin');
  group.steel = add(kit.steel, new THREE.MeshStandardMaterial({ color: 0xa9b0b6, roughness: 0.38, metalness: 0.85 }), 'steel');
  group.glass = add(kit.glass, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide }), 'glass');
  return group;
}
