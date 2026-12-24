// How the machine looks: a low driving base, a scissor lift, the arm, its five tools and what it carries.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BODY, DOCK, SLOTS, TOOL } from './robot.js';
import { BOARD, SHEET } from './plan.js';

const std = (color, roughness, metalness = 0, more) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });

export async function createMachine(scene, armUrl, lumber) {
  const paint = {
    shell: std(0xf3f1ec, 0.42), dark: std(0x20242c, 0.6, 0.15), rubber: std(0x15181d, 0.9), steel: std(0xaab1ba, 0.34, 0.85), accent: std(0xf06a1a, 0.45), blue: std(0x254bfa, 0.42),
    band: std(0xb9bec6, 0.4, 0.5), board: std(0xd2cbbb, 0.92), foam: std(0xfafafa, 0.95),
    light: new THREE.MeshBasicMaterial({ color: 0xffffff }), beacon: std(0xff8a1f, 0.4, 0, { emissive: 0xff6a00, emissiveIntensity: 0 }),
  };
  const mesh = (parent, geometry, material, x = 0, y = 0, z = 0, turn) => { const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); if (turn) m.rotation.set(...turn); m.castShadow = m.receiveShadow = material !== paint.light; parent.add(m); return m; };
  const box = (p, m, w, d, h, x, y, z, r = 0.01) => mesh(p, r ? new RoundedBoxGeometry(w, d, h, 3, Math.min(r, w / 2.01, d / 2.01, h / 2.01)) : new THREE.BoxGeometry(w, d, h), m, x, y, z);
  const rod = (p, m, r, l, x, y, z, turn) => mesh(p, new THREE.CylinderGeometry(r, r, l, 28), m, x, y, z, turn); // along y
  const node = () => { const g = new THREE.Group(); scene.add(g); return g; };
  const FLAT = [Math.PI / 2, 0, 0], ACROSS = [0, 0, Math.PI / 2];

  // Base.
  const base = node(), [hx, hy] = BODY.half, F = BODY.foot;
  box(base, paint.shell, hx * 2, hy * 2 - 0.08, 0.17, 0, 0, 0.255, 0.055);
  box(base, paint.dark, hx * 2 - 0.05, hy * 2 - 0.12, 0.12, 0, 0, 0.145, 0.03);
  box(base, paint.dark, hx * 2 - 0.16, hy * 2 - 0.2, 0.02, 0, 0, 0.343, 0.008);
  for (const s of [-1, 1]) { box(base, paint.blue, 0.5, 0.006, 0.02, 0.02, s * (hy - 0.04), 0.285, 0.002); box(base, paint.dark, 0.34, 0.03, 0.2, 0, s * (hy - 0.05), 0.2, 0.012); }
  for (const s of [-1, 1]) box(base, paint.light, 0.012, 0.13, 0.026, hx - 0.002, s * 0.19, 0.262, 0.006); // lamps
  box(base, paint.dark, 0.02, 0.6, 0.05, hx - 0.006, 0, 0.262, 0.012);
  rod(base, paint.dark, 0.045, 0.05, hx - 0.1, 0, 0.368, FLAT); rod(base, paint.steel, 0.036, 0.012, hx - 0.1, 0, 0.398, FLAT); // scanner
  mesh(base, new THREE.CylinderGeometry(0.022, 0.026, 0.03, 24), paint.accent, hx - 0.12, -0.24, 0.372, FLAT);
  // Rack for boards, at the back, leaning a little.
  const rack = new THREE.Group(); rack.position.set(BODY.rack - 0.005, 0, 0.93); rack.rotation.y = -BODY.lean; base.add(rack);
  for (const s of [-1, 1]) { box(rack, paint.dark, 0.035, 0.045, 1.2, -0.115, s * 0.36, -0.06); box(rack, paint.steel, 0.14, 0.05, 0.02, -0.055, s * 0.36, -0.625, 0.004); box(rack, paint.blue, 0.02, 0.05, 0.05, 0.015, s * 0.36, -0.6, 0.006); }
  box(rack, paint.dark, 0.03, 0.8, 0.045, -0.12, 0, 0.35); box(rack, paint.dark, 0.03, 0.8, 0.045, -0.12, 0, -0.45);
  const boards = Array.from({ length: 4 }, (_, i) => box(rack, paint.board, SHEET, BOARD - 0.02, BOARD - 0.02, -i * 0.022 - SHEET / 2, 0, 0, 0));
  // Rack for studs, along the left side.
  for (const x of [-0.42, 0.42]) { box(base, paint.dark, 0.03, 0.18, 0.025, x, hy + 0.05, 0.335, 0.004); for (const y of [0.005, 0.135]) box(base, paint.steel, 0.02, 0.012, 0.17, x, hy + y, 0.405, 0.003); }
  const studs = Array.from({ length: 5 }, (_, i) => mesh(base, new THREE.BoxGeometry(2.3, 0.036, i ? 0.036 : 0.036), lumber, 0, BODY.studs[0] + [0, -0.038, 0.038, -0.02, 0.02][i], 0.42 - [0, 0, 0, 0.038, 0.038][i]));

  // Wheels.
  const wheel = side => { const g = node(); rod(g, paint.rubber, BODY.wheel, 0.06, 0, side * 0.02, 0); rod(g, paint.shell, 0.078, 0.064, 0, side * 0.02, 0); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * Math.PI; rod(g, paint.dark, 0.014, 0.068, Math.cos(a) * 0.05, side * 0.02, Math.sin(a) * 0.05); } return g; };
  const wheels = { left: wheel(1), right: wheel(-1) };
  const casters = [0, 1, 2, 3].map(() => { const g = node(); rod(g, paint.rubber, 0.05, 0.035, 0, 0, 0); box(g, paint.dark, 0.05, 0.06, 0.05, 0, 0, 0.05); return g; });

  // Lift: the bars follow the height of the deck.
  const STAGES = 4, BAR = 0.62, bars = new THREE.InstancedMesh(new RoundedBoxGeometry(BAR, 0.014, 0.034, 2, 0.006), paint.shell, STAGES * 4), pins = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.013, 0.013, 0.46, 16), paint.steel, STAGES + (STAGES + 1) * 2);
  for (const m of [bars, pins]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; base.add(m); }
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0), NONE = new THREE.Quaternion();
  function scissor(height) {
    const z0 = 0.355, h = Math.max(0.03, (height - 0.06 - z0) / STAGES), a = Math.asin(Math.min(0.98, h / BAR)), half = Math.cos(a) * BAR / 2;
    let b = 0, p = 0;
    for (let k = 0; k <= STAGES; k++) {
      for (const s of [-1, 1]) pins.setMatrixAt(p++, M.compose(P.set(F + s * half * 0.96, 0, z0 + h * k), NONE, ONE));
      if (k === STAGES) break;
      pins.setMatrixAt(p++, M.compose(P.set(F, 0, z0 + h * (k + 0.5)), NONE, ONE));
      for (const y of [-1, 1]) for (const d of [-1, 1]) bars.setMatrixAt(b++, M.compose(P.set(F, y * (0.2 + d * 0.008), z0 + h * (k + 0.5)), Q.setFromAxisAngle(Y, d * a), ONE));
    }
    bars.instanceMatrix.needsUpdate = pins.instanceMatrix.needsUpdate = true;
  }

  // Deck with the tool rail.
  const deck = node();
  box(deck, paint.shell, 0.74, 0.54, 0.055, 0, 0, -0.03, 0.02); box(deck, paint.dark, 0.66, 0.46, 0.02, 0, 0, -0.062, 0.006);
  box(deck, paint.dark, 0.03, 0.78, 0.03, DOCK - 0.09, 0, 0.27); for (const y of [-0.2, 0.2]) box(deck, paint.dark, 0.03, 0.03, 0.3, DOCK - 0.09, y, 0.13);
  for (const y of [-0.2, 0.2]) box(deck, paint.dark, 0.07, 0.03, 0.03, DOCK - 0.12, y, -0.01);
  const beacon = mesh(deck, new THREE.CylinderGeometry(0.022, 0.026, 0.045, 24), paint.beacon, -0.31, 0.21, 0.02, FLAT);

  // Tools. Each starts at the flange, points along z and opens sideways when it leaves the rail.
  const make = {
    grip(g) {
      box(g, paint.shell, 0.09, 0.13, 0.055, 0, 0, 0.045, 0.014);
      const f = [-1, 1].map(s => { const j = new THREE.Group(); g.add(j); box(j, paint.steel, 0.05, 0.016, 0.1, 0, 0, 0.115, 0.004); box(j, paint.blue, 0.044, 0.006, 0.045, 0, -s * 0.01, 0.142, 0.002); return j; });
      return (open, grip) => f.forEach((j, i) => { j.position.y = (i ? 1 : -1) * (0.032 + grip * 0.028); });
    },
    cup(g) {
      box(g, paint.shell, 0.11, 0.11, 0.05, 0, 0, 0.035, 0.014);
      const arms = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => { const j = new THREE.Group(); g.add(j); const beam = box(j, paint.steel, 1, 0.022, 0.022, 0, 0, 0.05, 0.004); const cup = new THREE.Group(); j.add(cup); mesh(cup, new THREE.CylinderGeometry(0.058, 0.026, 0.045, 28), paint.blue, 0, 0, 0.127, FLAT); rod(cup, paint.dark, 0.013, 0.06, 0, 0, 0.078, FLAT); return { a, b, beam, cup }; });
      return open => arms.forEach(({ a, b, beam, cup }) => { const x = a * (0.06 + 0.25 * open), y = b * (0.05 + 0.29 * open); cup.position.set(x, y, 0); beam.position.set(x / 2, y / 2, 0.05); beam.rotation.z = Math.atan2(y, x); beam.scale.x = Math.hypot(x, y); });
    },
    drive(g) { return frame(g, 4, (j, x) => { rod(j, paint.accent, 0.021, 0.055, x, 0, 0.09, FLAT); rod(j, paint.steel, 0.007, 0.05, x, 0, 0.128, FLAT); }); },
    tape(g) {
      const open = frame(g, 2, (j, x) => { if (x === 0) { rod(j, paint.foam, 0.075, 0.045, -0.1, 0, 0.055, null); rod(j, paint.blue, 0.03, 0.05, -0.1, 0, 0.055, null); } if (x > 0) { rod(j, paint.steel, 0.022, 0.07, 0.17, 0, 0.128, null); } if (x < 0) box(j, paint.steel, 0.012, 0.15, 0.05, -0.16, 0, 0.125, 0.003); });
      const blade = box(g, paint.steel, 0.012, 0.3, 0.05, -0.02, 0, 0.125, 0.003);
      return k => { open(k); blade.scale.y = 0.35 + 0.65 * k; };
    },
    sand(g) {
      box(g, paint.shell, 0.13, 0.16, 0.06, 0, 0, 0.045, 0.014);
      const pad = new THREE.Group(); g.add(pad); box(pad, paint.blue, 0.42, 1.12, 0.02, 0, 0, 0.1, 0.008); box(pad, paint.foam, 0.44, 1.14, 0.036, 0, 0, 0.129, 0.012); box(pad, paint.dark, 0.05, 1.0, 0.025, 0, 0, 0.08, 0.006);
      return k => { pad.scale.y = 0.14 + 0.86 * k; };
    },
  };
  function frame(g, rails, fill) {
    box(g, paint.shell, 0.11, 0.12, 0.05, 0, 0, 0.035, 0.014);
    const beam = box(g, paint.dark, 0.05, 1.16, 0.03, 0, 0, 0.06, 0.006), list = [];
    for (let i = 0; i < rails; i++) { const j = new THREE.Group(); g.add(j); box(j, paint.steel, 0.42, 0.026, 0.026, 0, 0, 0.07, 0.005); for (const x of [-0.17, 0, 0.17]) fill(j, x); list.push({ j, y: (i / (rails - 1) - 0.5) * 1.12 }); }
    return k => { const w = 0.1 + 0.9 * k; beam.scale.y = w; for (const { j, y } of list) j.position.y = y * w; };
  }
  const flange = node(), dock = new THREE.Group(); deck.add(dock);
  const tools = Object.fromEntries(Object.entries(make).map(([name, build]) => { const g = new THREE.Group(), shape = build(g); return [name, { g, shape }]; }));
  const DOWN = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, -1)));

  // What the tool carries.
  const stud = mesh(flange, new THREE.BoxGeometry(2.3, 0.038, 0.09), lumber, 0, 0, TOOL), sheet = Array.from({ length: 5 }, () => mesh(flange, new THREE.BoxGeometry(1, 1, SHEET), paint.board));
  const gaze = new THREE.Group(); flange.add(gaze); // two small lenses above the flange
  box(gaze, paint.dark, 0.035, 0.12, 0.05, 0.075, 0, 0.0, 0.01); for (const s of [-1, 1]) rod(gaze, paint.steel, 0.013, 0.012, 0.075, s * 0.034, 0.028, FLAT);

  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(armUrl), links = {};
  for (const n of [...gltf.scene.children]) {
    const [link, tone] = n.name.split('|');
    n.traverse(o => { if (o.isMesh) { o.material = paint[tone]; o.castShadow = o.receiveShadow = true; } });
    if (link === 'foot') deck.add(n); else (links[link] ??= node()).add(n);
  }

  const all = [base, deck, flange, wheels.left, wheels.right, ...casters, ...Object.values(links)];
  let blink = 0;
  return {
    paint, all,
    pose(sim, work, dt) {
      const p = sim.data.xpos, q = sim.data.xquat, { ids } = sim;
      const set = (o, b) => { o.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); o.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]); };
      set(base, ids.base); set(deck, ids.deck); set(flange, ids.tool); set(wheels.left, ids.left); set(wheels.right, ids.right);
      casters.forEach((c, i) => { set(c, ids.casters[i]); });
      for (let i = 1; i <= 7; i++) set(links[`link${i}`], ids.first + i - 1);
      scissor(BODY.deck + sim.state.lift);
      for (const [name, { g, shape }] of Object.entries(tools)) {
        const held = work.tool === name, home = held ? flange : dock;
        if (g.parent !== home) { home.add(g); if (held) { g.position.set(0, 0, 0); g.quaternion.identity(); } else { g.position.set(DOCK, SLOTS[name], 0.31); g.quaternion.copy(DOWN); } }
        g.userData.open = (g.userData.open ?? 0) + ((held ? work.open : 0) - (g.userData.open ?? 0)) * (1 - Math.exp(-dt * 16));
        g.userData.grip = (g.userData.grip ?? 1) + (work.grip - (g.userData.grip ?? 1)) * (1 - Math.exp(-dt * 25));
        shape(g.userData.open, g.userData.grip);
      }
      stud.visible = work.load === 'stud';
      const rects = work.load === 'board' && work.section ? work.section.boards[work.course] : [];
      sheet.forEach((m, i) => {
        const r = rects[i]; m.visible = !!r;
        if (!r) return;
        const s = work.section, mid = (s.a + s.b) / 2, side = s.panel.side;
        m.scale.set(r.z1 - r.z0 - 0.004, r.b - r.a - 0.004, 1);
        m.position.set((r.z0 + r.z1) / 2 - (work.course + 0.5) * BOARD, -side * ((r.a + r.b) / 2 - mid), TOOL + SHEET / 2);
      });
      boards.forEach((b, i) => { b.visible = i < work.boards; });
      studs.forEach((b, i) => { b.visible = i < work.studs; });
      const moving = Math.abs(sim.data.ctrl[2] - sim.state.lift) > 0.04;
      blink = moving ? blink + dt * 9 : 0; paint.beacon.emissiveIntensity = moving ? 1.6 + 1.4 * Math.sin(blink) : 0;
    },
  };
}
