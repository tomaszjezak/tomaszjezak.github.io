// Machines that move: arms, a gantry, belts, walkers and rovers, all of our own design. Every part of all of them is drawn in
// one go; a machine is a small tree of joints, and each has a way to be told where its hand or foot should be.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NOISE, dressed } from './matter.js';

/** Colours: red, green, blue, roughness, metal, own light. */
export const C = {
  shell: [0.74, 0.74, 0.72, 0.32, 0, 0], graphite: [0.028, 0.03, 0.034, 0.42, 0.2, 0], black: [0.012, 0.012, 0.014, 0.6, 0, 0], alu: [0.52, 0.54, 0.56, 0.32, 0.8, 0], grey: [0.30, 0.31, 0.32, 0.5, 0, 0], panel: [0.66, 0.665, 0.66, 0.5, 0, 0],
  blue: [0.02, 0.09, 0.9, 0.35, 0, 0], amber: [0.95, 0.36, 0.03, 0.4, 0, 0], yellow: [0.88, 0.55, 0.03, 0.5, 0, 0], green: [0.03, 0.42, 0.16, 0.45, 0, 0], red: [0.6, 0.05, 0.03, 0.45, 0, 0], card: [0.42, 0.27, 0.14, 0.85, 0, 0], tyre: [0.016, 0.016, 0.017, 0.9, 0, 0], skin: [0.46, 0.29, 0.2, 0.7, 0, 0], denim: [0.05, 0.08, 0.16, 0.85, 0, 0], wood: [0.42, 0.29, 0.17, 0.6, 0, 0], leaf: [0.05, 0.13, 0.03, 0.8, 0, 0],
  light: [1.0, 0.97, 0.9, 0.5, 0, 3.4], cool: [0.35, 0.62, 1.0, 0.5, 0, 3.0], ring: [0.10, 0.34, 1.0, 0.5, 0, 3.2], go: [0.12, 1.0, 0.42, 0.5, 0, 2.2], warm: [1.0, 0.62, 0.25, 0.5, 0, 2.2], screen: [0.16, 0.42, 0.85, 0.3, 0, 1.3],
};

const M = () => new THREE.Matrix4();
/** A shape made of boxes, drums and the like, each with its colour; `when` says at what point of the building it comes. */
export class Shape {
  constructor() { this.parts = []; this.when = 0; }
  add(geometry, colour, matrix) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry; g.deleteAttribute('uv'); if (matrix) g.applyMatrix4(matrix);
    const n = g.attributes.position.count, c = new Float32Array(n * 3), l = new Float32Array(n * 4); for (let i = 0; i < n; i++) { c.set(colour.slice(0, 3), i * 3); l.set([colour[3], colour[4], colour[5], this.when], i * 4); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('look', new THREE.BufferAttribute(l, 4)); this.parts.push(g); return this;
  }
  /** Middle, size, and a turn about x, y or z. */
  box(x, y, z, w, d, h, colour, [rx = 0, ry = 0, rz = 0] = []) { return this.add(new THREE.BoxGeometry(w, d, h), colour, M().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z)); }
  soft(x, y, z, w, d, h, r, colour, turn = [0, 0, 0]) { return this.add(new RoundedBoxGeometry(w, d, h, 3, Math.min(r, w / 2.01, d / 2.01, h / 2.01)), colour, M().makeRotationFromEuler(new THREE.Euler(...turn)).setPosition(x, y, z)); }
  /** A drum round the axis x, y or z. */
  drum(x, y, z, r, l, axis, colour, r2 = r, n = 20) { const g = new THREE.CylinderGeometry(r2, r, l, n); if (axis === 'z') g.rotateX(Math.PI / 2); else if (axis === 'x') g.rotateZ(-Math.PI / 2); return this.add(g, colour, M().makeTranslation(x, y, z)); }
  hoop(x, y, z, r, t, axis, colour) { const g = new THREE.TorusGeometry(r, t, 6, 28); if (axis === 'x') g.rotateY(Math.PI / 2); else if (axis === 'y') g.rotateX(Math.PI / 2); return this.add(g, colour, M().makeTranslation(x, y, z)); }
  ball(x, y, z, r, colour, s = [1, 1, 1]) { return this.add(new THREE.SphereGeometry(r, 16, 10), colour, M().makeScale(...s).setPosition(x, y, z)); }
  bar(a, b, w, h, colour) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), v = B.clone().sub(A), l = v.length(); v.divideScalar(l); const s = Math.abs(v.z) > 0.98 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1).cross(v).normalize(); return this.add(new THREE.BoxGeometry(w, l, h), colour, M().makeBasis(s, v, s.clone().cross(v)).setPosition(A.add(B).multiplyScalar(0.5))); }
  mesh() { return mergeGeometries(this.parts); }
}

