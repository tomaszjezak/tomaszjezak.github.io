// How the robot looks. A plain stand-in that follows the data in robot.js, until the designed body takes its place.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { robot } from './robot.js';
import { BOARD, SHEET } from './drywall.js';
import { channel, steel } from './view.js';

export async function createBody(scene) {
  const std = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const shell = std(0xf3f1ec, 0.5), dark = std(0x24282f, 0.6, 0.1), accent = std(0x254bfa, 0.45), zinc = steel(), board = std(0xd2cbbb, 0.92), { body, lift, chain, tips } = robot;
  zinc.color.set(0xc3cad1);
  const node = () => { const g = new THREE.Group(); scene.add(g); return g; };
  const mesh = (parent, geometry, material, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const limb = (parent, to, r, material) => { const v = new THREE.Vector3(...to), l = v.length(), m = mesh(parent, new THREE.CapsuleGeometry(r, l, 8, 28), material); m.position.copy(v).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); return m; };
  const base = node(), deck = node(), [hx, hy] = body.half, shoulder = lift.p[2];
  mesh(base, new RoundedBoxGeometry(hx * 2, hy * 2, body.high - body.low, 8, 0.14), shell, 0, 0, (body.high + body.low) / 2);
  mesh(base, new RoundedBoxGeometry(hx * 2 - 0.08, hy * 2 - 0.08, 0.12, 4, 0.05), dark, 0, 0, body.low + 0.01);
  mesh(base, new RoundedBoxGeometry(0.02, hy * 1.3, 0.035, 3, 0.009), accent, hx, 0, 0.56);
  const tubes = [0.17, 0.15, 0.13].map(r => mesh(base, new THREE.CylinderGeometry(r, r, 1, 40).rotateX(Math.PI / 2), shell, lift.p[0], lift.p[1], 0));
  mesh(deck, new THREE.CapsuleGeometry(0.125, 0.1, 8, 32).rotateX(Math.PI / 2), shell);
  const links = chain.map((j, i) => { const g = node(), next = chain[i + 1]?.p ?? tips.stud.p; if (Math.hypot(...next) > 0.08) limb(g, i === chain.length - 1 ? next.map(v => v * 0.75) : next, 0.085 - i * 0.007, i === chain.length - 1 ? dark : shell); return g; });
  const hand = links[links.length - 1];
  const stud = mesh(hand, channel('stud'), zinc), sheet = mesh(hand, new THREE.BoxGeometry(SHEET, 1, 1), board);
  stud.position.set(...tips.stud.p); stud.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2); stud.scale.set(0.0205, 0.045, 1.2);
  return {
    accents: [accent],
    pose(sim, work) {
      const p = sim.data.xpos, q = sim.data.xquat, set = (o, b) => { o.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); o.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]); };
      set(base, sim.ids.base); set(deck, sim.ids.deck); links.forEach((g, i) => set(g, sim.ids.first + i));
      const h = shoulder + sim.state.lift, from = body.high - 0.1;
      tubes.forEach((t, i) => { const top = from + (h - from) * (i + 1) / tubes.length, low = body.low + 0.2; t.scale.z = top - low; t.position.z = (top + low) / 2; });
      stud.visible = work.load === 'stud'; sheet.visible = work.load === 'board';
      if (sheet.visible) { const s = work.section; sheet.scale.set(1, s.b - s.a - 0.004, BOARD - 0.004); sheet.position.set(tips.board.p[0] + SHEET / 2, 0, 0); }
    },
  };
}
