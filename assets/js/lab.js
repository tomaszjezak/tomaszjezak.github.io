// Illustrative kinematics for the portfolio, not hardware commands or measured poses.
(() => {
  const bench = document.querySelector(".bench");
  const $ = (selector) => bench.querySelector(selector);
  const tabs = [...bench.querySelectorAll("[data-model]")];
  const canvas = $("canvas"),
    play = $(".play"),
    reset = $(".reset"),
    poster = $(".poster");
  const status = $(".status"),
    link = $(".project-link");
  const T = window.THREE;
  if (!T) return;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-5, 5, 4, -4, 0.1, 100);
  const key = new T.DirectionalLight(0xfff5dd, 2.3);
  key.position.set(5, 9, 6);
  const rim = new T.DirectionalLight(0xb4dcff, 2.1);
  rim.position.set(-4, 4, -6);
  scene.add(key, rim, new T.HemisphereLight(0xffffff, 0x9ba7bd, 1.8));
  const ink = 0x192437,
    rubber = 0x101720,
    metal = 0x8797ad,
    porcelain = 0xe6ecf4,
    blue = 0x274cf6,
    orange = 0xff6422,
    mint = 0x20dbac;
  const pi = Math.PI,
    materials = new Map();
  const cube = new T.BoxGeometry(),
    cylinder = new T.CylinderGeometry(1, 1, 1, 32),
    ball = new T.SphereGeometry(1, 24, 16);
  function group(parent, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function mesh(parent, geo, color, x, y, z, sx, sy, sz) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: 0.58, metalness: color === metal ? 0.54 : 0.13 }));
    const obj = new T.Mesh(geo, materials.get(color));
    obj.scale.set(sx, sy, sz);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  const box = (p, c, x, y, z, w, h, d) => mesh(p, cube, c, x, y, z, w, h, d);
  const disk = (p, c, x, y, z, r, h) => mesh(p, cylinder, c, x, y, z, r, h, r);
  const sphere = (p, c, x, y, z, r) => mesh(p, ball, c, x, y, z, r, r, r);
  function axle(p, c, x, y, z, r, w) {
    const o = disk(p, c, x, y, z, r, w);
    o.rotation.x = pi / 2;
    return o;
  }
  const shadowMat = new T.ShadowMaterial({ opacity: 0.18 });
  const floor = new T.Mesh(new T.PlaneGeometry(30, 30), shadowMat);
  floor.rotation.x = -pi / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.015;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.1, far: 26 });
  key.shadow.camera.updateProjectionMatrix();
  function table(g, w, d) {
    box(g, ink, 0, 0.12, 0, w - 0.17, 0.18, d - 0.17);
    box(g, metal, 0, 0.24, 0, w, 0.1, d);
    box(g, 0xd4deea, 0, 0.3, 0, w, 0.04, d);
    for (let i = -3; i <= 3; i++) box(g, 0xaebdcf, i, 0.321, 0, 0.012, 0.002, d);
    for (let i = -2; i <= 2; i++) box(g, 0xaebdcf, 0, 0.321, i, w, 0.002, 0.012);
    for (const x of [-1, 1])
      for (const z of [-1, 1]) {
        disk(g, ink, x * (w / 2 - 0.19), 0.324, z * (d / 2 - 0.19), 0.056, 0.013);
        disk(g, rubber, x * (w / 2 - 0.35), 0.047, z * (d / 2 - 0.35), 0.16, 0.094);
      }
    return group(g, 0, 0.325, 0);
  }
  const ramp = (t, start, end) => {
    const x = Math.max(0, Math.min(1, (t - start) / (end - start)));
    return x * x * (3 - 2 * x);
  };
  function arm(g) {
    const benchTop = table(g, 6.7, 3.9),
      base = group(benchTop, -1.69, 0, -0.05);
    disk(base, ink, 0, 0.1, 0, 0.74, 0.2);
    disk(base, metal, 0, 0.23, 0, 0.63, 0.08);
    disk(base, porcelain, 0, 0.45, 0, 0.54, 0.4);
    disk(base, blue, 0, 0.64, 0, 0.5, 0.065);
    disk(base, ink, 0, 0.77, 0, 0.44, 0.2);
    for (let i = 0; i < 8; i++) disk(base, metal, 0.61 * Math.cos((i * pi) / 4), 0.205, 0.61 * Math.sin((i * pi) / 4), 0.043, 0.03);
    const yaw = group(base, 0, 1, 0),
      shoulder = group(yaw),
      upper = 2.38,
      lower = 2.42;
    const elbow = group(shoulder, upper),
      wrist = group(elbow, lower);
    function joint(p, r) {
      axle(p, ink, 0, 0, 0, r, r * 1.94);
      for (const s of [-1, 1]) {
        axle(p, porcelain, 0, 0, s * r * 0.98, r * 0.9, 0.08);
        axle(p, metal, 0, 0, s * r * 1.09, r * 0.65, 0.035);
        axle(p, ink, 0, 0, s * r * 1.15, r * 0.52, 0.025);
        axle(p, blue, 0, 0, s * r * 1.2, r * 0.27, 0.025);
      }
    }
    function linkArm(p, len, r) {
      const casing = disk(p, porcelain, len / 2, 0, 0, r, len - 0.16);
      casing.rotation.z = pi / 2;
      for (const f of [0.19, 0.79]) disk(p, metal, len * f, 0, 0, r * 1.01, 0.04).rotation.z = pi / 2;
      box(p, ink, len * 0.53, 0, r * 0.96, len * 0.37, 0.095, 0.028);
      box(p, blue, len * 0.38, 0, r * 1.02, 0.15, 0.095, 0.023);
    }
    linkArm(shoulder, upper, 0.265);
    linkArm(elbow, lower, 0.234);
    joint(shoulder, 0.45);
    joint(elbow, 0.378);
    joint(wrist, 0.28);
    disk(wrist, metal, 0, -0.26, 0, 0.19, 0.3);
    disk(wrist, ink, 0, -0.46, 0, 0.245, 0.16);
    disk(wrist, blue, 0, -0.56, 0, 0.205, 0.05);
    box(wrist, ink, 0, -0.69, 0, 0.48, 0.23, 0.49);
    box(wrist, metal, 0, -0.705, 0.247, 0.34, 0.12, 0.018);
    const fingers = [];
    for (let i = 0; i < 5; i++) {
      const thumb = i === 4,
        f = group(wrist, thumb ? -0.18 : 0.18, -0.76, thumb ? 0 : (i - 1.5) * 0.122);
      const knuckle = group(f, 0, -0.31, 0),
        width = thumb ? 0.19 : 0.096;
      box(f, ink, 0, -0.15, 0, 0.115, 0.3, width);
      axle(knuckle, metal, 0, 0, 0, 0.065, width + 0.006);
      box(knuckle, rubber, 0, -0.147, 0, 0.103, 0.29, width);
      box(knuckle, blue, 0, -0.292, 0, 0.101, 0.057, width);
      fingers.push({ f, knuckle, s: thumb ? -1 : 1 });
    }
    const block = box(benchTop, orange, 1, 0.29, 1, 0.58, 0.58, 0.58);
    box(benchTop, blue, 1.75, 0.29, -0.57, 0.58, 0.58, 0.58);
    for (const [x, z] of [
      [1, 1],
      [1.75, -0.57],
    ])
      for (const s of [-1, 1])
        for (const d of [-1, 1]) {
          box(benchTop, ink, x + s * 0.46, 0.005, z + d * 0.38, 0.025, 0.01, 0.17);
          box(benchTop, ink, x + s * 0.38, 0.005, z + d * 0.46, 0.17, 0.01, 0.025);
        }
    return {
      height: 1.87,
      span: 8.9,
      duration: 6500,
      draw(t) {
        const close = ramp(t, 0.19, 0.28) - ramp(t, 0.81, 0.9),
          shift = ramp(t, 0.4, 0.65);
        const x = 1 + 0.75 * shift,
          z = 1 - 1.57 * shift;
        const lift = 1.37 * (1 - ramp(t, 0, 0.19)) + 1.49 * ramp(t, 0.28, 0.42) - 0.91 * ramp(t, 0.65, 0.81) + 0.86 * ramp(t, 0.9, 1);
        const reach = Math.hypot(x - base.position.x, z - base.position.z),
          rise = 0.29 + lift + 1.28 - yaw.position.y;
        yaw.rotation.y = -Math.atan2(z - base.position.z, x - base.position.x);
        const cosB = (reach * reach + rise * rise - upper * upper - lower * lower) / (2 * upper * lower);
        const b = -Math.acos(Math.min(1, Math.max(-1, cosB)));
        const a = Math.atan2(rise, reach) - Math.atan2(lower * Math.sin(b), upper + lower * Math.cos(b));
        shoulder.rotation.z = a;
        elbow.rotation.z = b;
        wrist.rotation.z = -a - b;
        for (const { f, knuckle, s } of fingers) {
          f.rotation.z = s * (0.85 - 0.31 * close);
          knuckle.rotation.z = s * (-1.02 + 0.42 * close);
        }
        block.position.set(x, t < 0.28 ? 0.29 : t > 0.81 ? 0.87 : 0.29 + lift, z);
        return t < 0.19
          ? "Approach"
          : t < 0.28
            ? "Grasp"
            : t < 0.42
              ? "Lift"
              : t < 0.65
                ? "Transfer"
                : t < 0.81
                  ? "Lower"
                  : t < 0.9
                    ? "Release"
                    : "Stacked";
      },
    };
  }
  function vehicle(g, car) {
    const body = group(g);
    box(body, ink, 0, 0.43, 0, 2.3, 0.36, 1.26);
    box(body, car ? porcelain : blue, 0, 0.71, 0, 2.38, 0.31, 1.37);
    for (const side of [-1, 1])
      for (const end of [-1, 1]) {
        const x = 0.81 * end,
          z = 0.74 * side;
        axle(body, rubber, x, 0.35, z, 0.35, 0.26);
        axle(body, metal, x, 0.35, z + side * 0.14, 0.21, 0.046);
        axle(body, ink, x, 0.35, z + side * 0.17, 0.1, 0.03);
        box(body, end === 1 ? 0xfff9d5 : orange, end * 1.2, 0.7, side * 0.45, 0.029, 0.12, 0.26);
      }
    if (car) {
      box(body, ink, -0.13, 1.09, 0, 1.44, 0.52, 1.16);
      box(body, porcelain, -0.13, 1.39, 0, 1.55, 0.095, 1.23);
      for (const side of [-1, 1]) box(body, porcelain, -0.12, 1.1, side * 0.59, 0.09, 0.54, 0.027);
      disk(body, ink, 0, 1.51, 0, 0.25, 0.16);
      disk(body, blue, 0, 1.64, 0, 0.235, 0.12);
    } else {
      box(body, metal, 0, 0.92, 0, 1.91, 0.09, 1.1);
      box(body, 0x178171, -0.23, 1, 0, 0.96, 0.075, 0.83);
      for (let i = 0; i < 3; i++) box(body, ink, -0.5 + i * 0.22, 1.07, 0, 0.16, 0.09, 0.49);
      box(body, ink, 0.7, 1.23, 0, 0.12, 0.59, 0.29);
      box(body, ink, 0.73, 1.56, 0, 0.21, 0.38, 0.64);
      disk(body, metal, 0.89, 1.56, 0, 0.153, 0.18).rotation.z = pi / 2;
      disk(body, rubber, 1, 1.56, 0, 0.115, 0.075).rotation.z = pi / 2;
      box(body, mint, 0.851, 1.62, 0.236, 0.02, 0.07, 0.07);
    }
    return body;
  }
  function drive(g, car) {
    const platform = table(g, 7.2, 4.6),
      robot = vehicle(platform, car);
    if (car) {
      box(platform, 0x4e5a70, 0, 0.01, 0, 7.15, 0.02, 2.62);
      for (let i = -4; i <= 4; i++) box(platform, porcelain, i * 0.79, 0.03, 0.86, 0.43, 0.02, 0.055);
      for (let i = -2; i <= 2; i++) {
        const tree = group(platform, i * 1.38, 0, -1.72);
        disk(tree, ink, 0, 0.45, 0, 0.079, 0.9);
        sphere(tree, i % 2 ? 0x239779 : 0x45ac89, 0, 1, 0, 0.46);
      }
    } else {
      for (const x of [-3.26, 3.26])
        for (const z of [-1.38, 1.38]) {
          const tag = group(platform, x, 0.52, z);
          tag.rotation.y = x < 0 ? pi / 2 : -pi / 2;
          box(tag, porcelain, 0, 0, 0, 0.9, 0.99, 0.1);
          box(tag, ink, 0, 0, 0.064, 0.75, 0.75, 0.04);
          for (const [a, b] of [
            [0, 0],
            [1, 1],
            [-1, 1],
            [0, -1],
          ])
            box(tag, porcelain, a * 0.18, b * 0.18, 0.095, 0.17, 0.17, 0.02);
        }
    }
    const path = Array.from({ length: 36 }, (_, i) => {
      const row = Math.floor(i / 12),
        col = i % 12;
      return box(platform, 0x50c6b4, (row === 1 ? 5.5 - col : col - 5.5) * 0.4, 0.012, (row - 1) * 1.26, 0.37, 0.02, 1.2);
    });
    robot.scale.setScalar(car ? 1.3 : 0.95);
    return {
      height: 1.04,
      span: 9.5,
      duration: car ? 5500 : 9400,
      draw(t) {
        const p = t * 3;
        if (car) {
          robot.position.set(-1.85 + 3.7 * t, 0.02, -0.3 + 0.48 * Math.sin(pi * t));
          robot.rotation.y = -0.38 * Math.cos(pi * t);
        } else {
          const row = Math.min(2, Math.floor(p)),
            phase = p - row;
          robot.position.set(
            (row === 1 ? -1 : 1) * (-1.85 + 3.7 * ramp(phase, 0, 0.79)),
            0.02,
            (row - 1 + (row < 2 ? ramp(phase, 0.79, 1) : 0)) * 1.26
          );
          robot.rotation.y = -pi * (row + (row < 2 ? ramp(phase, 0.79, 1) : 0));
        }
        path.forEach((cell, i) => {
          cell.visible = !car && i < 36 * t;
        });
        return car ? "Campus route" : `Coverage · ${Math.round(100 * t)}%`;
      },
    };
  }
  function fleet(g) {
    const deck = table(g, 7.2, 4.6);
    const robots = Array.from({ length: 5 }, (_, i) => {
      const r = group(deck);
      box(r, ink, 0, 0.18, 0, 1.06, 0.35, 0.95);
      box(r, i === 0 ? blue : orange, 0, 0.44, 0, 1.13, 0.27, 1.01);
      disk(r, metal, 0, 0.62, 0, 0.43, 0.11);
      disk(r, ink, 0, 0.68, 0, 0.36, 0.03);
      box(r, mint, 0.565, 0.41, 0, 0.03, 0.11, 0.42);
      return r;
    });
    return {
      height: 0.79,
      span: 9.4,
      duration: 6100,
      draw(t) {
        robots.forEach((r, i) => {
          const a = 2 * pi * (i / 5 + t);
          r.position.set(2.36 * Math.cos(a), 0, 1.39 * Math.sin(a));
          r.rotation.y = -Math.atan2(1.39 * Math.cos(a), -2.36 * Math.sin(a));
        });
        return "Coordinated route";
      },
    };
  }
  function vectors(g) {
    const deck = table(g, 7, 4.45),
      q = sphere(deck, orange, -2, 1, 1, 0.29);
    for (let i = 0; i < 42; i++) {
      const s = i % 3,
        a = i * 2.38,
        r = 0.8 * Math.sqrt(i / 42);
      const dot = sphere(
        deck,
        [blue, 0x109378, ink][s],
        (s - 1) * 2.16 + Math.cos(a) * r,
        1.35 + 0.55 * Math.sin(i * 4.2),
        (s === 1 ? -1 : 0.6) + r * Math.sin(a),
        0.117
      );
      disk(deck, metal, dot.position.x, dot.position.y / 2, dot.position.z, 0.009, dot.position.y);
    }
    return {
      height: 1.27,
      span: 9.2,
      duration: 3600,
      draw(t) {
        q.position.set(-2 + 3.84 * ramp(t, 0, 1), 2.5 - 0.84 * t, 0.5 + Math.sin(t * pi));
        return "Embedding space";
      },
    };
  }

  const builders = { arm, rover: (g) => drive(g, false), autonomy: (g) => drive(g, true), fleet, learning: vectors };
  const views = new Map();
  let active,
    demo,
    time,
    playing = false,
    frame,
    last,
    azimuth,
    elevation,
    zoom,
    drag;
  function paint() {
    const ratio = canvas.clientWidth / canvas.clientHeight;
    const width = (demo.span * Math.max(1, ratio * 0.71)) / zoom;
    const half = width / 2;
    Object.assign(camera, { left: -half, right: half, top: half / ratio, bottom: -half / ratio });
    camera.position.set(
      14 * Math.sin(azimuth) * Math.cos(elevation),
      demo.height + 14 * Math.sin(elevation),
      14 * Math.cos(azimuth) * Math.cos(elevation)
    );
    camera.lookAt(0, demo.height, 0);
    camera.updateProjectionMatrix();
    const phase = demo.draw(time);
    const text = time === 0 ? "Illustrative model" : phase;
    if (status.textContent !== text) status.textContent = text;
    renderer.render(scene, camera);
  }
  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    paint();
  }
  function home() {
    azimuth = 0.53;
    elevation = active.dataset.model === "arm" ? 0.37 : 0.52;
    zoom = 1;
    paint();
  }
  function run(value) {
    playing = value;
    last = null;
    cancelAnimationFrame(frame);
    if (playing && time >= 1) time = 0;
    play.dataset.running = String(value);
    play.textContent = value ? "Pause" : time >= 1 ? "Replay" : time > 0 ? "Resume" : active.dataset.action;
    if (playing) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!playing) return;
    if (last !== null) time = Math.min(1, time + (now - last) / demo.duration);
    last = now;
    paint();
    if (time < 1) frame = requestAnimationFrame(tick);
    else run(false);
  }
  function select(tab) {
    active = tab;
    time = 0;
    run(false);
    const name = tab.dataset.model;
    for (const t of tabs) {
      if (t === tab) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
    }
    if (!views.has(name)) {
      const root = group(scene);
      const view = builders[name](root);
      root.traverse((obj) => {
        if (obj.isMesh) obj.castShadow = true;
      });
      views.set(name, { root, ...view });
    }
    demo = views.get(name);
    for (const v of views.values()) v.root.visible = v === demo;
    if (link) {
      link.href = tab.href;
      link.firstElementChild.textContent = tab.dataset.title;
    }
    poster.src = `/assets/img/lab-${name}.webp`;
    home();
  }
  function orbit(dx, dy, z = 0) {
    azimuth += dx;
    elevation = Math.max(0.12, Math.min(1.43, elevation + dy));
    zoom = Math.max(0.73, Math.min(1.85, zoom + z));
    paint();
  }
  for (const tab of tabs)
    tab.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !canvas.isConnected || canvas.hidden) return;
      e.preventDefault();
      select(tab);
    });
  reset.onclick = home;
  play.onclick = () => run(!playing);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY };
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    orbit((drag.x - e.clientX) * 0.01, (e.clientY - drag.y) * 0.008);
    drag = { x: e.clientX, y: e.clientY };
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  canvas.onkeydown = (e) => {
    const moves = {
      ArrowUp: [0, 0.12],
      ArrowDown: [0, -0.12],
      ArrowLeft: [-0.15, 0],
      ArrowRight: [0.15, 0],
      "+": [0, 0, 0.12],
      "=": [0, 0, 0.12],
      "-": [0, 0, -0.12],
    };
    if (e.key === " ") {
      e.preventDefault();
      if (!e.repeat) run(!playing);
    } else if (Object.hasOwn(moves, e.key)) {
      e.preventDefault();
      orbit(...moves[e.key]);
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) run(false);
  });
  canvas.addEventListener("webglcontextlost", () => {
    run(false);
    canvas.hidden = play.hidden = reset.hidden = $(".hint").hidden = true;
    poster.hidden = false;
    status.textContent = "Illustrative model";
  });
  canvas.hidden = false;
  select(tabs.find((tab) => tab.hasAttribute("aria-current")) || tabs[0]);
  poster.hidden = true;
  reset.hidden = play.hidden = $(".hint").hidden = false;
  new ResizeObserver(resize).observe(canvas);
})();
