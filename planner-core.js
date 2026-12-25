/* توب ديزاين — المصمم 2D (الجزء الأول: الحالة + الهندسة + رسم المسقط + الشريط + التنبيهات) */
(function () {
  'use strict';
  var D = window.TD_UNITS;
  var KEY = 'tdplan-v1', KEY2 = 'tdplan-shared', SKEY = KEY;
  var S = null, H = [], SEL = null, DRAG = null, K = 1;

  /* ---------- أدوات ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function ar(n) { return String(Math.round(n)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function snap(v) { var g = D.grid || 5; return Math.round(v / g) * g; }
  function cat(id) { for (var i = 0; i < D.categories.length; i++) if (D.categories[i].id === id) return D.categories[i]; return null; }
  function item(id) {
    for (var i = 0; i < D.categories.length; i++) {
      var c = D.categories[i];
      for (var j = 0; j < c.items.length; j++) if (c.items[j].id === id) return { it: c.items[j], c: c };
    }
    return null;
  }

  /* ---------- الحالة ---------- */
  function newPlan(kind, shape, lens) {
    var walls = lens.map(function (L) { return { len: L, open: [] }; });
    var p = { kind: kind, shape: shape, walls: walls, units: [], island: null, uid: 1, t: Date.now() };
    if (kind === 'kitchen' && shape === 'island') p.island = { len: 240, open: [] };
    return p;
  }
  function useKey(k) { SKEY = k || KEY; }
  function save() { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch (e) {} }
  function load() { try { var s = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (s && s.walls && s.units) return s; } catch (e) {} return null; }
  function snapState() { H.push(JSON.stringify(S)); if (H.length > 60) H.shift(); }
  function undo() {
    if (!H.length) { toast('مفيش خطوة أترجع'); return; }
    S = JSON.parse(H.pop()); SEL = null; save(); renderAll();
  }
  function opBlocks(u, o) {
    if (!o) return false;
    if (o.type === 'door') return true;
    if (isUp(u)) return true;              /* الدولاب العلوي مايتركبش فوق شباك — مستحيل في مطبخ حقيقي */
    var h = u.h || 90;
    return h >= 150 || h <= 80;
  }

  function wallOf(i) { return i < 0 ? S.island : S.walls[i]; }
  function wallName(i) {
    if (i < 0) return 'الجزيرة';
    if (S.shape === 'straight' || S.walls.length === 1) return 'الحائط';
    return 'الحائط ' + ar(i + 1);
  }
  function unitsOn(i) { return S.units.filter(function (u) { return u.wall === i; }).sort(function (a, b) { return a.x - b.x; }); }
  function isUp(u) { return u.cat === 'kwall'; }
  function unitsOnLevel(i, upper) { return unitsOn(i).filter(function (u) { return isUp(u) === !!upper; }); }
  /* طول الحيطة المحسوب = الوحدات السفلية بس؛ العلوية بتتعلق فوقها */
  function usedLen(i) { return unitsOnLevel(i, false).reduce(function (s, u) { return s + u.w + (u.gap || 0); }, 0); }
  function depthOf(u) { var r = item(u.itemId); var d = r ? (r.c.d || 60) : 60; if (u.type === 'filler') d = 60; return u.d || d; }
  function heightOf(u) { var r = item(u.itemId); return r ? (r.c.h || 90) : 90; }

  /* ---------- هندسة الحوائط في المسقط ---------- */
  function wallGeom() {
    var g = [], L = S.walls;
    function push(i, x1, y1, x2, y2, nx, ny) { g.push({ i: i, x1: x1, y1: y1, x2: x2, y2: y2, nx: nx, ny: ny, len: Math.hypot(x2 - x1, y2 - y1) }); }
    if (S.shape === 'straight' || L.length === 1) {
      push(0, 0, 0, L[0].len, 0, 0, 1);
    } else if (S.shape === 'L') {
      push(0, 0, 0, L[0].len, 0, 0, 1);
      push(1, 0, 0, 0, L[1].len, 1, 0);
    } else {
      push(0, 0, 0, L[0].len, 0, 0, 1);
      push(1, 0, 0, 0, L[1].len, 1, 0);
      push(2, 0, L[1].len, L[0].len, L[1].len, 0, -1);
    }
    if (S.island) {
      var y = (L[1] ? L[1].len : 0) + 130;
      push(-1, 40, y, 40 + S.island.len, y, 0, 1);
    }
    return g;
  }

  /* ---------- رسم المسقط ---------- */
  var BASE = '#c9a978';               /* لون الوحدة الطبيعي (نفس لون المفتاح) */
  var SELGOLD = '#dd940e';            /* دهب الموقع للتحديد فقط */
  var FILL = { door: BASE, drawers: '#b08a5c', sink: '#7fb6ad', hob: '#c98a5c', dishwasher: '#8fa3b8',
    fridge: '#9aa0a8', oven: '#a87b5c', tall: '#a08a6c', corner: BASE, open: '#8a7a62', hood: '#a89b86',
    island: BASE, rail: '#b9a58a', 'rail-pants': '#b9a58a', shoe: '#8a7a62', vanity: '#b6a08c',
    mirror: '#8fd3c7', led: '#e0c48a', organizer: '#8a7a62', basket: '#8a7a62', filler: '#6d5c48' };
  function renderPlan() {
    var box = $('#planBox'), g = wallGeom();
    if (!box || !g.length) return;
    var maxX = 0, maxY = 0;
    g.forEach(function (w) {
      var d = 60; unitsOn(w.i).forEach(function (u) { d = Math.max(d, depthOf(u)); });
      maxX = Math.max(maxX, Math.max(w.x1, w.x2) + Math.abs(w.nx) * d);
      maxY = Math.max(maxY, Math.max(w.y1, w.y2) + Math.abs(w.ny) * d);
    });
    var hasV = g.some(function (w) { return Math.abs(w.nx) > 0.5; });
    var padL = hasV ? 72 : 40, padR = 16, padT = 56, padB = 22;
    var cw = box.clientWidth || 340;
    var availW = Math.max(220, cw - padL - padR);
    var availH = (window.innerWidth >= 900 ? Math.min(620, Math.max(430, availW * 0.92)) : 300) - padT - padB;
    var k = Math.min(availW / Math.max(maxX, 60), availH / Math.max(maxY, 60));
    K = k;
    var W = maxX * k + padL + padR, Hh = maxY * k + padT + padB;
    function X(x) { return padL + x * k; }
    function Y(y) { return padT + y * k; }
    var s = ['<svg id="planSvg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '">'];
    if (S.shape === 'L' || S.shape === 'U') {
      s.push('<path d="M' + X(0) + ' ' + Y(0) + ' L' + X(S.walls[0].len) + ' ' + Y(0) + ' L' + X(S.walls[0].len) + ' ' + Y(62) + ' L' + X(62) + ' ' + Y(62) + ' L' + X(62) + ' ' + Y(S.walls[1].len) + ' L' + X(0) + ' ' + Y(S.walls[1].len) + ' Z" fill="#f6ecd9" stroke="#eadfca" stroke-width="1"/>');
    }
    g.forEach(function (w) {
      var x1 = X(w.x1), y1 = Y(w.y1), x2 = X(w.x2), y2 = Y(w.y2);
      s.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#6b5f52" stroke-width="11" stroke-linecap="square"/>');
      s.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#221c17" stroke-width="3" stroke-linecap="square"/>');
    });
    g.forEach(function (w) {
      var wl = wallOf(w.i); if (!wl || !wl.open) return;
      wl.open.forEach(function (o) {
        var ux = (w.x2 - w.x1) / (w.len || 1), uy = (w.y2 - w.y1) / (w.len || 1);
        var ax = w.x1 + ux * o.at, ay = w.y1 + uy * o.at, bx = w.x1 + ux * (o.at + o.w), by = w.y1 + uy * (o.at + o.w);
        var isD = o.type === 'door';
        s.push('<line x1="' + X(ax) + '" y1="' + Y(ay) + '" x2="' + X(bx) + '" y2="' + Y(by) + '" stroke="' + (isD ? '#f6ecd9' : '#ffffff') + '" stroke-width="13" stroke-linecap="butt"/>');
        s.push('<line x1="' + X(ax) + '" y1="' + Y(ay) + '" x2="' + X(bx) + '" y2="' + Y(by) + '" stroke="#b06c05" stroke-width="1.4"/>');
        s.push('<line x1="' + X(ax) + '" y1="' + Y(ay) + '" x2="' + X(bx) + '" y2="' + Y(by) + '" stroke="#f6ecd9" stroke-width="7"/>');
        var mx = (X(ax) + X(bx)) / 2, my = (Y(ay) + Y(by)) / 2;
        var lx = mx - w.nx * 13, ly = my - w.ny * 13;
        var tw2 = isD ? 26 : 34;
        s.push('<rect x="' + (lx - tw2 / 2) + '" y="' + (ly - 8) + '" width="' + tw2 + '" height="16" rx="8" fill="#ffffff" stroke="#eadfca"/>');
        s.push('<text x="' + lx + '" y="' + (ly + 3.5) + '" fill="#6b5f52" font-size="9.5" text-anchor="middle" font-family="inherit">' + (isD ? 'باب' : 'شباك') + '</text>');
      });
    });
    function drawUnit(u, over) {
      var w = g.filter(function (q) { return q.i === u.wall; })[0]; if (!w) return;
      var ux = (w.x2 - w.x1) / (w.len || 1), uy = (w.y2 - w.y1) / (w.len || 1);
      var d = depthOf(u);
      var ax = w.x1 + ux * u.x, ay = w.y1 + uy * u.x;
      var bx = w.x1 + ux * (u.x + u.w), by = w.y1 + uy * (u.x + u.w);
      var pts = [[ax, ay], [bx, by], [bx + w.nx * d, by + w.ny * d], [ax + w.nx * d, ay + w.ny * d]]
        .map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ');
      var fill = u.bad ? '#e0574b' : (FILL[u.type] || BASE);
      var isSel = SEL === u.uid;
      if (over) s.push('<polygon class="pu" data-uid="' + u.uid + '" data-up="1" points="' + pts + '" fill="' + fill + '" fill-opacity=".20" stroke="#b06c05" stroke-width="1.2" stroke-dasharray="4 3"/>');
      else s.push('<polygon class="pu" data-uid="' + u.uid + '" points="' + pts + '" fill="' + fill + '" fill-opacity=".82" stroke="#ffffff" stroke-width="1.4"/>');
      if (isSel) {
        s.push('<polygon class="sel" pointer-events="none" points="' + pts + '" fill="' + SELGOLD + '" fill-opacity=".12" stroke="' + SELGOLD + '" stroke-width="2.8" stroke-linejoin="round"/>');
      }
      var cx = (X(ax) + X(bx) + X(ax + w.nx * d) + X(bx + w.nx * d)) / 4;
      var cy = (Y(ay) + Y(by) + Y(ay + w.ny * d) + Y(by + w.ny * d)) / 4;
      var pw = u.w * k;

    }
    /* السفلية الأول، وبعدها العلوية كخط متقطع فوقها */
    S.units.forEach(function (u) { if (!isUp(u)) drawUnit(u, false); });
    S.units.forEach(function (u) { if (isUp(u)) drawUnit(u, true); });
    g.forEach(function (w) {
      var off = -40, x1 = X(w.x1), y1 = Y(w.y1), x2 = X(w.x2), y2 = Y(w.y2);
      var dx = w.nx * off, dy = w.ny * off;
      s.push('<line x1="' + (x1 + dx) + '" y1="' + (y1 + dy) + '" x2="' + (x2 + dx) + '" y2="' + (y2 + dy) + '" stroke="#b06c05" stroke-width="1" stroke-dasharray="3 3" opacity=".9"/>');
      var mx = (x1 + x2) / 2 + dx, my = (y1 + y2) / 2 + dy;
      var tw = 24 + ar(w.len).length * 8, th = 18;
      s.push('<rect x="' + (mx - tw / 2) + '" y="' + (my - th / 2) + '" width="' + tw + '" height="' + th + '" rx="8" fill="' + SELGOLD + '"/>');
      s.push('<text x="' + mx + '" y="' + (my + 4) + '" fill="#221c17" font-size="11" font-weight="800" text-anchor="middle" direction="ltr" font-family="inherit">' + ar(w.len) + '</text>');
    });
    s.push('</svg>');
    box.innerHTML = s.join('');
    var svg = $('#planSvg');
    svg.addEventListener('pointerdown', onPlanDown);
  }

  /* ---------- الشريط العلوي للحالة ---------- */
  function renderStrip() {
    var box = $('#strip'); if (!box) return;
    var rows = [];
    if (S.walls.length === 1) rows.push([0]);
    else S.walls.forEach(function (_, i) { rows.push([i]); });
    if (S.island) rows.push([-1]);
    var html = '';
    rows.forEach(function (r) {
      var i = r[0], wl = wallOf(i), u = usedLen(i), left = wl.len - u;
      var pct = clamp(u / wl.len * 100, 0, 100);
      html += '<div class="strow">' +
        '<div class="sttop"><span class="stname">' + wallName(i) + '</span>' +
        '<span class="stnum">' + ar(u) + ' من ' + ar(wl.len) + ' سم</span></div>' +
        '<div class="stbar"><i style="width:' + pct + '%" class="' + (left < 0 ? 'over' : left < 10 ? 'tight' : '') + '"></i></div>' +
        '<div class="stfoot"><span>' + (left < 0 ? 'زيادة ' + ar(-left) + ' سم' : 'متبقي ' + ar(left) + ' سم') + '</span>' +
        '<span>' + ar(unitsOnLevel(i, false).length) + ' وحدة' + (unitsOnLevel(i, true).length ? ' · ' + ar(unitsOnLevel(i, true).length) + ' علوية' : '') + '</span></div></div>';
    });
    box.innerHTML = html;
  }

  /* ---------- التنبيهات ---------- */
  function analyse() {
    var out = [];
    S.units.forEach(function (u) { u.bad = false; });
    S.walls.concat(S.island ? [S.island] : []).forEach(function (wl, idx) {
      var i = S.island && idx === S.walls.length ? -1 : idx;
      var us = unitsOn(i), used = usedLen(i);
      if (used > wl.len + 0.5) out.push({ t: 'over', w: i, msg: wallName(i) + ': الوحدات أطول من المساحة بـ ' + ar(used - wl.len) + ' سم' });
      for (var a = 0; a < us.length; a++) {
        if (us[a].x + us[a].w > wl.len + 0.5) { us[a].bad = true; }
        if (us[a].x < -0.5) us[a].bad = true;
        for (var b = a + 1; b < us.length; b++) {
          if (isUp(us[a]) !== isUp(us[b])) continue;      /* العلوية بتتعلق فوق السفلية — مش تعارض */
          if (us[a].x < us[b].x + us[b].w - 0.5 && us[b].x < us[a].x + us[a].w - 0.5) {
            us[a].bad = us[b].bad = true;
            out.push({ t: 'overlap', w: i, msg: 'وحدتين فوق بعض في ' + wallName(i) });
          }
        }
        (wl.open || []).forEach(function (o) {
          if (opBlocks(us[a], o) && us[a].x < o.at + o.w && o.at < us[a].x + us[a].w) {
            us[a].bad = true;
            var upN = isUp(us[a]), opNm = (o.type === 'door' ? 'الباب' : 'الشباك');
            out.push({ t: 'open', w: i, msg: upN
              ? ('دولاب علوي فوق ' + opNm + ' في ' + wallName(i) + ' — مش ممكن، دوس حرّك')
              : (opNm + ' مسدود بوحدة في ' + wallName(i)) });
          }
        });
      }
      for (var c = 0; c < us.length - 1; c++) {
        var t1 = us[c].type, t2 = us[c + 1].type;
        if ((t1 === 'hob' && t2 === 'fridge') || (t1 === 'fridge' && t2 === 'hob'))
          out.push({ t: 'rule', w: i, msg: 'البوتاجاز لازق في التلاجة في ' + wallName(i) + ' — الأفضل فاصل بينهم' });
      }
    });
    return out;
  }
  function renderWarns() {
    var box = $('#warns'); if (!box) return;
    var ws = analyse();
    if (!ws.length) { box.innerHTML = '<div class="ok">التصميم سليم — مفيش تعارضات</div>'; box.classList.remove('has'); return; }
    box.classList.add('has');
    var seen = {}, html = '';
    ws.forEach(function (w) {
      var k2 = w.t + w.msg; if (seen[k2]) return; seen[k2] = 1;
      html += '<div class="wn"><span>' + w.msg + '</span>';
      if (w.t === 'over' || w.t === 'overlap') html += '<button data-fix="repack" data-w="' + w.w + '">رتّب</button>';
      if (w.t === 'open') html += '<button data-fix="shift" data-w="' + w.w + '">حرّك</button>';
      html += '</div>';
    });
    box.innerHTML = html;
    box.querySelectorAll('[data-fix]').forEach(function (b) {
      b.addEventListener('click', function () { fix(b.dataset.fix, +b.dataset.w); });
    });
  }
  function fix(kind, i) {
    snapState();
    var us = unitsOn(i), x = 0;
    if (kind === 'repack') {
      [false, true].forEach(function (lvl) {
        var x2 = 0;
        us.filter(function (u) { return isUp(u) === lvl; }).forEach(function (u) { u.x = x2; x2 += u.w; });
      });
    } else {
      var wl = wallOf(i), opens = (wl.open || []).slice().sort(function (a, b) { return a.at - b.at; });
      us.forEach(function (u) {
        var hits = opens.filter(function (o) { return opBlocks(u, o) && u.x < o.at + o.w && o.at < u.x + u.w; });
        if (!hits.length) return;
        /* أول مكان فاضي على نفس المستوى (بيتجنّب الفتحات والوحدات التانية) */
        var lvl = isUp(u);
        var blocks = unitsOnLevel(i, lvl).filter(function (q) { return q.uid !== u.uid; })
          .map(function (q) { return [q.x, q.x + q.w]; })
          .concat(opens.filter(function (o) { return o.type === 'door' || lvl; })
            .map(function (o) { return [o.at, o.at + o.w]; }))
          .sort(function (a, b) { return a[0] - b[0]; });
        var x2 = 0;
        for (var k = 0; k < blocks.length; k++) { if (blocks[k][0] - x2 >= u.w) break; x2 = Math.max(x2, blocks[k][1]); }
        if (x2 + u.w <= wl.len) u.x = snap(x2);
        else hits.forEach(function (o) { u.x = snap(o.at + o.w); });
      });
    }
    save(); renderAll(); toast('اتظبط');
  }

  window.TDPLAN = { get S() { return S; }, set S(v) { S = v; }, save: save, snapState: snapState, renderAll: function () { renderAll(); } };

  /* ---------- الرسم الكامل ---------- */
  function renderAll() { renderStrip(); renderPlan(); renderWarns(); if (window.TDUI) window.TDUI.render(); }

  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------- سحب الوحدة جوه المسقط ---------- */
  function onPlanDown(e) {
    var p = e.target.closest ? e.target.closest('.pu') : null;
    if (!p) { SEL = null; renderAll(); return; }
    var uid = +p.dataset.uid;
    var u = S.units.filter(function (q) { return q.uid === uid; })[0];
    if (!u) return;
    SEL = uid; renderAll();
    if (window.TDUI) window.TDUI.select(uid);
    var svg = $('#planSvg'), r = svg.getBoundingClientRect();
    var g = wallGeom(), w = g.filter(function (q) { return q.i === u.wall; })[0];
    if (!w) return;
    var startX = e.clientX, startY = e.clientY, orig = u.x, moved = false;
    var scale = r.width / svg.viewBox.baseVal.width;
    var horiz = Math.abs(w.x2 - w.x1) > Math.abs(w.y2 - w.y1);
    function move(ev) {
      var dx = (ev.clientX - startX) / scale;
      if (Math.abs(ev.clientX - startX) > 4) moved = true;
      if (!moved) return;
      var nx = snap(orig + (horiz ? dx : (ev.clientY - startY) / scale));
      u.x = clamp(nx, 0, Math.max(0, wallOf(u.wall).len - u.w));
      renderStrip(); renderPlan(); renderWarns();
    }
    function up() {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      if (moved) { save(); }
      renderAll();
    }
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }


  /* ---------- لينك التصميم (تشفير الحالة في الرابط) ---------- */
  function b64e(str) {
    return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64d(str) {
    var s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return decodeURIComponent(escape(atob(s)));
  }
  function encodePlan(s) {
    if (!s) return '';
    var o = {
      k: s.kind, s: s.shape,
      w: s.walls.map(function (w) { return w.len; }),
      o: s.walls.map(function (w) { return (w.open || []).map(function (x) { return [x.type === 'door' ? 1 : 0, x.at, x.w]; }); }),
      u: s.units.map(function (u) { return [u.itemId, u.w, u.wall, u.x, u.mat, u.color, u.doors, u.drawers, u.shelves, u.glass ? 1 : 0, u.lift ? 1 : 0, u.handle]; }),
      i: s.island ? s.island.len : 0
    };
    return b64e(JSON.stringify(o));
  }
  function decodePlan(str) {
    try {
      var o = JSON.parse(b64d(str));
      if (!o || !o.w || !o.u) return null;
      var p = newPlan(o.k || 'kitchen', o.s || 'straight', o.w);
      p.walls.forEach(function (w, i) {
        (o.o && o.o[i] ? o.o[i] : []).forEach(function (x) { w.open.push({ type: x[0] ? 'door' : 'window', at: x[1], w: x[2] }); });
      });
      (o.u || []).forEach(function (a) {
        var r = item(a[0]); if (!r) return;
        p.units.push({ uid: p.uid++, itemId: a[0], cat: r.c.id, type: r.it.type, w: a[1], h: r.c.h, d: r.c.d,
          doors: a[6] || r.it.doors || 1, drawers: a[7] || r.it.drawers || 3, shelves: a[8] || r.it.shelves || 3,
          rails: r.it.rails || 1, glass: !!a[9], lift: !!a[10], mat: a[4] || D.materials[0].id,
          color: a[5] || D.materials[0].colors[0].hex, handle: a[11] || 'bar', wall: a[2], x: a[3], gap: 0, short: r.it.name });
      });
      if (o.i) p.island = { len: o.i, open: [] };
      return p;
    } catch (e) { return null; }
  }

  /* ---------- نص الطلب لمحمد على واتساب ---------- */
  function planText(s, url) {
    if (!s) return '';
    var kindN = { kitchen: 'مطبخ', dressing: 'دريسنج', bedroom: 'غرفة نوم', dining: 'سفرة' }[s.kind] || 'وحدة';
    var shapeN = { straight: 'مستقيم', L: 'L', U: 'U', island: 'جزيرة' }[s.shape] || s.shape;
    var walls = s.walls.map(function (w) { return ar(w.len) + ' سم'; }).join(' / ');
    var mats = {}, matN = [];
    s.units.forEach(function (u) {
      var m = D.materials.filter(function (x) { return x.id === u.mat; })[0];
      if (m && !mats[m.id]) { mats[m.id] = 1; matN.push(m.name); }
    });
    var lines = s.units.map(function (u) { return u.short + ' ' + ar(u.w); });
    var L = [];
    L.push('مرحبًا توب ديزاين،');
    L.push('عملت تصميم على المصمم وعايز أعرف التفاصيل والسعر:');
    L.push('النوع: ' + kindN);
    L.push('الشكل: ' + shapeN);
    L.push('الحوائط: ' + walls);
    L.push('عدد الوحدات: ' + s.units.length);
    if (lines.length) L.push('الوحدات: ' + lines.join('، '));
    if (matN.length) L.push('الخامة: ' + matN.join(' / '));
    var ops = [];
    s.walls.forEach(function (w) { (w.open || []).forEach(function (x) { ops.push(x.type === 'door' ? 'باب' : 'شباك'); }); });
    if (ops.length) L.push('فتحات: ' + ops.join('، '));
    if (url) L.push('لينك التصميم: ' + url);
    L.push('التصميم مبدئي وعايز أعرف السعر النهائي وتفاصيل التنفيذ.');
    return L.join('\n');
  }

  function fillFor(u) { return u.bad ? '#e0574b' : (FILL[u.type] || BASE); }

  window.TDCORE = {
    fillFor: fillFor, BASE: BASE, encodePlan: encodePlan, decodePlan: decodePlan, planText: planText, ar: ar, clamp: clamp, snap: snap, cat: cat, item: item, toast: toast,
    newPlan: newPlan, save: save, load: load, useKey: useKey, KEY: KEY, KEY2: KEY2, snapState: snapState, undo: undo,
    unitsOn: unitsOn, unitsOnLevel: unitsOnLevel, isUp: isUp, usedLen: usedLen, opBlocks: opBlocks, depthOf: depthOf, heightOf: heightOf,
    wallOf: wallOf, wallName: wallName, renderAll: renderAll, renderStrip: renderStrip,
    renderPlan: renderPlan, renderWarns: renderWarns, get S() { return S; }, set S(v) { S = v; },
    get SEL() { return SEL; }, set SEL(v) { SEL = v; }, get H() { return H; }, set H(v) { H = v; }
  };
})();
