// The picture: a sheet of drawing paper in low sun, the lines on it, the walls that grow out of them, and the machine.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BOARD, SHEET, props, rooms, run, walls } from './plan.js';
import { createMachine } from './machine.js';

const LOOKS = {
  light: { paper: 0xe7e6e1, glow: 0xf7f5f0, shade: 0x7f8aa6, ink: 0x26324a, grid: 0x5b78c8, gridAlpha: 0.13, sun: 0xfff0d9, sunPower: 3.1, sky: 0xdfe8ff, ground: 0xe8dcc8, fill: 1.15, env: 0.34, blue: 0x254bfa },
  dark: { paper: 0x0d1524, glow: 0x1a2a47, shade: 0x03060d, ink: 0xb9cdf5, grid: 0x7fa2f5, gridAlpha: 0.1, sun: 0xffe2bd, sunPower: 2.7, sky: 0x7f9ee0, ground: 0x182033, fill: 0.75, env: 0.2, blue: 0x7c9bff },
};
const rise = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6.5 * t) * Math.cos(5.2 * t) * (1 - t) ** 0.6;
const Z = new THREE.Vector3(0, 0, 1);

/** Flat strokes on the sheet, one mesh for all of them. */
function drawing() {
  const xy = [], line = (x0, y0, x1, y1, w = 0.018) => {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l * w / 2, ny = (x1 - x0) / l * w / 2;
    xy.push(x0 + nx, y0 + ny, x0 - nx, y0 - ny, x1 - nx, y1 - ny, x0 + nx, y0 + ny, x1 - nx, y1 - ny, x1 + nx, y1 + ny);
  };
  const arc = (cx, cy, r, a, b, w = 0.01) => { const n = Math.ceil(Math.abs(b - a) * 14); for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n; line(cx + r * Math.cos(p), cy + r * Math.sin(p), cx + r * Math.cos(q), cy + r * Math.sin(q), w); } };
  for (const w of walls) {
    const r = run(w), d = w.t / 2, holes = [...w.doors.map(o => [...o, 0]), ...w.windows].sort((p, q) => p[0] - q[0]);
    const off = (s, k) => { const [x, y] = r.at(s); return [x - r.uy * k, y + r.ux * k]; };
    let from = 0;
    for (const [c, wide, sill] of [...holes, [r.length, 0, -1]]) {
      const a = c - wide / 2, b = c + wide / 2;
      for (const k of [-d, d]) line(...off(from, k), ...off(a, k), 0.028);
      for (let s = from + 0.12; s < a; s += 0.12) line(...off(s - 0.05, -d), ...off(Math.min(s + 0.03, a), d), 0.006);
      if (sill !== -1) for (const s of [a, b]) line(...off(s, -d), ...off(s, d), 0.028);
      if (sill > 0) for (const k of [-d, 0, d]) line(...off(a, k), ...off(b, k), 0.01);
      if (sill === 0) { // two leaves, each with its swing
        const leaf = wide / 2, t = r.angle;
        const [lx, ly] = off(a, d), [rx, ry] = off(b, d);
        line(lx, ly, lx - r.uy * leaf, ly + r.ux * leaf); arc(lx, ly, leaf, t, t + Math.PI / 2);
        line(rx, ry, rx - r.uy * leaf, ry + r.ux * leaf); arc(rx, ry, leaf, t + Math.PI / 2, t + Math.PI);
      }
      from = b;
    }
  }
  // Column grid, dimension strings and the sheet border.
  const X = [-6, -1.7, 2.7, 6], Y = [-4.2, 0, 4.2];
  const dash = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l; for (let s = 0; s < l; s += 0.62) { line(x0 + ux * s, y0 + uy * s, x0 + ux * Math.min(l, s + 0.4), y0 + uy * Math.min(l, s + 0.4), 0.008); if (s + 0.52 < l) line(x0 + ux * (s + 0.48), y0 + uy * (s + 0.48), x0 + ux * (s + 0.52), y0 + uy * (s + 0.52), 0.008); } };
  for (const x of X) { dash(x, -6.7, x, 6.4); arc(x, 6.72, 0.32, 0, 2 * Math.PI, 0.014); }
  for (const y of Y) { dash(-8.4, y, 7.9, y); arc(-8.72, y, 0.32, 0, 2 * Math.PI, 0.014); }
  const tick = (x, y) => line(x - 0.09, y - 0.09, x + 0.09, y + 0.09, 0.022);
  line(-6.2, 5.55, 6.2, 5.55, 0.009); X.forEach(x => tick(x, 5.55));
  line(-7.45, -4.4, -7.45, 4.4, 0.009); Y.forEach(y => tick(-7.45, y));
  for (const [a, b, w] of [[[-10.2, -8.1], [9.8, 8.1], 0.03], [[-10.4, -8.3], [10, 8.3], 0.008]]) { line(a[0], a[1], b[0], a[1], w); line(b[0], a[1], b[0], b[1], w); line(b[0], b[1], a[0], b[1], w); line(a[0], b[1], a[0], a[1], w); }
  const pos = new Float32Array(xy.length / 2 * 3);
  for (let i = 0; i < xy.length / 2; i++) { pos[i * 3] = xy[i * 2]; pos[i * 3 + 1] = xy[i * 2 + 1]; }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
}

