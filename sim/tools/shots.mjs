// Pictures of the built site and its simulation, without waiting for real time.
// usage: node tools/shots.mjs CHROME SITE OUT shots.json [software]
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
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
      if (s.play !== undefined) await page.waitForFunction(() => { const j = document.querySelector('.journey'); if (j.classList.contains('calm')) throw new Error('the simulation did not start'); return j.sim; }, { timeout: 120000 });
    }
    if (s.play !== undefined) console.log(s.name, await page.evaluate(({ play, bare, keep, eye, states, stop, card, middle }) => {
      const journey = document.querySelector('.journey'), S = journey.sim;
      if (!keep) { S.pause(); journey.querySelector('canvas').style.transition = 'none'; document.head.append(Object.assign(document.createElement('style'), { textContent: 'html { scroll-behavior: auto !important } .bare .chapter, .bare .controls, .bare .top, .card .controls, .card .top { visibility: hidden !important }' })); }
      document.body.classList.toggle('bare', !!bare); document.body.classList.toggle('card', !!card);
      if (stop) { scrollBy({ top: document.getElementById(stop).getBoundingClientRect().top + innerHeight * 0.3, behavior: 'instant' }); window.dispatchEvent(new Event('scroll')); }
      S.play(play);
      const { view, sim, pilot } = S;
      if (middle) view.centre();
      if (states) view.grow(0, 1, states);
      if (eye) { const was = { ...view.eye }; Object.assign(view.eye, eye); view.shoot(sim.state.x, sim.state.y, pilot.s); view.draw(); Object.assign(view.eye, was); }
      else if (states || middle) { view.shoot(sim.state.x, sim.state.y, pilot.s); view.draw(); }
      return `at ${pilot.s.toFixed(1)} stop ${pilot.stop} ${view.renderer.info.render.triangles} triangles ${view.renderer.info.render.calls} calls, built ${S.drywall.panels.map(p => p.state.toFixed(2))}`;
    }, s));
    else await new Promise(r => setTimeout(r, s.wait ?? 700));
    if (s.clip) { // seconds of film, thirty pictures a second, played `rate` times as fast
      const dir = `${out}/${s.name}`; mkdirSync(dir);
      for (let i = 0; i < s.clip * 30; i++) { await page.evaluate((dt, eye) => { const S = document.querySelector('.journey').sim; S.play(dt); if (eye) { Object.assign(S.view.eye, eye); S.view.shoot(S.sim.state.x, S.sim.state.y, S.pilot.s); S.view.draw(); } }, (s.rate ?? 1) / 30, s.film && { ...s.film, turn: s.film.turn + 0.35 * i / (s.clip * 30) }); writeFileSync(`${dir}/${String(i).padStart(4, '0')}.jpg`, await page.screenshot({ type: 'jpeg', quality: 92 })); }
      execFileSync('ffmpeg', ['-loglevel', 'error', '-framerate', '30', '-i', `${dir}/%04d.jpg`, '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}/${s.name}.mp4`]); rmSync(dir, { recursive: true });
    }
    if (s.full) await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; await i.decode().catch(() => {}); } });
    const options = s.jpg ? { type: 'jpeg', quality: s.jpg } : { type: 'png' };
    writeFileSync(`${out}/${s.name}.${s.jpg ? 'jpg' : 'png'}`, await page.screenshot({ ...options, fullPage: !!s.full }));
  }
} finally { await browser.close(); server.close(); }
