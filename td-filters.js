/* توب ديزاين — شريط الفلاتر (المرحلة ٣)
   الفلاتر بتتبني من نص وصف كل تصميم في القسم نفسه، وبيظهر منها بس اللي ليه قيم فعلية.
   مفيش بيانات مخترعة: أي فلتر مالوش قيم في القسم مش بيظهر خالص. */
(function () {
  'use strict';
  var COLORS = {
    'أبيض': ['أبيض', 'بيضاء', 'لابيض'],
    'أسود': ['أسود', 'سوداء'],
    'جوز': ['جوز'],
    'بلوط': ['بلوط'],
    'رمادي': ['رمادي', 'رمادية'],
    'بيج': ['بيج'],
    'بني': ['بني', 'بنية'],
    'طيني': ['طيني'],
    'أخضر': ['أخضر', 'خضراء'],
    'أزرق': ['أزرق', 'زرقاء'],
    'ذهبي': ['ذهبي', 'دهبي', 'نحاسي'],
    'كريمي': ['كريمي', 'كريم'],
    'وردي': ['وردي', 'روز']
  };
  var SHAPES = {
    'مودرن': ['مودرن', 'عصري', 'حديث', 'معاصر'],
    'كلاسيك': ['كلاسيك', 'كلاسيكي'],
    'مينيمال': ['مينيمال', 'بسيط', 'بسيطة'],
    'مقوّس': ['مقوّس', 'مقوس', 'قوس', 'منحني', 'منحنية', 'دائري', 'دائرية'],
    'مستقيم': ['مستقيم', 'خطوط نظيفة', 'هندسي']
  };
  var MIN_GROUP = 2;   /* لازم على الأقل قيمتين في المجموعة */
  var MIN_CARDS = 3;   /* وكل قيمة لازم عليها ٣ كروت على الأقل */

  function txt(c) {
    var t = c.querySelector('.tdn');
    var s = (t && t.textContent) || '';
    if (!s) { var im = c.querySelector('img'); s = (im && (im.getAttribute('data-nm') || im.alt)) || ''; }
    return String(s).replace(/\s+/g, ' ').trim();
  }
  function pick(map, s) {
    var out = [];
    for (var k in map) { if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
      var ws = map[k];
      for (var i = 0; i < ws.length; i++) { if (s.indexOf(ws[i]) > -1) { out.push(k); break; } }
    }
    return out;
  }
  function build() {
    var gal = document.getElementById('gal');
    if (!gal || gal.getAttribute('data-tdf')) return;
    var cards = [].slice.call(gal.querySelectorAll('.kcard'));
    if (cards.length < 12) return;
    gal.setAttribute('data-tdf', '1');
    var meta = cards.map(function (c) { var s = txt(c); return { c: c, s: s, col: pick(COLORS, s), shp: pick(SHAPES, s) }; });
    var groups = [
      { key: 'col', title: 'اللون', map: COLORS },
      { key: 'shp', title: 'الشكل', map: SHAPES }
    ].map(function (g) {
      var counts = {};
      meta.forEach(function (m) { (m[g.key] || []).forEach(function (v) { counts[v] = (counts[v] || 0) + 1; }); });
      var vals = Object.keys(counts).filter(function (v) { return counts[v] >= MIN_CARDS; })
        .sort(function (a, b) { return counts[b] - counts[a]; });
      return { key: g.key, title: g.title, vals: vals, counts: counts };
    }).filter(function (g) { return g.vals.length >= MIN_GROUP; });
    if (!groups.length) { gal.removeAttribute('data-tdf'); return; }

    var bar = document.createElement('div');
    bar.className = 'tdfb';
    var html = '<div class="tdfb-row">';
    groups.forEach(function (g) {
      html += '<span class="tdfb-lab">' + g.title + '</span>';
      g.vals.forEach(function (v) {
        html += '<button type="button" class="tdfb-chip" data-g="' + g.key + '" data-v="' + v + '">' + v +
                '<i>' + g.counts[v] + '</i></button>';
      });
    });
    html += '</div><div class="tdfb-row tdfb-row2">' +
      '<select class="tdfb-sort" aria-label="ترتيب التصميمات">' +
      '<option value="">الترتيب الافتراضي</option>' +
      '<option value="az">الاسم: أ – ي</option>' +
      '<option value="za">الاسم: ي – أ</option>' +
      '</select>' +
      '<button type="button" class="tdfb-clear">مسح الفلاتر</button>' +
      '<span class="tdfb-count"></span></div>';
    bar.innerHTML = html;
    var _slot=document.getElementById('tdfbSlot');
    if(_slot){_slot.appendChild(bar);_slot.style.minHeight='0';}
    else{gal.parentNode.insertBefore(bar, gal);}

    var act = { col: {}, shp: {} };
    var sortEl = bar.querySelector('.tdfb-sort');
    var countEl = bar.querySelector('.tdfb-count');

    function apply() {
      var shown = 0;
      meta.forEach(function (m) {
        var ok = true;
        ['col', 'shp'].forEach(function (k) {
          var sel = Object.keys(act[k]);
          if (sel.length && !sel.some(function (v) { return (m[k] || []).indexOf(v) > -1; })) ok = false;
        });
        m.c.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      var on = Object.keys(act.col).length + Object.keys(act.shp).length;
      countEl.textContent = shown + ' تصميم ظاهر';
      bar.classList.toggle('tdfb-on', on > 0);
    }
    function sort() {
      var v = sortEl.value;
      if (!v) return;
      var arr = meta.slice().sort(function (a, b) { return a.s.localeCompare(b.s, 'ar'); });
      if (v === 'za') arr.reverse();
      var frag = document.createDocumentFragment();
      arr.forEach(function (m) { frag.appendChild(m.c.parentNode && m.c.parentNode.classList.contains('pincard') ? m.c.parentNode : m.c); });
      gal.appendChild(frag);
      apply();
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.tdfb-chip') : null;
      if (b) {
        var g = b.getAttribute('data-g'), v = b.getAttribute('data-v');
        if (act[g][v]) { delete act[g][v]; b.classList.remove('on'); } else { act[g][v] = 1; b.classList.add('on'); }
        apply(); return;
      }
      if (e.target.closest && e.target.closest('.tdfb-clear')) {
        act = { col: {}, shp: {} };
        [].forEach.call(bar.querySelectorAll('.tdfb-chip.on'), function (c) { c.classList.remove('on'); });
        sortEl.value = ''; apply();
      }
    });
    sortEl.addEventListener('change', sort);
    apply();
  }
  function style() {
    if (document.getElementById('tdfb-css')) return;
    var st = document.createElement('style');
    st.id = 'tdfb-css';
    st.textContent =
      '.tdfb{background:#fffdf8;border:1px solid var(--line,#e8dfcc);border-radius:16px;padding:10px 12px;margin:0 0 14px}' +
      '.tdfb-row{display:flex;gap:8px;align-items:center;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch}' +
      '.tdfb-row2{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}' +
      '.tdfb-lab{font-size:12px;font-weight:800;color:#8a7b5f;white-space:nowrap}' +
      '.tdfb-chip{display:inline-flex;align-items:center;gap:5px;flex:0 0 auto;background:#fff;border:1.5px solid var(--line,#e8dfcc);color:#2f2a22;font:inherit;font-size:12.5px;font-weight:700;padding:7px 11px;border-radius:999px;cursor:pointer}' +
      '.tdfb-chip i{font-style:normal;font-size:11px;color:#a2937a;font-weight:700}' +
      '.tdfb-chip.on{background:var(--gold,#b8860b);border-color:var(--gold,#b8860b);color:#fff}' +
      '.tdfb-chip.on i{color:#fff;opacity:.85}' +
      '.tdfb-sort{font:inherit;font-size:12.5px;font-weight:700;padding:7px 10px;border-radius:10px;border:1.5px solid var(--line,#e8dfcc);background:#fff;color:#2f2a22}' +
      '.tdfb-clear{font:inherit;font-size:12.5px;font-weight:800;padding:7px 12px;border-radius:10px;border:1.5px solid #e0d6c2;background:#f6efe1;color:#7a5f1f;cursor:pointer}' +
      '.tdfb-count{font-size:12px;color:#8a7b5f;font-weight:700;margin-inline-start:auto}' +
      '@media(max-width:560px){.tdfb{padding:9px 10px}.tdfb-chip{font-size:12px;padding:6px 10px}}';
    document.head.appendChild(st);
  }
  function go() { style(); build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('load', function () { setTimeout(go, 300); });
  var t = 0, iv = setInterval(function () { go(); if (++t > 12) clearInterval(iv); }, 600);
})();