/** Rooms with lamps of their own: lower corner, upper corner, and how far their lamps are on. */
export const rooms = { value: [new THREE.Vector4(), new THREE.Vector4()] }, tops = { value: [new THREE.Vector4(), new THREE.Vector4()] };
export const LAMPS = `uniform vec4 rooms[2], tops[2];
  float lamps(vec3 p) { float l = 0.0; for (int i = 0; i < 2; i++) { vec3 a = p - rooms[i].xyz, b = tops[i].xyz - p; float in3 = step(0.0, min(min(min(a.x, a.y), a.z), min(min(b.x, b.y), b.z))), along = a.y / max(0.1, tops[i].y - rooms[i].y); l = max(l, in3 * smoothstep(along, along + 0.12, rooms[i].w * 1.12)); } return l; }`;
/** Painted metal, rubber, lights: what machines and the new house are made of. `grown` 0 to 1 lets the parts arrive in their order. */
export function enamel(key, uniforms = {}) {
  return dressed(new THREE.MeshStandardMaterial({ vertexColors: true }), `enamel${key}`, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 look; varying vec4 vLook; varying vec3 vOn, vTurn; ${uniforms.grown ? 'uniform float grown;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vLook = look; ${uniforms.grown ? 'float came = clamp((grown * 1.2 - look.w) / 0.2, 0.0, 1.0); transformed.z = came <= 0.0 ? -9.0 : transformed.z + (1.0 - came) * (1.0 - came) * 1.4;' : ''}
      { mat4 m = modelMatrix;
      #ifdef USE_BATCHING
        m = m * batchingMatrix;
      #endif
      vOn = (m * vec4(transformed, 1.0)).xyz; vTurn = mat3(m) * normal; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vLook; varying vec3 vOn, vTurn; uniform float night; ${NOISE} ${LAMPS}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat lamp = lamps(vOn); diffuseColor.rgb *= 0.94 + 0.12 * noise(vOn.xy * 5.0 + vOn.z * 7.0);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vLook.x + 0.08 * (noise(vOn.yz * 9.0 + vOn.x * 5.0) - 0.5), 0.05, 1.0);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vLook.y;')
      .replace('#include <emissivemap_fragment>', `{ vec3 up = normalize(vTurn); float from = 0.0; for (int i = 0; i < 3; i++) { vec3 d = vec3(69.35 + 1.35 * float(i) - vOn.x, 0.0, 2.85 - vOn.z); if (rooms[1].w > 0.0 && vOn.x < 66.0) d.x = (float(i) - 1.0) * 1.3; float r2 = dot(d, d) + 0.35; from += max(0.18, dot(up, d / sqrt(r2)) * 0.8 + 0.25) / (0.8 + r2 * 0.55); } totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.97, 0.92) * lamp * from * mix(0.95, 1.0, night) + vColor.rgb * vLook.z * mix(0.55, 1.0, night) * (lamp > 0.0 ? lamp : 1.0); }`);
  }, { rooms, tops, ...uniforms });
}

