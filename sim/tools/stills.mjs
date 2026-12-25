// The still pictures of the calm version and of links to the site, taken from the built page into assets/img.
// usage: node tools/stills.mjs PLAYWRIGHT_PACKAGE_JSON ../_site ../assets/img [name ...]
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync, statSync, writeFileSync } from 'node:fs';

const hide = '.chapter, .controls, .top, .out, .earth';
const place = stop => ({ stop, hide, size: [1440, 960], play: 24 }); // long enough to arrive and to finish the wall
const stills = {
  'first-screen.jpg': { hide: '.controls, .top', size: [1500, 788], play: 0 },
  'place-ucla.webp': place('ucla'), 'place-boston.webp': place('boston'), 'place-la-jolla.webp': place('la-jolla'), 'place-harbour.webp': place('harbour'),
  'model-robot.webp': { ...place('ucla'), size: [1200, 750], model: true, robot: true }, // he himself, small on the map between two places
  ...Object.fromEntries(['harbour', 'la-jolla', 'boston', 'ucla'].map(s => [`model-${s}.webp`, { ...place(s), size: [1200, 750], model: true }])), // the small models on the map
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
const browser = await chromium.launch({ channel: 'chromium', args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--use-mock-keychain'] });
try {
  for (const [name, { size: [width, height, deviceScaleFactor = 1], theme = 'light', ...still }] of Object.entries(stills)) {
    if (only.length && !only.includes(name)) continue;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor });
    page.on('pageerror', e => { console.error(name, e.message); process.exitCode = 1; });
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
    await page.waitForFunction(() => { const j = document.querySelector('.journey'); if (j.classList.contains('calm')) throw new Error('the simulation did not start'); return j.sim; }, null, { timeout: 120000 }); await page.evaluate(() => document.querySelector('.journey').sim.ready);
    await page.evaluate(({ hide, stop, play }) => {
      const S = document.querySelector('.journey').sim, { view } = S;
      S.pause();
      document.head.append(Object.assign(document.createElement('style'), { textContent: `html { scroll-behavior: auto !important } *, *::before, *::after { transition: none !important } ${hide} { visibility: hidden !important; opacity: 0 !important }` }));
      if (stop) { scrollBy({ top: document.getElementById(stop).getBoundingClientRect().top + innerHeight * 0.3, behavior: 'instant' }); dispatchEvent(new Event('scroll')); }
      S.play(play); if (stop) view.centre(0);
      if (stop) view.shoot(); view.draw();
    }, still);
    if (still.model) { // drawn before white and before black: what differs is what one sees through
      const data = await page.evaluate(({ stop, robot }) => {
        const S = document.querySelector('.journey').sim, { view } = S, canvas = document.querySelector('.stage canvas'), i = S.stops.findIndex(s => s.id === stop);
        const { width: w, height: h } = canvas, read = tone => { view.scene.background.set(tone); view.draw(); const c = new OffscreenCanvas(w, h), g = c.getContext('2d'); g.drawImage(canvas, 0, 0); return g.getImageData(0, 0, w, h); };
        Object.assign(view.eye, robot ? { x: S.sim.state.x, y: S.sim.state.y, z: 0.7, far: 6, tilt: 0.5, turn: S.sim.state.heading + 2.2, dx: 0, dy: 0 } : { far: view.eye.far * 1.5, tilt: 0.42, dx: 0, dy: 0 }); view.shoot(); view.alone(robot ? -1 : i);
        const white = read(0xffffff), black = read(0x000000), q = black.data; let x0 = w, x1 = 0, y0 = h, y1 = 0;
        for (let k = 0; k < q.length; k += 4) { const a = 255 - Math.max(0, white.data[k + 1] - q[k + 1]); if (a > 0) for (let n = 0; n < 3; n++) q[k + n] = q[k + n] * 255 / a; q[k + 3] = a; if (a > 40) { const x = k / 4 % w, y = k / 4 / w | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
        const c = new OffscreenCanvas(w, h); c.getContext('2d').putImageData(black, 0, 0); const [W, H] = robot ? [240, 240] : [320, 200], k = Math.min((W - 8) / (x1 - x0), (H - 8) / (y1 - y0)), out = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = out.getContext('2d'); g.imageSmoothingQuality = 'high';
        g.drawImage(c, x0, y0, x1 - x0, y1 - y0, robot ? (W - (x1 - x0) * k) / 2 : 4, H - 4 - (y1 - y0) * k, (x1 - x0) * k, (y1 - y0) * k); return out.toDataURL('image/webp', 0.82).split(',')[1]; // it stands on the lower edge
      }, still); writeFileSync(`${out}/${name}`, Buffer.from(data, 'base64'));
    } else if (name.endsWith('.jpg')) await page.screenshot({ path: `${out}/${name}`, type: 'jpeg', quality: 84 });
    else { const png = (await page.screenshot()).toString('base64'); writeFileSync(`${out}/${name}`, Buffer.from(await page.evaluate(async png => { const b = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob()), c = new OffscreenCanvas(b.width, b.height); c.getContext('2d').drawImage(b, 0, 0); const d = new Uint8Array(await (await c.convertToBlob({ type: 'image/webp', quality: 0.74 })).arrayBuffer()); let s = ''; for (let i = 0; i < d.length; i += 32768) s += String.fromCharCode(...d.subarray(i, i + 32768)); return btoa(s); }, png), 'base64')); }
    console.log(name); await page.close();
  }
} finally { await browser.close(); server.close(); }