/** Lettering: one texture with every label, one mesh of quads. Metres come from the plan, never typed in. */
function lettering(anisotropy) {
  const wide = (a, b) => `${Math.abs(b - a).toFixed(2)} m`;
  const labels = [
    ...rooms.map(r => [r.name, ...r.at, 0.3, 0]),
    ...[[-6, -1.7], [-1.7, 2.7], [2.7, 6]].map(([a, b]) => [wide(a, b), (a + b) / 2, 5.75, 0.22, 0]),
    ...[[-4.2, 0], [0, 4.2]].map(([a, b]) => [wide(a, b), -7.65, (a + b) / 2, 0.22, Math.PI / 2]),
    ...[-6, -1.7, 2.7, 6].map((x, i) => [String(i + 1), x, 6.72, 0.3, 0]),
    ...[-4.2, 0, 4.2].map((y, i) => ['ABC'[i], -8.72, y, 0.3, 0]),
  ];
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d'), px = 96, row = 128;
  canvas.width = 2048; canvas.height = 1024;
  const font = `500 ${px}px "IBM Plex Mono", ui-monospace, monospace`;
  g.font = font; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  const pos = [], uv = [];
  let x = 8, y = 0;
  for (const [text, cx, cy, size, turn] of labels) {
    const w = g.measureText(text).width + 16;
    if (x + w > canvas.width) { x = 8; y += row; }
    g.fillText(text, x + 8, y + row / 2);
    const hw = w / px * size / 2, hh = row / px * size / 2, c = Math.cos(turn), s = Math.sin(turn);
    const corner = (a, b) => { pos.push(cx + a * hw * c - b * hh * s, cy + a * hw * s + b * hh * c, 0); uv.push((x + (a + 1) / 2 * w) / canvas.width, 1 - (y + (1 - b) / 2 * row) / canvas.height); };
    corner(-1, -1); corner(1, -1); corner(1, 1); corner(-1, -1); corner(1, 1); corner(-1, 1);
    x += w + 8;
  }
  const map = new THREE.CanvasTexture(canvas); map.anisotropy = anisotropy;
  const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ alphaMap: map, transparent: true, depthWrite: false, toneMapped: false }));
}

// Walls between the camera and the machine open up around it, in a fine dot pattern.
const hole = { value: new THREE.Vector4(0, 0, -10, 1.5) };
const OPEN = `
  { vec3 at = -vViewPosition;
    if (at.z > hole.z + 1.4) {
      vec2 d = at.xy * (hole.z / at.z) - hole.xy;
      float keep = smoothstep(hole.w * 0.72, hole.w * 1.25, length(d * vec2(1.0, 0.85)));
      if (keep < 0.04 + 0.92 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))))) discard;
    } }`;