/** Everything that moves, in one drawing. Joints are plain objects of three.js; each may carry one shape. */
export class Rig {
  constructor(scene) { this.root = new THREE.Group(); this.root.matrixAutoUpdate = true; this.shapes = new Map(); this.nodes = []; this.scene = scene; }
  /** `make` draws the shape the first time a name is used. */
  joint(parent, name, make, x = 0, y = 0, z = 0) {
    const o = new THREE.Object3D(); o.position.set(x, y, z); o.rotation.order = 'ZYX'; (parent ?? this.root).add(o);
    if (name) { if (!this.shapes.has(name)) { const s = new Shape(); make(s); this.shapes.set(name, { geometry: s.mesh() }); } o.shape = this.shapes.get(name); this.nodes.push(o); }
    return o;
  }
  finish() {
    let n = 0; for (const s of this.shapes.values()) n += s.geometry.attributes.position.count;
    const b = this.batch = new THREE.BatchedMesh(this.nodes.length, n, 0, enamel('moving')); b.castShadow = b.receiveShadow = true; b.frustumCulled = b.perObjectFrustumCulled = b.sortObjects = false;
    for (const s of this.shapes.values()) { s.id = b.addGeometry(s.geometry); s.geometry.dispose(); } for (const o of this.nodes) o.slot = b.addInstance(o.shape.id);
    this.scene.add(b); this.update(); return this;
  }
  update() { this.root.updateMatrixWorld(); for (const o of this.nodes) this.batch.setMatrixAt(o.slot, o.matrixWorld); }
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
/** Two bones to a point at (r, z) in their plane: the angles of the first and the second, elbow up (1) or knee back (-1). */
function bend(r, z, a, b, side = 1) {
  const d = clamp(Math.hypot(r, z), Math.abs(a - b) + 0.01, a + b - 0.002), at = Math.atan2(z, r), p = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)), q = Math.acos(clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
  return [at + side * p, side * (q - Math.PI)];
}

/** A jointed arm on a foot. `to(x, y, z, turn)`: its hand goes there, in the world, looking down. */
export function arm(rig, x, y, z = 0, s = 1, tint = C.shell) {
  const U = 0.72, F = 0.66, W = 0.2, key = tint === C.shell ? '' : 'b', foot = rig.joint(null, 'armFoot', g => { g.drum(0, 0, 0.03, 0.27, 0.06, 'z', C.graphite); g.drum(0, 0, 0.13, 0.19, 0.16, 'z', C.graphite, 0.17); for (let i = 0; i < 8; i++) g.drum(Math.cos(i * 0.785) * 0.235, Math.sin(i * 0.785) * 0.235, 0.065, 0.014, 0.02, 'z', C.alu, 0.014, 8); g.hoop(0, 0, 0.215, 0.172, 0.012, 'z', C.ring); }, x, y, z);
  foot.scale.setScalar(s);
  const turret = rig.joint(foot, `armTurret${key}`, g => { g.drum(0, 0, 0.27, 0.17, 0.1, 'z', tint, 0.16); g.soft(0, 0.12, 0.42, 0.22, 0.09, 0.32, 0.04, tint); g.soft(0, -0.12, 0.42, 0.22, 0.09, 0.32, 0.04, tint); g.drum(0, 0, 0.45, 0.075, 0.34, 'y', C.graphite); g.drum(-0.14, 0, 0.36, 0.05, 0.2, 'y', C.graphite); });
  const upper = rig.joint(turret, `armUpper${key}`, g => { g.soft(U / 2, 0, 0, U + 0.02, 0.13, 0.15, 0.06, tint); g.drum(0, 0, 0, 0.115, 0.145, 'y', tint, 0.115, 28); g.drum(U, 0, 0, 0.095, 0.2, 'y', C.graphite, 0.095, 28); g.hoop(U, 0.1, 0, 0.066, 0.008, 'y', C.ring); g.hoop(U, -0.1, 0, 0.066, 0.008, 'y', C.ring); g.bar([0.1, 0.075, 0.03], [U - 0.1, 0.075, 0.03], 0.02, 0.03, C.graphite); }, 0, 0, 0.45);
  const fore = rig.joint(upper, `armFore${key}`, g => { g.soft(0.02, 0, 0.02, 0.24, 0.13, 0.18, 0.06, tint); g.drum(F / 2 + 0.03, 0, 0.02, 0.062, F - 0.1, 'x', tint, 0.045); g.drum(F * 0.62, 0, 0.02, 0.06, 0.05, 'x', C.graphite); g.drum(F, 0, 0, 0.055, 0.12, 'y', C.graphite); }, U);
  const wrist = rig.joint(fore, `armWrist${key}`, g => { g.soft(0, 0, 0, 0.1, 0.085, 0.1, 0.03, tint); g.drum(0, 0, -0.075, 0.045, 0.07, 'z', C.graphite); g.hoop(0, 0, -0.06, 0.047, 0.006, 'z', C.ring); }, F);
  const hand = rig.joint(wrist, 'armHand', g => { g.box(0, 0, -0.02, 0.06, 0.15, 0.03, C.alu); g.drum(0.045, 0, 0, 0.018, 0.03, 'x', C.black, 0.018, 12); }, 0, 0, -0.11), fingers = [-1, 1].map(() => rig.joint(hand, 'armFinger', g => { g.box(0, 0, -0.055, 0.04, 0.016, 0.075, C.graphite); }));
  const at = { x: x + 0.8 * s, y, z: z + 0.7 * s, turn: 0, grip: 0.055 };
  const pose = () => {
    const dx = (at.x - x) / s, dy = (at.y - y) / s, r = Math.max(0.24, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), h = (at.z - z) / s - 0.45 + W, [p, q] = bend(r, h, U, F);
    turret.rotation.z = a; upper.rotation.y = -p; fore.rotation.y = -q; wrist.rotation.y = p + q; hand.rotation.z = at.turn - a; fingers.forEach((f, i) => { f.position.y = (i ? 1 : -1) * at.grip; });
  };
  pose(); return { at, pose, foot, hand, x, y, s, reach: (U + F) * s * 0.96 };
}

