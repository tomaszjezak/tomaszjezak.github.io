// The still pictures of the calm version and of links to the site, taken from the built page into assets/img.
// usage: node tools/stills.mjs PLAYWRIGHT_PACKAGE_JSON ../_site ../assets/img [name ...]
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync, statSync, writeFileSync } from 'node:fs';

const map = { hide: '.chapter, .controls, .top', built: [1, 1, 1, 1], play: 3, bank: 0.3 };
const wide = { ...map, size: [1800, 1125], eye: { turn: 0, tilt: 1.12, far: 235, x: 0, y: -7, z: 0 } }, tall = { ...map, size: [430, 860, 2], eye: { turn: 0, tilt: 1.2, far: 500, x: 0, y: -4, z: 0 } };
const place = stop => ({ stop, hide: map.hide, size: [1440, 960], play: 24 }); // long enough to arrive and to finish the wall
const stills = {
  'map-light.webp': wide, 'map-dark.webp': { ...wide, theme: 'dark' }, 'map-tall-light.webp': tall, 'map-tall-dark.webp': { ...tall, theme: 'dark' },
  'first-screen.jpg': { hide: '.controls, .top', size: [1200, 630], words: true, play: 24 },
  'place-ucla.webp': place('ucla'), 'place-boston.webp': place('boston'), 'place-la-jolla.webp': place('la-jolla'), 'place-harbour.webp': place('harbour'),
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
    await page.evaluate(({ hide, built, eye, stop, play, bank, words }) => {
      const S = document.querySelector('.journey').sim, { view, sim, pilot } = S;
      S.pause();
      document.head.append(Object.assign(document.createElement('style'), { textContent: `html { scroll-behavior: auto !important } canvas { transition: none !important } ${hide} { visibility: hidden !important }` }));
      if (stop && stop !== 'ucla') { scrollBy({ top: document.getElementById(stop).getBoundingClientRect().top + innerHeight * 0.3, behavior: 'instant' }); dispatchEvent(new Event('scroll')); }
      S.play(play); if (!words) view.centre(bank);
      if (built) view.grow(0, 1, built);
      if (eye) Object.assign(view.eye, eye);
      view.shoot(sim.state.x, sim.state.y, pilot.s); view.draw();
    }, still);
    if (name.endsWith('.jpg')) await page.screenshot({ path: `${out}/${name}`, type: 'jpeg', quality: 84 });
    else { const png = (await page.screenshot()).toString('base64'); writeFileSync(`${out}/${name}`, Buffer.from(await page.evaluate(async png => { const b = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob()), c = new OffscreenCanvas(b.width, b.height); c.getContext('2d').drawImage(b, 0, 0); const d = new Uint8Array(await (await c.convertToBlob({ type: 'image/webp', quality: 0.74 })).arrayBuffer()); let s = ''; for (let i = 0; i < d.length; i += 32768) s += String.fromCharCode(...d.subarray(i, i + 32768)); return btoa(s); }, png), 'base64')); }
    console.log(name); await page.close();
  }
} finally { await browser.close(); server.close(); }
