// Pictures of the running simulation. usage: node tools/shots.mjs CHROME OUT shots.json [software]
import { createServer } from 'node:http';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
const [chrome, out, list, software] = process.argv.slice(2), root = new URL('../../', import.meta.url).pathname;
const page0 = `<!doctype html><html data-theme="light"><meta charset="utf-8"><link rel="stylesheet" href="/assets/css/site.css"><body class="home"><section class="first"><canvas tabindex="0"></canvas></section>`;
const types = { js: 'text/javascript', css: 'text/css', woff2: 'font/woff2' };
const server = createServer((q, r) => { const f = root + q.url.slice(1).split('?')[0]; try { if (q.url === '/') return r.writeHead(200, { 'content-type': 'text/html' }).end(page0); if (!statSync(f).isFile()) throw 0; r.writeHead(200, { 'content-type': types[f.split('.').pop()] ?? 'application/octet-stream' }).end(readFileSync(f)); } catch { r.writeHead(404).end(); } }).listen(0);
await new Promise(r => server.once('listening', r));
const browser = await puppeteer.launch({ executablePath: chrome, protocolTimeout: 900000, args: ['--no-sandbox', ...(software ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : [])] });
try {
  const page = await browser.newPage();
  page.on('console', m => console.log('page:', m.text().slice(0, 400))); page.on('pageerror', e => console.log('error:', e.message));
  for (const s of JSON.parse(readFileSync(list))) {
    await page.setViewport({ width: s.w ?? 1440, height: s.h ?? 900, deviceScaleFactor: s.scale ?? 1, isMobile: !!s.mobile, hasTouch: !!s.mobile });
    if (!s.keep) {
      await page.goto(`http://127.0.0.1:${server.address().port}/`);
      await page.evaluate(async theme => { document.documentElement.dataset.theme = theme; const { start } = await import('/assets/sim/sim.js'); window.S = await start(document.querySelector('.first'), location.origin + '/assets/sim/'); S.pause(); }, s.theme ?? 'light');
    }
    const info = await page.evaluate(async (seconds, view, run) => { S.play(seconds); if (run) await new Function('S', run)(S); if (view) { Object.assign(S.view.orbit, view); S.view.follow(S.sim.state.x + (view.x ?? 0), S.sim.state.y + (view.y ?? 0), view.z ?? 0.9, 0, true); } document.querySelector('canvas').style.cssText = 'opacity:1;transition:none'; S.view.draw(); return [S.work.tool, S.work.panel?.step, S.sim.state.lift.toFixed(2), S.house.panels.filter(p => p.done).length].join(' '); }, s.play ?? 0, s.view, s.run);
    writeFileSync(`${out}/${s.name}.png`, await page.screenshot({ type: 'png' }));
    console.log(s.name, info);
  }
} finally { await browser.close(); server.close(); }
