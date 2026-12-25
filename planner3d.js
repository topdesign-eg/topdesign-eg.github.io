/* توب ديزاين — عرض 3D للمصمم (مرحلة أولى: حوائط + وحدات + كاونتر + وزرة + دوران) */
(function () {
  'use strict';
  var C = window.TDCORE, D = window.TD_UNITS;
  var SRC = 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';

  var wrap = null, cv = null, R = null, scene = null, cam = null, raf = 0, built = false, loading = false, THREE = null;
  var st = { yaw: 0.72, yaw0: 0.72, eye: 1.62, dist: 5.0, tx: 0, ty: 1.10, tz: 0, fit: 3.4, zoomed: false };
  var walls = [], hasX = false, hasZ = false;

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

  var shadowMat = null;
  function shadowMaterial() {
    if (shadowMat) return shadowMat;
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d');
    var rg = g.createRadialGradient(32, 32, 3, 32, 32, 31);
    rg.addColorStop(0, 'rgba(38,30,22,0.34)');
    rg.addColorStop(0.6, 'rgba(38,30,22,0.13)');
    rg.addColorStop(1, 'rgba(38,30,22,0)');
    g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    var tex = new THREE.CanvasTexture(c);
    shadowMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 1 });
    return shadowMat;
  }

  function mat(color) {
    return new THREE.MeshLambertMaterial({ color: new THREE.Color(color) });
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
    walls = []; hasX = false; hasZ = false;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf6ee);

    /* إضاءة مسطّحة: الجوانب والضهر ياخدوا نفس لون الوحدة تقريبًا، مش بني غامق */
    scene.add(new THREE.AmbientLight(0xffffff, 0.62));
    scene.add(new THREE.HemisphereLight(0xfff6e8, 0xd8cbb6, 0.34));
    var dl = new THREE.DirectionalLight(0xfff1dc, 0.26); dl.position.set(4, 8, 6); scene.add(dl);

    var g = geom(S);
    var maxX = 60, maxY = 60;
    g.forEach(function (w) { maxX = Math.max(maxX, w.x1, w.x2); maxY = Math.max(maxY, w.y1, w.y2); });

    /* أرضية بحجم الغرفة */
    var fw = (maxX + WALL_T) * CM, fd = (maxY + WALL_T) * CM;
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(fw, fd),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#faf6ee') }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set((maxX / 2) * CM, 0.001, (maxY / 2) * CM);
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
        if (w.nx) hasX = true;
        if (w.ny) hasZ = true;
        walls.push({ mesh: m, nx: w.nx, ny: w.ny, px: cx * CM, pz: cy * CM, isl: w.i < 0 });
      });
    });

    /* وزرة عند قاعدة الحوائط */
    g.forEach(function (w) {
      var ang = Math.atan2((w.y2 - w.y1) / (w.len || 1), (w.x2 - w.x1) / (w.len || 1));
      var sk = boxMesh(w.len * CM, 0.06, 0.015, '#eadfca');
      sk.position.set(((w.x1 + w.x2) / 2) * CM + w.nx * 0.0075, 0.03, ((w.y1 + w.y2) / 2) * CM + w.ny * 0.0075);
      sk.rotation.y = -ang;
      scene.add(sk);
    });

    /* الوحدات */
    S.units.forEach(function (u) {
      var w = g.filter(function (q) { return q.i === u.wall; })[0]; if (!w) return;
      var dx = (w.x2 - w.x1) / (w.len || 1), dy = (w.y2 - w.y1) / (w.len || 1);
      var ang = Math.atan2(dy, dx);
      var d = depthOf(u) * CM, h = heightOf(u) * CM, ww = Math.max(u.w * CM - 0.012, 0.05);  /* فاصل ١٢ مم بين الوحدات */
      var cx = w.x1 + dx * (u.x + u.w / 2), cy = w.y1 + dy * (u.x + u.w / 2);
      var px = cx * CM + w.nx * (d / 2), pz = cy * CM + w.ny * (d / 2);

      var col = u.color || C.fillFor(u) || '#c9a978';
      var TOE = 0.10;
      var bodyH = Math.max(h - TOE, 0.05);
      var m = boxMesh(ww, bodyH, d, col);
      m.position.set(px, TOE + bodyH / 2, pz);
      m.rotation.y = -ang;
      scene.add(m);
      /* ظل ناعم تحت الوحدة عشان تبان قاعدين على الأرض */
      var shGeo = new THREE.PlaneGeometry(ww + 0.30, d + 0.45);
      shGeo.rotateX(-Math.PI / 2);
      var sh = new THREE.Mesh(shGeo, shadowMaterial());
      sh.position.set(px + w.nx * 0.10, 0.004, pz + w.ny * 0.10);
      sh.rotation.y = -ang;
      sh.renderOrder = 1;
      scene.add(sh);

      /* وزرة الوحدة: قاعدة غاطسة ١٠ سم */
      var toe = boxMesh(Math.max(ww - 0.02, 0.02), TOE, Math.max(d - 0.06, 0.02), '#5b4d3f');
      toe.position.set(px - w.nx * 0.03, TOE / 2, pz - w.ny * 0.03);
      toe.rotation.y = -ang;
      scene.add(toe);

      /* وش الوحدة: فواصل الضلف/الأدراج + مقابض */
      var fx = w.nx, fz = w.ny;                       /* اتجاه العمق (للأمام) */
      var ax = dx, az = dy;                           /* اتجاه العرض على الحائط */
      function front(offAlong, y, sw, sh, sd, color) {
        var b = boxMesh(sw, sh, sd, color);
        var ox = px + fx * (d / 2 + sd / 2 + 0.006) + ax * offAlong;
        var oz = pz + fz * (d / 2 + sd / 2 + 0.006) + az * offAlong;
        b.position.set(ox, y, oz);
        b.rotation.y = -ang;
        scene.add(b);
      }
      var LINE = '#43362a', HANDLE = '#6b5a44';
      if (u.type === 'drawers' || (u.drawers && u.type !== 'door')) {
        var nd = Math.max(2, u.drawers || 3);
        for (var i = 1; i < nd; i++) front(0, (h / nd) * i, ww * 0.94, 0.010, 0.008, LINE);
        for (var k = 0; k < nd; k++) front(0, (h / nd) * (k + 0.82), Math.min(ww * 0.55, 0.18), 0.020, 0.022, HANDLE);
      } else {
        var ndoor = Math.max(1, u.doors || 1);
        for (var j = 1; j < ndoor; j++) front(((j / ndoor) - 0.5) * ww, h / 2, 0.010, h * 0.94, 0.008, LINE);
        for (var q = 0; q < ndoor; q++) {
          var off = ((q + 0.5) / ndoor - 0.5) * ww;
          front(off, h - 0.08, Math.min(ww / ndoor * 0.5, 0.16), 0.020, 0.024, HANDLE);
        }
      }

      /* كاونتر ٣.٥ سم ببروز ٢ سم من قدام */
      if (h <= 0.96) {
        var ct = 0.035, over = 0.02;
        var top = boxMesh(ww, ct, d + over, '#efe7d6');
        top.position.set(px + w.nx * (over / 2), h + ct / 2, pz + w.ny * (over / 2));
        top.rotation.y = -ang;
        scene.add(top);
      }
    });

    /* مركز النظر = منتصف الوحدات */
    var ux0 = 1e9, ux1 = -1e9, uz0 = 1e9, uz1 = -1e9;
    S.units.forEach(function (u) {
      var w = g.filter(function (q) { return q.i === u.wall; })[0]; if (!w) return;
      var dx = (w.x2 - w.x1) / (w.len || 1), dy = (w.y2 - w.y1) / (w.len || 1);
      [u.x, u.x + u.w].forEach(function (t) {
        var X = (w.x1 + dx * t) * CM, Z = (w.y1 + dy * t) * CM;
        ux0 = Math.min(ux0, X); ux1 = Math.max(ux1, X); uz0 = Math.min(uz0, Z); uz1 = Math.max(uz1, Z);
      });
    });
    if (ux1 > ux0) { st.tx = (ux0 + ux1) / 2; st.tz = (uz0 + uz1) / 2; st.fit = Math.max(ux1 - ux0, uz1 - uz0); }
    else { st.tx = (maxX / 2) * CM; st.tz = (maxY / 2) * CM; st.fit = Math.max(maxX, maxY) * CM; }
    built = true;
    st.yaw0 = st.yaw; fitDist();
    /* هوك اختبار: ?yaw=2.5&eye=1.5 يثبّت زاوية الكاميرا (بيمرّ على نفس قيود السحب) */
    try {
      var q = new URLSearchParams(location.search);
      if (q.get('yaw')) st.yaw = parseFloat(q.get('yaw')) || st.yaw;
      if (q.get('eye')) st.eye = parseFloat(q.get('eye')) || st.eye;
    } catch (e) {}
  }

  function fitDist() {
    if (!cam) return;
    var vf = cam.fov * Math.PI / 180;
    var half = Math.max(st.fit, 1.2) / 2;
    var dH = half / Math.tan(vf / 2);
    var dW = half / (Math.tan(vf / 2) * Math.max(cam.aspect, 0.35));
    st.dist = Math.min(16, Math.max(2.6, Math.max(dH, dW) * 0.95));
    st.zoomed = false;
  }
  function resize() {
    if (!R || !cv) return;
    var w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
    R.setSize(w, h, false);
    if (cam) { cam.aspect = w / h; cam.updateProjectionMatrix(); if (!st.zoomed) fitDist(); }
  }

  /* الكاميرا عمرها ما تعدّي مستوى حيطة: لو الزاوية طلّعتها ورا حيطة، نرجّعها لأقرب زاوية مسموحة */
  function camOK(yaw, d) {
    var cx = st.tx + d * Math.sin(yaw), cz = st.tz + d * Math.cos(yaw);
    for (var i = 0; i < walls.length; i++) {
      var w = walls[i];
      if (w.isl) continue;
      if ((cx - w.px) * w.nx + (cz - w.pz) * w.ny < 1.2) return false;
    }
    return true;
  }
  function safeYaw(yaw) {
    if (camOK(yaw, st.dist)) return yaw;
    if (!camOK(st.yaw0, st.dist)) return st.yaw0;
    var lo = st.yaw0, hi = yaw;
    for (var i = 0; i < 16; i++) {
      var mid = (lo + hi) / 2;
      if (camOK(mid, st.dist)) lo = mid; else hi = mid;
    }
    return lo;
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!R || !scene || !cam) return;
    var d = st.dist, yaw = safeYaw(st.yaw);
    var cx = st.tx + d * Math.sin(yaw);
    var cz = st.tz + d * Math.cos(yaw);
    cam.position.set(cx, st.eye, cz);
    cam.lookAt(st.tx, st.ty, st.tz);
    for (var i = 0; i < walls.length; i++) {
      var w = walls[i];
      var side = (cam.position.x - w.px) * w.nx + (cam.position.z - w.pz) * w.ny;
      w.mesh.visible = side > -0.15;
    }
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
      /* الدوران محدود حوالين زاوية البداية + الكاميرا محجوزة قدّام الحوائط */
      var lim = 1.0;
      st.yaw = Math.min(st.yaw0 + lim, Math.max(st.yaw0 - lim, st.yaw));
      st.eye = Math.min(2.05, Math.max(1.15, st.eye + dy * 0.004));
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
        R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        cam = new THREE.PerspectiveCamera(52, 1, 0.1, 60);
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
