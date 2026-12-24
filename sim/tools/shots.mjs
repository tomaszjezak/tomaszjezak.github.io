// Pictures of the built site and its simulation, without waiting for real time.
// usage: node tools/shots.mjs CHROME SITE OUT shots.json [software]
import { createServer } from 'node:http';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const [chrome, site, out, list, software] = process.argv.slice(2);
const types = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
const server = createServer((q, r) => {
  let f = site + new URL(q.url, 'http://x').pathname;
  if (f.endsWith('/')) f += 'index.html';
  try { if (!statSync(f).isFile()) throw 0; } catch { return r.writeHead(404).end(); }
  r.writeHead(200, { 'content-type': types[f.split('.').pop()] ?? 'application/octet-stream' }).end(readFileSync(f));
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const browser = await puppeteer.launch({ executablePath: chrome, protocolTimeout: 900000, args: ['--no-sandbox', ...(software ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : [])] });
try {
  const page = await browser.newPage();
  page.on('console', m => console.log('page:', m.text().slice(0, 300), m.location().url ?? '')); page.on('pageerror', e => console.log('error:', e.message));
  for (const s of JSON.parse(readFileSync(list))) {
    if (!s.keep) {
      await page.setViewport({ width: s.w ?? 1440, height: s.h ?? 900, deviceScaleFactor: s.scale ?? 1, isMobile: !!s.mobile, hasTouch: !!s.mobile });
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: s.calm ? 'reduce' : 'no-preference' }]);
      await page.goto(`http://127.0.0.1:${server.address().port}${s.path ?? '/'}`);
      await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, s.theme ?? 'light');
      if (s.play !== undefined) await page.waitForFunction(() => document.querySelector('.first').sim, { timeout: 120000 });
    }
    if (s.play !== undefined) console.log(s.name, await page.evaluate((seconds, view, bare, keep, cards) => {
      const first = document.querySelector('.first'), S = first.sim;
      if (!keep) { S.pause(); first.querySelector('canvas').style.transition = 'none'; document.head.append(Object.assign(document.createElement('style'), { textContent: '.bare .words, .bare .controls, .bare .stick, .bare .top, .bare .first::after, .cards .controls, .cards .top nav { display: none !important }' })); }
      document.body.classList.toggle('bare', !!bare); document.body.classList.toggle('cards', !!cards);
      S.play(seconds);
      if (view) { const { orbit } = S.view, was = { ...orbit }; Object.assign(orbit, view); S.view.follow(S.sim.state.x + (view.x ?? 0), S.sim.state.y + (view.y ?? 0), view.z ?? 0.9, 0, true); S.view.draw(); Object.assign(orbit, was); }
      return `${S.work.tool} step ${S.work.panel?.step} lift ${S.sim.state.lift.toFixed(2)} done ${S.house.panels.filter(p => p.done).length}`;
    }, s.play, s.view, s.bare, s.keep, s.cards));
    else await new Promise(r => setTimeout(r, s.wait ?? 700));
    if (s.full) await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; await i.decode().catch(() => {}); } });
    const options = s.jpg ? { type: 'jpeg', quality: s.jpg } : { type: 'png' };
    writeFileSync(`${out}/${s.name}.${s.jpg ? 'jpg' : 'png'}`, await page.screenshot({ ...options, fullPage: !!s.full }));
  }
} finally { await browser.close(); server.close(); }
