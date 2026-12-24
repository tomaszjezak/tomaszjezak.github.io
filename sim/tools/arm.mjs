// Makes assets/arm.glb from the KUKA LBR iiwa 14 meshes of MuJoCo Menagerie: joined per link and colour, thinned, compressed.
// usage: node tools/arm.mjs MENAGERIE/kuka_iiwa_14/assets assets/arm.glb
import { readFileSync } from 'node:fs';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const [from, out] = process.argv.slice(2);
// The maker's name plate (kuka.obj) stays out.
const LINKS = { foot: { shell: ['link_0'] }, link1: { shell: ['link_1'] }, link2: { accent: ['link_2_orange'], shell: ['link_2_grey'] }, link3: { shell: ['link_3'], band: ['band'] }, link4: { accent: ['link_4_orange'], shell: ['link_4_grey'] }, link5: { shell: ['link_5'], band: ['band'] }, link6: { accent: ['link_6_orange'], shell: ['link_6_grey'] }, link7: { shell: ['link_7'] } };

function read(name) {
  const v = [], f = [], seen = new Map(), index = [];
  for (const line of readFileSync(`${from}/${name}.obj`, 'utf8').split('\n')) {
    const t = line.trim().split(/\s+/);
    if (t[0] === 'v') { const key = t.slice(1, 4).map(n => Number(n).toFixed(5)).join(); if (!seen.has(key)) { seen.set(key, v.length / 3); v.push(...t.slice(1, 4).map(Number)); } index.push(seen.get(key)); }
    if (t[0] === 'f') { const c = t.slice(1).map(s => index[parseInt(s) - 1]); for (let i = 1; i + 1 < c.length; i++) f.push(c[0], c[i], c[i + 1]); }
  }
  return { v: new Float32Array(v), f: new Uint32Array(f) };
}

/** Triangles with normals that are smooth across less than 35 degrees and sharp elsewhere. */
function creased(v, f) {
  const n = f.length / 3, normal = new Float32Array(n * 3), ring = Array.from({ length: v.length / 3 }, () => []);
  for (let i = 0; i < n; i++) {
    const [a, b, c] = [f[i * 3] * 3, f[i * 3 + 1] * 3, f[i * 3 + 2] * 3], e = [0, 1, 2].map(k => v[b + k] - v[a + k]), g = [0, 1, 2].map(k => v[c + k] - v[a + k]);
    normal.set([e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]], i * 3); // length: twice the area
    for (let k = 0; k < 3; k++) ring[f[i * 3 + k]].push(i);
  }
  const at = i => normal.subarray(i * 3, i * 3 + 3), dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  const P = new Float32Array(f.length * 3), N = new Float32Array(f.length * 3);
  f.forEach((vi, c) => {
    const own = at(Math.floor(c / 3)), sum = [0, 0, 0], lo = Math.sqrt(dot(own, own)) || 1;
    for (const j of ring[vi]) { const m = at(j); if (dot(m, own) > 0.82 * lo * Math.sqrt(dot(m, m))) for (let k = 0; k < 3; k++) sum[k] += m[k]; }
    const l = Math.hypot(...sum) || 1;
    for (let k = 0; k < 3; k++) { P[c * 3 + k] = v[vi * 3 + k]; N[c * 3 + k] = sum[k] / l; }
  });
  return { P, N };
}

await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const doc = new Document(), buffer = doc.createBuffer(), scene = doc.createScene(), paint = {};
let total = 0, before = 0;
for (const [link, tones] of Object.entries(LINKS)) for (const [tone, names] of Object.entries(tones)) for (const name of names) {
  const { v, f } = read(name), [thin] = MeshoptSimplifier.simplify(f, v, 3, 0, 0.0004, ['ErrorAbsolute', 'Prune']), { P, N } = creased(v, thin);
  before += f.length / 3; total += thin.length / 3;
  const attr = a => doc.createAccessor().setType('VEC3').setBuffer(buffer).setArray(a);
  const prim = doc.createPrimitive().setMaterial(paint[tone] ??= doc.createMaterial(tone)).setAttribute('POSITION', attr(P)).setAttribute('NORMAL', attr(N));
  scene.addChild(doc.createNode(`${link}|${tone}`).setMesh(doc.createMesh().addPrimitive(prim)));
}
console.log(before, '->', total, 'triangles');
await doc.transform(weld(), meshopt({ encoder: MeshoptEncoder, level: 'high' }));
await new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }).write(out, doc);
