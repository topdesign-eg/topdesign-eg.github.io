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

  /* ---------- الوحدات العلوية والخامات ---------- */
  var UPPER_Y = 1.45;                        /* منسوب قاعدة الوحدة العلوية عن الأرض (٦٠ سم فوق الرخام) */
  function isUpper(u) { return u.cat === 'kwall'; }

  function shade(hex, amt) {                 /* تفتيح/تغميق لون بنسبة */
    var c = new THREE.Color(hex);
    var r = Math.min(1, Math.max(0, c.r + amt)), g = Math.min(1, Math.max(0, c.g + amt)), b = Math.min(1, Math.max(0, c.b + amt));
    return '#' + [r, g, b].map(function (v) { return ('0' + Math.round(v * 255).toString(16)).slice(-2); }).join('');
  }
  var winTex = null;
  function windowMat() {
    if (!winTex) {
      var c = document.createElement('canvas'); c.width = 8; c.height = 128;
      var g = c.getContext('2d');
      var lg = g.createLinearGradient(0, 0, 0, 128);
      lg.addColorStop(0, '#9fc6e4'); lg.addColorStop(0.42, '#c8dcea');
      lg.addColorStop(0.70, '#eaf0e6'); lg.addColorStop(1, '#f7f1de');
      g.fillStyle = lg; g.fillRect(0, 0, 8, 128);
      winTex = new THREE.CanvasTexture(c);
    }
    return new THREE.MeshBasicMaterial({ map: winTex, side: THREE.DoubleSide });
  }
  function glassMat() {
    return new THREE.MeshLambertMaterial({ color: new THREE.Color('#a9d8cf'), transparent: true, opacity: 0.55 });
  }

  var marbleTex = null, mseed = 20261226;
  function rnd() { mseed = (mseed * 1103515245 + 12345) & 0x7fffffff; return mseed / 0x7fffffff; }
  function marbleTexture() {
    if (marbleTex) return marbleTex;
    var c = document.createElement('canvas'); c.width = 512; c.height = 512;
    var g = c.getContext('2d');
    g.fillStyle = '#eae7e1'; g.fillRect(0, 0, 512, 512);
    /* سحابات خفيفة جدًا — من غيرها الرخام بيبقى لطشات */
    for (var i = 0; i < 5; i++) {
      var x = rnd() * 512, y = rnd() * 512, r = 90 + rnd() * 150;
      var rg = g.createRadialGradient(x, y, 4, x, y, r);
      rg.addColorStop(0, 'rgba(170,168,161,0.16)');
      rg.addColorStop(1, 'rgba(170,168,161,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
    }
    /* عروق ماشية في اتجاه واحد (طول البلاطة) زي الرخام الطبيعي */
    function vein(y0, lw, alpha) {
      var x = -140 + rnd() * 120, y = y0, dir = 0.08 + rnd() * 0.62;   /* ميل العرق متغيّر */
      g.beginPath(); g.moveTo(x, y);
      while (x < 540) {
        var step = 40 + rnd() * 60;
        var nx2 = x + step, ny2 = y + step * dir + (rnd() - 0.5) * 46;
        g.quadraticCurveTo(x + step * 0.5, y + step * dir * 0.5 + (rnd() - 0.5) * 26, nx2, ny2);
        x = nx2; y = ny2;
      }
      g.strokeStyle = 'rgba(96,98,96,' + alpha.toFixed(3) + ')';
      g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
    }
    for (var v = 0; v < 4; v++) vein(-60 + rnd() * 620, 11 + rnd() * 15, 0.50 + rnd() * 0.20);
    for (var v2 = 0; v2 < 7; v2++) vein(-60 + rnd() * 620, 3 + rnd() * 4, 0.30 + rnd() * 0.20);
    marbleTex = new THREE.CanvasTexture(c);
    marbleTex.wrapS = marbleTex.wrapT = THREE.RepeatWrapping;
    return marbleTex;
  }
  function marbleMat(w, d) {
    var t = marbleTexture().clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(Math.max(0.6, w / 1.6), Math.max(0.6, d / 1.6));
    return new THREE.MeshLambertMaterial({ map: t, color: new THREE.Color('#f0ece5') });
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

      /* فتحة الشباك: إطار خشب بارز + قايمة في النص + عتب + حلّة + قزازة غاطسة */
      (wl && wl.open ? wl.open : []).forEach(function (o) {
        if (o.type === 'door') return;
        var a = o.at, b = o.at + o.w, yb = 90, yt = 220;
        var Lw = (b - a) * CM, Hw = (yt - yb) * CM;
        var mx = (w.x1 + dx * ((a + b) / 2)) * CM, mz = (w.y1 + dy * ((a + b) / 2)) * CM;
        var ux = w.nx, uz = w.ny;                      /* ناحية جوه المطبخ */
        var wt = (WALL_T / 2) * CM;                    /* نص سمك الحيطة */
        var cy = (yb + yt) / 2 * CM;
        /* القزازة غاطسة ٣ سم ناحية بره، فالإطار بيبان له عمق */
        var pane = new THREE.Mesh(new THREE.PlaneGeometry(Lw, Hw), windowMat());
        pane.position.set(mx - ux * 0.03, cy, mz - uz * 0.03);
        pane.rotation.y = -ang;
        scene.add(pane);
        /* الإطار: ٦ سم عرض و٧ سم عمق، بارز ١.٥ سم عن وش الحيطة بلون خشب أغمق من الحيطة */
        var FR = 0.06, FD = 0.07, FC = '#b9a98c';
        var fc = wt + 0.015 - FD / 2;
        function bar(bw, bh, offA, yC, colr) {
          var bb = boxMesh(bw, bh, FD, colr || FC);
          bb.position.set(mx + ux * fc + dx * offA, yC, mz + uz * fc + dy * offA);
          bb.rotation.y = -ang; scene.add(bb);
        }
        bar(Lw, FR, 0, yb * CM + Hw / 2 - FR / 2);
        bar(Lw, FR, 0, yb * CM + FR / 2);
        bar(FR, Hw, -(Lw / 2 - FR / 2), cy);
        bar(FR, Hw, (Lw / 2 - FR / 2), cy);
        bar(FR * 0.85, Hw - 2 * FR, 0, cy);                       /* قايمة في النص */
        bar(Lw - 2 * FR, FR * 0.62, 0, cy + Hw * 0.10);           /* عتب أفقي */
        /* الحلّة: ٤ سم سمك، بارزة ٦ سم جوه المطبخ */
        var sill = boxMesh(Lw + 0.10, 0.04, 0.12, '#d6c9b2');
        sill.position.set(mx + ux * wt, yb * CM - 0.02, mz + uz * wt);
        sill.rotation.y = -ang; scene.add(sill);
      });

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

    /* الوحدات — الدولاب العلوي مايتركبش فوق شباك */
    var skipUp = 0;
    S.units.forEach(function (u) {
      var w = g.filter(function (q) { return q.i === u.wall; })[0]; if (!w) return;
      var mStart = scene.children.length;                   /* عشان نوسم كل ميش بالوحدة بتاعته (قياس الكادر) */
      var dx = (w.x2 - w.x1) / (w.len || 1), dy = (w.y2 - w.y1) / (w.len || 1);
      var ang = Math.atan2(dy, dx);
      var up = isUpper(u);                                   /* وحدة علوية: معلّقة على الحيطة */
      if (up) {
        var wlU = wallOf(S, u.wall);
        var overWin = (wlU && wlU.open ? wlU.open : []).some(function (o) {
          return o.type !== 'door' && u.x < o.at + o.w - 0.5 && o.at < u.x + u.w - 0.5;
        });
        if (overWin) { skipUp++; return; }                   /* مستحيل في مطبخ حقيقي — بنشيلها من العرض */
      }
      var d = depthOf(u) * CM, h = heightOf(u) * CM, ww = Math.max(u.w * CM - 0.012, 0.05);  /* فاصل ١٢ مم بين الوحدات */
      var cx = w.x1 + dx * (u.x + u.w / 2), cy = w.y1 + dy * (u.x + u.w / 2);
      var px = cx * CM + w.nx * (d / 2), pz = cy * CM + w.ny * (d / 2);

      var col = u.color || C.fillFor(u) || '#c9a978';
      var TOE = up ? 0 : 0.10;
      var base = up ? UPPER_Y : 0;
      var bodyH = Math.max(h - TOE, 0.05);

      var fx = w.nx, fz = w.ny;                       /* اتجاه العمق (للأمام) */
      var ax = dx, az = dy;                           /* اتجاه العرض على الحائط */
      var openUnit = (u.type === 'open' || u.type === 'shelf' || u.type === 'shoe');
      var midY = base + TOE + bodyH / 2;

      if (openUnit) {
        /* وحدة مفتوحة: جسم من ألواح (جنبين + علوي + سفلي + ضهر) مش صندوق مصمت،
           والأرفف جوه الجسم بين الجنبين — عشان تبان من الفتحة الأمامية */
        var SP = 0.018;
        function board(bw, bh, bd, offA, yAbs, dep) {
          var b2 = boxMesh(bw, bh, bd, col);
          var ox2 = px + fx * (dep - d / 2) + ax * offA, oz2 = pz + fz * (dep - d / 2) + az * offA;
          b2.position.set(ox2, yAbs, oz2); b2.rotation.y = -ang; scene.add(b2);
        }
        board(SP, bodyH, d, -(ww / 2 - SP / 2), midY, d / 2);      /* جنب شمال */
        board(SP, bodyH, d, (ww / 2 - SP / 2), midY, d / 2);       /* جنب يمين */
        board(ww - 2 * SP, SP, d, 0, base + TOE + bodyH - SP / 2, d / 2);   /* علوي */
        board(ww - 2 * SP, SP, d, 0, base + TOE + SP / 2, d / 2);           /* سفلي */
        board(ww - 2 * SP, bodyH - 2 * SP, 0.014, 0, midY, 0.007);          /* ضهر */
      } else {
        var m = boxMesh(ww, bodyH, d, col);
        m.position.set(px, midY, pz);
        m.rotation.y = -ang;
        scene.add(m);
      }
      /* place: صندوق على وش الوحدة. offAlong = إزاحة على طول الحيطة، yAbs = ارتفاع مطلق، out = بروز عن جسم الوحدة */
      function place(bw, bh, bd, offAlong, yAbs, out, color, material) {
        var geo = new THREE.BoxGeometry(Math.max(bw, 0.002), Math.max(bh, 0.002), Math.max(bd, 0.002));
        var b = new THREE.Mesh(geo, material || mat(color));
        var ox = px + fx * (d / 2 + out + bd / 2) + ax * offAlong;
        var oz = pz + fz * (d / 2 + out + bd / 2) + az * offAlong;
        b.position.set(ox, yAbs, oz);
        b.rotation.y = -ang;
        scene.add(b);
        return b;
      }

      if (!up) {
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
      }

      /* وش الوحدة: ضلف/أدراج حقيقية بفاصل ٤ مم، لوح غامق ورا الفواصل، ومقابض */
      var GAP = 0.004, PT = 0.016, LINE = '#3b3128';
      var fb0 = base + TOE, fb1 = base + h, fH = Math.max(fb1 - fb0, 0.05), fMid = (fb0 + fb1) / 2;
      var isOpen = (u.type === 'open' || u.type === 'shelf' || u.type === 'shoe' || u.type === 'filler');
      var isDrawers = (u.type === 'drawers' || u.type === 'vanity');
      var HANDLE = '#b9ac95';

      if (!isOpen) {
        /* اللوح الغامق: الفواصل بين الضلف تتقري كخط غامق */
        place(ww - 0.004, fH - 0.004, 0.004, 0, fMid, 0.003, LINE);
      } else {
        /* وحدة مفتوحة: أرفف داخلية بلون أغمق شوية */
        var nsh = Math.max(1, u.shelves || 2);
        for (var s1 = 1; s1 <= nsh; s1++) {
          place(ww - 2 * 0.018 - 0.004, 0.018, d - 0.05, 0, fb0 + (fH / (nsh + 1)) * s1, -(0.025 + (d - 0.05)), shade(col, -0.12));
        }
      }

      if (isDrawers) {
        var nd = Math.max(2, u.drawers || 3);
        var dh = (fH - 2 * GAP - (nd - 1) * GAP) / nd;
        for (var k = 0; k < nd; k++) {
          var dy2 = fb0 + GAP + dh / 2 + k * (dh + GAP);
          place(ww - 2 * GAP, dh, PT, 0, dy2, 0.003 + 0.004, col);
          if (u.handle === 'none') place(ww - 2 * GAP - 0.02, 0.012, 0.008, 0, dy2 + dh / 2 - 0.028, 0.003 + 0.004 + PT, LINE);
          else place(Math.min(ww * 0.5, 0.24), 0.014, 0.014, 0, dy2 + dh * 0.16, 0.003 + 0.004 + PT, HANDLE);
        }
      } else if (!isOpen) {
        var ndoor = Math.max(1, u.doors || 1);
        var pw = (ww - 2 * GAP - (ndoor - 1) * GAP) / ndoor;
        var ph = fH - 2 * GAP;
        for (var q = 0; q < ndoor; q++) {
          var off = -ww / 2 + GAP + pw / 2 + q * (pw + GAP);
          if (u.glass) {
            /* ضلفة زجاج: قزازة + إطار ٤.٥ سم حواليها */
            place(pw - 0.02, ph - 0.02, 0.006, off, fMid, 0.007, null, glassMat());
            var FR = 0.045;
            place(pw, FR, PT, off, fb0 + GAP + FR / 2, 0.007, col);
            place(pw, FR, PT, off, fb1 - GAP - FR / 2, 0.007, col);
            place(FR, ph, PT, off - pw / 2 + FR / 2, fMid, 0.007, col);
            place(FR, ph, PT, off + pw / 2 - FR / 2, fMid, 0.007, col);
          } else {
            place(pw, ph, PT, off, fMid, 0.007, col);
          }
          if (u.handle === 'none') {
            place(pw - 0.02, 0.012, 0.008, off, fb1 - GAP - 0.03, 0.007 + PT, LINE);
          } else {
            var hx = (q % 2 === 0) ? off + pw / 2 - 0.035 : off - pw / 2 + 0.035;
            place(0.014, Math.min(0.16, ph * 0.5), 0.016, hx, fMid, 0.007 + PT, HANDLE);
          }
        }
      }

      for (var ci = mStart; ci < scene.children.length; ci++) scene.children[ci].userData.uid = u.uid;
    });

    /* كاونتر رخام واحد متصل لكل حيطة (٣.٥ سم ببروز ٢ سم) + رقبة ٤ سم على الحيطة */
    var CT = 0.035, OVER = 0.02;
    g.forEach(function (w) {
      var us = S.units.filter(function (u) {
        return u.wall === w.i && !isUpper(u) && heightOf(u) * CM <= 0.96;
      }).sort(function (a, b) { return a.x - b.x; });
      if (!us.length) return;
      var dx = (w.x2 - w.x1) / (w.len || 1), dy = (w.y2 - w.y1) / (w.len || 1);
      var ang = Math.atan2(dy, dx), runs = [], cur = null;
      us.forEach(function (u) {
        var d = depthOf(u) * CM, h = heightOf(u) * CM;
        if (cur && Math.abs(u.x - cur.x1) <= 2 && Math.abs(h - cur.h) < 0.02) { cur.x1 = u.x + u.w; cur.d = Math.max(cur.d, d); }
        else { cur = { x0: u.x, x1: u.x + u.w, d: d, h: h }; runs.push(cur); }
      });
      runs.forEach(function (r) {
        var L = Math.max((r.x1 - r.x0) * CM, 0.05);
        var cx = w.x1 + dx * ((r.x0 + r.x1) / 2), cy = w.y1 + dy * ((r.x0 + r.x1) / 2);
        var px = cx * CM + w.nx * (r.d / 2), pz = cy * CM + w.ny * (r.d / 2);
        var top = new THREE.Mesh(new THREE.BoxGeometry(L, CT, r.d + OVER), marbleMat(L, r.d + OVER));
        top.position.set(px + w.nx * (OVER / 2), r.h + CT / 2, pz + w.ny * (OVER / 2));
        top.rotation.y = -ang; top.userData.uid = 'ctr'; scene.add(top);
        var neck = new THREE.Mesh(new THREE.BoxGeometry(L, 0.04, 0.012), marbleMat(L, 0.012));
        neck.position.set(px - w.nx * (r.d / 2 - 0.006), r.h + CT + 0.02, pz - w.ny * (r.d / 2 - 0.006));
        neck.rotation.y = -ang; neck.userData.uid = 'ctr'; scene.add(neck);
      });
    });

    var noteEl = wrap && wrap.querySelector('#td3dNote');
    if (noteEl) {
      if (skipUp) { noteEl.textContent = 'وحدة علوية فوق الشباك مش ظاهرة في العرض — حرّكها في المسقط'; noteEl.classList.add('on'); }
      else { noteEl.textContent = ''; noteEl.classList.remove('on'); }
    }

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
    scene.updateMatrixWorld(true);
    uPts = null;
    bbox = unitBounds();
    if (!bbox && ux1 > ux0) bbox = { x0: ux0, x1: ux1, y0: 0, y1: 2.4, z0: uz0, z1: uz1 };
    if (!bbox) bbox = { x0: 0, x1: (maxX || 300) * CM, y0: 0, y1: 2.4, z0: 0, z1: (maxY || 300) * CM };
    built = true;
    st.yaw0 = st.yaw; fitDist();
    /* هوك اختبار: ?yaw=2.5&eye=1.5 يثبّت زاوية الكاميرا (بيمرّ على نفس قيود السحب) */
    try {
      var q = new URLSearchParams(location.search);
      if (q.get('yaw')) { st.yaw = parseFloat(q.get('yaw')) || st.yaw; st.yaw0 = st.yaw; }
      if (q.get('eye')) st.eye = parseFloat(q.get('eye')) || st.eye;
      if (q.get('yaw') || q.get('eye')) fitDist();
    } catch (e) {}
  }

  var bbox = null, uPts = null;
  /* الصندوق المحيط بالوحدات (مش الحيطة) — بيتحدد من الميشات الموسومة ب uid */
  function unitBounds() {
    if (!scene) return null;
    var box = new THREE.Box3(), tmp = new THREE.Box3(), found = false;
    scene.traverse(function (o) {
      if (!o.isMesh || !o.geometry || !o.userData || o.userData.uid === undefined) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
      if (!found) { box.copy(tmp); found = true; } else box.union(tmp);
    });
    if (!found) return null;
    return { x0: box.min.x, x1: box.max.x, y0: box.min.y, y1: box.max.y, z0: box.min.z, z1: box.max.z };
  }
  /* كل أركان كل ميش في الوحدات (نقاط عالمية) — دي اللي بنظبّط الكادر عليها بالحرف */
  function unitPoints() {
    var pts = [];
    scene.updateMatrixWorld(true);
    scene.traverse(function (o) {
      if (!o.isMesh || !o.geometry || !o.userData || o.userData.uid === undefined) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      var bb = o.geometry.boundingBox;
      for (var i = 0; i < 8; i++) {
        pts.push(new THREE.Vector3(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(o.matrixWorld));
      }
    });
    return pts;
  }
  /* حدود الوحدات على الشاشة (NDC) عند مسافة معيّنة */
  function projBounds(d) {
    var cx = st.tx + d * Math.sin(st.yaw0), cz = st.tz + d * Math.cos(st.yaw0);
    cam.position.set(cx, st.eye, cz);
    cam.lookAt(st.tx, st.ty, st.tz);
    cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, v = new THREE.Vector3();
    for (var i = 0; i < uPts.length; i++) {
      v.copy(uPts[i]).project(cam);
      if (!isFinite(v.x) || !isFinite(v.y) || v.z > 1) return null;
      if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x;
      if (v.y < y0) y0 = v.y; if (v.y > y1) y1 = v.y;
    }
    return { x0: x0, x1: x1, y0: y0, y1: y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
  }
  /* الكادر: كل وحدة كاملة جوه الصورة، الوحدات في نص الكادر، وأكبر حجم ممكن */
  function fitDist() {
    if (!cam || !bbox) return;
    if (!uPts) uPts = unitPoints();
    if (!uPts || !uPts.length) return;
    st.tx = (bbox.x0 + bbox.x1) / 2;
    st.tz = (bbox.z0 + bbox.z1) / 2;
    st.ty = (bbox.y0 + bbox.y1) / 2;
    var d = Math.max(2.2, Math.hypot(bbox.x1 - bbox.x0, bbox.z1 - bbox.z0) * 0.9);
    for (var round = 0; round < 4; round++) {
      for (var it = 0; it < 10; it++) {
        var b = projBounds(d);
        if (!b) { d = Math.min(16, d * 1.2); continue; }
        var k = Math.max(b.w, b.h) / (2 * 0.95);        /* ٥٪ فراغ حوالين الوحدات */
        var nd = Math.min(16, Math.max(1.8, d * k));
        if (Math.abs(nd - d) < 0.003) { d = nd; break; }
        d = nd;
      }
      var b2 = projBounds(d);
      if (!b2) break;
      /* نوسّط الوحدات: نحرّك نقطة النظر عكس إزاحة المركز على الشاشة */
      var halfH = d * Math.tan(cam.fov * Math.PI / 360), halfW = halfH * cam.aspect;
      var rx = Math.cos(st.yaw0), rz = -Math.sin(st.yaw0);
      st.tx += rx * (b2.cx * halfW);
      st.tz += rz * (b2.cx * halfW);
      st.ty += b2.cy * halfH;
      if (Math.abs(b2.cx) < 0.008 && Math.abs(b2.cy) < 0.008) break;
    }
    st.dist = d; st.zoomed = false;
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
      '<div class="td3d-note" id="td3dNote"></div>' +
      '<canvas id="td3dCanvas"></canvas>' +
      '<div class="td3d-cap"><b>التصميم كامل في الكادر</b>اسحب بإصبعك للدوران · قرّب بإصبعين للتفاصيل</div>' +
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
      /* هوك قياس: ?m=1 بيكتب حدود كل وحدة مقابل الكانفس في عنوان الصفحة */
      try {
        if (new URLSearchParams(location.search).get('m')) setTimeout(function () {
          try { document.title = 'M:' + JSON.stringify(measure()); } catch (e) { document.title = 'M:err'; }
        }, 900);
      } catch (e) {}
    });
  }
  function close() {
    if (wrap) wrap.classList.remove('on');
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  /* قياس الكادر بالكود: حدود كل وحدة على الشاشة مقابل حدود الكانفس */
  function measure() {
    if (!cv || !cam || !scene) return null;
    scene.updateMatrixWorld(true);
    cam.updateProjectionMatrix();
    var W = cv.clientWidth, H = cv.clientHeight, per = {}, v = new THREE.Vector3(), bx = new THREE.Box3();
    scene.traverse(function (o) {
      if (!o.isMesh || !o.geometry || !o.userData || o.userData.uid === undefined) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      bx.copy(o.geometry.boundingBox);
      var l = 1e9, r = -1e9, t = 1e9, b = -1e9;
      for (var i = 0; i < 8; i++) {
        v.set(i & 1 ? bx.max.x : bx.min.x, i & 2 ? bx.max.y : bx.min.y, i & 4 ? bx.max.z : bx.min.z);
        v.applyMatrix4(o.matrixWorld).project(cam);
        var sx = (v.x * 0.5 + 0.5) * W, sy = (0.5 - v.y * 0.5) * H;
        l = Math.min(l, sx); r = Math.max(r, sx); t = Math.min(t, sy); b = Math.max(b, sy);
      }
      var p = per[o.userData.uid] || (per[o.userData.uid] = { uid: o.userData.uid, l: 1e9, r: -1e9, t: 1e9, b: -1e9 });
      p.l = Math.min(p.l, l); p.r = Math.max(p.r, r); p.t = Math.min(p.t, t); p.b = Math.max(p.b, b);
    });
    var arr = Object.keys(per).map(function (k) { return per[k]; });
    if (!arr.length) return null;
    var L = 1e9, R = -1e9, T = 1e9, B = -1e9;
    arr.forEach(function (p) { L = Math.min(L, p.l); R = Math.max(R, p.r); T = Math.min(T, p.t); B = Math.max(B, p.b); });
    return {
      W: W, H: H, vw: window.innerWidth, vh: window.innerHeight, dpr: window.devicePixelRatio || 1, dist: +st.dist.toFixed(2), yaw: +st.yaw0.toFixed(3), eye: st.eye,
      fillW: +((R - L) / W).toFixed(3), fillH: +((B - T) / H).toFixed(3),
      union: { l: Math.round(L), r: Math.round(R), t: Math.round(T), b: Math.round(B) },
      gaps: { left: Math.round(L), right: Math.round(W - R), top: Math.round(T), bottom: Math.round(H - B) },
      cut: arr.filter(function (p) { return p.l < 0 || p.t < 0 || p.r > W || p.b > H; }).map(function (p) { return { uid: p.uid, l: Math.round(p.l), r: Math.round(p.r), t: Math.round(p.t), b: Math.round(p.b) }; }),
      units: arr.map(function (p) { return { uid: p.uid, l: Math.round(p.l), r: Math.round(p.r), t: Math.round(p.t), b: Math.round(p.b) }; })
    };
  }
  window.TD3D = { open: open, close: close, measure: measure };
})();
