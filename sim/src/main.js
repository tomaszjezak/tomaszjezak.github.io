// The first screen: loads after the text, ties the page to the road, and stops whenever nobody can see it.
import loadMujoco from '@mujoco/mujoco';
import { createSim } from './sim.js';
import { createDrywall } from './drywall.js';
import { createWork } from './work.js';
import { createPilot } from './pilot.js';
import { createView } from './view.js';
import { createBody } from './body.js';
import { props } from './places.js';
import { road, stops } from './world.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const turnBack = a => Math.atan2(Math.sin(a), Math.cos(a));
const FORWARD = new Set(['KeyW', 'ArrowUp']), BACK = new Set(['KeyS', 'ArrowDown']), RIGHT = new Set(['KeyD', 'ArrowRight']), LEFT = new Set(['KeyA', 'ArrowLeft']);

export async function start(journey, base) {
  const canvas = journey.querySelector('canvas'), chapters = [...journey.querySelectorAll('.chapter[data-stop]:not(.opening)')], url = name => new URL(name, base).href;
  const look = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const drywall = createDrywall();
  await document.fonts.load('500 20px "IBM Plex Mono"').catch(() => {});
  const [mujoco, view] = await Promise.all([
    fetch(url('mujoco.wasm.gz')).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(wasmBinary => loadMujoco({ wasmBinary })),
    createView(canvas, look(), drywall, props, base),
  ]);
  const body = createBody(view.scene), sim = createSim(mujoco, props), work = createWork(sim, drywall), pilot = createPilot(sim, drywall, work), { eye } = view;

  const keys = new Set();
  let thumb = 0, steering = false, visible = true, paused = false, frame = 0, before = 0, time = 0, count = 0, slow = 0, spent = 0, settled = false;

  // The page is the road: each chapter is a stop, and between two chapters lies the way from one to the next.
  const middles = () => chapters.map(c => { const r = c.getBoundingClientRect(); return r.top + r.height / 2 - innerHeight / 2; });
  function fromPage() {
    const m = middles(), marks = pilot.marks;
    if (m[0] >= 0) return marks[0].s;
    for (let i = 0; i + 1 < m.length; i++) if (m[i + 1] > 0) return marks[i].s + (marks[i + 1].s - marks[i].s) * smooth((-m[i] / (m[i + 1] - m[i]) - 0.3) / 0.4);
    return marks[marks.length - 1].s;
  }
  function toPage() { // the other way round, while somebody drives with the keys
    const m = middles(), marks = pilot.marks, s = pilot.s, i = Math.max(0, marks.findLastIndex(k => k.s <= s + 0.5));
    if (i >= marks.length - 1) return m[marks.length - 1];
    const t = clamp((s - marks[i].s) / (marks[i + 1].s - marks[i].s), 0, 1), inverse = 0.5 - Math.sin(Math.asin(1 - 2 * t) / 3);
    return m[i] + (m[i + 1] - m[i]) * (t < 0.003 ? clamp(-m[i] / (m[i + 1] - m[i]), -0.3, 0.3) : 0.3 + inverse * 0.4);
  }
  const follow = () => { if (!steering) pilot.go(fromPage()); };
  addEventListener('scroll', follow, { passive: true });

  function direction() {
    let along = thumb, side = 0;
    for (const k of keys) { if (FORWARD.has(k)) along++; else if (BACK.has(k)) along--; else side += RIGHT.has(k) ? 1 : -1; }
    if (side) { const h = road.point(pilot.s).heading, t = eye.turn + eye.dx, across = Math.cos(h) * Math.cos(t) - Math.sin(h) * Math.sin(t); along += side * (Math.abs(across) > 0.25 ? Math.sign(across) : 1); }
    return Math.sign(along);
  }

  // The picture: close and framed at a stop, higher the further it is from one, so that the whole map comes into view.
  function camera(dt, snap) {
    const p = road.point(pilot.s), stop = stops[pilot.stop].eye, away = pilot.away, out = smooth((away - 3) / 24);
    const far = Math.exp(Math.log(stop.far) * (1 - out) + Math.log(30 + Math.min(190, away * 2.5)) * out) * view.wide, tilt = stop.tilt * (1 - out) + (0.72 + Math.min(0.4, away / 160)) * out, turn = stop.turn * (1 - out);
    const [x, y, z] = [stop.look[0] * (1 - out) + p.x * out, stop.look[1] * (1 - out) + p.y * out, stop.look[2] * (1 - out)];
    const k = snap ? 1 : 1 - Math.exp(-dt * Math.min(3, 0.7 + time * 0.35));
    eye.far *= Math.exp(Math.log(far / eye.far) * k); eye.tilt += (tilt - eye.tilt) * k; eye.turn += turnBack(turn - eye.turn) * k;
    eye.x += (x - eye.x) * k; eye.y += (y - eye.y) * k; eye.z += (z - eye.z) * k;
    if (Math.abs(pilot.speed) > 3) { eye.dx *= 1 - k; eye.dy *= 1 - k; }
    view.settle(smooth(1 - chapters[0].getBoundingClientRect().top / innerHeight));
    view.shoot(sim.state.x, sim.state.y, pilot.s);
  }

  function advance(dt) {
    time += dt;
    const way = direction();
    if (way) steering = true;
    pilot.tick(dt, way);
    if (steering) { scrollBy({ top: toPage(), behavior: 'instant' }); if (!way && Math.abs(pilot.speed) < 0.05) steering = false; }
    view.grow(dt, time, stops.map((_, i) => drywall.panels.find(p => p.stop === i).state)); view.things(sim); body.pose(sim, work, dt); camera(dt);
    journey.dataset.stop = pilot.away < 12 ? stops[pilot.stop].id : 'road';
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = clamp((now - before) / 1000, 0, 0.1), t0 = performance.now();
    before = now; advance(dt); view.draw(false); // shadows at every second picture are quick enough
    // Too slow for this screen: fewer pixels, in steps, and never back up.
    spent += performance.now() - t0; count++; slow += dt;
    if (count === 90) {
      journey.dataset.fps = (count / slow).toFixed(1); journey.dataset.ms = (spent / count).toFixed(2);
      if (settled && slow / count > 1 / 50 && view.ratio > 1) { view.ratio = Math.max(1, view.ratio - 0.25); view.size(); }
      count = slow = spent = 0;
    }
  }
  const run = () => {
    const on = visible && !document.hidden && !paused;
    if (on && !frame) { before = performance.now(); frame = requestAnimationFrame(tick); }
    if (!on && frame) { cancelAnimationFrame(frame); frame = 0; keys.clear(); }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { rootMargin: '-2px' }).observe(canvas);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(() => { view.size(); if (!frame) view.draw(); }).observe(canvas);
  new MutationObserver(() => { view.dress(look()); if (!frame) view.draw(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });

  addEventListener('keydown', e => {
    if (![FORWARD, BACK, LEFT, RIGHT].some(s => s.has(e.code)) || e.metaKey || e.ctrlKey || e.altKey || !visible || paused || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.code.startsWith('Arrow') && document.activeElement !== canvas) return; // arrows still scroll the page
    keys.add(e.code); e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  // A click on the map drives there along the road; on a loose thing it drives up and pushes. A drag looks around.
  let press = null;
  canvas.addEventListener('pointerdown', e => { press = { x: e.clientX, y: e.clientY, dx: eye.dx, dy: eye.dy, moved: false }; });
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    if (!press) { work.look = e.target === canvas ? view.pick(e.clientX, e.clientY).place ?? work.look : null; return; }
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) > 6) press.moved = true;
    if (press.moved) { eye.dx = press.dx + dx * 0.005; eye.dy = clamp(press.dy + dy * 0.004, -0.4, 0.9); }
  });
  addEventListener('pointercancel', () => { press = null; });
  addEventListener('pointerup', e => {
    const p = press; press = null;
    if (!p || p.moved || paused || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) return;
    const hit = view.pick(e.clientX, e.clientY);
    if (hit.prop !== undefined && pilot.away < 12) pilot.push(hit.prop); else if (hit.place) { steering = true; pilot.go(road.near(...hit.place)); }
  });
  for (const b of journey.querySelectorAll('[data-drive]')) {
    const way = Number(b.dataset.drive);
    b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); thumb = way; });
    for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { thumb = 0; });
  }

  // From the whole map down to where the page stands.
  Object.assign(eye, { turn: 0, tilt: 1.2, far: 215 * view.wide, x: 0, y: -8, z: 0 });
  const s0 = fromPage(); if (Math.abs(s0 - pilot.s) > 1) pilot.go(s0);
  advance(1 / 60); await view.warm(); view.draw();
  journey.classList.add('live');
  run();
  const first = view.better(), ready = first.then(() => new Promise(r => (window.requestIdleCallback ?? setTimeout)(r, { timeout: 1500 }))).then(() => view.rest()).then(() => { settled = true; count = slow = spent = 0; if (!frame) view.draw(); }, error => console.error(error)); // the full surfaces follow while it runs
  return {
    first, ready, // the first stop as it should look; everything
    sim, drywall, work, view, pilot, stops,
    pause() { paused = !paused; run(); return paused; },
    /** Runs ahead without the clock, for the still pictures. */
    play(seconds) { const n = Math.max(1, Math.round(seconds * 60)); for (let i = 0; i < n; i++) advance(seconds / n); view.draw(); },
  };
}
