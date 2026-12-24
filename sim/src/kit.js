// A building kit: walls, slabs, roofs and domes that know how they were built. One number per building, 0 to 1, brings it
// from the plan line through steel and grey board to its finished surface; the graphics card does the work.
import * as THREE from 'three';

export const CELL = [0.72, 0.6]; // one board of the model
export const TINT = { white: [0.93, 0.92, 0.89], stone: [0.86, 0.80, 0.70], sand: [0.80, 0.61, 0.46], brick: [0.60, 0.27, 0.18], roof: [0.62, 0.27, 0.15], concrete: [0.80, 0.79, 0.75], dark: [0.16, 0.18, 0.22], copper: [0.42, 0.60, 0.53], wood: [0.62, 0.46, 0.30], blue: [0.10, 0.22, 0.85], leaf: [0.45, 0.53, 0.42] };

export class Kit {
  constructor(height) { this.height = height; this.skin = { p: [], n: [], a: [], t: [] }; this.steel = { p: [], n: [], a: [] }; this.glass = { p: [], n: [], a: [] }; this.ink = []; }
  order(z) { return Math.min(1, Math.max(0, z / this.height)); }
  /** Any geometry. `map` gives each corner its place on the boards; without it the height and the way round are used. */
  put(geometry, matrix, tint, { into = this.skin, map, order } = {}) {
    let g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (matrix) g = g.clone().applyMatrix4(matrix);
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n.getX(i), ny = n.getY(i);
      into.p.push(x, y, z); into.n.push(nx, ny, n.getZ(i));
      const s = map ? map(x, y, z) : Math.abs(nx) > Math.abs(ny) ? y : x;
      into.a.push(s, z, order ?? this.order(z)); into.t?.push(...tint);
    }
    return this;
  }
  /** A straight wall from a to b with holes { s, w, z0, z1, arch }, steel inside, glass in the holes unless `open`. */
  wall(a, b, z0, z1, { tint = TINT.white, holes = [], thick = 0.1, open = false, steel = true, line = true } = {}) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(ux, uy, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(uy, -ux, 0)).setPosition(a[0] - uy * thick / 2 * 1, a[1] + ux * thick / 2, 0);
    const path = (P, h, grow = 0) => {
      const x0 = h.s - h.w / 2 - grow, x1 = h.s + h.w / 2 + grow, y0 = h.z0 - grow, r = h.w / 2 + grow, y1 = h.arch ? h.z1 + grow - r : h.z1 + grow;
      P.moveTo(x0, y0); P.lineTo(x1, y0); P.lineTo(x1, y1); if (h.arch) P.absarc(h.s, y1, r, 0, Math.PI, false); else P.lineTo(x0, y1); P.closePath(); return P;
    };
    const shape = new THREE.Shape([new THREE.Vector2(0, z0), new THREE.Vector2(l, z0), new THREE.Vector2(l, z1), new THREE.Vector2(0, z1)]);
    for (const h of holes) shape.holes.push(path(new THREE.Path(), h));
    const along = (x, y) => (x - a[0]) * ux + (y - a[1]) * uy;
    this.put(new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 10 }), m, tint, { map: along });
    if (!open) for (const h of holes) this.put(new THREE.ShapeGeometry(path(new THREE.Shape(), h), 10), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, thick * 0.35)), null, { into: this.glass });
    if (steel) {
      const n = Math.max(1, Math.round(l / 0.42));
      for (let i = 0; i <= n; i++) { const s = l * i / n; if (holes.some(h => s > h.s - h.w / 2 && s < h.s + h.w / 2)) continue; this.bar([a[0] + ux * s, a[1] + uy * s, z0], [a[0] + ux * s, a[1] + uy * s, z1], 0.026, 0.05, ux, uy); }
      for (const z of [z0 + 0.015, z1 - 0.015]) this.bar([a[0], a[1], z], [b[0], b[1], z], 0.05, 0.03, ux, uy);
      for (const h of holes) for (const s of [h.s - h.w / 2 - 0.02, h.s + h.w / 2 + 0.02]) this.bar([a[0] + ux * s, a[1] + uy * s, z0], [a[0] + ux * s, a[1] + uy * s, z1], 0.026, 0.05, ux, uy);
    }
    if (line) this.ink.push([a[0] - uy * thick / 2, a[1] + ux * thick / 2, b[0] - uy * thick / 2, b[1] + ux * thick / 2], [a[0] + uy * thick / 2, a[1] - ux * thick / 2, b[0] + uy * thick / 2, b[1] - ux * thick / 2]);
    return this;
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
    return this.put(new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false }), new THREE.Matrix4().makeTranslation(0, 0, z), tint, { order: this.order(z) });
  }
  /** Flat faces given by their corners, for roofs. */
  faces(list, tint, order) {
    for (const f of list) for (let i = 1; i + 1 < f.length; i++) {
      const [a, b, c] = [f[0], f[i], f[i + 1]].map(v => new THREE.Vector3(...v)), n = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
      for (const v of [a, b, c]) { this.skin.p.push(v.x, v.y, v.z); this.skin.n.push(n.x, n.y, n.z); this.skin.a.push(Math.abs(n.x) > Math.abs(n.y) ? v.y : v.x, v.z, order ?? this.order(v.z)); this.skin.t.push(...tint); }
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
    if (part.t) g.setAttribute('tint', new THREE.Float32BufferAttribute(part.t, 3));
    return g;
  }
}