/** Legs that keep their feet where they stand while the body goes on. */
function gait(t, k) { const p = ((t + k) % 1 + 1) % 1; return p < 0.55 ? [0.5 - p / 0.55, 0] : [-0.5 + (p - 0.55) / 0.45, Math.sin((p - 0.55) / 0.45 * Math.PI)]; } // where in the stride, how high

/** A walker on four legs. `go(x, y, heading, z)` moves it; the legs follow the way it has gone. */
export function hound(rig, s = 1) {
  const L = 0.2, H = 0.33, body = rig.joint(null, 'houndBody', g => { g.soft(0, 0, 0, 0.62, 0.19, 0.13, 0.05, C.shell); g.soft(0, 0, 0.055, 0.42, 0.13, 0.05, 0.02, C.graphite); g.soft(0.33, 0, 0.0, 0.09, 0.15, 0.1, 0.03, C.graphite); g.box(0.378, 0, 0.012, 0.006, 0.1, 0.014, C.ring); g.box(-0.312, 0, 0.0, 0.006, 0.09, 0.014, C.warm); for (const e of [-1, 1]) g.box(0, e * 0.097, 0.0, 0.34, 0.004, 0.012, C.ring); });
  body.scale.setScalar(s); const legs = [[0.23, 0.115, 0], [0.23, -0.115, 0.5], [-0.23, 0.115, 0.5], [-0.23, -0.115, 0]].map(([x, y, k]) => { const hip = rig.joint(body, 'houndHip', g => { g.drum(0, 0, 0, 0.052, 0.07, 'y', C.graphite); g.soft(L / 2, 0, 0, L + 0.03, 0.045, 0.062, 0.02, C.shell); }, x, y, -0.02), shin = rig.joint(hip, 'houndShin', g => { g.drum(0, 0, 0, 0.03, 0.055, 'y', C.graphite); g.soft(L / 2, 0, 0, L, 0.026, 0.03, 0.012, C.graphite); g.ball(L, 0, 0, 0.022, C.black); }, L); return { hip, shin, k }; });
  let gone = 0, hop = 0; const at = { x: 0, y: 0, z: 0, heading: 0 };
  return { at, body, hop() { if (!hop) hop = 1; }, go(x, y, heading, z, dt) {
    gone += Math.hypot(x - at.x, y - at.y) / s; Object.assign(at, { x, y, heading, z }); hop = Math.max(0, hop - dt * 1.3); const up = hop ? Math.sin(Math.min(1, (1 - hop) * 1.15) * Math.PI) : 0, crouch = hop > 0.8 ? 0.06 : 0, t = gone / 0.5, sway = Math.sin(t * 4 * Math.PI) * 0.008;
    body.position.set(x, y, z + (H + sway - crouch + Math.max(0, up) * 0.55) * s); body.rotation.set(0, hop ? -Math.sin((1 - hop) * Math.PI * 2) * 0.28 : 0, heading + (hop ? ease(clamp((1 - hop) * 1.2, 0, 1)) * 2 * Math.PI : 0));
    for (const l of legs) { const [f, h] = gait(t, l.k), fold = up > 0.05 ? 0.14 * up : 0, [p, q] = bend(f * 0.24, -(H - 0.02 - crouch) + h * 0.075 + fold, L, L, -1); l.hip.rotation.y = -p; l.shin.rotation.y = -q; }
  } };
}