const opening = s => { s.uniforms.hole = hole; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 hole;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>${OPEN}`); };

/** Wood that knows its own length: the grain runs along the longest side of every piece. */
function wood(open) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
  m.customProgramCacheKey = () => `wood${open}`;
  m.onBeforeCompile = s => {
    if (open) opening(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWood; varying float vSeed;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 size = vec3(1.0);
        #ifdef USE_INSTANCING
          size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vSeed = fract(instanceMatrix[3].x * 7.31 + instanceMatrix[3].y * 3.17) * 40.0;
        #endif
        vec3 q = position * size;
        vWood = size.z > size.x ? q.zxy : q.xzy;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWood; varying float vSeed;
        float h1(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n1(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.0), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float across = (vWood.y + vWood.z) * 70.0 + n1(vec2(vWood.x * 1.6, vSeed)) * 3.0;
        float grain = n1(vec2(across, vWood.x * 1.3 + vSeed)) * 0.6 + n1(vec2(across * 3.1, vWood.x * 4.0 + vSeed)) * 0.4;
        diffuseColor.rgb *= 0.86 + 0.24 * grain;`);
  };
  return m;
}

/** Gypsum board: grey paper, then screws, then tape and compound along the joints, then smooth white. */
function gypsum() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93 });
  m.onBeforeCompile = s => {
    opening(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 rect; attribute vec3 front; attribute vec4 span; varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying float vFace;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAt = vec2(mix(rect.x, rect.y, position.x * 0.5 + 0.5), mix(rect.z, rect.w, position.z * 0.5 + 0.5)); vFront = front; vSpan = span; vFace = normal.y * span.w;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vAt; varying vec3 vFront; varying vec4 vSpan; varying float vFace;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.0), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 tone = vec3(0.60, 0.565, 0.49) * (0.965 + 0.07 * n2(vAt * vec2(60.0, 9.0)));
        if (vFace > 0.5) {
          float s = vAt.x - vSpan.x, wide = vSpan.y - vSpan.x, z = vAt.y, top = vSpan.z;
          float stud = wide / 3.0, column = clamp(floor(s / stud + 0.5), 0.0, 3.0) * stud;
          column = clamp(column, 0.035, wide - 0.035);
          float row = clamp((floor(z / 0.244) + 0.5) * 0.244, 0.05, top - 0.05), screw = length(vec2(s - column, z - row)), px = fwidth(z);
          float course = floor(z / ${BOARD.toFixed(2)} + 0.5) * ${BOARD.toFixed(2)}, flat_ = course > 0.1 && course < top - 0.1 ? abs(z - course) : 9.0;
          float joint = min(min(s, wide - s), flat_);
          tone *= 1.0 - 0.35 * (1.0 - smoothstep(0.003, 0.003 + px, joint)); // the gap between boards
          float driven = step(vFront.x, z), taped = step(z, vFront.y), coated = 1.0 - smoothstep(-0.1, 0.02, z - vFront.y + 0.22 + 0.05 * n2(vAt * 23.0));
          tone = mix(tone, vec3(0.16, 0.17, 0.2), driven * (1.0 - smoothstep(0.011, 0.011 + px, screw)));
          tone = mix(tone, vec3(0.86, 0.84, 0.76), taped * (1.0 - smoothstep(0.027, 0.027 + px, joint)));
          float rough = 0.02 * n2(vAt * vec2(38.0, 7.0)) + 0.012 * n2(vAt * 90.0);
          float mud = max(1.0 - smoothstep(0.115, 0.135, joint + rough), 1.0 - smoothstep(0.04, 0.052, screw + rough * 0.6));
          tone = mix(tone, vec3(0.83, 0.82, 0.785) * (0.97 + 0.05 * n2(vAt * vec2(9.0, 70.0))), coated * mud);
        }
        tone = mix(tone, vec3(0.955, 0.95, 0.93), smoothstep(-0.02, 0.06, vAt.y - vFront.z) * step(-0.5, vFace));
        diffuseColor.rgb = tone;`);
  };
  return m;
}

export async function createView(canvas, armUrl, look, house) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.5, 90);
  camera.up.copy(Z);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture;
  scene.environmentRotation.x = Math.PI / 2;
  pmrem.dispose();

  const sun = new THREE.DirectionalLight(), sky = new THREE.HemisphereLight();
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 3.2; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.018;
  Object.assign(sun.shadow.camera, { left: -8.5, right: 8.5, top: 8.5, bottom: -8.5, near: 1, far: 40 });
  sky.position.copy(Z);
  scene.add(sun, sun.target, sky);

  // The sheet: unlit, so it meets the background without an edge, with the sun's shadows and a fine grid.
  const sheet = new THREE.ShadowMaterial({ toneMapped: false }), paint = { paper: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, shade: { value: new THREE.Color() }, grid: { value: new THREE.Color() }, gridAlpha: { value: 0 }, middle: { value: new THREE.Vector2() } };
  sheet.transparent = false;
  sheet.onBeforeCompile = s => {
    Object.assign(s.uniforms, paint);
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec2 vAt;\nvoid main() {').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvAt = (modelMatrix * vec4(position, 1.0)).xy;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', `uniform vec3 paper, glow, shade, grid; uniform float gridAlpha; uniform vec2 middle; varying vec2 vAt;
      float rule(float every, float w) { vec2 p = vAt / every, d = fwidth(p), a = abs(fract(p - 0.5) - 0.5); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + 1.0, a / d); return max(l.x, l.y) * clamp(0.35 / max(d.x, d.y), 0.0, 1.0); }
      void main() {`)
      .replace('gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );', `
        float far = length(vAt - middle), sheetMask = step(abs(vAt.x + 0.2), 10.2) * step(abs(vAt.y), 8.3);
        vec3 c = mix(glow, paper, smoothstep(2.0, 17.0, far));
        c = mix(c, grid, gridAlpha * sheetMask * max(rule(0.25, 0.0) * 0.45, rule(1.0, 0.2)) * (1.0 - smoothstep(9.0, 20.0, far)));
        c = mix(c, shade, 0.62 * (1.0 - getShadowMask()) * (1.0 - smoothstep(7.0, 10.0, far)));
        gl_FragColor = vec4(c, 1.0);`);
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), sheet);
  floor.receiveShadow = true;
  const ink = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, opacity: 0.88 });
  const lines = new THREE.Mesh(drawing(), ink), letters = lettering(renderer.capabilities.getMaxAnisotropy());
  lines.position.z = 0.003; letters.position.z = 0.004;
  scene.add(floor, lines, letters);

  // Lumber.
  const pieces = house.pieces, tint = ['#e3c08f', '#dcb680', '#e8c99c', '#d8b07a'].map(c => new THREE.Color(c));
  const frame = new THREE.InstancedMesh(new THREE.BoxGeometry(2, 2, 2), wood(true), pieces.length);
  frame.castShadow = frame.receiveShadow = true; frame.material.shadowSide = THREE.FrontSide; frame.frustumCulled = false; scene.add(frame);
  const mat = new THREE.Matrix4(), at = new THREE.Vector3(), size = new THREE.Vector3(), color = new THREE.Color(), inkColor = new THREE.Color();
  pieces.forEach((p, i) => { p.drawn = -1; p.tint = tint[(i * 7) % 4]; p.turn = new THREE.Quaternion().setFromAxisAngle(Z, p.angle); });
  const lay = (p, i) => {
    const e = p.time < 0 ? p.fall ?? 0 : rise(p.time / 1.3);
    mat.compose(at.set(p.x, p.y, Math.max(p.z * e, 0.001)), p.turn, e ? size.set(p.hs, p.hd, Math.max(p.hz * e, 0.0005)) : size.set(0, 0, 0));
    frame.setMatrixAt(i, mat);
    frame.setColorAt(i, color.copy(inkColor).lerp(p.tint, Math.min(1, e * 1.4)));
  };

  // Boards.
  const { parts } = house, slab = new THREE.BoxGeometry(2, 2, 2), rect = new Float32Array(parts.length * 4), front = new Float32Array(parts.length * 3), span = new Float32Array(parts.length * 4);
  const skin = new THREE.InstancedMesh(slab, gypsum(), parts.length);
  skin.castShadow = skin.receiveShadow = true; skin.frustumCulled = false; skin.material.shadowSide = THREE.FrontSide; scene.add(skin);
  parts.forEach((p, i) => { const { panel, a, b } = p.section; rect.set([p.a, p.b, p.z0, p.z1], i * 4); span.set([a, b, panel.h, panel.side], i * 4); p.turn = new THREE.Quaternion().setFromAxisAngle(Z, panel.angle); p.drawn = -2; });
  const fronts = new THREE.InstancedBufferAttribute(front, 3);
  slab.setAttribute('rect', new THREE.InstancedBufferAttribute(rect, 4)); slab.setAttribute('front', fronts); slab.setAttribute('span', new THREE.InstancedBufferAttribute(span, 4));
  const hang = (p, i) => {
    const { panel } = p.section, e = p.time < 0 ? p.fall ?? 0 : 1 - (1 - Math.min(1, p.time)) ** 3, [x, y] = panel.at((p.a + p.b) / 2), hz = (p.z1 - p.z0) / 2 * e, z = p.time < 0 ? p.z0 * e : p.z0;
    mat.compose(at.set(x + panel.nx * SHEET / 2, y + panel.ny * SHEET / 2, z + hz), p.turn, e ? size.set((p.b - p.a) / 2, SHEET / 2, hz) : size.set(0, 0, 0));
    skin.setMatrixAt(i, mat);
  };

  // Loose things.
  const card = new THREE.MeshStandardMaterial({ color: 0xc79a63, roughness: 0.9 }), tape = new THREE.MeshStandardMaterial({ color: 0xe8d9b8, roughness: 0.6 });
  const lumber = wood(false); lumber.color.set('#e0bb87');
  const pail = new THREE.MeshStandardMaterial({ color: 0x254bfa, roughness: 0.42 });
  for (const m of [card, tape, lumber, pail]) m.shadowSide = THREE.FrontSide; // shadows start at the edge that touches the sheet
  const things = props.map(p => {
    const group = new THREE.Group();
    const add = (geometry, material, z = 0) => { const m = new THREE.Mesh(geometry, material); m.position.z = z; m.castShadow = m.receiveShadow = true; group.add(m); return m; };
    if (p.kind === 'bucket') {
      const [r, h] = p.size, side = [[0, -h], [r * 0.86, -h], [r, h], [r * 0.93, h], [r * 0.8, -h + 0.02], [0, -h + 0.02]].map(v => new THREE.Vector2(...v));
      const pot = add(new THREE.LatheGeometry(side, 40), pail); pot.rotation.x = Math.PI / 2; pail.side = THREE.DoubleSide;
    } else {
      const [x, y, z] = p.size;
      add(new RoundedBoxGeometry(x * 2, y * 2, z * 2, 2, p.kind === 'box' ? 0.008 : 0.004), p.kind === 'box' ? card : lumber);
      if (p.kind === 'box') { const t = add(new THREE.BoxGeometry(x * 2 + 0.002, 0.05, z * 2 + 0.002), tape); t.castShadow = false; }
    }
    scene.add(group);
    return group;
  });

  const machine = await createMachine(scene, armUrl, lumber);
  const cross = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.17, 40), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }));
  cross.position.z = 0.006; cross.visible = false; scene.add(cross);

  const focus = new THREE.Vector3(0, -3, 0.9), orbit = { turn: 0.5, tilt: 1.45, far: 13, dx: 0, dy: 0 }, ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
  const view = {
    renderer, orbit, ratio: Math.min(devicePixelRatio, 2),
    dress(name) {
      const l = LOOKS[name];
      for (const k of ['paper', 'glow', 'shade', 'grid']) paint[k].value.set(l[k]);
      paint.gridAlpha.value = l.gridAlpha;
      scene.background = new THREE.Color(l.paper);
      ink.color.set(l.ink); letters.material.color.set(l.ink); inkColor.set(l.ink); cross.material.color.set(l.blue); machine.paint.blue.color.set(l.blue);
      sun.color.set(l.sun); sun.intensity = l.sunPower; sky.color.set(l.sky); sky.groundColor.set(l.ground); sky.intensity = l.fill; scene.environmentIntensity = l.env;
      pieces.forEach(lay); parts.forEach(hang); skin.instanceMatrix.needsUpdate = true; frame.instanceMatrix.needsUpdate = frame.instanceColor.needsUpdate = true;
    },
    size() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setPixelRatio(view.ratio); renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Leave room for the name: on wide screens to the left, on tall ones above.
      const tall = w < h * 0.9;
      camera.fov = tall ? 40 : 30;
      camera.setViewOffset(w, h, tall ? 0 : -w * 0.13, tall ? -h * 0.1 : -h * 0.05, w, h);
    },
    /** Draws what the house has become: only the pieces that changed. */
    grow(dt) {
      let moved = false, hung = false, painted = false;
      pieces.forEach((p, i) => {
        if (p.time >= 0) { p.fall = 0; if (p.time < 1.3) p.time += dt; }
        else if (p.fall === undefined && p.sink) p.fall = 1; else if (p.fall) p.fall = Math.max(0, p.fall - dt * 0.9);
        const now = p.time < 0 ? p.fall ?? 0 : Math.min(p.time, 1.3);
        if (p.time >= 0) p.sink = false;
        if (now !== p.drawn) { p.drawn = now; lay(p, i); moved = true; }
      });
      parts.forEach((p, i) => {
        if (p.time !== p.drawn) { p.drawn = p.time; hang(p, i); hung = true; }
        if (p.section.dirty) { front.set([p.section.screw, p.section.tape, p.section.smooth], i * 3); painted = true; }
      });
      for (const { section } of parts) section.dirty = false;
      if (moved) frame.instanceMatrix.needsUpdate = frame.instanceColor.needsUpdate = true;
      if (hung) skin.instanceMatrix.needsUpdate = true;
      if (painted) fronts.needsUpdate = true;
    },
    bind(sim) {
      machine.all.forEach(g => g.traverse(o => { o.userData.robot = true; }));
      things.forEach((g, i) => g.traverse(o => { o.userData.prop = i; }));
      focus.set(sim.state.x, sim.state.y, 0.9);
    },
    pose(sim, work, dt) {
      machine.pose(sim, work, dt);
      const p = sim.data.xpos, q = sim.data.xquat;
      things.forEach((g, i) => { const b = sim.firstProp + i; g.position.set(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); g.quaternion.set(q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3], q[b * 4]); });
    },
    mark(goal) { cross.visible = !!goal; if (goal) cross.position.set(goal[0], goal[1], 0.006); },
    follow(x, y, z, dt, snap) {
      const k = snap ? 1 : 1 - Math.exp(-dt * 1.7);
      focus.x += (x - focus.x) * k; focus.y += (y - focus.y) * k; focus.z += (z - focus.z) * k * 0.6;
      const turn = orbit.turn + orbit.dx, tilt = THREE.MathUtils.clamp(orbit.tilt + orbit.dy, 0.12, 1.5), flat = Math.cos(tilt) * orbit.far;
      camera.position.set(focus.x - Math.sin(turn) * flat, focus.y - Math.cos(turn) * flat, focus.z + Math.sin(tilt) * orbit.far);
      camera.lookAt(focus); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      at.set(x, y, z).applyMatrix4(camera.matrixWorldInverse); hole.value.set(at.x, at.y, at.z, 1.35);
      paint.middle.value.set(focus.x, focus.y);
      sun.target.position.set(focus.x, focus.y, 0); sun.position.set(focus.x - 6.4, focus.y - 5.6, 8.4);
    },
    /** What is under the pointer: a loose thing, or a place on the sheet. */
    pick(px, py) {
      const box = canvas.getBoundingClientRect();
      pointer.set((px - box.left) / box.width * 2 - 1, 1 - (py - box.top) / box.height * 2);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects([...machine.all, ...things], true)[0];
      if (hit?.object.userData.prop !== undefined) return { prop: hit.object.userData.prop };
      const o = ray.ray.origin, d = ray.ray.direction, t = -o.z / d.z;
      return t > 0 ? { place: [o.x + d.x * t, o.y + d.y * t] } : {};
    },
    draw() { renderer.render(scene, camera); },
  };
  view.dress(look); view.size(); view.grow(0);
  return view;
}