// How far the building is: steel up to 0.22, boards from there to 0.62, joints to 0.75, smooth and coloured at 1.
const STAGES = `
  float cellAt(vec3 b) { vec2 c = floor(b.xy / vec2(${CELL.join(', ')})); return b.z * 0.88 + 0.12 * fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
  bool missing(vec3 b, float done) { float f = clamp((done - 0.2 - 0.38 * cellAt(b)) / 0.045, 0.0, 1.0); return f <= 0.0 || (f < 1.0 && fract(b.y / ${CELL[1]}) > f); }`;
const NOISE = `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }`;
const GROW = `transformed.z *= clamp(done / 0.2, 0.0, 1.0) < 1.0 ? (1.0 - pow(1.0 - clamp(done / 0.2, 0.0, 1.0), 3.0)) : 1.0;`;

function patch(material, done, kind) {
  material.customProgramCacheKey = () => `${kind}${material.type}`;
  material.onBeforeCompile = s => {
    s.uniforms.done = done;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 built; varying vec3 vBuilt; uniform float done; ${kind === 'skin' ? 'attribute vec3 tint; varying vec3 vTint;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvBuilt = built; ${kind === 'skin' ? 'vTint = tint;' : ''} ${kind === 'steel' ? GROW : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBuilt; uniform float done; ${kind === 'skin' ? 'varying vec3 vTint;' : ''} ${STAGES} ${NOISE}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${{ skin: 'if (missing(vBuilt, done)) discard;', glass: 'if (done < 0.7 + 0.25 * vBuilt.z) discard;', steel: 'if (done <= 0.0 || done >= 1.0) discard;' }[kind]}`);
    if (kind === 'skin') s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      { vec2 size = vec2(${CELL.join(', ')}), c = fract(vBuilt.xy / size), px = fwidth(vBuilt.xy) / size, e = min(c, 1.0 - c); vec2 m = e * size;
        float joint = min(m.x, m.y), wide = max(fwidth(vBuilt.x), fwidth(vBuilt.y));
        vec3 tone = vec3(0.66, 0.615, 0.53) * (0.97 + 0.06 * noise(vBuilt.xy * vec2(9.0, 40.0)));
        tone *= 1.0 - 0.4 * (1.0 - smoothstep(0.004, 0.006 + wide, joint));
        float mud = smoothstep(0.6, 0.64, done - 0.1 * vBuilt.z) * (1.0 - smoothstep(0.045, 0.06, joint + 0.02 * noise(vBuilt.xy * 14.0)));
        tone = mix(tone, vec3(0.84, 0.83, 0.79), mud);
        float smoothed = smoothstep(0.0, 0.03, done - 0.74 - 0.22 * (1.0 - vBuilt.z) - 0.02 * noise(vBuilt.xy * 5.0));
        diffuseColor.rgb = mix(tone, vTint, smoothed); }`);
  };
  return material;
}

/** Meshes for one building. `done.value` is its state. */
export function assemble(kit, done) {
  const group = new THREE.Group();
  const add = (part, material, kind) => {
    if (!part.p.length) return;
    const mesh = new THREE.Mesh(kit.geometry(part), patch(material, done, kind));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), done, kind);
    group.add(mesh);
    return mesh;
  };
  add(kit.skin, new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }), 'skin');
  group.steel = add(kit.steel, new THREE.MeshStandardMaterial({ color: 0xb4bcc4, roughness: 0.42, metalness: 0.55 }), 'steel');
  add(kit.glass, new THREE.MeshStandardMaterial({ color: 0x44617c, roughness: 0.18, metalness: 0.35, side: THREE.DoubleSide }), 'glass');
  return group;
}