/** A walker on two legs. */
export function walker(rig, s = 1) {
  const L = 0.2, H = 0.405, body = rig.joint(null, 'walkerHips', g => { g.soft(0, 0, 0.02, 0.1, 0.16, 0.08, 0.03, C.graphite); g.soft(0.005, 0, 0.2, 0.13, 0.21, 0.24, 0.05, C.shell); g.soft(0.068, 0, 0.23, 0.012, 0.11, 0.07, 0.005, C.graphite); g.hoop(0.075, 0, 0.23, 0.02, 0.004, 'x', C.ring); g.drum(0, 0, 0.345, 0.028, 0.05, 'z', C.graphite); g.soft(0.005, 0, 0.42, 0.105, 0.1, 0.12, 0.045, C.shell); g.soft(0.05, 0, 0.425, 0.03, 0.082, 0.075, 0.014, C.black); g.box(0.066, 0, 0.44, 0.003, 0.05, 0.007, C.ring); for (const e of [-1, 1]) g.ball(0, e * 0.125, 0.285, 0.042, C.graphite); });
  body.scale.setScalar(s);
  const legs = [-1, 1].map(e => { const hip = rig.joint(body, 'walkerThigh', g => { g.ball(0, 0, 0, 0.042, C.graphite); g.soft(L / 2, 0, 0, L, 0.066, 0.078, 0.03, C.shell); }, 0, e * 0.058, 0), shin = rig.joint(hip, 'walkerShin', g => { g.drum(0, 0, 0, 0.034, 0.06, 'y', C.graphite); g.soft(L / 2, 0, 0, L - 0.02, 0.05, 0.056, 0.022, C.shell); }, L), foot = rig.joint(shin, 'walkerFoot', g => { g.soft(0.028, 0, -0.012, 0.13, 0.058, 0.03, 0.012, C.graphite); }, L); return { hip, shin, foot, k: e < 0 ? 0 : 0.5 }; });
  const arms = [-1, 1].map(e => { const top = rig.joint(body, 'walkerArm', g => { g.soft(0.07, 0, 0, 0.15, 0.045, 0.05, 0.02, C.shell); }, 0, e * 0.135, 0.28), low = rig.joint(top, 'walkerHand', g => { g.drum(0, 0, 0, 0.024, 0.045, 'y', C.graphite); g.soft(0.07, 0, 0, 0.13, 0.036, 0.04, 0.016, C.shell); g.soft(0.15, 0, 0, 0.05, 0.03, 0.04, 0.012, C.graphite); }, 0.14); return { top, low, k: e < 0 ? 0.5 : 0 }; });
  let gone = 0, wave = 0; const at = { x: 0, y: 0 };
  return { at, body, wave() { wave = 2.4; }, go(x, y, heading, z, dt) {
    gone += Math.hypot(x - at.x, y - at.y) / s; at.x = x; at.y = y; wave = Math.max(0, wave - dt); const t = gone / 0.46; body.position.set(x, y, z + (H + Math.cos(t * 4 * Math.PI) * 0.006 - 0.012) * s); body.rotation.set(0, 0.05, heading);
    for (const l of legs) { const [f, h] = gait(t, l.k), [p, q] = bend(f * 0.23 - 0.01, -(H - 0.045) + h * 0.06, L, L, 1); l.hip.rotation.y = -p; l.shin.rotation.y = -q; l.foot.rotation.y = p + q + h * 0.25; }
    arms.forEach((a, i) => { const f = gait(t, a.k)[0], up = i && wave ? Math.min(1, wave * 3, (2.4 - wave) * 3) : 0; a.top.rotation.y = (Math.PI / 2 - f * 0.7) * (1 - up) - 0.9 * up; a.low.rotation.y = -0.5 * (1 - up) + (-0.5 + Math.sin(wave * 12) * 0.35) * up; });
  } };
}

