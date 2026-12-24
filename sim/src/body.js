// Moves the robot's model (fold.js) with the physics and the work.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { model, pivots, robot } from './robot.js';
import { BOARD } from './drywall.js';

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/** Joins the meshes that never move against each other, one per material: the model has some 250, the screen needs some 50. */
function bake({ group, joints, tools, leaves, stock, shutter, carriage }) {
  const loose = new Set([group, ...pivots, ...Object.values(tools), ...leaves, ...stock, shutter, joints.turret, ...tools.grip.children.filter(c => c.isGroup), ...tools.stud.children, ...tools.vacuum.children.flatMap(c => c.isGroup ? c.children : []), ...joints.wheels, ...joints.wheels.map(w => w.roll)]);
  for (let n = carriage; n !== group; n = n.parent) loose.add(n); // the nested shells of the lift
  group.updateMatrixWorld(true);
  for (const owner of loose) {
    const byMaterial = new Map(), inverse = owner.matrixWorld.clone().invert();
    const gather = node => { for (const c of [...node.children]) { if (loose.has(c)) continue; if (c.isMesh) byMaterial.set(c.material, [...(byMaterial.get(c.material) ?? []), c]); gather(c); } };
    gather(owner);
    for (const [material, meshes] of byMaterial) {
      if (meshes.length < 2) continue;
      const flat = meshes.some(m => !m.geometry.index);
      const parts = meshes.map(m => { const g = (flat && m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(inverse.clone().multiply(m.matrixWorld)); if (!material.map) g.deleteAttribute('uv'); return g; });
      const one = new THREE.Mesh(mergeGeometries(parts), material); one.castShadow = one.receiveShadow = true;
      for (const m of meshes) { m.geometry.dispose(); m.removeFromParent(); }
      owner.add(one);
    }
  }
}

export function createBody(scene) {
  const { group, joints, tools, leaves, stock, shutter } = model, { wheels } = joints, tilt = new THREE.Quaternion(), roll = wheels.map(() => 0);
  // The model has y up and z forward, the world z up and x forward.
  const upright = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)));
  const root = new THREE.Group(); root.add(group); group.quaternion.copy(upright); scene.add(root);
  const [low, high] = tools.stud.children, sheet = tools.board;
  bake(model);
  let tool = null, grip = 0, suck = 0, open = 0;
  return {
    pose(sim, work, dt) {
      const p = sim.data.xpos, q = sim.data.xquat, b = sim.ids.base, { state, lead } = sim, near = 1 - Math.exp(-dt * 14);
      root.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); root.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]);
      joints.lift.set(Math.max(0, state.lift) / robot.lift.rise);
      pivots.forEach((pivot, i) => { pivot.rotation[robot.chain[i].axis[2] ? 'y' : 'x'] = sim.joint(i); });
      const parked = work.fold > 0.8, index = robot.tips[work.tool].index;
      if (tool !== (parked ? -1 : index)) { tool = parked ? -1 : index; joints.turret.set(index); if (parked) { Object.values(tools).forEach(t => { if (t.parent?.parent === joints.turret) t.visible = false; }); } shutter.visible = parked; }
      grip += ((work.grip ? 0.75 : 0.28) - grip) * near; joints.gripper.set(grip);
      suck += ((work.tool === 'board' ? work.below > 0.05 || !work.load ? 0.12 : 1 : 0) - suck) * near; joints.suction.set(suck);
      // What it carries. A stud comes nested and slides out to its full length on the way.
      tools.stud.visible = work.load === 'stud'; sheet.visible = work.load === 'board';
      open = work.load === 'stud' ? Math.min(1, open + dt * 1.6) : 0; low.position.y = -0.585 * open; high.position.y = 0.58 * open;
      if (sheet.visible) { const s = work.section; sheet.scale.set((s.b - s.a) / 0.609, 1, 1); sheet.position.z = work.below; }
      leaves[0].visible = work.load !== 'board'; stock[1].visible = work.load !== 'stud';
      // Wheels turn into the way and roll along it.
      const speed = Math.hypot(lead.vx, lead.vy), way = wrap(Math.atan2(lead.vy, lead.vx) - state.heading);
      wheels.forEach((w, i) => { if (speed > 0.05) { const back = Math.abs(way) > Math.PI / 2, to = back ? wrap(way + Math.PI) : way; w.rotation.y += wrap(to - w.rotation.y) * near; roll[i] += (back ? -1 : 1) * Math.min(speed, 12) * dt / 0.071; w.roll.rotation.x = roll[i]; } });
    },
  };
}
