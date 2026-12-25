// What things are made of: photographed surfaces in one texture array, their relief in a second one, the sky as light, and
// the shadow the sky leaves in corners. Every material of the picture reads from here, so all of it stands in the same light.
import * as THREE from 'three';

export const LAYERS = ['brick', 'redbrick', 'stone', 'tile', 'slate', 'concrete', 'asphalt', 'lawn', 'dry', 'sand', 'rock', 'paving', 'planks', 'scrub', 'plaster'];
/** How many metres one picture of each covers. The buildings are about one to seven, their bricks about one to three. */
export const SPAN = [0.95, 1.0, 1.5, 0.85, 1.0, 1.3, 2.6, 1.5, 3.2, 2.4, 3.4, 1.7, 1.1, 5.5, 2.6];
export const layer = name => LAYERS.indexOf(name);

/** Shared by all materials: replaced once the full pictures have arrived. */
export const shared = {
  tones: { value: null }, reliefs: { value: null }, night: { value: 0 }, clock: { value: 0 },
};

const strip = (size, depth, filter) => {
  const t = new THREE.DataArrayTexture(new Uint8Array(size * size * 4 * depth), size, size, depth);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = filter; t.needsUpdate = true;
  return t;
};
const picture = async url => createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
const pixels = bitmap => { const c = new OffscreenCanvas(bitmap.width, bitmap.height), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bitmap, 0, 0); return g.getImageData(0, 0, bitmap.width, bitmap.height).data; };
const pause = () => new Promise(r => setTimeout(r, 0));

/** First every surface as a thumbnail, a few kilobytes together, then the real ones. */
export async function loadMatter(renderer, url, small) {
  const n = LAYERS.length, most = renderer.capabilities.getMaxAnisotropy(), rough = strip(4, n, 1), first = strip(64, n, 1);
  first.colorSpace = THREE.SRGBColorSpace; first.image.data.set(pixels(await picture(url('textures/small.webp'))));
  for (let i = 0; i < rough.image.data.length; i += 4) rough.image.data.set([128, 128, 220, 255], i);
  shared.tones.value = first; shared.reliefs.value = rough;
  return async () => {
    const size = small ? 512 : 1024, half = size / 2, tones = strip(size, n, Math.min(8, most)), reliefs = strip(half, n, Math.min(4, most));
    tones.colorSpace = THREE.SRGBColorSpace;
    await Promise.all(LAYERS.map(async (name, i) => {
      const [tone, relief] = await Promise.all([picture(url(`textures/${size}/${name}.webp`)), picture(url(`textures/${size}/${name}-relief.webp`))]);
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
      if (night) { const grey = (L[0] + L[1] + L[2]) / 3, warm = Math.exp(-Math.max(up, 0) * 5) * (0.5 + 0.5 * Math.cos((x / w - 0.62) * 2 * Math.PI)); L[0] = grey * 0.045 + 0.35 * warm; L[1] = grey * 0.075 + 0.17 * warm; L[2] = grey * 0.17 + 0.10 * warm; }
      const o = ((h - 1 - y) * w + x) * 4; for (let c = 0; c < 3; c++) d[o + c] = half(L[c] * (1 - below) + g[c] * below); d[o + 3] = half(1);
    }
    const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    const map = pmrem.fromEquirectangular(t).texture; t.dispose(); return map;
  };
  const maps = [paint(false), paint(true)]; pmrem.dispose();
  return maps;
}

// Haze: thin near the picture, thicker behind it, in the tone of the page.
THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor; uniform float fogNear, fogFar; varying float vFogDepth;
#endif`;
THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 0.94 * (1.0 - exp(-max(vFogDepth - fogNear, 0.0) / fogFar)));
#endif`;

export const NOISE = `
  float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
  float hash1(float v) { return fract(sin(v * 12.9898) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }`;
export const MATTER = `
  uniform mediump sampler2DArray tones, reliefs; uniform float night;
  const float SPAN[${SPAN.length}] = float[](${SPAN.map(s => s.toFixed(3)).join(', ')});
  vec3 tone(int k, vec2 at) { return texture(tones, vec3(at / SPAN[k], float(k))).rgb; }
  vec3 relief(int k, vec2 at) { return texture(reliefs, vec3(at / SPAN[k], float(k))).rgb; } // slope to the side, slope up, roughness
  float reflected(float open, vec3 c) { float a = dot(c, vec3(0.333)); return max(open, ((open * (2.04 * a - 0.33) - 4.8 * a + 0.64) * open + 2.76 * a + 0.69) * open); } // light that comes back from the walls of a corner
`;
/** Turns the normal by a relief whose directions along the surface are u and v, all in the world's frame. */
export const LEAN = `vec3 lean(vec3 n, vec3 u, vec3 v, vec2 slope, float k) { return normalize(n + (u * (slope.x * 2.0 - 1.0) + v * (slope.y * 2.0 - 1.0)) * k); }`;
/** Takes the light of the sky away where little of the sky is seen (needs \`open\`, 0 to 1). */
export const CORNERS = `
  { float seen = reflected(open, diffuseColor.rgb); reflectedLight.indirectDiffuse *= seen; reflectedLight.indirectSpecular *= min(1.0, open * open + 0.12 + 0.5 * open * (1.0 - material.roughness)); }`;

/** Adds the shared values to a material and lets \`edit\` change its shader. */
export function dressed(material, key, edit, uniforms = {}) {
  material.customProgramCacheKey = () => key;
  material.onBeforeCompile = s => { Object.assign(s.uniforms, { tones: shared.tones, reliefs: shared.reliefs, night: shared.night, clock: shared.clock }, uniforms); edit?.(s); };
  return material;
}
