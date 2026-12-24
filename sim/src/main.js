// The first screen: loads after the text, steers the machine, and stops whenever nobody can see it.
import loadMujoco from '@mujoco/mujoco';
import { createPilot } from './pilot.js';
import { createSim, wrap } from './sim.js';
import { createHouse } from './house.js';
import { createWork } from './work.js';
import { createView } from './view.js';
import { start as begin } from './plan.js';

const WAYS = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };

export async function start(first, base) {
  const canvas = first.querySelector('canvas'), stick = first.querySelector('.stick'), url = name => new URL(name, base).href;
  const look = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const house = createHouse();
  await document.fonts.load('500 20px "IBM Plex Mono"').catch(() => {});
  const [mujoco, view] = await Promise.all([
    fetch(url('mujoco.wasm.gz')).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(wasmBinary => loadMujoco({ wasmBinary })),
    createView(canvas, url('arm.glb'), look(), house),
  ]);
  const sim = createSim(mujoco, begin), work = createWork(sim, house), pilot = createPilot(sim, house, work);
  view.bind(sim);

  const keys = new Set(), thumb = [0, 0], { state } = sim;
  let visible = true, paused = false, frame = 0, before = 0, count = 0, slow = 0, spent = 0;

  // Steering is as you see it: up is away from you, whichever way the machine faces.
  function steering() {
    let [x, y] = thumb;
    for (const k of keys) { x += WAYS[k][0]; y += WAYS[k][1]; }
    const turn = view.orbit.turn + view.orbit.dx, c = Math.cos(turn), s = Math.sin(turn), l = Math.max(1, Math.hypot(x, y));
    return [(x * c + y * s) / l, (y * c - x * s) / l];
  }

  function camera(dt, snap) {
    const { orbit } = view, { panel } = pilot, k = 1 - Math.exp(-dt * 0.9);
    // At work the picture swings round to the side of the wall that is being built, but never while somebody steers.
    if (panel && !keys.size && !thumb[0] && !thumb[1]) {
      const n = Math.atan2(panel.ny, panel.nx), to = [0.75, -0.75].map(a => Math.atan2(-Math.cos(n + a), -Math.sin(n + a))).map(t => wrap(t - orbit.turn)).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
      orbit.turn += to * k * 0.8;
    }
    const tall = panel?.h > 3 ? 1 : 0;
    orbit.tilt += (0.52 - tall * 0.06 - orbit.tilt) * k; orbit.far += (9.4 + tall * 2.4 - orbit.far) * k;
    const s = work.panel?.sections[work.at], side = s ? 0.4 : 0;
    view.follow(state.x + (s ? s.x - state.x : 0) * side, state.y + (s ? s.y - state.y : 0) * side, 0.95 + tall * 0.55 + state.lift * 0.12, dt, snap);
  }

  function advance(dt) {
    pilot.tick(dt, ...steering()); view.mark(pilot.goal);
    view.grow(dt); view.pose(sim, work, dt); camera(dt);
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - before) / 1000, 0.1), t0 = performance.now();
    before = now;
    advance(dt); view.draw();
    // Too slow for this screen: fewer pixels, in steps, and never back up.
    spent += performance.now() - t0; count++; slow += dt;
    if (count === 90) {
      first.dataset.fps = (count / slow).toFixed(1); first.dataset.ms = (spent / count).toFixed(2);
      if (slow / count > 1 / 50 && view.ratio > 1) { view.ratio = Math.max(1, view.ratio - 0.25); view.size(); }
      count = slow = spent = 0;
    }
  }
  const run = () => {
    const go = visible && !document.hidden && !paused;
    if (go && !frame) { before = performance.now(); frame = requestAnimationFrame(tick); }
    if (!go && frame) { cancelAnimationFrame(frame); frame = 0; keys.clear(); }
  };

  new IntersectionObserver(([e]) => { visible = e.intersectionRatio > 0.05; run(); }, { threshold: [0, 0.05, 0.1] }).observe(first);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(() => { view.size(); if (!frame) view.draw(); }).observe(canvas);
  new MutationObserver(() => { view.dress(look()); if (!frame) view.draw(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });

  addEventListener('keydown', e => {
    if (!WAYS[e.code] || e.metaKey || e.ctrlKey || e.altKey || !visible || paused || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.code.startsWith('Arrow') && document.activeElement !== canvas) return; // arrows still scroll the page
    keys.add(e.code); e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  // A click sends the machine there; on a loose thing it drives up and pushes. A drag looks around.
  let press = null;
  canvas.addEventListener('pointerdown', e => { press = { x: e.clientX, y: e.clientY, dx: view.orbit.dx, dy: view.orbit.dy, moved: false }; });
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    if (!press) { work.look = e.target === canvas ? view.pick(e.clientX, e.clientY).place ?? work.look : null; return; }
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) > 6) press.moved = true;
    if (press.moved) { view.orbit.dx = press.dx + dx * 0.005; view.orbit.dy = Math.min(0.9, Math.max(-0.4, press.dy + dy * 0.004)); }
  });
  addEventListener('pointercancel', () => { press = null; });
  addEventListener('pointerup', e => {
    const p = press; press = null;
    if (!p || p.moved || paused || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) return;
    const hit = view.pick(e.clientX, e.clientY);
    if (hit.prop !== undefined || hit.place) pilot.send(hit.place, hit.prop);
  });
  if (stick) {
    const knob = stick.firstElementChild;
    const move = e => { const b = stick.getBoundingClientRect(), r = b.width / 2; let x = (e.clientX - b.left - r) / r, y = (b.top + r - e.clientY) / r; const l = Math.max(1, Math.hypot(x, y)); thumb[0] = x / l; thumb[1] = y / l; knob.style.transform = `translate(${thumb[0] * r * 0.55}px, ${-thumb[1] * r * 0.55}px)`; };
    stick.addEventListener('pointerdown', e => { stick.setPointerCapture(e.pointerId); move(e); });
    stick.addEventListener('pointermove', e => { if (stick.hasPointerCapture(e.pointerId)) move(e); });
    for (const t of ['pointerup', 'pointercancel']) stick.addEventListener(t, () => { thumb.fill(0); knob.style.transform = ''; });
  }

  camera(0, true); view.pose(sim, work, 0); view.draw();
  first.classList.add('live');
  run();
  return {
    sim, house, work, view, pilot,
    pause() { paused = !paused; run(); return paused; },
    /** Runs ahead without the clock, for the still pictures (tools/still.mjs). */
    play(seconds) { for (let t = 0; t < seconds; t += 1 / 60) advance(1 / 60); view.draw(); },
  };
}
