// The soft shade of corners, eaves and the ground beside a wall: how much of the sky each spot sees, taken once from many
// sides on the graphics card while the picture runs, and kept in two pictures: one of all building faces, one of the ground.
import * as THREE from 'three';

const TAKE = `precision highp float; precision highp sampler2D; in vec3 vP, vN; uniform sampler2D depths; uniform mat4 seen; uniform vec3 toward; out vec4 o;
  void main() { vec3 n = normalize(vN); vec4 q = seen * vec4(vP + n * 0.022, 1.0); vec2 at = q.xy * 0.5 + 0.5; float z = q.z * 0.5 + 0.5 - 0.0004, s = 0.0; vec2 px = 0.7 / vec2(textureSize(depths, 0));
    for (int i = 0; i < 4; i++) s += step(z, texture(depths, at + px * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0)).r); if (max(abs(q.x), abs(q.y)) > 0.99) s = 4.0;
    float w = max(dot(n, toward), 0.0) + 0.02, under = clamp(-n.z, 0.0, 1.0); o = vec4((s * 0.25 * (1.0 - under) + 0.8 * under) * w, w, 0.0, 1.0); }`;
const SPREAD = `precision highp float; precision highp sampler2D; in vec2 at; uniform sampler2D raw; uniform float soft; out vec4 o;
  void main() { ivec2 p = ivec2(at * vec2(textureSize(raw, 0))), top = textureSize(raw, 0) - 1; vec2 s = texelFetch(raw, p, 0).rg * (1.0 - soft); if (s.g < 1e-4) s = vec2(0.0);
    if (s.g == 0.0) for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { float k = exp(-float(x * x + y * y) * (soft > 0.0 ? 0.35 : 1.5)); s += k * texelFetch(raw, clamp(p + ivec2(x, y), ivec2(0), top), 0).rg; }
    o = vec4(vec3(s.g > 0.0 ? s.r / s.g : 1.0), 1.0); }`;

/** `places`: { at, half, blocks, others }: buildings that get shade, and geometry that only gives it. */
export function createShade(renderer, places, { size, sides }) {
  const target = (s, type, more) => new THREE.WebGLRenderTarget(s, s, { type, depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...more });
  const faces = target(size, THREE.HalfFloatType), ground = target(size, THREE.HalfFloatType), done = [target(size, THREE.UnsignedByteType), target(size, THREE.UnsignedByteType)];
  const depth = new THREE.WebGLRenderTarget(1024, 1024, { depthTexture: new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType) }), eye = new THREE.OrthographicCamera(), flat = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
  const uniforms = { depths: { value: depth.depthTexture }, seen: { value: new THREE.Matrix4() }, toward: { value: new THREE.Vector3() } };
  const take = spot => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms, vertexShader: `in vec3 position, normal; ${spot ? 'in vec2 spot;' : 'in vec2 uv;'} out vec3 vP, vN; void main() { vP = position; vN = normal; gl_Position = vec4(${spot ? 'spot' : 'uv'} * 2.0 - 1.0, 0.0, 1.0); }`, fragmentShader: TAKE, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
  const onFaces = take(true), onGround = take(false), mesh = (g, m) => Object.assign(new THREE.Mesh(g, m), { frustumCulled: false });
  const sets = places.map(({ at, half, blocks, others }, i) => {
    const solid = new THREE.Scene(), walls = new THREE.Scene(), floor = new THREE.Scene(), g = new THREE.PlaneGeometry(half * 2, half * 2).translate(at[0], at[1], 0.004), u = g.attributes.uv;
    for (let k = 0; k < u.count; k++) u.setXY(k, (u.getX(k) + (i & 1)) / 2, (u.getY(k) + (i >> 1)) / 2);
    for (const b of blocks) { solid.add(mesh(b.skin.geometry, flat)); if (b.glass) solid.add(mesh(b.glass.geometry, flat)); walls.add(mesh(b.skin.geometry, onFaces)); }
    for (const o of others) solid.add(mesh(o, flat)); floor.add(mesh(g, onGround));
    return { at, half, solid, walls, floor };
  });
  const quad = new THREE.Scene(), screen = new THREE.Camera(), spread = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { raw: { value: null }, soft: { value: 0 } }, vertexShader: 'in vec3 position; out vec2 at; void main() { at = position.xy * 0.5 + 0.5; gl_Position = vec4(position, 1.0); }', fragmentShader: SPREAD, depthTest: false }); quad.add(mesh(new THREE.PlaneGeometry(2, 2), spread));
  // Without additive pictures of fine steps there is no shade, and nothing else is lost.
  const all = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float') ? sets.length * sides : 0; let step = 0;
  const clear = t => { renderer.setRenderTarget(t); renderer.setClearColor(0, 0); renderer.clear(); };
  function one() {
    const { at, half, solid, walls, floor } = sets[step / sides | 0], k = step % sides, z = Math.sqrt((k + 0.5) / sides * 0.97 + 0.03) ** 0.9, a = k * 2.399963, r = Math.sqrt(1 - z * z), d = uniforms.toward.value.set(r * Math.cos(a), r * Math.sin(a), z), R = half * 1.05;
    Object.assign(eye, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 90 }); eye.up.set(0, 0, 1); if (z > 0.99) eye.up.set(0, 1, 0); eye.position.set(at[0], at[1], 1.5).addScaledVector(d, 40); eye.lookAt(at[0], at[1], 1.5); eye.updateProjectionMatrix(); eye.updateMatrixWorld();
    uniforms.seen.value.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
    renderer.setRenderTarget(depth); renderer.clear(); renderer.render(solid, eye); renderer.setRenderTarget(faces); renderer.render(walls, eye); renderer.setRenderTarget(ground); renderer.render(floor, eye); step++;
  }
  return {
    /** What the materials read; plain white until everything is seen. */
    corners: { value: Object.assign(new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1), { needsUpdate: true }) }, ground: { value: Object.assign(new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1), { needsUpdate: true }) },
    /** Looks from a few more sides. Returns whether there is more to do. */
    look(times) {
      if (step >= all) return false;
      const auto = renderer.autoClear, shadows = renderer.shadowMap.autoUpdate, was = renderer.getRenderTarget(); renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
      if (!step) { clear(faces); clear(ground); }
      while (times-- && step < all) one();
      if (step >= all) {
        [faces, ground].forEach((t, i) => { spread.uniforms.raw.value = t.texture; spread.uniforms.soft.value = i; renderer.setRenderTarget(done[i]); renderer.render(quad, screen); });
        this.corners.value = done[0].texture; this.ground.value = done[1].texture; faces.dispose(); ground.dispose(); depth.dispose(); depth.depthTexture.dispose();
      }
      renderer.setRenderTarget(was); renderer.autoClear = auto; renderer.shadowMap.autoUpdate = shadows;
      return step < all;
    },
  };
}
