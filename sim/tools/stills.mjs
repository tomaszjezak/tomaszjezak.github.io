// The still pictures of the calm version and of links to the site, taken from the built page into assets/img.
// usage: node tools/stills.mjs PLAYWRIGHT_PACKAGE_JSON ../_site ../assets/img [name ...]
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const hide = '.controls, .dashboard';
const place = stop => ({ stop, hide, size: [1440, 960], play: 24 }); // long enough to arrive and to finish the wall
const stills = {
  'first-screen.jpg': { hide: '.controls', size: [1500, 788], play: 0 },
  'place-ucla.webp': place('ucla'), 'place-boston.webp': place('boston'), 'place-la-jolla.webp': place('la-jolla'), 'place-harbour.webp': place('harbour'),
  'model-robot.webp': { ...place('ucla'), size: [1200, 750], model: true, robot: true }, // he himself, small on the map between two places
  // The small models on the map, by day and with their lamps lit, once still and once alive.
  ...Object.fromEntries(['harbour', 'la-jolla', 'boston', 'ucla'].flatMap(s => ['light', 'dark'].flatMap(theme => [['', { frames: 1, span: 0 }], ['-alive', { frames: 12, span: 6 }]].map(([more, life]) => [`model-${s}-${theme}${more}.webp`, { ...place(s), size: [1200, 750], model: true, theme, ...life }])))),
};

const [pack, site, out, ...only] = process.argv.slice(2), { chromium } = createRequire(pack)('@playwright/test');
const types = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
const server = createServer((q, r) => {
  let f = site + new URL(q.url, 'http://x').pathname;
  if (f.endsWith('/')) f += 'index.html';
  try { if (!statSync(f).isFile()) throw 0; } catch { return r.writeHead(404).end(); }
  r.writeHead(200, { 'content-type': types[f.split('.').pop()] ?? 'application/octet-stream' }).end(readFileSync(f));
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const browser = await chromium.launch({ channel: 'chromium', executablePath: process.env.CHROME_FOR_TESTING, args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--use-mock-keychain'] });
try {
  for (const [name, { size: [width, height, deviceScaleFactor = 1], theme = 'light', ...still }] of Object.entries(stills)) {
    if (only.length && !only.includes(name)) continue;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor });
    page.on('pageerror', e => { console.error(name, e.message); process.exitCode = 1; });
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
    await page.waitForFunction(() => { const j = document.querySelector('.journey'); if (j.classList.contains('calm')) throw new Error('the simulation did not start'); return j.sim; }, null, { timeout: 120000 }); await page.evaluate(async () => { const sim = document.querySelector('.journey').sim; await sim.ready; await sim.view.rest(); });
    await page.evaluate(({ hide, stop, play, near }) => {
      const S = document.querySelector('.journey').sim, { view } = S;
      S.pause();
      document.head.append(Object.assign(document.createElement('style'), { textContent: `html { scroll-behavior: auto !important } *, *::before, *::after { transition: none !important } ${hide} { visibility: hidden !important; opacity: 0 !important }` }));
      if (stop) {
        document.head.append(Object.assign(document.createElement('style'), { textContent: '.stage { position:fixed; inset:0; height:100vh; border-radius:0; z-index:20 }' }));
        view.size(); S.location(S.stops.findIndex(s => s.id === stop));
      }
      S.play(play);
      if (near) Object.assign(view.eye, { x: 61.6, y: 14.2, z: 1.75, far: 9.5, tilt: 0.12, turn: -0.62 }); if (stop) view.shoot(); view.draw();
    }, still);
    if (still.model) { // drawn before white and before black: what differs is what one sees through; a few moments of its life
      const frames = await page.evaluate(({ stop, robot, frames, span }) => {
        const S = document.querySelector('.journey').sim, { view } = S, canvas = document.querySelector('.stage canvas'), i = S.stops.findIndex(s => s.id === stop), { width: w, height: h } = canvas, all = []; let x0 = w, x1 = 0, y0 = h, y1 = 0;
        const read = tone => { view.scene.background.set(tone); view.draw(); const c = new OffscreenCanvas(w, h), g = c.getContext('2d'); g.drawImage(canvas, 0, 0); return g.getImageData(0, 0, w, h); };
        for (let f = 0; f < frames; f++) {
          if (f) S.play(span / frames); const back = view.scene.background.clone(), shown = []; view.scene.traverse(o => shown.push([o, o.visible]));
          Object.assign(view.eye, robot ? { x: S.sim.state.x, y: S.sim.state.y, z: 0.7, far: 6, tilt: 0.5, turn: S.sim.state.heading + 2.2, dx: 0, dy: 0 } : { ...S.stops[i].eye, x: S.stops[i].eye.look[0], y: S.stops[i].eye.look[1], z: S.stops[i].eye.look[2], far: stop === 'boston' ? 27 : 32, tilt: stop === 'boston' ? 0.62 : 0.4, dx: 0, dy: 0 }); view.shoot(); view.alone(robot ? -1 : i);
          const white = read(0xffffff), black = read(0x000000), q = black.data; for (const [o, v] of shown) o.visible = v; view.scene.background.copy(back);
          for (let k = 0; k < q.length; k += 4) { const a = 255 - Math.max(0, white.data[k + 1] - q[k + 1]); if (a > 0) for (let n = 0; n < 3; n++) q[k + n] = q[k + n] * 255 / a; q[k + 3] = a; if (a > 40) { const x = k / 4 % w, y = k / 4 / w | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
          const c = new OffscreenCanvas(w, h); c.getContext('2d').putImageData(black, 0, 0); all.push(c);
        }
        const [W, H] = robot ? [240, 240] : [340, 212], k = Math.min((W - 8) / (x1 - x0), (H - 8) / (y1 - y0));
        return all.map(c => { const out = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, x0, y0, x1 - x0, y1 - y0, (W - (x1 - x0) * k) / 2, H - 4 - (y1 - y0) * k, (x1 - x0) * k, (y1 - y0) * k); return out.toDataURL('image/png').split(',')[1]; }); // it stands on the lower edge
      }, { frames: 1, span: 0, ...still });
      const dir = mkdtempSync(join(tmpdir(), 'model-')); frames.forEach((f, i) => writeFileSync(`${dir}/${String(i).padStart(2, '0')}.png`, Buffer.from(f, 'base64')));
      execFileSync('python3', ['-c', `import sys, glob; from PIL import Image; f = [Image.open(p).convert('RGBA') for p in sorted(glob.glob(sys.argv[1] + '/*.png'))]; f[0].save(sys.argv[2], quality=72, method=6, **(dict(save_all=True, append_images=f[1:], duration=int(sys.argv[3]), loop=0) if len(f) > 1 else {}))`, dir, `${out}/${name}`, String(Math.round(1000 * (still.span ?? 1) / frames.length))]); rmSync(dir, { recursive: true });
    } else if (name.endsWith('.jpg')) await page.screenshot({ path: `${out}/${name}`, type: 'jpeg', quality: 84 });
    else { const png = (await page.screenshot()).toString('base64'); writeFileSync(`${out}/${name}`, Buffer.from(await page.evaluate(async png => { const b = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob()), c = new OffscreenCanvas(b.width, b.height); c.getContext('2d').drawImage(b, 0, 0); const d = new Uint8Array(await (await c.convertToBlob({ type: 'image/webp', quality: 0.74 })).arrayBuffer()); let s = ''; for (let i = 0; i < d.length; i += 32768) s += String.fromCharCode(...d.subarray(i, i + 32768)); return btoa(s); }, png), 'base64')); }
    console.log(name); await page.close();
  }
} finally { await browser.close(); server.close(); }
