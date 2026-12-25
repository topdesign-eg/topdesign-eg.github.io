/* توب ديزاين — عرض 3D للمصمم (مرحلة أولى: حوائط + وحدات + كاونتر + وزرة + دوران) */
(function () {
  'use strict';
  var C = window.TDCORE, D = window.TD_UNITS;
  var SRC = 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';

  var wrap = null, cv = null, R = null, scene = null, cam = null, raf = 0, built = false, loading = false, THREE = null;
  var st = { yaw: 0.85, pitch: 1.0, dist: 6.2, tx: 0, ty: 1.0, tz: 0, fit: 6.2, zoomed: false };

  function loadThree(cb) {
    if (window.THREE) { THREE = window.THREE; return cb(); }
    if (loading) { setTimeout(function () { loadThree(cb); }, 120); return; }
    loading = true;
    var s = document.createElement('script');
    s.src = SRC;
    s.onload = function () { THREE = window.THREE; loading = false; cb(); };
    s.onerror = function () { loading = false; cb(new Error('three load failed')); };
    document.head.appendChild(s);
  }

  /* ---------- هندسة المسقط (نفس منطق المصمم) ---------- */
  function geom(S) {
    var g = [], L = S.walls;
    function push(i, x1, y1, x2, y2, nx, ny) {
      g.push({ i: i, x1: x1, y1: y1, x2: x2, y2: y2, nx: nx, ny: ny, len: Math.hypot(x2 - x1, y2 - y1) });
    }
    if (S.shape === 'straight' || L.length === 1) push(0, 0, 0, L[0].len, 0, 0, 1);
    else if (S.shape === 'L') { push(0, 0, 0, L[0].len, 0, 0, 1); push(1, 0, 0, 0, L[1].len, 1, 0); }
    else {
      push(0, 0, 0, L[0].len, 0, 0, 1); push(1, 0, 0, 0, L[1].len, 1, 0);
      push(2, 0, L[1].len, L[0].len, L[1].len, 0, -1);
    }
    if (S.island) { var y = (L[1] ? L[1].len : 0) + 130; push(-1, 40, y, 40 + S.island.len, y, 0, 1); }
    return g;
  }
  function wallOf(S, i) { return i < 0 ? S.island : S.walls[i]; }
  function depthOf(u) { var r = C.item(u.itemId); var d = r ? (r.c.d || 60) : 60; return u.d || d; }
  function heightOf(u) { var r = C.item(u.itemId); return r ? (r.c.h || 90) : 90; }

  var CM = 0.01;                       /* سم → متر */
  var WALL_H = 300, WALL_T = 12;

  function mat(color, rough) {
    return new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: rough == null ? 0.82 : rough, metalness: 0.02 });
  }
  function boxMesh(w, h, d, color, rough) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 0.002), Math.max(h, 0.002), Math.max(d, 0.002)), mat(color, rough));
    return m;
  }

  function build() {
    var S = C.S; if (!S || !THREE) return;
    if (scene) {
      scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); });
      scene = null;
    }
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf6ee);

    scene.add(new THREE.HemisphereLight(0xfff6e8, 0x8d7d66, 0.75));
    var dl = new THREE.DirectionalLight(0xfff1dc, 0.85); dl.position.set(4, 8, 6); scene.add(dl);
    var dl2 = new THREE.DirectionalLight(0xdfe8ff, 0.28); dl2.position.set(-5, 4, -4); scene.add(dl2);

    var g = geom(S);
    var maxX = 60, maxY = 60;
    g.forEach(function (w) { maxX = Math.max(maxX, w.x1, w.x2); maxY = Math.max(maxY, w.y1, w.y2); });

    /* أرضية */
    var fw = (maxX + 200) * CM, fd = (maxY + 200) * CM;
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(fw, fd), mat('#efe6d4', 0.96));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set((maxX / 2) * CM, 0, (maxY / 2) * CM);
    scene.add(floor);

    /* الحوائط مع فتحاتها */
    g.forEach(function (w) {
      var wl = wallOf(S, w.i);
      var dx = (w.x2 - w.x1) / (w.len || 1), dy = (w.y2 - w.y1) / (w.len || 1);
      var ang = Math.atan2(dy, dx);
      var segs = [], opens = (wl && wl.open ? wl.open.slice() : []).sort(function (a, b) { return a.at - b.at; });
      var cursor = 0;
      opens.forEach(function (o) {
        if (o.at > cursor) segs.push([cursor, o.at, 0, WALL_H]);
        if (o.type === 'door') { segs.push([o.at, o.at + o.w, 210, WALL_H]); }
        else { segs.push([o.at, o.at + o.w, 0, 90]); segs.push([o.at, o.at + o.w, 220, WALL_H]); }
        cursor = Math.max(cursor, o.at + o.w);
      });
      if (cursor < w.len) segs.push([cursor, w.len, 0, WALL_H]);

      segs.forEach(function (s) {
        var a = s[0], b = s[1], y0 = s[2], y1 = s[3];
        var L = (b - a) * CM, H = (y1 - y0) * CM;
        if (L <= 0 || H <= 0) return;
        var m = boxMesh(L, H, WALL_T * CM, '#f6ecd9', 0.94);
        var cx = w.x1 + dx * ((a + b) / 2), cy = w.y1 + dy * ((a + b) / 2);
        m.position.set(cx * CM - w.nx * (WALL_T / 2) * CM, (y0 + (y1 - y0) / 2) * CM, cy * CM - w.ny * (WALL_T / 2) * CM);
        m.rotation.y = -ang;
        scene.add(m);
      });
    });

    /* الوحدات */
    S.units.forEach(function (u) {
      var w = g.filter(function (q) { return q.i === u.wall; })[0]; if (!w) return;
      var dx = (w.x2 - w.x1) / (w.len || 1), dy = (w.y2 - w.y1) / (w.len || 1);
      var ang = Math.atan2(dy, dx);
      var d = depthOf(u) * CM, h = heightOf(u) * CM, ww = u.w * CM;
      var cx = w.x1 + dx * (u.x + u.w / 2), cy = w.y1 + dy * (u.x + u.w / 2);
      var px = cx * CM + w.nx * (d / 2), pz = cy * CM + w.ny * (d / 2);

      var m = boxMesh(ww, h, d, u.color || '#c9a978', 0.72);
      m.position.set(px, h / 2, pz);
      m.rotation.y = -ang;
      scene.add(m);

      /* كاونتر + وزرة للوحدات السفلية */
      if (h <= 0.96) {
        var top = boxMesh(ww + 0.004, 0.04, d + 0.02, '#efe7d6', 0.55);
        top.position.set(px, h + 0.02, pz);
        top.rotation.y = -ang;
        scene.add(top);
        var pl = boxMesh(ww - 0.02, 0.10, d - 0.05, '#6b5f52', 0.9);
        pl.position.set(px + w.nx * 0.025, 0.05, pz + w.ny * 0.025);
        pl.rotation.y = -ang;
        scene.add(pl);
      }
    });

    st.tx = (maxX / 2) * CM; st.tz = (maxY / 2) * CM;
    st.fit = Math.max(maxX, maxY) * CM * 0.62;
    built = true;
    fitDist();
  }

  function fitDist() {
    if (!cam) return;
    var vf = cam.fov * Math.PI / 180;
    var dH = Math.max(st.fit, 1.2) / Math.tan(vf / 2);
    var dW = dH / Math.max(cam.aspect, 0.35);
    st.dist = Math.min(18, Math.max(2.2, Math.max(dH, dW) * 1.18));
    st.zoomed = false;
  }
  function resize() {
    if (!R || !cv) return;
    var w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
    R.setSize(w, h, false);
    if (cam) { cam.aspect = w / h; cam.updateProjectionMatrix(); if (!st.zoomed) fitDist(); }
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!R || !scene || !cam) return;
    var p = st.pitch, yaw = st.yaw, d = st.dist;
    cam.position.set(
      st.tx + d * Math.sin(p) * Math.sin(yaw),
      st.ty + d * Math.cos(p),
      st.tz + d * Math.sin(p) * Math.cos(yaw)
    );
    cam.lookAt(st.tx, st.ty * 0.55, st.tz);
    R.render(scene, cam);
  }

  /* ---------- التحكم باللمس والماوس ---------- */
  var ptrs = {}, last = null, pinch = 0;
  function bind() {
    cv.addEventListener('pointerdown', function (e) {
      cv.setPointerCapture(e.pointerId);
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      last = { x: e.clientX, y: e.clientY };
      if (Object.keys(ptrs).length === 2) {
        var k = Object.keys(ptrs);
        pinch = Math.hypot(ptrs[k[0]].x - ptrs[k[1]].x, ptrs[k[0]].y - ptrs[k[1]].y);
      }
    });
    cv.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      var k = Object.keys(ptrs);
      if (k.length >= 2) {
        var d = Math.hypot(ptrs[k[0]].x - ptrs[k[1]].x, ptrs[k[0]].y - ptrs[k[1]].y);
        if (pinch > 0) { st.dist = Math.min(18, Math.max(1.6, st.dist * (pinch / Math.max(d, 1)))); st.zoomed = true; }
        pinch = d;
        return;
      }
      if (!last) return;
      var dx = e.clientX - last.x, dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      st.yaw -= dx * 0.008;
      st.pitch = Math.min(1.45, Math.max(0.35, st.pitch - dy * 0.006));
    });
    function up(e) { delete ptrs[e.pointerId]; if (!Object.keys(ptrs).length) { last = null; pinch = 0; } }
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', function (e) { e.preventDefault(); st.dist = Math.min(18, Math.max(1.6, st.dist + (e.deltaY > 0 ? 0.4 : -0.4))); st.zoomed = true; }, { passive: false });
  }

  function shell() {
    if (wrap) return;
    wrap = document.createElement('div');
    wrap.id = 'td3d';
    wrap.innerHTML =
      '<div class="td3d-bar"><b>عرض ٣D</b><span class="td3d-hint">اسحب للدوران · قرّب بإصبعين</span>' +
      '<button id="td3dClose" type="button" aria-label="إغلاق">×</button></div>' +
      '<canvas id="td3dCanvas"></canvas>' +
      '<div class="td3d-msg" id="td3dMsg"></div>';
    document.body.appendChild(wrap);
    cv = wrap.querySelector('#td3dCanvas');
    wrap.querySelector('#td3dClose').onclick = close;
  }

  function open() {
    if (!C.S || !C.S.units.length) { C.toast('ضيف وحدات الأول عشان تشوف التصميم ٣D'); return; }
    shell();
    wrap.classList.add('on');
    var msg = wrap.querySelector('#td3dMsg');
    msg.textContent = 'بنجهّز العرض…';
    loadThree(function (err) {
      if (err) { msg.textContent = 'مش قادر يحمّل العرض ٣D — جرّب تاني'; return; }
      msg.textContent = '';
      if (!R) {
        R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
        R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        cam = new THREE.PerspectiveCamera(45, 1, 0.05, 100);
        bind();
        window.addEventListener('resize', resize);
      }
      build(); resize();
      if (!raf) frame();
    });
  }
  function close() {
    if (wrap) wrap.classList.remove('on');
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  window.TD3D = { open: open, close: close };
})();
