/* Top Design — search by product name (Arabic normalised), images only */
(function () {
  var IDX = null, LOADING = 0, WAITERS = [], CUR = { q: '', chip: '' };
  function norm(s) {
    s = String(s || '');
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/[ىي]/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    s = s.replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ');
    return s.replace(/\s+/g, ' ').trim().toLowerCase();
  }
  var SYN = [
    ['جزامه', 'مدخل'], ['احذيه', 'مدخل'], ['شوز', 'مدخل'], ['مدخل', 'مدخل'],
    ['تي في', 'شاشه'], ['تيفي', 'شاشه'], ['tv', 'شاشه'], ['شاشه', 'شاشه'],
    ['دولاب', 'دولاب'], ['دريسنج', 'دريسنج'], ['ملابس', 'دريسنج'], ['غرفه ملابس', 'دريسنج'],
    ['مطبخ', 'مطبخ'], ['مطابخ', 'مطبخ'],
    ['سرير', 'سرير'], ['غرفه نوم', 'سرير'], ['نوم', 'سرير'],
    ['ركنه', 'ركنه'], ['كنبه', 'ركنه'], ['انتريه', 'ركنه'], ['كنب', 'ركنه'],
    ['مكتبه', 'مكتبه'], ['شلف', 'مكتبه'], ['رفوف', 'مكتبه'],
    ['سفره', 'سفره'], ['ترابيزه', 'سفره'], ['طاوله', 'سفره'],
    ['مكتب', 'مكتب'], ['حمام', 'حمام'], ['حوض', 'حمام'], ['دش', 'حمام'],
    ['مطبخ امريكاني', 'مطبخ'], ['جزيره', 'مطبخ'], ['مفتوح', 'مفتوح'],
    ['مقفول', 'مقفول'], ['معلقه', 'معلقه'], ['ارضيه', 'ارضيه'], ['كامله', 'كامله']
  ];
  var SECOF = {};
  function expand(tok) {
    var out = [tok];
    for (var i = 0; i < SYN.length; i++) {
      var a = norm(SYN[i][0]), b = norm(SYN[i][1]);
      if (tok === a || tok.indexOf(a) === 0 || a.indexOf(tok) === 0) {
        if (out.indexOf(b) < 0) out.push(b);
      }
    }
    return out;
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 9;
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prev = cur.slice();
    }
    return prev[n];
  }
  function load(cb) {
    if (IDX) return cb();
    WAITERS.push(cb);
    if (LOADING) return;
    LOADING = 1;
    var s = document.createElement('script');
    s.src = '/td-search-index.js?v=20261225-1';
    s.onload = s.onerror = function () {
      IDX = window.TD_SIDX || { s: [], i: [], c: {} };
      for (var i = 0; i < IDX.s.length; i++) SECOF[i] = norm(IDX.s[i]);
      var w = WAITERS; WAITERS = []; for (var j = 0; j < w.length; j++) try { w[j](); } catch (e) {}
    };
    document.head.appendChild(s);
  }
  function run(q) {
    var nq = norm(q);
    if (!nq) return [];
    var toks = nq.split(' ');
    var ex = [];
    for (var i = 0; i < toks.length; i++) ex.push(expand(toks[i]));
    var out = [];
    for (var k = 0; k < IDX.i.length; k++) {
      var it = IDX.i[k], nm = it[3] || (it[3] = norm(it[0])), sec = SECOF[it[2]] || '';
      var ok = 0;
      for (var t = 0; t < ex.length; t++) {
        var hit = 0;
        for (var e = 0; e < ex[t].length; e++) {
          if (nm.indexOf(ex[t][e]) > -1 || sec.indexOf(ex[t][e]) > -1) { hit = 1; break; }
        }
        if (hit) ok++;
      }
      if (ok === ex.length) out.push(it);
    }
    if (!out.length) {
      for (var k2 = 0; k2 < IDX.i.length; k2++) {
        var it2 = IDX.i[k2], nm2 = it2[3] || (it2[3] = norm(it2[0]));
        var words = nm2.split(' ');
        var good = true;
        for (var t2 = 0; t2 < ex.length && good; t2++) {
          var found = 0;
          for (var e2 = 0; e2 < ex[t2].length && !found; e2++) {
            var q2 = ex[t2][e2];
            if (q2.length < 3) { found = 1; break; }
            for (var w2 = 0; w2 < words.length; w2++) {
              if (lev(q2, words[w2]) <= 1 || words[w2].indexOf(q2) === 0 || q2.indexOf(words[w2]) === 0) { found = 1; break; }
            }
          }
          if (!found) good = false;
        }
        if (good) out.push(it2);
      }
    }
    return out;
  }
  function chipList(items) {
    var cnt = {}, i;
    for (i = 0; i < items.length; i++) cnt[items[i][2]] = (cnt[items[i][2]] || 0) + 1;
    var best = -1, bn = 0;
    for (var k in cnt) if (cnt[k] > bn) { bn = cnt[k]; best = +k; }
    if (best < 0) return { chips: [], sec: '' };
    var sec = IDX.s[best];
    var raw = (IDX.c && IDX.c[sec]) || [];
    var out = [];
    for (i = 0; i < raw.length && out.length < 6; i++) {
      var w = raw[i];
      if (!w || w.length < 3) continue;
      var n = 0;
      for (var j = 0; j < items.length; j++) if (items[j][2] === best && norm(items[j][0]).indexOf(norm(w)) > -1) n++;
      if (n >= 3) out.push([w, n]);
    }
    return { chips: out, sec: sec, key: best };
  }
  function paint(res, items, q) {
    res = (document.querySelector('.tdh-s .tdh-res') || res);
    var cl = chipList(items);
    var h = '';
    if (cl.chips.length) {
      h += '<div class="tds-chips">';
      for (var i = 0; i < cl.chips.length; i++) {
        var on = CUR.chip === cl.chips[i][0] ? ' on' : '';
        h += '<button type="button" class="tds-chip' + on + '" data-w="' + cl.chips[i][0] + '">' + cl.chips[i][0] + ' (' + cl.chips[i][1] + ')</button>';
      }
      h += '</div>';
    }
    var list = items, q2 = CUR.chip ? norm(CUR.chip) : '';
    if (q2) {
      var f = [];
      for (var j = 0; j < list.length; j++) if (norm(list[j][0]).indexOf(q2) > -1) f.push(list[j]);
      if (f.length) list = f;
    }
    h += '<div class="tds-h">' + (cl.sec ? cl.sec + ' · ' : '') + list.length + ' نتيجة</div>';
    h += '<div class="tds-grid">';
    var lim = Math.min(list.length, CUR.more ? 200 : 60);
    for (var k = 0; k < lim; k++) {
      h += '<button type="button" class="tds-i" data-k="' + IDX.i.indexOf(list[k]) + '"><img loading="lazy" alt="" src="/' + String(list[k][1]).replace(/^\/+/, '') + '"></button>';
    }
    h += '</div>';
    if (list.length > lim) h += '<button type="button" class="tds-more">شوف باقي ' + (list.length - lim) + '</button>';
    res.innerHTML = h;
    res.setAttribute('data-tds', '1');
    res.style.display = 'block';
    window.__tdsList = list;
    res.onclick = function (e) {
      var cell = e.target.closest ? e.target.closest('.tds-i') : null;
      if (cell) {
        e.preventDefault(); e.stopPropagation();
        var it = window.__tdsList[+cell.getAttribute('data-k')];
        if (it) {
          var src = String(it[1]).replace(/^\/+/, '');
          var card = null;
          try { card = document.querySelector('.card img[src="' + src + '"],.kcard img[src="' + src + '"]'); } catch (e) {}
          if (card) { var host = card.closest('.card,.kcard') || card; host.click(); return; }
          var m = src.match(/([A-Za-z]{2,4})[-\/]?(\d{1,5})/);
          if (m) {
            var c2 = m[1].toUpperCase() + '-' + m[2];
            var el = document.querySelector('[data-code="' + c2 + '"]');
            if (el) { var h2 = el.closest('.card,.kcard') || el; if (h2) { h2.click(); return; } }
          }
          if (m) { var code = m[1].toUpperCase() + '-' + m[2]; location.href = '/pic.html?c=' + encodeURIComponent(code); return; }
          if (window.__tdOpenItem) { window.__tdOpenItem({ src: src, title: it[0], code: '', cat: '', real: false, price: '' }); }
          return;
        }
      }
      var chip = e.target.closest ? e.target.closest('.tds-chip') : null;
      if (chip) { CUR.chip = chip.getAttribute('data-w'); CUR.more = 0; paint(null, run(CUR.q), CUR.q); return; }
      var more = e.target.closest ? e.target.closest('.tds-more') : null;
      if (more) { CUR.more = 1; paint(null, run(CUR.q), CUR.q); return; }
    };
  }
  function attach() {
    var sp = document.querySelector('.tdh-s');
    if (!sp) return;
    var inp = sp.querySelector('input[type=search]');
    var res = sp.querySelector('.tdh-res');
    if (!inp || !res || sp.getAttribute('data-tds-on')) return;
    sp.setAttribute('data-tds-on', '1');
    var t = null;
    inp.addEventListener('input', function () {
      var q = inp.value.trim();
      CUR.q = q; CUR.chip = ''; CUR.more = 0;
      if (!q) { res.innerHTML = ''; return; }
      if (/^[A-Za-z]{1,3}-?\d{1,4}$/.test(q.replace(/\s+/g, ''))) return;
      clearTimeout(t);
      t = setTimeout(function () { load(function () { paint(null, run(q), q); }); }, 230);
    });
    document.addEventListener('click', function (e) {
      var rr = document.querySelector('.tdh-s .tdh-res'); if (!rr || !e.target.closest || !e.target.closest('.tdh-s')) return;
      res = rr;
      var chip = e.target.closest('.tds-chip');
      if (chip) { CUR.chip = chip.getAttribute('data-w'); CUR.more = 0; paint(null, run(CUR.q), CUR.q); return; }
      var more = e.target.closest('.tds-more');
      if (more) { CUR.more = 1; paint(null, run(CUR.q), CUR.q); return; }
      var cell = e.target.closest('.tds-i');
      if (cell) {
        var it = window.__tdsList[+cell.getAttribute('data-k')];
        if (!it) return;
        var sec = IDX.s[it[2]] || '';
        if (window.__tdOpenItem) window.__tdOpenItem({ src: String(it[1]).replace(/^\/+/, ''), title: it[0], code: '', cat: '', real: false, price: '' });
        else location.href = '/' + String(it[1]).replace(/^\/+/, '');
      }
    });
    var css = document.createElement('style');
    css.textContent = '.tds-chips{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px 2px}.tds-chip{border:1px solid #e2d6bf;background:#fff;color:#4a3f31;font:700 11.5px/1 system-ui;padding:7px 10px;border-radius:999px}.tds-chip.on{background:#2b2118;color:#fff;border-color:#2b2118}.tds-h{font:700 11.5px/1.4 system-ui;color:#8a7d6a;padding:8px 12px 4px}.tds-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:6px;padding:0 10px 10px;width:100%;box-sizing:border-box;overflow:hidden}.tds-i{display:block;width:100%!important;padding:0;border:0;background:#f1eade;border-radius:10px;overflow:hidden;aspect-ratio:1/1;min-width:0}.tds-i img{width:100%;height:100%;object-fit:cover;display:block}@media(min-width:700px){.tds-grid{grid-template-columns:repeat(4,1fr)!important}}.tds-more{margin:0 10px 12px;padding:10px;width:calc(100% - 20px);border-radius:10px;border:1px solid #e2d6bf;background:#fff;font:700 12px/1 system-ui;color:#4a3f31}';
    document.head.appendChild(css);
  }
  function boot() { attach(); setTimeout(attach, 1200); setTimeout(attach, 3000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
