// The live picture is one ordinary block on the page. Only the Drive button changes the camera.
import loadMujoco from '@mujoco/mujoco';
import { createSim } from './sim.js';
import { createDrywall } from './drywall.js';
import { createWork } from './work.js';
import { createPilot } from './pilot.js';
import { createView } from './view.js';
import { createBody } from './body.js';
import { shared, load } from './matter.js';
import { props } from './places.js';
import { stops } from './world.js';

export async function start(journey, base, calm = false) {
  const $ = selector => journey.querySelector(selector);
  const canvas = $('canvas'), controls = $('.controls'), dashboard = $('.dashboard'), pause = $('.pause');
  const look = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const drywall = createDrywall();
  const [mujoco, view] = await Promise.all([
    load(new URL('mujoco.wasm.gz', base).href).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(wasmBinary => loadMujoco({ wasmBinary })),
    createView(canvas, look(), drywall, props, base),
  ]);
  const body = createBody(view.scene), sim = createSim(mujoco, props), work = createWork(sim, drywall), pilot = createPilot(sim, drywall, work);
  const { eye } = view, progress = stops.map(() => 0), keys = new Set();
  let index = 0, driving = false, visible = false, paused = calm, frame = 0, before = 0, time = 0;

  function location(i) {
    index = i;
    const stop = stops[i], { look: [x, y, z], tilt, turn, far } = stop.eye;
    Object.assign(eye, { x, y, z, tilt, turn, far });
    shared.stage.value.set(...stop.stage);
    shared.inland.value = stop.inland ?? 0;
    view.air = stop.air ?? 40;
    progress.fill(0); progress[i] = 1;
    pilot.reset(i, driving);
    view.shoot();
  }
  function advance(dt) {
    time += dt;
    if (driving) {
      pilot.drive(dt, keys);
      const { x, y, heading } = sim.state;
      eye.x = x + Math.cos(heading) * 0.8;
      eye.y = y + Math.sin(heading) * 0.8;
      eye.z = 0.6; eye.far = 7.4;
      // Rise above the roof as it comes between the chase camera and the robot.
      const dx = x - Math.max(68, Math.min(73.65, x)), dy = y - Math.max(14.8, Math.min(27.6, y));
      const distance = Math.hypot(dx, dy);
      const toward = (dx * Math.cos(heading) + dy * Math.sin(heading)) / (distance || 1);
      const clear = distance / Math.max(0.01, toward);
      const tilt = Math.max(0.67, Math.acos(Math.min(1, (clear + 0.8) / eye.far)));
      eye.tilt = Math.max(tilt, eye.tilt - dt * 1.8);
      eye.turn = Math.PI / 2 - heading;
      view.shoot();
    } else if (index) pilot.tick(dt);
    view.grow(dt, time, progress);
    view.things(sim); body.pose(sim, work, dt);
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const elapsed = now - before;
    if (!driving && elapsed < 75) return;
    before = now;
    advance(Math.min(elapsed / 1000, 0.05) * (driving ? 1 : 0.65));
    view.draw(false);
  }
  function run() {
    const on = visible && !document.hidden && (driving || !paused);
    if (on && !frame) { before = performance.now(); frame = requestAnimationFrame(tick); }
    if (!on && frame) { cancelAnimationFrame(frame); frame = 0; }
  }
  function toggle() {
    paused = !paused;
    pause.textContent = paused ? 'Resume' : 'Pause';
    run(); return paused;
  }
  function reset() {
    keys.clear(); location(index); advance(0); view.draw();
  }
  function enter() {
    driving = true;
    controls.hidden = true; dashboard.hidden = false;
    canvas.focus({ preventScroll: true });
    reset(); run();
  }
  function exit() {
    if (!driving) return;
    driving = false;
    controls.hidden = false; dashboard.hidden = true;
    reset(); run();
  }
  $('.reset-road').onclick = reset;
  $('.exit').onclick = exit;
  pause.onclick = toggle;
  const codes = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
  addEventListener('keydown', e => {
    if (!driving || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Escape') return exit();
    if (e.code === 'KeyR' && !e.repeat) return reset();
    if (!codes.has(e.code)) return;
    keys.add(e.code); e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  document.addEventListener('focusin', e => { if (!journey.contains(e.target)) exit(); });
  for (const event of ['scroll', 'wheel', 'blur']) addEventListener(event, exit, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) exit(); run(); });
  for (const button of dashboard.querySelectorAll('[data-key]')) {
    button.onpointerdown = event => { button.setPointerCapture(event.pointerId); keys.add(button.dataset.key); };
    button.onlostpointercapture = () => keys.delete(button.dataset.key);
  }
  new ResizeObserver(() => { view.size(); view.shoot(); if (!frame) view.draw(); }).observe(canvas);
  new MutationObserver(() => { view.dress(look()); if (!frame) view.draw(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  location(0);
  // Start with the complete lab, not a building animation.
  view.grow(6, 0, progress); advance(0);
  await view.warm(); view.draw();
  journey.classList.add('live');
  pause.hidden = false;
  pause.textContent = paused ? 'Resume' : 'Pause';
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (!visible) exit(); run(); }).observe(canvas);
  const ready = view.better().then(() => { if (!frame) view.draw(); });
  return {
    ready, sim, view, pilot, stops, enter, pause: toggle, location,
    // Deterministic snapshots for tools/stills.mjs.
    play(seconds) { const n = Math.max(1, Math.round(seconds * 60)); for (let i = 0; i < n; i++) advance(seconds / n); view.draw(); },
  };
}
