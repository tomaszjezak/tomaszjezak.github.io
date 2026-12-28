// node tools/check.mjs /path/to/playwright/project/package.json [site URL]
// Set CHROME_FOR_TESTING to a Chrome for Testing binary outside Playwright's cache.
import { createRequire } from 'node:module';
import { readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const [, , pack, base = 'https://tomaszjezak.github.io/'] = process.argv;
const { chromium } = createRequire(pack)('@playwright/test');
const browser = await chromium.launch({ channel: 'chromium', executablePath: process.env.CHROME_FOR_TESTING, args: ['--use-mock-keychain', '--use-angle=metal', '--ignore-gpu-blocklist'] });
const pages = ['/', '/projects/', ...readdirSync(new URL('../../_projects/', import.meta.url)).filter(f => f.endsWith('.md')).map(f => `/projects/${f.slice(0, -3)}/`), '/404.html', '/papers/', '/news/'];
const destinations = new Map();
let passed = 0, failed = 0, unknown = 0;
const fail = (...args) => { failed++; console.error('FAIL', ...args); };
async function check(name, action) {
  try { const detail = await action(); console.log('OK', name, detail ?? ''); passed++; }
  catch (error) { fail(name, error.message.split('\n')[0]); }
}
async function destination(url) {
  const request = await browser.newContext();
  try {
    const response = await request.request.get(url, { timeout: 12000 });
    const status = response.status();
    if (response.ok()) return status;
    // Some sites send automated requests to a sign-in page. Report that separately
    // from a missing destination; don't imply the private page was verified.
    if (status === 999) {
      const tab = await request.newPage();
      await tab.goto(url, { waitUntil: 'domcontentloaded', timeout: 12000 });
      await tab.waitForFunction(() => document.title && performance.getEntriesByType('navigation')[0]?.responseStatus === 200, null, { timeout: 6000 });
      console.log('BROWSER', url, await tab.title(), new URL(tab.url()).pathname);
      return 200;
    }
    if (new URL(url).origin === new URL(base).origin || [404, 410].includes(status)) fail(url, status);
    else { unknown++; console.warn('UNVERIFIED', url, status); }
    return status;
  } catch (e) { unknown++; console.warn('UNVERIFIED', url, e.message.split('\n')[0]); }
  finally { await request.close(); }
}
async function link(p, a) {
  const href = await a.evaluate(el => el.href), url = new URL(href);
  if (await a.evaluate(el => el.classList.contains('skip'))) await a.focus();
  if (url.pathname === new URL(p.url()).pathname && url.origin === new URL(base).origin && url.hash) {
    await a.click();
    await p.waitForFunction(hash => {
      if (location.hash !== hash) return false;
      const box = document.querySelector(hash)?.getBoundingClientRect();
      return box && box.top < innerHeight && box.bottom > 0;
    }, url.hash);
    return href;
  }
  // Open each actual link in a separate tab so the page under test keeps its state.
  const opened = p.context().waitForEvent('page', { timeout: 15000 });
  const [tab] = await Promise.all([opened, a.click({ button: 'middle' })]);
  try {
    await tab.waitForURL(u => u.href !== 'about:blank', { waitUntil: 'commit' });
    assert(!tab.url().startsWith('chrome-error:'));
    if (!destinations.has(href)) destinations.set(href, destination(href));
    return `${href} → ${tab.url().split('?')[0]}`;
  } finally { await tab.close(); }
}
async function bench(p) {
  const model = p.locator('.bench canvas'), play = p.locator('.bench .play');
  await model.waitFor();
  const picture = () => model.screenshot();
  const change = async action => {
    const before = await picture(); await action();
    assert(!before.equals(await picture()), 'model did not change');
  };
  const tabs = await p.locator('.choices a:visible').all();
  for (const tab of tabs.length ? [...tabs.slice(1), tabs[0]] : [null]) {
    if (tab) await check(await tab.innerText(), () => change(() => tab.click()));
    await check(await play.innerText(), async () => {
      await change(async () => { await play.click(); await p.waitForTimeout(500); });
      assert.equal(await play.innerText(), 'Pause');
      await play.click(); assert.equal(await play.innerText(), 'Resume');
      const paused = await picture(); await p.waitForTimeout(100); assert(paused.equals(await picture()));
      await change(async () => { await play.click(); await p.waitForTimeout(300); });
      await model.press('Space'); assert.equal(await play.innerText(), 'Resume');
      return 'motion, pause, resume, space';
    });
    if (tab) await check('Selected project', () => link(p, p.locator('.project-link')));
  }
  if (!tabs.length) await check('Replay', async () => {
    await play.click();
    await p.getByRole('button', { name: 'Replay' }).waitFor({ timeout: 15000 });
    await change(async () => { await play.click(); await p.waitForTimeout(400); });
    await play.click();
  });
  for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '-', '=']) await check(`Orbit/zoom ${key}`, () => change(() => model.press(key)));
  await check('Drag', () => change(async () => {
    const r = await model.boundingBox(); await p.mouse.move(r.x + 50, r.y + 70); await p.mouse.down(); await p.mouse.move(r.x + 140, r.y + 45); await p.mouse.up();
  }));
  await check('Reset view', () => change(() => p.locator('.reset').click()));
}
async function home(p) {
  const scene = p.locator('.journey'), menu = p.locator('.toggle'), pause = p.locator('.pause');
  await p.waitForFunction(() => document.querySelector('.journey').sim, null, { timeout: 30000 });
  await check('Pause / resume live picture', async () => {
    await pause.click(); assert.equal(await pause.innerText(), 'Resume');
    await pause.click(); assert.equal(await pause.innerText(), 'Pause');
  });
  const state = () => scene.evaluate(j => {
    const { x, y, heading } = j.sim.sim.state;
    return [x, y, heading, scrollY];
  });
  await check('Drive the robot', async () => {
    await p.locator('.drive').click();
    await p.locator('.dashboard').waitFor();
    const start = await state();
    for (const code of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']) {
      const button = p.locator(`[data-key="${code}"]`);
      const touch = await button.isVisible();
      if (touch) await button.hover();
      const before = await state();
      if (touch) await p.mouse.down(); else await p.keyboard.down(code);
      await p.waitForTimeout(400);
      if (touch) await p.mouse.up(); else await p.keyboard.up(code);
      await p.waitForTimeout(250);
      const after = await state();
      assert.equal(before[3], after[3]);
      assert(Math.hypot(...after.map((n, i) => n - before[i])) > 0.02, `${code} did not move`);
      console.log('Moved', code, before, after);
    }
    await p.keyboard.down('w'); await p.waitForTimeout(400); await p.keyboard.up('w');
    const moved = await state(); await p.locator('.reset-road').click();
    const reset = await state();
    assert.notDeepEqual(moved, reset);
    assert(Math.hypot(reset[0] - start[0], reset[1] - start[1]) < 0.1, 'reset missed the road');
    await p.locator('.exit').click(); await p.locator('.drive').waitFor();
    await p.locator('.drive').click(); await p.keyboard.press('Escape'); await p.locator('.drive').waitFor();
    await p.locator('.drive').click(); await p.mouse.wheel(0, 160); await p.locator('.drive').waitFor();
    return 'Reset, Exit, Esc, wheel';
  });
  for (const a of await p.locator('.timeline a').all()) {
    await check(await a.getAttribute('href'), async () => {
      if (await menu.isVisible() && !await a.isVisible()) await menu.click();
      const result = await link(p, a);
      if (await a.evaluate(el => el.matches('.stop'))) {
        await p.waitForFunction(hash => document.querySelector('.stop[aria-current]')?.hash === hash, new URL(result).hash);
      }
      return result;
    });
  }
}
async function audit(width, height, dark) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600 });
  context.setDefaultTimeout(6500);
  try {
    const p = await context.newPage();
    p.on('pageerror', e => fail(p.url(), e.message));
    p.on('console', m => { if (m.type() === 'error') fail(p.url(), m.text(), m.location().url); });
    for (const path of pages) await check(path, async () => {
      console.log(width, dark ? 'dark' : 'light', path);
      await p.goto(new URL(path, base).href, { timeout: 30000 });
      if (['/news/', '/papers/'].includes(path)) {
        await p.waitForURL(u => u.pathname !== path); return `redirect ${p.url()}`;
      }
      const theme = p.locator('.theme');
      const mode = () => p.locator('html').getAttribute('data-theme');
      await check('Theme', async () => {
        const before = await mode(), color = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor), initial = await color();
        await theme.click(); assert.notEqual(await mode(), before); assert.notEqual(await color(), initial);
        if ((await mode() === 'dark') !== dark) await theme.click();
      });
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'horizontal overflow');
      if (await p.locator('.bench').count()) await bench(p);
      if (path === '/') await home(p);
      for (const a of await p.locator('a:visible:not([data-model], .project-link, .timeline a)').all()) {
        await check((await a.getAttribute('aria-label')) || (await a.innerText()).split('\n')[0], () => link(p, a));
      }
    });
  } finally { await context.close(); }
}
try {
  await check('Reduced motion', async () => {
    const p = await browser.newPage({ reducedMotion: 'reduce' });
    try {
      await p.goto(base);
      assert(await p.locator('.stage img').isVisible());
      assert(!await p.locator('.journey').evaluate(j => !!j.sim));
      await p.locator('.drive').click();
      await p.waitForFunction(() => document.querySelector('.journey').sim);
      await p.keyboard.press('Escape');
      assert.equal(await p.locator('.pause').innerText(), 'Resume');
      await p.goto(new URL('/projects/coverage-planning/', base).href);
      await p.getByRole('button', { name: 'Start coverage' }).click();
      await p.getByRole('button', { name: 'Pause' }).waitFor();
      return 'still until chosen; explicit playback works';
    } finally { await p.close(); }
  });
  for (const [w, h] of [[1440, 900], [390, 844]]) for (const dark of [false, true]) await audit(w, h, dark);
  await Promise.all(destinations.values());
  console.log({ passed, failed, unknown }); if (failed || unknown) process.exitCode = 1;
} finally { await browser.close(); }
