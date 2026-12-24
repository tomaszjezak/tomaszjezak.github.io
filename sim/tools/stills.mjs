// The still pictures of the calm version and of links to the site, taken from the built page into assets/img.
// usage: npm install --no-save puppeteer-core && node tools/stills.mjs CHROME ../_site ../assets/img [software]
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const map = { hide: '.chapter, .controls, .top', built: [1, 1, 1, 1], play: 0.02 };
const wide = { ...map, size: [1800, 1125], eye: { turn: 0, tilt: 1.12, far: 235, x: 0, y: -7, z: 0 } }, tall = { ...map, size: [430, 860, 2], eye: { turn: 0, tilt: 1.2, far: 500, x: 0, y: -4, z: 0 } };
const place = stop => ({ stop, hide: map.hide, size: [1440, 960], play: 24 }); // long enough to arrive and to finish the wall
const stills = {
  'map-light.webp': wide, 'map-dark.webp': { ...wide, theme: 'dark' }, 'map-tall-light.webp': tall, 'map-tall-dark.webp': { ...tall, theme: 'dark' },
  'first-screen.jpg': { ...map, hide: '.controls, .top', size: [1200, 630], eye: { turn: 0, tilt: 1.12, far: 225, x: -20, y: -7, z: 0 } },
  'place-ucla.webp': place('ucla'), 'place-boston.webp': place('boston'), 'place-la-jolla.webp': place('la-jolla'), 'place-harbour.webp': place('harbour'),
};

const [chrome, site, out, software] = process.argv.slice(2);
const types = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
const server = createServer((q, r) => {
  let f = site + new URL(q.url, 'http://x').pathname;
  if (f.endsWith('/')) f += 'index.html';
  try { if (!statSync(f).isFile()) throw 0; } catch { return r.writeHead(404).end(); }
  r.writeHead(200, { 'content-type': types[f.split('.').pop()] ?? 'application/octet-stream' }).end(readFileSync(f));
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const browser = await puppeteer.launch({ executablePath: chrome, protocolTimeout: 900000, args: software ? ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : [] });
try {
  for (const [name, { size: [width, height, deviceScaleFactor = 1], theme = 'light', ...still }] of Object.entries(stills)) {
    const page = await browser.newPage();
    page.on('pageerror', e => { console.error(name, e.message); process.exitCode = 1; });
    await page.setViewport({ width, height, deviceScaleFactor });
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
    await page.waitForFunction(() => { const j = document.querySelector('.journey'); if (j.classList.contains('calm')) throw new Error('the simulation did not start'); return j.sim; }, { timeout: 120000 });
    await page.evaluate(({ hide, built, eye, stop, play }) => {
      const S = document.querySelector('.journey').sim, { view, sim, pilot } = S;
      S.pause();
      document.head.append(Object.assign(document.createElement('style'), { textContent: `html { scroll-behavior: auto !important } canvas { transition: none !important } ${hide} { visibility: hidden !important }` }));
      if (stop && stop !== 'ucla') { scrollBy({ top: document.getElementById(stop).getBoundingClientRect().top + innerHeight * 0.3, behavior: 'instant' }); dispatchEvent(new Event('scroll')); }
      S.play(play); view.centre();
      if (built) view.grow(0, 1, built);
      if (eye) Object.assign(view.eye, eye);
      view.shoot(sim.state.x, sim.state.y, pilot.s); view.draw();
    }, still);
    await page.screenshot({ path: `${out}/${name}`, type: name.endsWith('.jpg') ? 'jpeg' : 'webp', quality: 82 });
    console.log(name); await page.close();
  }
} finally { await browser.close(); server.close(); }
