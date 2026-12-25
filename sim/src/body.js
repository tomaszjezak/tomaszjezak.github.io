// Moves the robot's model (fold.js) with the physics and the work.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { model, pivots, robot } from './robot.js';
import { NOISE, dressed } from './matter.js';
import { LAMPS, rooms, tops } from './machines.js';

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/** Moulded shells, cast alloy and rubber, used outdoors: dust low down and on top, wiped here and there, dull where hands go. */
function weathered(group, home) {
  const seen = new Set();
  group.traverse(o => {
    const m = o.material; if (!m || seen.has(m)) return; seen.add(m); const c = m.color, light = c.r + c.g + c.b, metal = m.metalness > 0.4;
    if (metal) { m.metalness = 0.95; m.roughness = Math.max(0.24, m.roughness); c.multiplyScalar(0.92); } else m.metalness = 0;
    if (light > 2.2 && !metal && m.roughness < 0.5) { c.setRGB(0.60, 0.585, 0.545); m.roughness = 0.3; } else if (light < 0.06) m.roughness = Math.max(m.roughness, m.roughness > 0.5 ? 0.86 : 0.2);
    const shell = light > 2.2 && !metal ? 1 : metal ? 0.35 : 0.6;
    dressed(m, `robot${m.map ? 1 : 0}${shell}`, s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 home; varying vec3 vBody, vUp, vStand;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvStand = (modelMatrix * vec4(transformed, 1.0)).xyz; mat4 b = home * modelMatrix; vBody = (b * vec4(position, 1.0)).xyz; vUp = mat3(b) * normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBody, vUp, vStand; uniform float night; ${NOISE} ${LAMPS}`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float lamp = lamps(vStand); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.97, 0.92) * lamp * (0.3 + 0.55 * max(normalize(vUp).z, 0.0)) * mix(0.35, 0.8, night); } // under the lamps of a hall').replace('#include <color_fragment>', `#include <color_fragment>
        vec3 up = normalize(vUp), p = vBody; float cloudy = noise(p.xy * 9.0 + p.z * 7.0) * 0.6 + noise(p.yz * 31.0 + p.x * 17.0) * 0.4, fine = noise(p.xy * 140.0 + p.z * 90.0);
        float dust = clamp(smoothstep(0.62, 0.03, p.z) * (0.18 + 0.95 * cloudy) + smoothstep(0.5, 1.0, up.z) * 0.42 * smoothstep(0.25, 0.7, cloudy), 0.0, 0.85) * (0.75 + 0.4 * fine) * ${shell.toFixed(2)};
        float splash = step(0.80, noise(p.xz * 42.0 + 5.0) * noise(p.yz * 38.0) * 1.7) * smoothstep(0.36, 0.1, p.z) * 0.5; dust = max(dust, splash * ${shell.toFixed(2)});
        float shut = mix(0.5, 1.0, smoothstep(-0.02, 0.2, p.z)) * mix(0.62, 1.0, smoothstep(-0.9, 0.1, up.z)); // little sky under the skirt and the bellies
        float scuff = smoothstep(0.62, 0.68, noise(vec2(p.x * 7.0 + p.y * 5.0, p.z * 70.0))) * smoothstep(0.5, 0.7, noise(p.xz * 5.0 + p.y * 4.0 + 9.0)) * step(p.z, 1.1); diffuseColor.rgb *= 1.0 - 0.22 * scuff; // where boards have rubbed along
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.33, 0.285, 0.215), dust * 0.72);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness + dust * 0.55 + (cloudy - 0.5) * 0.12, 0.05, 1.0);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness * (1.0 - dust);').replace('#include <aomap_fragment>', '#include <aomap_fragment>\n reflectedLight.indirectDiffuse *= shut; reflectedLight.indirectSpecular *= shut;');
    }, { home, rooms, tops });
  });
}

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
  const root = new THREE.Group(); root.name = 'robot'; root.add(group); group.quaternion.copy(upright); scene.add(root);
  const [low, high] = tools.stud.children, sheet = tools.board;
  bake(model); const home = { value: new THREE.Matrix4() }; weathered(root, home);
  const back = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1); let tool = null, grip = 0, suck = 0, open = 0;
  return {
    pose(sim, work, dt) {
      const p = sim.data.xpos, q = sim.data.xquat, b = sim.ids.base, { state, lead } = sim, near = 1 - Math.exp(-dt * 14);
      root.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); root.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]);
      home.value.copy(back.compose(root.position, root.quaternion, one)).invert();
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
