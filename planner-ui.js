/* توب ديزاين — المصمم 2D (الجزء الثاني: المكتبة + الأيقونات + لوحة التعديل + شاشة البداية) */
(function () {
  'use strict';
  var C = window.TDCORE, D = window.TD_UNITS;
  var ar = C.ar, item = C.item, cat = C.cat, clamp = C.clamp, snap = C.snap, toast = C.toast;
  var activeCat = null, activeWall = 0, replacing = null;
  function $(sel, r) { return (r || document).querySelector(sel); }

  /* ---------- أيقونة هندسية مرسومة من بيانات الوحدة ---------- */
  function icon(it, c) {
    var s = '<svg viewBox="0 0 60 60" class="ico" aria-hidden="true">';
    var f = '#dd940e', st = 'rgba(221,148,14,.85)', ln = '#221c17';
    function box(x, y, w, h, fill, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + (fill || 'none') + '" stroke="' + (stroke || st) + '" stroke-width="1.4"/>';
    }
    var t = it.type;
    if (t === 'door') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
      var n = it.doors || 1;
      for (var i = 1; i < n; i++) s += '<line x1="' + (8 + 44 * i / n) + '" y1="12" x2="' + (8 + 44 * i / n) + '" y2="50" stroke="' + st + '" stroke-width="1.2"/>';
      if (it.glass) s += '<rect x="12" y="16" width="' + (36 / n - 8) + '" height="30" fill="rgba(143,211,199,.22)" stroke="rgba(143,211,199,.5)" stroke-width="1"/>';
      s += '<line x1="' + (8 + 44 / n - 5) + '" y1="31" x2="' + (8 + 44 / n - 5) + '" y2="37" stroke="' + f + '" stroke-width="2" stroke-linecap="round"/>';
      if (it.lift) s += '<line x1="10" y1="20" x2="50" y2="20" stroke="' + f + '" stroke-width="1.6"/>';
    } else if (t === 'drawers') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
      var d = it.drawers || 3, hh = 38 / d;
      for (var j = 1; j < d; j++) s += '<line x1="8" y1="' + (12 + hh * j) + '" x2="52" y2="' + (12 + hh * j) + '" stroke="' + st + '" stroke-width="1.2"/>';
      for (var k = 0; k < d; k++) s += '<line x1="26" y1="' + (12 + hh * k + hh / 2) + '" x2="34" y2="' + (12 + hh * k + hh / 2) + '" stroke="' + f + '" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (t === 'sink') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
      s += '<rect x="15" y="22" width="30" height="16" rx="3" fill="rgba(143,211,199,.18)" stroke="#8fd3c7" stroke-width="1.3"/>';
      s += '<path d="M30 22 L30 17 M30 17 L36 17" stroke="#8fd3c7" stroke-width="1.6" fill="none"/>';
    } else if (t === 'hob') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
      s += '<rect x="14" y="20" width="32" height="22" rx="3" fill="rgba(43,40,37,.55)" stroke="' + st + '" stroke-width="1.2"/>';
      [[21, 26], [39, 26], [21, 37], [39, 37]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="none" stroke="' + f + '" stroke-width="1.3"/>'; });
    } else if (t === 'dishwasher') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
      s += '<line x1="8" y1="22" x2="52" y2="22" stroke="' + st + '" stroke-width="1.2"/>';
      s += '<rect x="16" y="28" width="28" height="16" rx="2" fill="rgba(143,211,199,.12)" stroke="' + st + '" stroke-width="1"/>';
      s += '<circle cx="44" cy="17" r="2" fill="' + f + '"/>';
    } else if (t === 'fridge') {
      s += box(12, 6, 36, 48, 'rgba(201,169,120,.10)');
      s += '<line x1="12" y1="' + (it.freezer ? 20 : 26) + '" x2="48" y2="' + (it.freezer ? 20 : 26) + '" stroke="' + st + '" stroke-width="1.2"/>';
      s += '<line x1="42" y1="12" x2="42" y2="20" stroke="' + f + '" stroke-width="1.8" stroke-linecap="round"/>';
      s += '<line x1="42" y1="32" x2="42" y2="40" stroke="' + f + '" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (t === 'oven') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
      s += '<rect x="14" y="18" width="32" height="14" rx="2" fill="rgba(43,40,37,.5)" stroke="' + st + '" stroke-width="1.2"/>';
      s += '<rect x="14" y="35" width="32" height="10" rx="2" fill="rgba(143,211,199,.12)" stroke="' + st + '" stroke-width="1"/>';
    } else if (t === 'tall') {
      s += box(14, 4, 32, 52, 'rgba(201,169,120,.10)');
      if (it.oven) { s += box(17, 18, 26, 12, 'rgba(43,40,37,.5)'); s += box(17, 34, 26, 9, 'rgba(143,211,199,.12)'); }
      else s += '<line x1="14" y1="30" x2="46" y2="30" stroke="' + st + '" stroke-width="1.2"/>';
    } else if (t === 'corner') {
      s += '<path d="M8 50 L8 14 L52 14" fill="none" stroke="' + st + '" stroke-width="1.4"/>';
      s += '<path d="M8 50 L8 22 L44 22 L44 50 Z" fill="rgba(201,169,120,.10)" stroke="' + st + '" stroke-width="1.2"/>';
      s += '<path d="M12 46 L12 26" stroke="' + f + '" stroke-width="1.6"/>';
    } else if (t === 'open' || t === 'shelf' || t === 'shoe') {
      var n2 = it.shelves || 3;
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.06)');
      for (var q = 1; q < n2; q++) s += '<line x1="8" y1="' + (12 + 38 * q / n2) + '" x2="52" y2="' + (12 + 38 * q / n2) + '" stroke="' + st + '" stroke-width="1.2"/>';
    } else if (t === 'hood') {
      s += '<path d="M10 34 L24 18 L36 18 L50 34 Z" fill="rgba(201,169,120,.12)" stroke="' + st + '" stroke-width="1.3"/>';
      s += '<rect x="10" y="34" width="40" height="6" rx="2" fill="' + f + '" fill-opacity=".55" stroke="' + st + '" stroke-width="1"/>';
    } else if (t === 'island') {
      s += box(4, 18, 52, 26, 'rgba(201,169,120,.12)');
      s += '<line x1="4" y1="26" x2="56" y2="26" stroke="' + f + '" stroke-width="1.6"/>';
      for (var m = 1; m < 4; m++) s += '<line x1="' + (4 + 52 * m / 4) + '" y1="26" x2="' + (4 + 52 * m / 4) + '" y2="44" stroke="' + st + '" stroke-width="1"/>';
    } else if (t === 'rail' || t === 'rail-pants') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.06)');
      s += '<line x1="12" y1="24" x2="48" y2="24" stroke="' + f + '" stroke-width="2" stroke-linecap="round"/>';
      if (it.rails === 2) s += '<line x1="12" y1="38" x2="48" y2="38" stroke="' + f + '" stroke-width="2" stroke-linecap="round"/>';
      for (var r = 0; r < 5; r++) s += '<path d="M' + (15 + r * 7) + ' 24 l0 10" stroke="' + st + '" stroke-width="1.1"/>';
      if (it.shelf) s += '<line x1="8" y1="14" x2="52" y2="14" stroke="' + st + '" stroke-width="1.2"/>';
    } else if (t === 'vanity') {
      s += box(8, 10, 44, 40, 'rgba(201,169,120,.08)');
      s += '<ellipse cx="30" cy="24" rx="11" ry="8" fill="rgba(143,211,199,.16)" stroke="#8fd3c7" stroke-width="1.2"/>';
      s += '<line x1="8" y1="38" x2="52" y2="38" stroke="' + st + '" stroke-width="1.2"/>';
    } else if (t === 'mirror') {
      s += box(8, 12, 44, 38, 'rgba(143,211,199,.10)', 'rgba(143,211,199,.55)');
      s += '<path d="M16 44 L28 22" stroke="rgba(255,255,255,.35)" stroke-width="2"/>';
    } else if (t === 'led') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.05)');
      s += '<line x1="14" y1="46" x2="46" y2="46" stroke="#f0d9a8" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>';
    } else if (t === 'organizer' || t === 'basket') {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.08)');
      s += '<line x1="8" y1="26" x2="52" y2="26" stroke="' + st + '" stroke-width="1.1"/>';
      s += '<line x1="30" y1="26" x2="30" y2="50" stroke="' + st + '" stroke-width="1.1"/>';
    } else if (t === 'filler') {
      s += '<rect x="27" y="10" width="6" height="40" fill="' + f + '" fill-opacity=".5" stroke="' + st + '"/>';
    } else {
      s += box(8, 12, 44, 38, 'rgba(201,169,120,.10)');
    }
    s += '</svg>';
    return s;
  }

  /* ---------- المكتبة ---------- */
  function catsFor() {
    return D.categories.filter(function (c) { return c.kind === (C.S ? C.S.kind : 'kitchen'); });
  }
  function renderLibrary() {
    var box = $('#lib'); if (!box || !C.S) return;
    var cs = catsFor();
    if (!activeCat || !cs.filter(function (c) { return c.id === activeCat; }).length) activeCat = cs[0].id;
    var chips = cs.map(function (c) {
      return '<button class="chip' + (c.id === activeCat ? ' on' : '') + '" data-cat="' + c.id + '">' + c.name + '</button>';
    }).join('');
    var c = cat(activeCat);
    var items = c.items.map(function (it) {
      return '<button class="ucard" data-item="' + it.id + '">' + icon(it, c) +
        '<span class="uname">' + it.name + '</span><span class="uw">' + ar(it.w) + ' سم</span></button>';
    }).join('');
    box.innerHTML = '<div class="chips">' + chips + '</div><div class="ugrid">' + items + '</div>';
    box.querySelectorAll('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { activeCat = b.dataset.cat; renderLibrary(); }); });
    box.querySelectorAll('[data-item]').forEach(function (b) { b.addEventListener('click', function () { addUnit(b.dataset.item); }); });
  }

  /* ---------- إضافة وحدة ---------- */
  function firstFree(wallIdx, w, upper) {
    var wl = C.wallOf(wallIdx), us = C.unitsOnLevel ? C.unitsOnLevel(wallIdx, upper) : C.unitsOn(wallIdx);
    var blocks = us.map(function (u) { return [u.x, u.x + u.w]; })
      /* العلوي بيتجنّب أي فتحة (باب أو شباك)، والسفلي بيتجنّب الباب بس */
      .concat((wl.open || []).filter(function (o) { return upper || o.type === 'door'; }).map(function (o) { return [o.at, o.at + o.w]; }))
      .sort(function (a, b) { return a[0] - b[0]; });
    var x = 0;
    for (var i = 0; i < blocks.length; i++) {
      if (blocks[i][0] - x >= w) break;
      x = Math.max(x, blocks[i][1]);
    }
    return snap(x);
  }

  function addUnit(itemId) {
    var r = item(itemId); if (!r || !C.S) return;
    C.snapState();
    var it = r.it, wl = C.wallOf(activeWall);
    if (!wl) { activeWall = 0; wl = C.S.walls[0]; }
    var u = {
      uid: C.S.uid++, itemId: itemId, cat: r.c.id, type: it.type, w: it.w, h: r.c.h, d: r.c.d,
      doors: it.doors || 1, drawers: it.drawers || 3, shelves: it.shelves || 3,
      glass: !!it.glass, lift: !!it.lift, rails: it.rails || 1, freezer: !!it.freezer, oven: !!it.oven,
      mat: D.materials[0].id, color: D.materials[0].colors[0].hex, handle: 'bar',
      wall: activeWall, x: firstFree(activeWall, it.w, r.c.id === 'kwall'), gap: 0, short: it.name
    };
    C.S.units.push(u); C.SEL = u.uid;
    C.save(); C.renderAll(); select(u.uid);
    var left = C.wallOf(activeWall).len - C.usedLen(activeWall);
    if (left < 0) toast('الوحدة اتضافت بس المساحة خلصت — شوف التنبيه');
  }

  /* ---------- لوحة التعديل ---------- */
  function seg(field, opts, val) {
    return '<div class="seg" data-f="' + field + '">' + opts.map(function (o) {
      return '<button data-v="' + o[0] + '" class="' + (String(val) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }
  function select(uid) {
    C.SEL = uid; var u = unit(uid); if (!u) return;
    C.renderPlan();
    var box = $('#editor'); if (!box) return;
    var r = item(u.itemId), it = r.it, c = r.c;
    var mat = D.materials.filter(function (m) { return m.id === u.mat; })[0] || D.materials[0];
    var html = '<div class="eh"><b>' + it.name + '</b><button class="x" id="edClose">✕</button></div>' +
      '<div class="erow"><label>العرض</label><input type="range" id="edW" min="' + it.minW + '" max="' + it.maxW + '" step="' + D.grid + '" value="' + u.w + '"><b id="edWv">' + ar(u.w) + ' سم</b></div>';
    if (it.type === 'door') {
      html += '<div class="erow"><label>عدد الضلف</label>' + seg('doors', [[1, '١'], [2, '٢'], [3, '٣']], u.doors) + '</div>';
      html += '<div class="erow"><label>نوع الضلفة</label>' + seg('style', [[0, 'عادي'], [1, 'زجاج'], [2, 'رفع']], u.glass ? 1 : u.lift ? 2 : 0) + '</div>';
    }
    if (it.type === 'drawers') html += '<div class="erow"><label>عدد الأدراج</label>' + seg('drawers', [[2, '٢'], [3, '٣'], [4, '٤'], [5, '٥'], [6, '٦']], u.drawers) + '</div>';
    if (it.type === 'open' || it.type === 'shelf' || it.type === 'shoe') html += '<div class="erow"><label>عدد الأرفف</label>' + seg('shelves', [[2, '٢'], [3, '٣'], [4, '٤'], [5, '٥'], [6, '٦']], u.shelves) + '</div>';
    html += '<div class="erow"><label>الخامة</label><select id="edMat">' + D.materials.map(function (m) {
      return '<option value="' + m.id + '"' + (m.id === u.mat ? ' selected' : '') + '>' + m.name + '</option>';
    }).join('') + '</select></div>';
    html += '<div class="erow"><label>اللون</label><div class="sw">' + mat.colors.map(function (cl) {
      return '<button data-c="' + cl.hex + '" style="background:' + cl.hex + '" class="' + (cl.hex === u.color ? 'on' : '') + '" title="' + cl.name + '"></button>';
    }).join('') + '</div></div>';
    html += '<div class="erow"><label>المقبض</label>' + seg('handle', [['bar', 'ظاهر'], ['none', 'مخفي']], u.handle) + '</div>';
    html += '<div class="eacts"><button data-a="dup">تكرار</button><button data-a="rep">استبدال</button><button data-a="del" class="danger">حذف</button><button data-a="undo">تراجع</button></div>';
    box.innerHTML = html;
    box.classList.add('on');
    $('#edClose').onclick = function () { closeEditor(); };
    var rng = $('#edW');
    rng.oninput = function () { u.w = +rng.value; $('#edWv').textContent = ar(u.w) + ' سم'; C.save(); C.renderAll(); select(uid); };
    box.querySelectorAll('.seg button').forEach(function (b) {
      b.onclick = function () {
        var f = b.parentNode.dataset.f, v = b.dataset.v;
        C.snapState();
        if (f === 'doors') u.doors = +v;
        if (f === 'drawers') u.drawers = +v;
        if (f === 'shelves') u.shelves = +v;
        if (f === 'handle') u.handle = v;
        if (f === 'style') { u.glass = v === '1'; u.lift = v === '2'; }
        C.save(); C.renderAll(); select(uid);
      };
    });
    $('#edMat').onchange = function () {
      C.snapState(); u.mat = this.value;
      var m = D.materials.filter(function (x) { return x.id === u.mat; })[0];
      u.color = m.colors[0].hex; C.save(); C.renderAll(); select(uid);
    };
    box.querySelectorAll('[data-c]').forEach(function (b) {
      b.onclick = function () { C.snapState(); u.color = b.dataset.c; C.save(); C.renderAll(); select(uid); };
    });
    box.querySelectorAll('[data-a]').forEach(function (b) {
      b.onclick = function () {
        var a = b.dataset.a;
        if (a === 'dup') { C.snapState(); var cp = JSON.parse(JSON.stringify(u)); cp.uid = C.S.uid++; cp.x = firstFree(u.wall, u.w, u.cat === 'kwall'); C.S.units.push(cp); C.save(); C.renderAll(); select(cp.uid); }
        if (a === 'del') { C.snapState(); C.S.units = C.S.units.filter(function (q) { return q.uid !== uid; }); C.SEL = null; C.save(); C.renderAll(); closeEditor(); }
        if (a === 'undo') { C.undo(); closeEditor(); }
        if (a === 'rep') { openReplace(u); }
      };
    });
  }
  function unit(uid) { return C.S ? C.S.units.filter(function (q) { return q.uid === uid; })[0] : null; }
  function closeEditor() { var b = $('#editor'); if (b) { b.classList.remove('on'); b.innerHTML = ''; } C.SEL = null; C.renderPlan(); }

  function openReplace(u) {
    var c = cat(u.cat);
    var html = '<div class="eh"><b>بدّل الوحدة</b><button class="x" id="rpClose">✕</button></div><div class="ugrid">' +
      c.items.map(function (it) { return '<button class="ucard" data-rp="' + it.id + '">' + icon(it, c) + '<span class="uname">' + it.name + '</span><span class="uw">' + ar(it.w) + ' سم</span></button>'; }).join('') + '</div>';
    var b = $('#editor'); b.innerHTML = html; b.classList.add('on');
    $('#rpClose').onclick = function () { select(u.uid); };
    b.querySelectorAll('[data-rp]').forEach(function (x) {
      x.onclick = function () {
        var r = item(x.dataset.rp); C.snapState();
        u.itemId = r.it.id; u.type = r.it.type; u.w = clamp(u.w, r.it.minW, r.it.maxW);
        u.doors = r.it.doors || u.doors; u.drawers = r.it.drawers || u.drawers; u.shelves = r.it.shelves || u.shelves;
        u.glass = !!r.it.glass; u.lift = !!r.it.lift; u.short = r.it.name;
        C.save(); C.renderAll(); select(u.uid);
      };
    });
  }

  function renderLegend() {
    var b = $('#legend'); if (!b || !C.S) return;
    var seen = {}, out = [];
    C.S.units.forEach(function (u) {
      if (seen[u.cat]) return; seen[u.cat] = 1;
      var c = cat(u.cat); if (!c) return;
      out.push('<span><i style="background:' + C.fillFor(u) + '"></i>' + c.name + '</span>');
    });
    b.innerHTML = out.join('');
  }
  function renderPlaceholder() {
    var b = $('#editor'); if (!b || !C.S) return;
    if (b.classList.contains('on')) return;
    b.innerHTML = '<div class="ph"><b style="display:block;font-size:14px;color:var(--txt);margin-bottom:6px">لسه مختارتش وحدة</b>' +
      'دوس على أي وحدة في المسقط، أو ضيف وحدة من المكتبة، وهنا هتقدر تعدّل عرضها وتقسيمها وخامتها.' +
      '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:14px;font-size:11px;color:var(--mut);border-top:1px solid var(--line);padding-top:12px">' +
      '<span><i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#c9a978;margin-inline-end:4px"></i>وحدات سفلية</span>' +
      '<span><i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#8fa3b8;margin-inline-end:4px"></i>وحدات طويلة وأجهزة</span>' +
      '</div></div>';
  }


  /* ---------- طلب التصميم على واتساب + لينك المشاركة ---------- */
  var WA = '201017265996';
  function planUrl() { return location.origin + location.pathname + '#p=' + C.encodePlan(C.S); }
  function syncOrder() {
    if (!C.S) return;
    var url = planUrl();
    var a = $('#lnkOrder');
    if (a) a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(C.planText(C.S, url));
    var b = $('#btnShare');
    if (b && !b.dataset.on) {
      b.dataset.on = '1';
      b.onclick = function () {
        var u = planUrl();
        if (navigator.share) { navigator.share({ title: 'تصميمي في توب ديزاين', url: u }).catch(function () {}); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(u).then(function () { C.toast('لينك التصميم اتنسخ'); }, function () { C.toast('مش قادر ينسخ — انسخ اللينك من العنوان'); });
        } else C.toast('انسخ اللينك من شريط العنوان');
      };
    }
  }


  /* ---------- فتح عرض 3D ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#btn3d') : null;
    if (b && window.TD3D) { e.preventDefault(); window.TD3D.open(); }
  });

  window.TDUI = { render: function () { renderLibrary(); renderWalls(); renderLegend(); renderPlaceholder(); syncOrder(); }, select: select, icon: icon, closeEditor: closeEditor };

  /* ---------- اختيار الحائط ---------- */
  function renderWalls() {
    var b = $('#walls'); if (!b || !C.S) return;
    var ws = C.S.walls.map(function (_, i) { return i; });
    if (C.S.island) ws.push(-1);
    if (ws.indexOf(activeWall) < 0) activeWall = 0;
    b.innerHTML = ws.map(function (i) {
      return '<button class="wchip' + (i === activeWall ? ' on' : '') + '" data-w="' + i + '">' + C.wallName(i) + '</button>';
    }).join('') + '<button class="wchip add" id="addOpen">+ باب/شباك</button>';
    b.querySelectorAll('[data-w]').forEach(function (x) { x.onclick = function () { activeWall = +x.dataset.w; renderWalls(); }; });
    var ao = $('#addOpen');
    if (ao) ao.onclick = function () { openOpening(); };
  }
  function openOpening() {
    var wl = C.wallOf(activeWall);
    var html = '<div class="eh"><b>إضافة فتحة — ' + C.wallName(activeWall) + '</b><button class="x" id="opClose">✕</button></div>' +
      '<div class="erow"><label>النوع</label><select id="opType"><option value="door">باب</option><option value="window">شباك</option></select></div>' +
      '<div class="erow"><label>يبدأ عند</label><input type="number" id="opAt" value="0" step="5" min="0" max="' + wl.len + '"><span>سم</span></div>' +
      '<div class="erow"><label>العرض</label><input type="number" id="opW" value="90" step="5" min="40" max="200"><span>سم</span></div>' +
      '<div class="eacts"><button id="opSave">حفظ</button><button id="opDel">مسح الفتحات</button></div>';
    var b = $('#editor'); b.innerHTML = html; b.classList.add('on');
    $('#opClose').onclick = function () { b.classList.remove('on'); b.innerHTML = ''; };
    $('#opSave').onclick = function () {
      C.snapState();
      wl.open = wl.open || [];
      wl.open.push({ type: $('#opType').value, at: +$('#opAt').value, w: +$('#opW').value });
      C.save(); b.classList.remove('on'); b.innerHTML = ''; C.renderAll();
    };
    $('#opDel').onclick = function () { C.snapState(); wl.open = []; C.save(); b.classList.remove('on'); b.innerHTML = ''; C.renderAll(); };
  }

  /* ---------- شاشة البداية ---------- */
  var draft = { kind: 'kitchen', shape: 'straight', lens: [300] };
  function openSetup() {
    var m = $('#setup'); if (!m) return;
    m.classList.add('on'); renderSetup();
  }
  function renderSetup() {
    var m = $('#setup'); if (!m) return;
    var shapes = draft.kind === 'kitchen'
      ? [['straight', 'مستقيم'], ['L', 'L'], ['U', 'U'], ['island', 'جزيرة']]
      : [['straight', 'حائط واحد'], ['L', 'L'], ['U', 'U']];
    if (draft.kind === 'dressing' && draft.shape === 'island') draft.shape = 'straight';
    var need = draft.shape === 'straight' ? 1 : draft.shape === 'L' ? 2 : draft.shape === 'U' ? 3 : 1;
    if (draft.lens.length !== need) draft.lens = [300, 240, 200].slice(0, need);
    var html = '<div class="sbox">' +
      '<h2>صمّم وحدتك بنفسك</h2><p class="sub">اختار النوع والشكل، وبعدها اسحب الوحدات من المكتبة</p>' +
      '<div class="ssec"><label>النوع</label><div class="seg big" data-f="kind">' +
      [['kitchen', 'مطبخ'], ['dressing', 'دريسنج']].map(function (o) { return '<button data-v="' + o[0] + '" class="' + (draft.kind === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="ssec"><label>الشكل</label><div class="seg big" data-f="shape">' +
      shapes.map(function (o) { return '<button data-v="' + o[0] + '" class="' + (draft.shape === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="ssec"><label>أطوال الحوائط (سم)</label><div class="lens">' +
      draft.lens.map(function (L, i) { return '<input type="number" dir="ltr" data-len="' + i + '" value="' + L + '" step="10" min="60" max="900"><span style="white-space:nowrap">حائط ' + ar(i + 1) + '</span>'; }).join('') +
      '</div></div>' +
      '<div class="ssec"><label>أو ابدأ من نموذج جاهز</label><div class="tpls">' +
      (draft.kind === 'kitchen'
        ? '<button data-tpl="k1">مطبخ صغير 300×240</button><button data-tpl="k2">مطبخ L 340×260</button><button data-tpl="k3">مطبخ U 400×280</button>'
        : '<button data-tpl="d1">دريسنج ٣٠٠</button><button data-tpl="d2">غرفة دريسنج L</button><button data-tpl="d3">دريسنج U</button>') +
      '</div></div>' +
      '<button class="go" id="setupGo">ابدأ التصميم</button>' +
      (C.load() ? '<button class="ghost" id="setupResume">رجّع آخر تصميم</button>' : '') +
      '</div>';
    m.innerHTML = html;
    m.querySelectorAll('[data-f] button').forEach(function (b) {
      b.onclick = function () { draft[b.parentNode.dataset.f] = b.dataset.v; renderSetup(); };
    });
    m.querySelectorAll('[data-len]').forEach(function (inp) {
      inp.onchange = function () { draft.lens[+inp.dataset.len] = clamp(+inp.value || 300, 60, 900); };
    });
    m.querySelectorAll('[data-tpl]').forEach(function (b) {
      b.onclick = function () {
        var t = b.dataset.tpl;
        if (t === 'k1') { draft = { kind: 'kitchen', shape: 'straight', lens: [300] }; }
        if (t === 'k2') { draft = { kind: 'kitchen', shape: 'L', lens: [340, 260] }; }
        if (t === 'k3') { draft = { kind: 'kitchen', shape: 'U', lens: [400, 280] }; }
        if (t === 'd1') { draft = { kind: 'dressing', shape: 'straight', lens: [300] }; }
        if (t === 'd2') { draft = { kind: 'dressing', shape: 'L', lens: [300, 260] }; }
        if (t === 'd3') { draft = { kind: 'dressing', shape: 'U', lens: [360, 260] }; }
        start();
      };
    });
    $('#setupGo').onclick = start;
    if ($('#setupResume')) $('#setupResume').onclick = function () { var s = C.load(); if (s) { C.S = s; C.H = []; boot(); } };
  }
  function start() {
    C.S = C.newPlan(draft.kind, draft.shape, draft.lens.slice());
    C.H = []; C.save(); boot();
  }
  function boot() {
    var m = $('#setup'); if (m) { m.classList.remove('on'); m.innerHTML = ''; }
    $('#app').classList.add('on');
    document.body.classList.toggle('dressing', C.S.kind === 'dressing');
    activeWall = 0; activeCat = null;
    C.renderAll();
  }
  window.TDOPEN = openSetup;

  /* ---------- تشغيل ---------- */
  /* ---------- ديمو للعرض (?demo=k) ---------- */
  function demo() {
    var q = new URLSearchParams(location.search).get('demo');
    if (!q) return false;
    if (q === 'd') {
      C.S = C.newPlan('dressing', 'straight', [360]);
      C.S.walls[0].open = [{ type: 'door', at: 300, w: 60 }];
      [['dr-double', 90], ['ds-shelf', 60], ['ds-shoe', 60], ['dv-vanity', 90], ['dr-long', 60]].forEach(function (a) {
        var r = item(a[0]); if (!r) return;
        C.S.units.push({ uid: C.S.uid++, itemId: a[0], cat: r.c.id, type: r.it.type, w: a[1], h: r.c.h, d: r.c.d,
          doors: r.it.doors || 1, drawers: r.it.drawers || 3, shelves: r.it.shelves || 3, rails: r.it.rails || 1,
          glass: !!r.it.glass, mat: D.materials[0].id, color: D.materials[0].colors[0].hex, handle: 'bar',
          wall: 0, x: C.unitsOn(0).reduce(function (t, u) { return Math.max(t, u.x + u.w); }, 0), gap: 0, short: r.it.name });
      });
      C.H = []; C.save(); boot();
      if (new URLSearchParams(location.search).get('sel')) select(C.S.units[0].uid);
      return true;
    }
    C.S = C.newPlan('kitchen', 'L', [340, 260]);
    C.S.walls[0].open = [{ type: 'window', at: 150, w: 100 }];
    function add(id, wall, w) {
      var r = item(id); if (!r) return;
      var u = { uid: C.S.uid++, itemId: id, cat: r.c.id, type: r.it.type, w: w || r.it.w, h: r.c.h, d: r.c.d,
        doors: r.it.doors || 1, drawers: r.it.drawers || 3, shelves: r.it.shelves || 3, glass: !!r.it.glass,
        rails: r.it.rails || 1, mat: D.materials[0].id, color: D.materials[0].colors[0].hex, handle: 'bar',
        wall: wall, x: firstFree(wall, w || r.it.w), gap: 0, short: r.it.name };
      C.S.units.push(u);
    }
    function addAt(id, wall, w, x) {
      var r = item(id); if (!r) return;
      C.S.units.push({ uid: C.S.uid++, itemId: id, cat: r.c.id, type: r.it.type, w: w || r.it.w, h: r.c.h, d: r.c.d,
        doors: r.it.doors || 1, drawers: r.it.drawers || 3, shelves: r.it.shelves || 3, glass: !!r.it.glass,
        rails: r.it.rails || 1, mat: D.materials[0].id, color: D.materials[0].colors[0].hex, handle: 'bar',
        wall: wall, x: x, gap: 0, short: r.it.name });
    }
    add('kb-door2', 0, 80); add('kb-sink', 0, 80); add('kb-hob', 0, 60); add('kb-dr3', 0, 60); add('kb-door1', 0, 40);
    add('kt-fridge', 1, 70); add('kb-door2', 1, 80); add('kb-dw', 1, 60);
    /* وحدات علوية فوق الوحدات السفلية — الحيطة ٠ فيها شباك من ١٥٠ لـ٢٥٠ فبنحط العلوي بره الشباك */
    addAt('kw-door2', 0, 80, 60); addAt('kw-glass', 0, 60, 268);
    /* ?bad=1: وحدة علوية فوق الشباك عشان نشوف التنبيه ومنع التركيب */
    if (new URLSearchParams(location.search).get('bad')) addAt('kw-glass', 0, 60, 190);
    if (new URLSearchParams(location.search).get('fixit')) setTimeout(function () {
      var b = document.querySelector('#warns [data-fix]'); if (b) b.click();
    }, 700);
    addAt('kw-open', 1, 50, 210);
    var pals = ['#c9a978', '#f2efe9', '#8b8a86', '#d9b98a'];  /* ديمو بألوان فاتحة واقعية — البني الغامق كان بيبان كأنه بَانِل غلط */
    C.S.units.forEach(function (u, i) { u.color = pals[i % pals.length]; });
    C.S.units.forEach(function (u) { if (u.cat === 'kwall') u.color = '#d9b98a'; });
    C.H = []; C.save(); boot();
    var q2 = new URLSearchParams(location.search);
    if (q2.get('sel')) select(C.S.units[0].uid);
    if (q2.get('v3d')) setTimeout(function () { if (window.TD3D) window.TD3D.open(); }, 300);
    return true;
  }

  function init() {
    var hp = (location.hash || '').match(/^#p=(.+)$/);
    if (hp) {
      var payload = hp[1], stored = null;
      try { stored = localStorage.getItem('tdplan-shared-src'); } catch (e) {}
      C.useKey(C.KEY2);
      var sh = (stored === payload) ? C.load() : null;
      if (!sh) {
        sh = C.decodePlan(payload);
        if (sh) { try { localStorage.setItem('tdplan-shared-src', payload); } catch (e) {} }
      }
      if (sh) {
        C.S = sh; C.H = []; boot();
        var uu = $('#btnUndo'); if (uu) uu.onclick = function () { C.undo(); };
        var nn = $('#btnNew'); if (nn) nn.onclick = function () { if (confirm('تبدأ تصميم جديد؟ التصميم الحالي هيتشال.')) { localStorage.removeItem(C.KEY); localStorage.removeItem(C.KEY2); C.useKey(C.KEY); C.S = null; C.H = []; openSetup(); } };
        return;
      }
    }
    if (demo()) { var u0 = $('#btnUndo'); if (u0) u0.onclick = function () { C.undo(); };
      var n0 = $('#btnNew'); if (n0) n0.onclick = function () { localStorage.removeItem('tdplan-v1'); C.S = null; openSetup(); };
      return; }
    var saved = C.load();
    if (saved) { C.S = saved; C.H = []; boot(); }
    else openSetup();
    var u = $('#btnUndo'); if (u) u.onclick = function () { C.undo(); };
    var n = $('#btnNew'); if (n) n.onclick = function () { if (confirm('تبدأ تصميم جديد؟ التصميم الحالي هيتشال.')) { localStorage.removeItem('tdplan-v1'); C.S = null; C.H = []; openSetup(); } };
    document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); C.undo(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
