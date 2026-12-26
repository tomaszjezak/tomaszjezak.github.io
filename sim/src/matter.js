// What things are made of: photographed surfaces in one texture array, their relief in a second one, the sky as light, and
// the shadow the sky leaves in corners. Every material of the picture reads from here, so all of it stands in the same light.
import * as THREE from 'three';

export const LAYERS = ['brick', 'redbrick', 'stone', 'tile', 'slate', 'concrete', 'asphalt', 'lawn', 'dry', 'sand', 'rock', 'paving', 'planks', 'scrub', 'plaster'];
/** How many metres one picture of each covers. The buildings are about one to seven, their bricks about one to three. */
export const SPAN = [0.95, 1.0, 1.5, 0.85, 1.0, 1.3, 2.6, 1.5, 3.2, 2.4, 3.4, 1.7, 1.1, 5.5, 2.6];
export const layer = name => LAYERS.indexOf(name);

function grains() { const d = new Uint8Array(65536); let s = 77; for (let i = 0; i < d.length; i++) d[i] = (s = s * 16807 % 2147483647) >> 8; const t = new THREE.DataTexture(d, 256, 256, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
/** Shared by all materials: replaced once the full pictures have arrived. */
export const shared = {
  mist: { value: new THREE.Vector4(1, 1, 0, 0) }, // width and height of the picture, how much, 1 beside a card or 0 above it
  stage: { value: new THREE.Vector4(0, 0, 14, 26) }, // middle of the place, how far it is clear, where it ends in haze
  inland: { value: 0 }, grains: { value: grains() }, tones: { value: null }, reliefs: { value: null }, night: { value: 0 }, clock: { value: 0 },
};

const strip = (size, depth, filter) => {
  const t = new THREE.DataArrayTexture(new Uint8Array(size * size * 4 * depth), size, size, depth);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = filter; t.needsUpdate = true;
  return t;
};
/** A file of ours. The host answers 503 now and then when many are asked for at once: ask again. */
export const load = async (url, times = 4) => { const r = await fetch(url); if (r.ok) return r; if (r.status < 500 || times < 2) throw new Error(`${r.status} ${url}`); await new Promise(done => setTimeout(done, 1600 / times)); return load(url, times - 1); };
const picture = async url => createImageBitmap(await (await load(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
const pixels = bitmap => { const c = new OffscreenCanvas(bitmap.width, bitmap.height), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bitmap, 0, 0); return g.getImageData(0, 0, bitmap.width, bitmap.height).data; };
const pause = () => new Promise(r => setTimeout(r, 0));

/** First every surface as a thumbnail, a few kilobytes together, then the real ones. */
export async function loadMatter(renderer, url) {
  const n = LAYERS.length, most = renderer.capabilities.getMaxAnisotropy(), rough = strip(4, n, 1), first = strip(64, n, 1);
  first.colorSpace = THREE.SRGBColorSpace; first.image.data.set(pixels(await picture(url('textures/small.webp'))));
  for (let i = 0; i < rough.image.data.length; i += 4) rough.image.data.set([128, 128, 220, 255], i);
  shared.tones.value = first; shared.reliefs.value = rough;
  return async () => {
    const size = 512, half = size / 2, tones = strip(size, n, Math.min(4, most)), reliefs = strip(half, n, Math.min(2, most));
    tones.colorSpace = THREE.SRGBColorSpace;
    await Promise.all(LAYERS.map(async (name, i) => {
      const [tone, relief] = await Promise.all([picture(url(`textures/${name}.webp`)), picture(url(`textures/${name}-relief.webp`))]);
      tones.image.data.set(pixels(tone), i * size * size * 4); await pause();
      const p = pixels(relief), d = reliefs.image.data, o = i * half * half * 4;
      for (let y = 0; y < half; y++) for (let x = 0; x < half; x++) { const a = o + (y * half + x) * 4, b = (y * half * 3 + x) * 4; d[a] = p[b]; d[a + 1] = p[b + half * 4]; d[a + 2] = p[b + half * 8]; d[a + 3] = 255; }
      await pause();
    }));
    for (const t of [tones, reliefs]) { renderer.initTexture(t); t.image.data = null; await pause(); } // the graphics card has them now
    shared.tones.value = tones; shared.reliefs.value = reliefs; first.dispose(); rough.dispose();
  };
}

/** The sky photograph as light: sun taken out (that is a lamp of its own), the ground's own glow put in below. */
export async function loadSky(renderer, url) {
  const p = pixels(await picture(url('textures/sky.webp'))), w = 512, h = p.length / 4 / w, pmrem = new THREE.PMREMGenerator(renderer);
  const paint = night => {
    const d = new Uint16Array(w * h * 4), half = THREE.DataUtils.toHalfFloat, L = [0, 0, 0];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, up = (0.5 - (y + 0.5) / h) * Math.PI; // height above the horizon
      for (let c = 0; c < 3; c++) L[c] = (p[i + c] / 255) ** 2.2 * 4;
      const below = Math.min(1, Math.max(0, -up / 0.12)), g = night ? [0.020, 0.026, 0.045] : [0.50, 0.44, 0.35];
      if (night) { const grey = (L[0] + L[1] + L[2]) / 3, warm = Math.exp(-Math.max(up, 0) * 5) * (0.5 + 0.5 * Math.cos((x / w - 0.98) * 2 * Math.PI)); L[0] = grey * 0.045 + 0.05 * warm; L[1] = grey * 0.075 + 0.055 * warm; L[2] = grey * 0.17 + 0.09 * warm; }
      const o = ((h - 1 - y) * w + x) * 4; for (let c = 0; c < 3; c++) d[o + c] = half(L[c] * (1 - below) + g[c] * below); d[o + 3] = half(1);
    }
    const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    const map = pmrem.fromEquirectangular(t).texture; t.dispose(); return map;
  };
  const maps = [paint(false), paint(true)]; pmrem.dispose();
  return maps;
}

/** How much of a spot lies in haze: more far away, and most where the name stands at the opening, a bank of sea mist behind the houses. */
export const MIST = `uniform vec4 mist, stage; uniform float inland; varying vec3 vFogAt;
  float beyond() { return smoothstep(stage.z, stage.w, distance(vFogAt.xy, stage.xy)); } // each place is a stage of its own: what lies outside is haze
  float hazed(float d) { float far = max(d - fogNear, 0.0) / fogFar; vec2 q = gl_FragCoord.xy / mist.xy; float bank = mist.w > 0.5 ? smoothstep(0.95, 0.35, q.x) * smoothstep(0.42, 0.8, q.y) : smoothstep(0.52, 0.72, q.y);
    return 1.0 - exp(-far - 9.0 * mist.z * bank * max(smoothstep(-0.02, 0.32, far), 0.55 * smoothstep(30.0, 70.0, fogNear))); }`;
// Haze: thin near the picture, thicker behind it, in the tone of the page.
THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor; uniform float fogNear, fogFar; varying float vFogDepth; ${MIST}
#endif`;
THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
  #ifdef FAR
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1.0 - (1.0 - hazed(vFogDepth)) * (1.0 - beyond() * inland));
  #else
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1.0 - (1.0 - hazed(vFogDepth)) * (1.0 - beyond()));
  #endif
#endif`;
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFogDepth; varying vec3 vFogAt;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogDepth = -mvPosition.z; vFogAt = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;\n#endif';
// Materials that are not dressed read the mist as well.
THREE.Material.prototype.onBeforeCompile = s => { s.uniforms.mist = shared.mist; s.uniforms.stage = shared.stage; s.uniforms.inland = shared.inland; };

export const NOISE = `
  float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
  float hash1(float v) { return fract(sin(v * 12.9898) * 43758.5453); }
  uniform sampler2D grains; float noise(vec2 p) { vec2 i = floor(p), f = fract(p); return textureLod(grains, (i + f * f * (3.0 - 2.0 * f) + 0.5) / 256.0, 0.0).r; }`; // one look into a picture of chance instead of four sums
export const MATTER = `
  uniform mediump sampler2DArray tones, reliefs; uniform float night;
  const float SPAN[${SPAN.length}] = float[](${SPAN.map(s => s.toFixed(3)).join(', ')});
  vec3 tone(int k, vec2 at) { return texture(tones, vec3(at / SPAN[k], float(k))).rgb; }
  vec3 tone(int k, vec2 at, vec2 x, vec2 y) { return textureGrad(tones, vec3(at / SPAN[k], float(k)), x / SPAN[k], y / SPAN[k]).rgb; }
  vec3 relief(int k, vec2 at, vec2 x, vec2 y) { return textureGrad(reliefs, vec3(at / SPAN[k], float(k)), x / SPAN[k], y / SPAN[k]).rgb; }
  vec3 relief(int k, vec2 at) { return texture(reliefs, vec3(at / SPAN[k], float(k))).rgb; } // slope to the side, slope up, roughness
  float reflected(float open, vec3 c) { float a = dot(c, vec3(0.333)); return max(open, ((open * (2.04 * a - 0.33) - 4.8 * a + 0.64) * open + 2.76 * a + 0.69) * open); } // light that comes back from the walls of a corner
`;
/** Turns the normal by a relief whose directions along the surface are u and v, all in the world's frame. */
export const LEAN = `vec3 lean(vec3 n, vec3 u, vec3 v, vec2 slope, float k) { return normalize(n + (u * (slope.x * 2.0 - 1.0) + v * (slope.y * 2.0 - 1.0)) * k); }`;
/** Takes the light of the sky away where little of the sky is seen (needs \`open\`, 0 to 1). */
export const CORNERS = `
  { float seen = reflected(open, diffuseColor.rgb); reflectedLight.indirectDiffuse *= seen; reflectedLight.indirectSpecular *= min(1.0, open * open + 0.12 + 0.5 * open * (1.0 - material.roughness)); }`;

/** A plain body of one surface, its picture laid on from the side each face looks to. */
export const solid = (name, tint = [1, 1, 1]) => dressed(new THREE.MeshStandardMaterial({ color: new THREE.Color(...tint) }), `solid${name}`, s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFace, vPlace;').replace('#include <begin_vertex>', `#include <begin_vertex>
    { mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vPlace = (m * vec4(position, 1.0)).xyz; vFace = mat3(m) * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]))); }`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vFace, vPlace; ${NOISE} ${MATTER} ${LEAN}`).replace('#include <color_fragment>', `#include <color_fragment>
    vec3 face = normalize(vFace), U = abs(face.z) > 0.7 ? vec3(1, 0, 0) : normalize(cross(vec3(0, 0, 1), face)), V = cross(face, U); vec2 on = vec2(dot(vPlace, U), dot(vPlace, V)); vec3 bump = relief(${layer(name)}, on); diffuseColor.rgb *= tone(${layer(name)}, on) * (0.8 + 0.4 * noise(on * 1.7));`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(bump.z, 0.4, 1.0);').replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(lean(face, U, V, bump.xy, 1.0), 0.0)).xyz);');
});

/** Adds the shared values to a material and lets \`edit\` change its shader. */
export function dressed(material, key, edit, uniforms = {}) {
  material.customProgramCacheKey = () => key;
  material.onBeforeCompile = s => { Object.assign(s.uniforms, { grains: shared.grains, tones: shared.tones, reliefs: shared.reliefs, night: shared.night, clock: shared.clock, mist: shared.mist, stage: shared.stage, inland: shared.inland }, uniforms); edit?.(s); };
  return material;
}