/** A low carrier on wheels. */
export const carrier = (rig, z = 0) => rig.joint(null, 'carrier', g => { g.soft(0, 0, 0.1, 0.5, 0.4, 0.13, 0.05, C.shell); g.soft(0, 0, 0.17, 0.3, 0.3, 0.03, 0.01, C.graphite); g.box(0.251, 0, 0.1, 0.004, 0.26, 0.018, C.ring); g.box(-0.251, 0, 0.1, 0.004, 0.2, 0.014, C.warm); for (const e of [-1, 1]) { g.box(0, e * 0.201, 0.1, 0.3, 0.004, 0.012, C.ring); g.drum(0, e * 0.17, 0.055, 0.055, 0.04, 'y', C.tyre); } g.box(0, 0, 0.045, 0.42, 0.3, 0.03, C.black); }, 0, 0, z);
/** A rover with six wheels, a mast and a small dish. */
export const rover = rig => { const body = rig.joint(null, 'rover', g => { g.soft(0, 0, 0.2, 0.52, 0.3, 0.12, 0.04, C.shell); g.box(0, 0, 0.268, 0.4, 0.26, 0.012, C.graphite); g.drum(0.18, 0.06, 0.38, 0.014, 0.24, 'z', C.alu); g.soft(0.19, 0.06, 0.52, 0.07, 0.14, 0.06, 0.02, C.graphite); g.drum(0.228, 0.09, 0.52, 0.017, 0.01, 'x', C.ring); g.drum(0.228, 0.03, 0.52, 0.017, 0.01, 'x', C.ring); g.drum(-0.16, -0.06, 0.32, 0.055, 0.05, 'z', C.graphite); g.hoop(-0.16, -0.06, 0.33, 0.056, 0.005, 'z', C.go); for (const e of [-1, 1]) g.bar([-0.24, e * 0.18, 0.12], [0.24, e * 0.18, 0.12], 0.02, 0.03, C.alu); }); body.wheels = [-0.22, 0, 0.22].flatMap(x => [-1, 1].map(e => rig.joint(body, 'roverWheel', g => { g.drum(0, 0, 0, 0.085, 0.07, 'y', C.tyre, 0.085, 18); g.drum(0, 0, 0, 0.045, 0.076, 'y', C.alu, 0.045, 10); for (let i = 0; i < 9; i++) g.box(Math.cos(i * 0.698) * 0.085, 0, Math.sin(i * 0.698) * 0.085, 0.016, 0.07, 0.012, C.tyre, [0, -i * 0.698, 0]); }, x, e * 0.2, 0.085))); return body; };
/** People, for the scale. */
export const person = (rig, x, y, z, turn, coat = C.denim) => { const o = rig.joint(null, `person${coat[2]}`, g => { for (const e of [-1, 1]) { g.soft(0, e * 0.022, 0.075, 0.04, 0.034, 0.15, 0.015, C.graphite); g.soft(0.008, e * 0.055, 0.2, 0.03, 0.024, 0.13, 0.01, coat); } g.soft(0, 0, 0.205, 0.05, 0.09, 0.13, 0.02, coat); g.ball(0, 0, 0.305, 0.03, C.skin); g.ball(-0.006, 0, 0.314, 0.031, C.black, [1, 1, 0.8]); }, x, y, z); o.scale.setScalar(1.72); o.rotation.z = turn; return o; };
