// Builds the first screen into assets/sim, which Jekyll copies as it is. Run: npm run build
import { build } from 'esbuild';
import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const out = new URL('../assets/sim/', import.meta.url), here = new URL('./', import.meta.url);
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
await build({ entryPoints: [new URL('src/main.js', here).pathname], outfile: new URL('sim.js', out).pathname, bundle: true, minify: true, format: 'esm', target: 'es2022', external: ['module', 'node:*'], legalComments: 'eof' });
const zip = (from, to) => writeFileSync(new URL(to, out), gzipSync(readFileSync(new URL(from, here)), { level: 9 }));
zip('node_modules/@mujoco/mujoco/mujoco.wasm', 'mujoco.wasm.gz');
copyFileSync(new URL('CREDITS.txt', here), new URL('CREDITS.txt', out));
cpSync(new URL('textures', here), new URL('textures', out), { recursive: true });
