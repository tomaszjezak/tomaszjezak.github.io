// The first screen: loads after the text, ties the page to the road, and stops whenever nobody can see it.
import loadMujoco from '@mujoco/mujoco';
import { createSim } from './sim.js';
import { createDrywall } from './drywall.js';
import { createWork } from './work.js';
import { createPilot } from './pilot.js';
import { createView } from './view.js';
import { createBody } from './body.js';
import { shared, load } from './matter.js';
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
    load(url('mujoco.wasm.gz')).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(wasmBinary => loadMujoco({ wasmBinary })),
    createView(canvas, look(), drywall, props, base),
  ]);
  const body = createBody(view.scene), sim = createSim(mujoco, props), work = createWork(sim, drywall), pilot = createPilot(sim, drywall, work), { eye } = view;

  const keys = new Set(), there = stops.map(() => 0);
  let thumb = 0, steering = false, visible = true, paused = false, frame = 0, before = 0, time = 0, count = 0, slow = 0, spent = 0, settled = false, over = true, down = 0, up = 0, at = 0, came = -1; // over: the map is what one looks at; down: how far one has come down from it, to place `at`; up: how far one has risen from a place to the map between two of them; came: the place one left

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

  // The opening is a map of the whole. Scrolling on, or a click on a place, dives into it; M and Esc lead back out.
  const earth = journey.querySelector('.earth'), ground = earth.querySelector('.ground'), dots = stops.map(s => earth.querySelector(`.dot[data-stop="${s.id}"]`));
  const lift = () => {
    const was = over; over = !steering && scrollY < innerHeight * 0.42; pilot.hold = over; journey.classList.toggle('over', over);
    if (over && !was) at = pilot.stop;
    if (was && !over) { at = Math.max(0, chapters.findLastIndex(c => c.getBoundingClientRect().top < innerHeight)); if (Math.abs(pilot.s - pilot.marks[at].s) > 12) pilot.land(at); } // it waits where one comes down
    if (over !== was) { if (paused) { down = over ? 0 : 1; up = 0; sink(0); rise(0); camera(0, true); view.draw(); } run(); }
  };
  /** One move from the map to a place: the map grows round it until it gives way to the place itself, seen from as high up. */
  const gentle = t => t * t * t * (t * (t * 6 - 15) + 10), centre = () => [(earth.clientWidth + view.beside) / 2, earth.clientHeight * (view.beside ? 0.52 : 0.33)];
  const show = (node, seen) => { node.style.visibility = seen > 0 ? 'visible' : 'hidden'; node.style.opacity = seen; };
  function sink(dt) {
    down = clamp(down + (over ? -dt / 1.1 : dt / 1.6), 0, 1); const t = gentle(down), d = dots[at], x = d.offsetLeft + d.offsetWidth / 2, y = d.offsetTop + d.offsetHeight / 2, [cx, cy] = centre();
    show(ground, 1 - smooth((t - 0.4) / 0.4)); if (t >= 0.85) return;
    ground.style.setProperty('--seen', 1 - smooth(t * 4)); ground.style.transformOrigin = `${x - ground.offsetLeft}px ${y - ground.offsetTop}px`; ground.style.transform = t ? `translate(${(cx - x) * t}px, ${(cy - y) * t}px) scale(${18 ** t})` : '';
  }
  // Between two places: the same map from nearer, and the robot crossing it along the line. No made-up country under its wheels.
  const trip = earth.querySelector('.trip'), me = earth.querySelector('.me'), line = trip.querySelector('.way').getAttribute('d').match(/M[^M]+/g), gone = trip.querySelector('.gone'), pieces = line.map(d => { const p = gone.cloneNode(); p.setAttribute('d', d); return p; }), [mapW, mapH] = trip.querySelector('svg').getAttribute('viewBox').split(' ').slice(2).map(Number), CLEAR = 8;
  function rise(dt) {
    const { marks } = pilot, s = pilot.s, want = !over && down === 1 && pilot.away > CLEAR, was = up; up = clamp(up + (want ? dt / 0.9 : -dt / 1.1), 0, 1); pilot.wait = want && up < 0.7; if (!up && !was) return;
    const i = clamp(marks.findLastIndex(m => m.s <= s), 0, marks.length - 2), from = marks[i].s + CLEAR + 4, to = marks[i + 1].s - CLEAR - 4, f = clamp((s - from) / (to - from), 0, 1), p = pieces[i], l = p.getTotalLength(), q = p.getPointAtLength(l * f), q2 = p.getPointAtLength(Math.min(l, l * f + 4)), q0 = p.getPointAtLength(Math.max(0, l * f - 4));
    const w = earth.clientWidth, h = earth.clientHeight, W = Math.max(w, h * mapW / mapH) * (view.beside ? 1.55 : 2.1), H = W * mapH / mapW, S = 16 ** (1 - gentle(up)), seen = smooth((up - 0.3) / 0.35), [cx, cy] = centre(), px = q.x / mapW * W * S, py = q.y / mapH * H * S, tx = clamp(cx - px, w - W * S, 0), ty = clamp(cy - py, h - H * S, 0);
    show(trip, seen); show(me, seen); trip.style.width = `${W}px`; trip.style.height = `${H}px`; trip.style.transform = `translate(${tx}px, ${ty}px) scale(${S})`; trip.style.setProperty('--seen', smooth(up * 3 - 2));
    gone.setAttribute('d', p.getAttribute('d')); gone.style.strokeDasharray = `${l * f} ${l}`; const v = Math.sign(pilot.speed || 1), west = (q2.x - q0.x) * v < 0; me.style.transform = `translate(${tx + px}px, ${ty + py + Math.sin(time * 19) * Math.min(1, Math.abs(pilot.speed) / 30)}px) scaleX(${west ? 1 : -1}) rotate(${clamp((q2.y - q0.y) * (q2.x > q0.x ? 1 : -1) * 2, -9, 9)}deg)`;
  }
  addEventListener('scroll', lift, { passive: true });
  function dive(i) { steering = false; keys.clear(); const r = chapters[i].getBoundingClientRect(); scrollBy({ top: r.top + (view.beside ? Math.min(r.height * 0.3, innerHeight * 0.62) : 0), behavior: 'instant' }); pilot.land(i); lift(); chapters[i].querySelector('h2').focus({ preventScroll: true }); }
  function climb() { came = pilot.stop; steering = false; keys.clear(); scrollTo({ top: 0, behavior: 'instant' }); lift(); }
  stops.forEach((s, i) => { for (const a of [dots[i], earth.querySelector(`.place[data-stop="${s.id}"] .to`), ...document.querySelectorAll(`.top .stop[href$="#${s.id}"]`)]) a?.addEventListener('click', e => { if (!over || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); dive(i); }); });
  journey.querySelector('.out').addEventListener('click', climb);

  // Things to play with. Each has a ring on it that a finger, a mouse or the keyboard can press.
  const PADS = [[], [1.9, -1.9, -4.5, -6.2], [1.9, 3.7], [-1.9, 1.9]], spots = [...journey.querySelectorAll('.spot')].map(node => ({ node, act: node.dataset.do, i: stops.findIndex(s => s.id === node.dataset.stop), n: Number(node.dataset.n ?? 0) })), peeks = [...journey.querySelectorAll('.peek')];
  for (const p of spots) if (p.act === 'drive') { p.s = pilot.marks[p.i].s + PADS[p.i][p.n]; const q = road.point(p.s); p.at = [q.x, q.y, 0.05]; p.peek = peeks.find(a => a.dataset.stop === p.node.dataset.stop && Number(a.dataset.n) === p.n); }
  view.mark(spots.filter(p => p.at).map(p => p.at));
  const notes = [...journey.querySelectorAll('.note')]; let held = null, letGo = 0, lifted = 0, calls = 0; const grab = (at, time) => { view.hand = at; letGo = time; };
  const places = { arm: () => held ? [...view.hand ?? [71.9, 24.6, 1.6]] : [71.9, 24.55, 1.75], hop: () => [76.6, 20.86, 0.8], call: () => [58.0, 15.2, 1.75], spell: () => [60.2, 17.6, 2.3] };
  const acts = {
    arm() { const [, y, z] = view.hand ?? [0, 24.6, 1.6]; grab([71.9, y > 24.6 ? 23.2 : 26, z > 1.5 ? 0.9 : 2.2], 2.6); }, hop() { for (const d of view.lab.dogs) d.hop(); view.lab.walkers[1].wave(); },
    call() { const c = [[56.6, 15.4], [59.2, 17.4], [57.6, 18.6], [60.2, 15.4]][calls++ % 4]; view.swarm.call(...c); }, spell() { view.swarm.spell(); }, drive(p) { steering = false; pilot.go(p.s); },
  };
  for (const p of spots) {
    p.node.addEventListener('click', () => { if (!p.dragged) acts[p.act](p); p.dragged = false; });
    if (p.act !== 'arm') continue; let from = null;
    p.node.addEventListener('pointerdown', e => { p.node.setPointerCapture(e.pointerId); from = [e.clientX, e.clientY]; held = p; });
    p.node.addEventListener('pointermove', e => { if (!from || Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 5 && !p.dragged) return; p.dragged = true; grab(view.reach(e.clientX, e.clientY, true), 1e9); });
    for (const t of ['pointerup', 'pointercancel']) p.node.addEventListener(t, () => { from = held = null; if (p.dragged) letGo = 1.6; });
    p.node.addEventListener('keydown', e => { const d = { ArrowLeft: [-0.3, 0], ArrowRight: [0.3, 0], ArrowUp: [0, 0.25], ArrowDown: [0, -0.25] }[e.code]; if (!d) return; e.preventDefault(); e.stopPropagation(); const [, y, z] = view.hand ?? [0, view.lab.arms[1].at.y, view.lab.arms[1].at.z]; grab([71.9, clamp(y + d[0], 21.6, 27.2), clamp(z + d[1], 0.4, 2.6)], 4); });
  }
  /** Keeps the rings on their things, and opens a project where the robot stands on its pad. */
  function play(dt) {
    if (letGo < 1e8 && letGo > 0 && (letGo -= dt) <= 0) view.hand = null;
    const here = pilot.stop, there = down === 1 && up === 0 && !over && lifted < 0.1, w = canvas.clientWidth, cards = notes.map(n => n.getBoundingClientRect()), hides = (x, y, m) => cards.some(c => x > c.left - m && x < c.right + m && y > c.top - m && y < c.bottom + m);
    for (const p of spots) {
      let seen = there && p.i === here && time > 1; if (seen) { const [x, y] = view.project(...(p.at ?? places[p.act]())); seen = x > 24 && x < w - 24 && y > 120 && !hides(x, y, 22) && !(p.act === 'drive' && Math.abs(pilot.s - p.s) < 0.7); if (seen) p.node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; } p.node.classList.toggle('on', seen);
      if (!p.peek) continue; const open = there && p.i === here && Math.abs(pilot.s - p.s) < 0.3 && Math.abs(pilot.speed) < 0.4; if (open === p.peek.hidden) p.peek.hidden = !open;
      if (open) { const [x, y] = view.project(sim.state.x, sim.state.y, 1.9), pw = p.peek.offsetWidth, ph = p.peek.offsetHeight; p.peek.style.transform = `translate(${clamp(x - pw / 2, 20, w - pw - 20).toFixed(0)}px, ${clamp(y - ph - 8, w > 900 ? 100 : 148, 1e4).toFixed(0)}px)`; }
    }
    lifted += ((view.swarm.mode === 'letters' && here === 2 ? 1 : 0) - lifted) * Math.min(1, dt * 1.8);
  }

  function direction() {
    let along = thumb, side = 0;
    for (const k of keys) { if (FORWARD.has(k)) along++; else if (BACK.has(k)) along--; else side += RIGHT.has(k) ? 1 : -1; }
    if (side) { const h = road.point(pilot.s).heading, t = eye.turn + eye.dx, across = Math.cos(h) * Math.cos(t) - Math.sin(h) * Math.sin(t); along += side * (Math.abs(across) > 0.25 ? Math.sign(across) : 1); }
    return Math.sign(along);
  }

  // The picture: close and framed at a stop; on the way to and from the map from higher up. What lies outside the place is haze.
  function camera(dt, snap) {
    const i = down < 1 ? at : pilot.stop, here = stops[i], stop = here.eye, p = road.point(pilot.s), m = road.point(pilot.marks[i].s), follow = Math.min(1, 5 / Math.max(1, pilot.away)) * 0.5, high = down < 1 ? 1 - smooth(down) : smooth(up), most = down < 1 ? 9 : 5;
    const aim = { far: stop.far * view.wide * most ** high, tilt: stop.tilt + (1.4 - stop.tilt) * smooth(high * 1.15) + 1.12 * lifted, turn: stop.turn * (1 - 0.9 * lifted), x: stop.look[0] + (p.x - m.x) * follow, y: stop.look[1] + (p.y - m.y) * follow, z: stop.look[2] * (1 - high) };
    shared.stage.value.set(...here.stage); shared.inland.value = here.inland ?? 0; view.air = here.air ?? 40; const k = snap || high > 0.001 ? 1 : 1 - Math.exp(-dt * Math.min(3, 0.7 + time * 0.35));
    eye.far *= Math.exp(Math.log(aim.far / eye.far) * k); eye.tilt += (aim.tilt - eye.tilt) * k; eye.turn += turnBack(aim.turn - eye.turn) * k; for (const c of ['x', 'y', 'z']) eye[c] += (aim[c] - eye[c]) * k;
    if (high > 0) { eye.dx *= 1 - high; eye.dy *= 1 - high; }
    view.settle(smooth(1 - chapters[0].getBoundingClientRect().top / innerHeight)); view.shoot();
  }

  function advance(dt) {
    time += dt;
    const way = direction();
    if (way) steering = true;
    pilot.tick(dt, way);
    if (steering) { scrollBy({ top: toPage(), behavior: 'instant' }); if (!way && Math.abs(pilot.speed) < 0.05) steering = false; }
    // The house goes up while one arrives; the last wall is the robot's.
    stops.forEach((_, i) => { there[i] = i === (down < 1 ? at : pilot.stop) && up < 0.9 && !(over && down === 0) ? Math.min(0.88, there[i] + dt / 6 * (up > 0.3 || down < 0.6 ? 0.3 : 1)) : 0; });
    view.grow(dt, time, stops.map((_, i) => Math.max(there[i], drywall.panels.find(p => p.stop === i)?.state ?? 1))); view.things(sim); body.pose(sim, work, dt); if (down < 1 || over) sink(dt); rise(dt); camera(dt); play(dt);
    journey.dataset.stop = pilot.away < 12 ? stops[pilot.stop].id : 'road';
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = clamp((now - before) / 1000, 0, 0.1), t0 = performance.now();
    before = now; advance(dt); if (over && down === 0) { run(); return; } if (up < 1) view.draw(false); // shadows at every second picture are quick enough
    // Too slow for this screen: fewer pixels, in steps, and never back up.
    spent += performance.now() - t0; count++; slow += dt;
    if (count === 90) {
      journey.dataset.fps = (count / slow).toFixed(1); journey.dataset.ms = (spent / count).toFixed(2);
      if (settled && slow / count > 1 / 50 && view.ratio > 1) { view.ratio = Math.max(1, view.ratio - 0.25); view.size(); }
      count = slow = spent = 0;
    }
  }
  const run = () => {
    const on = visible && !document.hidden && !paused && (!over || down > 0); // behind the map nothing moves
    if (on && !frame) { before = performance.now(); frame = requestAnimationFrame(tick); }
    if (!on && frame) { cancelAnimationFrame(frame); frame = 0; keys.clear(); }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { rootMargin: '-2px' }).observe(canvas);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(() => { view.size(); if (!frame) view.draw(); }).observe(canvas);
  new MutationObserver(() => { view.dress(look()); if (!frame) view.draw(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] }); view.dress(look()); // somebody may have switched while it loaded

  addEventListener('keydown', e => {
    if ((e.code === 'KeyM' || e.code === 'Escape') && !e.metaKey && !e.ctrlKey && !e.altKey && visible && !e.target.closest?.('input, textarea, select, [contenteditable]')) { if (!over) climb(); else if (e.code === 'KeyM') dive(came < 0 ? 0 : came); e.preventDefault(); return; }
    if (![FORWARD, BACK, LEFT, RIGHT].some(s => s.has(e.code)) || e.metaKey || e.ctrlKey || e.altKey || !visible || paused || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.code.startsWith('Arrow') && document.activeElement !== canvas) return; // arrows still scroll the page
    if (over) dive(came < 0 ? 0 : came);
    keys.add(e.code); e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  // A click on the map drives there along the road; on a loose thing it drives up and pushes. A drag looks around.
  let press = null;
  canvas.addEventListener('pointerdown', e => { press = { x: e.clientX, y: e.clientY, dx: eye.dx, dy: eye.dy, moved: false }; });
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    if (!held && !(letGo > 0)) view.hand = e.target === canvas && !over ? view.reach(e.clientX, e.clientY) : null;
    if (!press) { work.look = e.target === canvas ? view.pick(e.clientX, e.clientY).place ?? work.look : null; return; }
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) > 6) press.moved = true;
    if (press.moved) { eye.dx = press.dx + dx * 0.005; eye.dy = clamp(press.dy + dy * 0.004, -0.4, 0.9); }
  });
  addEventListener('pointercancel', () => { press = null; });
  addEventListener('pointerup', e => {
    const p = press; press = null;
    if (!p || p.moved || paused || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) return;
    const hit = view.pick(e.clientX, e.clientY), box = canvas.getBoundingClientRect(), close = (x, y, z) => { const [a, b] = view.project(x, y, z); return Math.hypot(a - e.clientX + box.left, b - e.clientY + box.top) < 38; };
    if (pilot.stop === 0) { // who finds them: the walkers answer, and the arm comes to where one taps
      for (const d of view.lab.dogs) if (close(d.at.x, d.at.y, 0.3)) return d.hop(); for (const m of view.lab.walkers) if (close(m.body.position.x, m.body.position.y, 0.4)) return m.wave(); const at = view.reach(e.clientX, e.clientY); if (at) return grab(at, 2.6);
    }
    if (pilot.stop === 2 && hit.place && view.swarm.inside(...hit.place)) return view.swarm.call(...hit.place);
    if (hit.prop !== undefined && pilot.away < 12) pilot.push(hit.prop); else if (hit.place) { steering = true; pilot.go(road.near(...hit.place)); }
  });
  for (const b of journey.querySelectorAll('[data-drive]')) {
    const way = Number(b.dataset.drive);
    b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); thumb = way; });
    for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { thumb = 0; });
  }

  // On the map, or where the page stands.
  over = scrollY < innerHeight * 0.42; pilot.hold = over; down = over ? 0 : 1; journey.classList.toggle('over', over); sink(0);
  const s0 = fromPage(); if (Math.abs(s0 - pilot.s) > 1) pilot.go(s0);
  if (!over) camera(0, true); advance(1 / 60); await view.warm(); view.draw();
  journey.classList.add('live');
  run();
  const first = view.better(), ready = first.then(() => new Promise(r => (window.requestIdleCallback ?? setTimeout)(r, { timeout: 1500 }))).then(() => view.rest()).then(() => { const near = () => { for (const m of trip.querySelectorAll('[data-src]')) if (m.classList.contains('night') === (look() === 'dark') && !m.src) m.src = m.dataset.src; }; near(); new MutationObserver(near).observe(document.documentElement, { attributeFilter: ['data-theme'] }); }).then(() => { settled = true; count = slow = spent = 0; if (!frame) view.draw(); }, error => console.error(error)); // the full surfaces follow while it runs
  return {
    first, ready, // the first stop as it should look; everything
    sim, drywall, work, view, pilot, stops, dive, climb,
    /** Back up to where the dive begins, for pictures of it. */
    rewind() { down = 0; sink(0); },
    pause() { paused = !paused; run(); return paused; },
    /** Runs ahead without the clock, for the still pictures. */
    play(seconds) { const n = Math.max(1, Math.round(seconds * 60)); for (let i = 0; i < n; i++) advance(seconds / n); view.draw(); },
  };
}
