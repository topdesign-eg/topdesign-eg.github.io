/* توب ديزاين — أسعار الموقع من خدمة الأسعار + التعديل المباشر من الكارت
   بيقرا الأسعار من الـ endpoint ويحطها فوق الأسعار الافتراضية في pixel.js،
   ولو الخدمة وقعت أو اتأخرت، الأسعار تفضل زي ما هي والموقع يشتغل عادي.
   ولو فيه جلسة دخول للوحة التحكم على الجهاز (td_tok)، بيظهر زرار «تعديل الأسعار»،
   والضغط على أي سعر بيفتح خانة تعديل مكانه، والحفظ بيمشي بجلسة الدخول نفسها. */
(function () {
  'use strict';
  var API = window.TD_PRICES_API || 'https://topdesign-prices.muhammadalsadiqibrahim.workers.dev';
  window.TD_PRICES_API = API;

  var PAGES = {
    '/bath.html': 'bath', '/tv-units.html': 'tv', '/kitchens.html': 'kitchen',
    '/dressing.html': 'dressing', '/bedrooms.html': 'bedrooms', '/living.html': 'living',
    '/dining.html': 'dining', '/kids.html': 'kids', '/corners.html': 'corners',
    '/wardrobes.html': 'wardrobe', '/library.html': 'library', '/desks.html': 'desk',
    '/entry.html': 'entry'
  };
  var SEC = PAGES[location.pathname] || '';
  var LKEY = 'td_price_key';
  var PROXY = 'https://td-proxy.muhammadalsadiqibrahim.workers.dev/';
  function tok() { try { return localStorage.getItem('td_tok') || ''; } catch (e) { return ''; } }
  function authHdr() { var t = tok(); return t ? { 'Authorization': 'Bearer ' + t } : {}; }
  var EKEY = 'td_edit_on';
  var OV = {};
  window.TD_PRICE_OV = OV; /* نسخة مقروءة لملف prices.js عشان يعرف السعر اللي اتعدل من الموبايل */
  var IMGS = {};
  var KEY = '';

  function norm(k) { return String(k == null ? '' : k).trim().toUpperCase(); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function lat(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
                    .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  function hasNum(v) { return /[0-9]/.test(lat(v)); }
  function priceHTML(v) {
    var d = hasNum(v);
    return '<span dir="ltr" style="unicode-bidi:isolate">' + esc(lat(v)) + '</span>' + (d ? ' <span class="pc">جنيه</span>' : '');
  }
  function base() { return String(API).replace(/\/+$/, ''); }
  function read(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function write(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function sread(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function swrite(k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }

  /* ---------- الأسعار ---------- */
  function hash(s) {
    var h = 5381, i = s.length;
    while (i) h = ((h * 33) ^ s.charCodeAt(--i)) >>> 0;
    return h.toString(36);
  }
  function keyOf(c) {
    if (!c || !c.getAttribute) return norm(SEC);
    var k = c.getAttribute('data-code');
    if (k) return norm(k);
    var id = c.getAttribute('data-id');
    if (id) return 'TD-' + norm(id);
    var im = c.querySelector('img');
    var src = im ? (im.getAttribute('src') || '') : '';
    if (!src) return '';
    var orig = im.getAttribute('data-orig') || src;
    return norm(secOf(c) || 'x') + '-H' + hash(orig);
  }
  function valFor(card) {
    var ck = keyOf(card);
    if (ck && OV[ck]) return OV[ck];
    var sc = card ? secOf(card) : SEC;
    if (sc && OV[norm(sc)]) return OV[norm(sc)];
    return '';
  }
  function ensurePrice(c) {
    if (c.querySelector('.pprice')) return;
    if (!c.querySelector('img')) return;
    var d = document.createElement('div');
    d.className = 'pprice';
    d.innerHTML = '<span class="pl">يبدأ من</span><b class="mut"><span dir="ltr" style="unicode-bidi:isolate">بيتحدد حسب المقاس</span></b>';
    var act = c.querySelector('.tdact');
    if (act && act.parentNode === c) c.insertBefore(d, act); else c.appendChild(d);
  }
  function setPrice(p, v) {
    var b = p.querySelector('b');
    if (!b) return;
    var want = lat(v) + (hasNum(v) ? ' جنيه' : '');
    if ((b.textContent || '').replace(/\s+/g, ' ').trim() === want) return;
    b.innerHTML = priceHTML(v);
    if (hasNum(v)) b.className = String(b.className).replace(/\bmut\b/g, '').trim();
    else if (String(b.className).indexOf('mut') < 0) b.className = (b.className ? b.className + ' ' : '') + 'mut';
  }
  function byText(t) {
    t = t || '';
    if (t.indexOf('مطابخ') >= 0 || t.indexOf('مطبخ') >= 0) return 'kitchen';
    if (t.indexOf('دريسنج') >= 0) return 'dressing';
    if (t.indexOf('أطفال') >= 0 || t.indexOf('اطفال') >= 0) return 'kids';
    if (t.indexOf('سفرة') >= 0 || t.indexOf('سفره') >= 0 || t.indexOf('طاولات') >= 0) return 'dining';
    if (t.indexOf('أركان') >= 0 || t.indexOf('اركان') >= 0 || t.indexOf('ركن') >= 0 || t.indexOf('انتريه') >= 0) return 'corners';
    if (t.indexOf('نوم') >= 0) return 'bedrooms';
    if (t.indexOf('ريسيبشن') >= 0 || t.indexOf('ريسبشن') >= 0 || t.indexOf('ليفينج') >= 0 || t.indexOf('ليفنج') >= 0 || t.indexOf('صالون') >= 0) return 'living';
    if (t.indexOf('حمام') >= 0) return 'bath';
    if (t.indexOf('شاشة') >= 0 || t.indexOf('تلفزيون') >= 0) return 'tv';
    if (t.indexOf('دولاب') >= 0) return 'wardrobe';
    if (t.indexOf('مكتبات') >= 0 || t.indexOf('مكتبة') >= 0) return 'library';
    if (t.indexOf('مكتب') >= 0) return 'desk';
    if (t.indexOf('مدخل') >= 0 || t.indexOf('مداخل') >= 0) return 'entry';
    return '';
  }
  function secOf(c) {
    if (SEC) return SEC;
    var el = c.querySelector('.c');
    var t = el ? el.textContent : '';
    if (!t) { var h = document.querySelector('h1'); t = h ? h.textContent : ''; }
    return byText(t);
  }
  function applyOne(c) {
    var ps = c.querySelectorAll('.pprice');
    if (!ps.length) return;
    var v = valFor(c);
    for (var i = 0; i < ps.length; i++) {
      if (ps[i].querySelector('.tdpe')) continue;
      if (!/[0-9\u0660-\u0669]/.test(ps[i].textContent || '')) continue;
      if (v) setPrice(ps[i], v);
    }
    /* بعض الكروت فيها بلوك سعر مكرر — نشيل الزيادة عشان السعر ما يظهرش مرتين */
    if (ps.length > 1) {
      var first = ps[0];
      var fl = first.querySelector('.pl');
      var ft = fl ? fl.textContent.trim() : '';
      for (var j = ps.length - 1; j > 0; j--) {
        var l2 = ps[j].querySelector('.pl');
        var t2 = l2 ? l2.textContent.trim() : '';
        if (t2 === ft && ps[j].parentNode) ps[j].parentNode.removeChild(ps[j]);
      }
    }
  }
  var EDIT = null;
  function editMode() { if (EDIT === null) EDIT = editOn(); return EDIT; }
  function apply() {
    var els = document.querySelectorAll('.card, figure.kcard');
    var ed = editMode();
    for (var i = 0; i < els.length; i++) {
      if (ed) ensurePrice(els[i]);
      applyOne(els[i]);
    }
    applyHidden();
    applyTexts();
    patchPdp();
    applyImages();
    sweepLegacy();
    applyOrder();
  }
  /* ---------- نصوص الموقع والتواصل ---------- */
  function fitAnn(off) {
    var badge = off.parentNode;
    off.style.whiteSpace = 'nowrap';
    off.style.maxWidth = 'none';
    off.style.width = 'auto';
    off.style.overflow = 'visible';
    if (badge) { badge.style.maxWidth = 'none'; badge.style.flex = '0 0 auto'; }
    var host = off.closest('.tdnb-in') || document.querySelector('.tdnb');
    var limit = host ? host.getBoundingClientRect().right - 10 : 9999;
    var size = 13;
    off.style.fontSize = size + 'px';
    var guard = 0;
    while (off.getBoundingClientRect().right > limit && size > 9 && guard < 12) {
      size -= 0.5;
      off.style.fontSize = size + 'px';
      guard++;
    }
    if (off.getBoundingClientRect().right > limit) {
      off.style.maxWidth = Math.max(60, limit - off.getBoundingClientRect().left) + 'px';
      off.style.overflow = 'hidden';
      off.style.textOverflow = 'ellipsis';
    }
  }
  function applyTexts() {
    var ann = OV['TXT-ANN'];
    if (ann) {
      window.TD_TXT = window.TD_TXT || {};
      window.TD_TXT.ann = ann;
      var off = document.querySelector('.tdnb-badge .tdnb-off');
      if (off) {
        if (off.textContent.trim() !== ann) off.textContent = ann;
        fitAnn(off);
      } else if (window.__tdsSetAnn) {
        window.__tdsSetAnn(ann);
      } else {
        var sp = document.querySelectorAll('.tdann span');
        for (var i = 0; i < sp.length; i++) if (sp[i].textContent !== ann) sp[i].textContent = ann;
      }
    }
    if (OV['TXT-H1'] && /^\/(index\.html)?$/.test(location.pathname)) {
      var h = document.querySelector('h1');
      if (h && h.textContent.trim() !== OV['TXT-H1']) h.textContent = OV['TXT-H1'];
    }
    var ph = OV['TXT-PHONE'];
    if (ph) {
      var digits = String(ph).replace(/\D/g, '');
      var tel = document.querySelectorAll('a[href^="tel:"]');
      for (var j = 0; j < tel.length; j++) {
        tel[j].setAttribute('href', 'tel:+' + digits);
        if (/[0-9\u0660-\u0669]{6,}/.test(tel[j].textContent)) tel[j].textContent = tel[j].textContent.replace(/[0-9\u0660-\u0669]{6,}/, digits);
      }
      var wa = document.querySelectorAll('a[href*="wa.me/"]');
      for (var q = 0; q < wa.length; q++) {
        var hr = wa[q].getAttribute('href') || '';
        if (hr.indexOf('wa.me/' + digits) < 0) wa[q].setAttribute('href', hr.replace(/wa\.me\/\d+/, 'wa.me/' + digits));
      }
    }
    var hrs = OV['TXT-HOURS'];
    if (hrs) {
      var els = document.querySelectorAll('p, div, span, li');
      for (var z = 0; z < els.length; z++) {
        var e = els[z];
        if (!e.children.length && e.textContent.indexOf('ساعات العمل') === 0) { e.textContent = 'ساعات العمل: ' + hrs; break; }
      }
    }
  }
  /* ---------- إخفاء/إظهار الكروت ---------- */
  function hiddenFor(c) {
    var k = keyOf(c);
    if (!k) return false;
    var v = OV['HIDE-' + norm(k)];
    return !!v && String(v) !== '0';
  }
  function applyHidden() {
    var els = document.querySelectorAll('.card, figure.kcard');
    var ed = editOn();
    for (var i = 0; i < els.length; i++) {
      var c = els[i], h = hiddenFor(c);
      if (h && !ed) { c.style.display = 'none'; }
      else if (h) { c.style.display = ''; c.style.opacity = '.45'; c.style.outline = '2px dashed #8a2b2b'; }
      else { if (c.style.display === 'none') c.style.display = ''; c.style.opacity = ''; c.style.outline = ''; }
    }
  }
  /* ---------- ترتيب الأقسام ---------- */
  var SEC_HREF = { kitchen: 'kitchens.html', dressing: 'dressing.html', bedrooms: 'bedrooms.html', living: 'living.html', dining: 'dining.html', corners: 'corners.html', tv: 'tv-units.html', wardrobe: 'wardrobes.html', desk: 'desks.html', kids: 'kids.html', library: 'library.html', entry: 'entry.html', bath: 'bath.html' };
  function applyOrder() {
    var raw = OV['SORD'];
    if (!raw) return;
    var order = String(raw).split(',').map(function (x) { return String(x).trim().toLowerCase(); }).filter(Boolean);
    if (order.length < 2) return;
    var byHref = {}, k;
    for (k in SEC_HREF) if (Object.prototype.hasOwnProperty.call(SEC_HREF, k)) byHref[SEC_HREF[k]] = k;
    var els = document.querySelectorAll('a[href]'), groups = [];
    for (var i = 0; i < els.length; i++) {
      var a = els[i];
      var href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
      href = href.replace(/^\.\//, '').replace(/^.*\//, '');
      var sk = byHref[href];
      if (!sk || !a.parentNode) continue;
      var G = null;
      for (var g = 0; g < groups.length; g++) if (groups[g].p === a.parentNode) { G = groups[g]; break; }
      if (!G) { G = { p: a.parentNode, items: [] }; groups.push(G); }
      G.items.push({ a: a, k: sk });
    }
    for (var gi = 0; gi < groups.length; gi++) {
      var GG = groups[gi];
      if (GG.items.length < 5) continue;
      var want = order.slice();
      GG.items.forEach(function (it) { if (want.indexOf(it.k) < 0) want.push(it.k); });
      for (var w = 0; w < want.length; w++) {
        for (var q = 0; q < GG.items.length; q++) {
          if (GG.items[q].k === want[w] && GG.items[q].a.parentNode === GG.p) { GG.p.appendChild(GG.items[q].a); break; }
        }
      }
    }
  }

  /* لو أي كارت فضل عارض النطاق القديم لأي سبب، بنستبدله بالرقم الواحد */
  function sweepLegacy() {
    var pairs = [['من 7,500 لـ9,500', 'يبدأ من 8,200'], ['من 6,200 لـ8,900', 'يبدأ من 6,800']];
    var nodes = document.querySelectorAll('.pprice b, #pdp .pp b, #pdp .bar b');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], t = el.textContent || '', hit = false;
      for (var j = 0; j < pairs.length; j++) {
        if (t.indexOf(pairs[j][0]) >= 0) { t = t.split(pairs[j][0]).join(pairs[j][1]); hit = true; }
      }
      if (!hit) continue;
      var pl = el.querySelector('.pl');
      var plHTML = pl ? pl.outerHTML : '';
      el.innerHTML = plHTML + priceHTML(t.replace(/\s*جنيه\s*$/, ''));
      el.className = '';
    }
  }
  /* كارت المنتج بيفتح شيت التفاصيل بسعره من الجدول القديم — نصلّحه للسعر الجديد */
  function patchPdp() {
    var pdp = document.getElementById('pdp');
    if (!pdp || !pdp.classList.contains('on')) return;
    var big = pdp.querySelector('.pi img.big');
    var src = big ? (big.getAttribute('src') || '') : '';
    if (!src) return;
    var cards = document.querySelectorAll('.card, figure.kcard'), card = null, i;
    for (i = 0; i < cards.length; i++) {
      var im = cards[i].querySelector('img');
      if (im && im.getAttribute('src') === src) { card = cards[i]; break; }
    }
    if (!card) return;
    var v = valFor(card);
    if (!v) return;
    var pp = pdp.querySelector('.pp b');
    if (pp) { pp.innerHTML = priceHTML(v); pp.className = hasNum(v) ? '' : 'mut'; }
    var bar = pdp.querySelector('.bar b');
    if (bar) {
      var pl = bar.querySelector('.pl');
      bar.innerHTML = (pl ? pl.outerHTML : '') + priceHTML(v);
    }
  }
  function load() {
    if (!API) return;
    var ctl = window.AbortController ? new AbortController() : null;
    var opts = { cache: 'no-store' };
    if (ctl) opts.signal = ctl.signal;
    var to = setTimeout(function () { if (ctl) { try { ctl.abort(); } catch (e) {} } }, 2500);
    fetch(base() + '/prices', opts).then(function (r) { return r.json(); }).then(function (j) {
      clearTimeout(to);
      if (!j || !j.ok || !j.prices) return;
      var o = {}, k, v;
      for (k in j.prices) {
        if (!Object.prototype.hasOwnProperty.call(j.prices, k)) continue;
        v = j.prices[k];
        if (v == null) continue;
        v = String(v).trim();
        if (v) o[norm(k)] = v;
      }
      /* لو لسه التعديل مش واصل من السيرفر، بنعرض اللي المستخدم حفظه دلوقتي */
      try {
        var loc = JSON.parse(localStorage.getItem('td_pw') || '{}'), now = Date.now();
        for (var q2 in loc) {
          if (loc[q2] && loc[q2].at && now - loc[q2].at < 300000 && !o[q2]) o[q2] = loc[q2].v;
        }
      } catch (e) {}
      /* الأسماء الكبيرة هي المرجع: لو المفتاح موجود بالحالتين، الكبير هو اللي يظهر */
      for (k in j.prices) {
        if (!Object.prototype.hasOwnProperty.call(j.prices, k)) continue;
        if (String(k) !== String(k).toUpperCase()) continue;
        v = j.prices[k];
        if (v == null) continue;
        v = String(v).trim();
        if (v) o[norm(k)] = v;
      }
      OV = o; window.TD_PRICE_OV = o;
      window.TD_TXT = { ann: o['TXT-ANN'] || '' };
      /* معاينة المسودات: بباراميتر preview=1 وبتوكن اللوحة بس */
      try {
        if (/[?&]preview=1/.test(location.search) && tok()) {
          fetch(PROXY + 'prices', { headers: authHdr() }).then(function (r2) { return r2.json(); }).then(function (j2) {
            if (!j2 || !j2.ok || !j2.prices) return;
            var ch = 0, dk, vv;
            for (dk in j2.prices) {
              if (!Object.prototype.hasOwnProperty.call(j2.prices, dk)) continue;
              if (String(dk).indexOf('DRAFT-') !== 0) continue;
              var kk = norm(String(dk).slice(6));
              vv = String(j2.prices[dk] == null ? '' : j2.prices[dk]).trim();
              if (vv === '#DEL') { delete OV[kk]; ch++; } else if (vv) { OV[kk] = vv; ch++; }
            }
            if (ch) { try { window.TD_TXT = { ann: OV['TXT-ANN'] || '' }; } catch (e) {} apply(); }
          }).catch(function () {});
        }
      } catch (e) {}
      /* شبكة أمان: خدمة الأسعار أحيانًا بترجع النطاقات القديمة من نسخة مخزّنة عندها،
         فبنحوّلها للأسعار اللي محمد اعتمدها (مطبخ 8,200 / دريسنج 6,800). */
      var LEG = { KITCHEN: 'من 7,500 لـ9,500', DRESSING: 'من 6,200 لـ8,900' };
      var NEWV = { KITCHEN: 'يبدأ من 8,200', DRESSING: 'يبدأ من 6,800' };
      for (var lk in LEG) { if (Object.prototype.hasOwnProperty.call(o, lk) && o[lk] === LEG[lk]) o[lk] = NEWV[lk]; }
      if (j.imgs && j.imgs.length) { for (var q = 0; q < j.imgs.length; q++) IMGS[norm(j.imgs[q])] = 1; }
      apply();
      applyImages();
    }).catch(function () { clearTimeout(to); });
  }

  /* ---------- وضع التعديل ---------- */
  function editOn() {
    if (!tok()) return false;
    if (/(?:^|[?&])edit=1(?:&|$)/.test(location.search)) { swrite(EKEY, '1'); return true; }
    return sread(EKEY) === '1';
  }
  function css() {
    if (document.getElementById('tdpeCss')) return;
    var st = document.createElement('style');
    st.id = 'tdpeCss';
    st.textContent =
      '#tdpeBar{position:fixed;inset-inline:0;top:0;z-index:2147483000;display:flex;align-items:center;gap:8px;' +
      'background:linear-gradient(120deg,#2a1d10,#3b2a17);color:#f6ecd9;padding:8px 10px;font:600 12.5px/1.3 "Cairo","Segoe UI",Tahoma,Arial,sans-serif;box-shadow:0 3px 14px rgba(0,0,0,.25)}' +
      '#tdpeBar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '#tdpeBar a,#tdpeBar button{background:#4a3520;color:#f3e6cd;border:0;border-radius:9px;padding:6px 10px;font:inherit;font-size:12px;text-decoration:none;cursor:pointer}' +
      'body.tdpe-on{padding-top:40px!important}' +
      '.tdpe{direction:rtl;text-align:right;padding:6px 0 4px}' +
      '.tdpe-h{font-size:10.5px;font-weight:700;color:#8a8177;margin-bottom:4px;letter-spacing:.2px}' +
      '.tdpe-i{width:100%;box-sizing:border-box;border:1.5px solid #c99327;border-radius:9px;padding:8px 9px;' +
      'font:800 15px/1.2 "Cairo","Segoe UI",Tahoma,Arial,sans-serif;color:#221c17;background:#fff;direction:ltr;text-align:right}' +
      '.tdpe-a{display:flex;gap:6px;margin-top:6px}' +
      '.tdpe-a button{flex:1;border:0;border-radius:9px;padding:8px 6px;font:800 12.5px "Cairo","Segoe UI",Tahoma,Arial,sans-serif;cursor:pointer}' +
      '.tdpe-s{background:#1c7a44;color:#fff}.tdpe-c{background:#efe4d0;color:#4a3f34}' +
      '.tdpe-m{font-size:11px;color:#8a2b2b;font-weight:700;margin-top:4px;min-height:0}' +
      '.tdpe-img{width:100%;margin-top:6px;background:#f0e6d2;color:#4a3f34;border:0;border-radius:9px;padding:9px 6px;font:800 12.5px "Cairo","Segoe UI",Tahoma,Arial,sans-serif;cursor:pointer}' +
      '.tdpe-hide{width:100%;margin-top:6px;background:#f7e3e3;color:#8a2b2b;border:0;border-radius:9px;padding:9px 6px;font:800 12.5px "Cairo","Segoe UI",Tahoma,Arial,sans-serif;cursor:pointer}' +
      '#tdpeToast{position:fixed;inset-inline:0;bottom:24px;margin:auto;width:max-content;max-width:86%;z-index:2147483001;' +
      'background:#1c7a44;color:#fff;padding:10px 16px;border-radius:12px;font:800 13px "Cairo","Segoe UI",Tahoma,Arial,sans-serif;' +
      'box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:0;transition:opacity .2s;pointer-events:none}' +
      '#tdpeToast.on{opacity:1}' +
      '#tdpeFab{position:fixed;inset-inline-start:12px;bottom:74px;z-index:2147482999;border:0;border-radius:12px;' +
      'background:#3b2a17;color:#f6ecd9;padding:10px 14px;font:800 12.5px "Cairo","Segoe UI",Tahoma,Arial,sans-serif;' +
      'box-shadow:0 6px 18px rgba(0,0,0,.28);cursor:pointer}';
    document.head.appendChild(st);
  }
  function toast(msg, bad) {
    css();
    var t = document.getElementById('tdpeToast');
    if (!t) { t = document.createElement('div'); t.id = 'tdpeToast'; document.body.appendChild(t); }
    t.style.background = bad ? '#8a2b2b' : '#1c7a44';
    t.textContent = msg;
    t.className = 'on';
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.className = ''; }, 2200);
  }
  function bar() {
    if (!editOn() || document.getElementById('tdpeBar')) return;
    if (document.body.hasAttribute('data-noedit')) return;
    css();
    document.body.classList.add('tdpe-on');
    var d = document.createElement('div');
    d.id = 'tdpeBar';
    d.innerHTML = '<span>وضع تعديل الأسعار — اضغط على أي سعر</span>' +
      '<a href="admin.html">اللوحة</a>' +
      '<button type="button" id="tdpeDone">تم</button>';
    document.body.appendChild(d);
    d.querySelector('#tdpeDone').addEventListener('click', function () {
      swrite(EKEY, null);
      var u = location.pathname + location.hash;
      location.replace(u);
    });
  }
  var openBox = null;
  function closeEditor() {
    if (!openBox) return;
    var hid = openBox.hid || [];
    for (var i = 0; i < hid.length; i++) {
      hid[i].el.style.display = hid[i].d;
      hid[i].el.removeAttribute('data-tdpe-hid');
    }
    if (openBox.box && openBox.box.parentNode) openBox.box.parentNode.removeChild(openBox.box);
    openBox = null;
  }
  function openEditor(card, p) {
    closeEditor();
    css();
    var code = card.getAttribute('data-code') || '';
    var b = p.querySelector('b');
    var cur = b ? (b.textContent || '').replace(/جنيه/g, '').trim() : '';
    if (/[^\d,.\s]/.test(cur)) cur = ''; /* سعر القسم الافتراضي مش سعر الكارت — نسيب الخانة فاضية */
    var ps = card.querySelectorAll('.pprice'), hid = [];
    for (var i = 0; i < ps.length; i++) {
      hid.push({ el: ps[i], d: ps[i].style.display || '' });
      ps[i].style.display = 'none';
    }
    var box = document.createElement('div');
    box.className = 'tdpe';
    box.id = 'tdpe';
    box.innerHTML =
      '<div class="tdpe-h">' + (code ? 'كود ' + esc(code) : 'سعر الكارت') + '</div>' +
      '<input class="tdpe-i" type="text" value="' + esc(cur) + '" placeholder="مثال: 71,000" autocomplete="off">' +
      '<div class="tdpe-a"><button type="button" class="tdpe-s">حفظ</button><button type="button" class="tdpe-c">إلغاء</button></div>' +
      '<button type="button" class="tdpe-img">تغيير صورة الكارت</button>' +
      '<button type="button" class="tdpe-hide"></button>' +
      '<div class="tdpe-m"></div>';
    if (p.parentNode) p.parentNode.insertBefore(box, p); else card.appendChild(box);
    openBox = { p: p, box: box, hid: hid };
    var inp = box.querySelector('.tdpe-i');
    try { inp.focus(); inp.setSelectionRange(0, inp.value.length); } catch (e) {}
    box.querySelector('.tdpe-c').addEventListener('click', function (e) { e.stopPropagation(); closeEditor(); });
    box.querySelector('.tdpe-img').addEventListener('click', function (e) { e.stopPropagation(); pickImage(card, box); });
    var hb = box.querySelector('.tdpe-hide');
    hb.textContent = hiddenFor(card) ? 'إظهار الكارت في الموقع' : 'إخفاء الكارت من الموقع';
    hb.addEventListener('click', function (e) { e.stopPropagation(); toggleHide(card, box); });
    box.querySelector('.tdpe-s').addEventListener('click', function (e) { e.stopPropagation(); save(card, box); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); save(card, box); }
      if (e.key === 'Escape') closeEditor();
    });
  }
  /* ---------- صورة الكارت ---------- */
  function imgUrl(key, bust) { return base() + '/img/' + encodeURIComponent(key) + (bust ? '?t=' + bust : ''); }
  function origSrc(c) {
    var im = c.querySelector('img');
    if (!im) return '';
    return im.getAttribute('data-orig') || im.getAttribute('src') || '';
  }
  function setImg(c, url) {
    var im = c.querySelector('img');
    if (!im) return;
    if (!im.getAttribute('data-orig')) im.setAttribute('data-orig', im.getAttribute('src') || '');
    im.setAttribute('src', url);
  }
  function applyImages() {
    if (!API) return;
    var els = document.querySelectorAll('.card, figure.kcard');
    for (var i = 0; i < els.length; i++) {
      var c = els[i], im = c.querySelector('img');
      if (!im) continue;
      var key = keyOf(c);
      if (!key) continue;
      var pic = OV['PIC-' + norm(key)];
      if (pic) {
        var cur0 = im.getAttribute('src') || '';
        if (cur0 === pic) continue;
        if (!im.getAttribute('data-orig')) im.setAttribute('data-orig', cur0);
        im.setAttribute('src', pic);
        continue;
      }
      if (!IMGS[norm(key)]) continue;
      var cur = im.getAttribute('src') || '';
      if (cur.indexOf('/img/') > -1) continue;
      (function (el, u) {
        var probe = new Image();
        probe.onload = function () { setImg(el, probe.src); };
        probe.src = u;
      })(c, imgUrl(key, Math.floor(Date.now() / 3600000)));
    }
  }
  function shrink(file, cb) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, max = 1200;
      if (w > max || h > max) { var r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
      var cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(img, 0, 0, w, h);
      var d = cv.toDataURL('image/webp', 0.85);
      try { URL.revokeObjectURL(url); } catch (e) {}
      cb(d);
    };
    img.onerror = function () { try { URL.revokeObjectURL(url); } catch (e) {} cb(null); };
    img.src = url;
  }
  function pickImage(card, box) {
    var key = keyOf(card);
    if (!key) { msg(box, 'مفيش مفتاح للكارت ده'); return; }
    if (!API) { msg(box, 'خدمة الأسعار مش مربوطة'); return; }
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(inp);
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      if (f) msg(box, 'بيجهز الصورة…');
      if (!f) return;
      shrink(f, function (d) {
        if (!d) { msg(box, 'مقدرتش أقرا الصورة'); return; }
        if (d.length > 1400000) { msg(box, 'الصورة كبيرة — جرّب صورة تانية'); return; }
        sendImg(card, box, key, d);
      });
    });
    inp.click();
  }
  function sendImg(card, box, key, dataUrl) {
    if (!tok()) { msg(box, 'جلسة الدخول انتهت — ادخل من لوحة التحكم تاني'); return; }
    msg(box, 'بيرفع الصورة…');
    var b64 = String(dataUrl).split(',')[1] || '';
    fetch(PROXY, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'text/plain' }, authHdr()),
      body: JSON.stringify({ action: 'upload', section: 'card', cat: '', title: 'صورة كارت ' + key, name: 'img', data: b64 })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok || !d.src) { msg(box, 'مقدرتش أرفع الصورة — جرّب صورة أصغر'); return; }
      return fetch(PROXY + 'prices', {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'text/plain' }, authHdr()),
        body: JSON.stringify({ code: 'PIC-' + norm(key), price: d.src })
      }).then(function (r2) { return r2.json(); }).then(function (d2) {
        if (!d2 || !d2.ok) { msg(box, 'الصورة اترفعت بس مش اتحفظت — جرّب تاني'); return; }
        OV['PIC-' + norm(key)] = d.src;
        setImg(card, d.src);
        closeEditor();
        toast('الصورة اتغيرت');
      });
    }).catch(function () { msg(box, 'مفيش نت — جرّب تاني'); });
  }
  /* KV بيتأخر شوية — بنجرب نحمّل الصورة الجديدة كل شوية لحد ما تيجي */
  function retryImg(card, key, n) {
    var delays = [3000, 10000, 25000, 50000, 90000];
    if (n >= delays.length) return;
    setTimeout(function () {
      var probe = new Image();
      probe.onload = function () { setImg(card, probe.src); };
      probe.onerror = function () { retryImg(card, key, n + 1); };
      probe.src = imgUrl(key, Date.now());
    }, delays[n]);
  }
  function toggleHide(card, box) {
    var key = keyOf(card);
    if (!key) { msg(box, 'مفيش مفتاح للكارت ده'); return; }
    if (!tok()) { msg(box, 'جلسة الدخول انتهت — ادخل من لوحة التحكم تاني'); return; }
    var next = hiddenFor(card) ? '' : '1';
    fetch(PROXY + 'prices', {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'text/plain' }, authHdr()),
      body: JSON.stringify({ code: 'HIDE-' + norm(key), price: next })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) { msg(box, 'مش قادر أحفظ — جرّب تاني'); return; }
      if (next) OV['HIDE-' + norm(key)] = '1'; else delete OV['HIDE-' + norm(key)];
      closeEditor(); applyHidden();
      toast(next ? 'الكارت اتخفي من الموقع' : 'الكارت رجع للموقع');
    }).catch(function () { msg(box, 'مفيش نت — جرّب تاني'); });
  }
  function msg(box, t) { var m = box.querySelector('.tdpe-m'); if (m) m.textContent = t || ''; }
  function save(card, box) {
    var inp = box.querySelector('.tdpe-i');
    var btn = box.querySelector('.tdpe-s');
    var v = lat(String(inp.value || '').replace(/جنيه/g, '')).trim();
    var key = keyOf(card);
    if (!v) { msg(box, 'اكتب السعر الأول'); return; }
    if (!key) { msg(box, 'مفيش مفتاح للكارت ده'); return; }
    if (!API) { msg(box, 'خدمة الأسعار مش مربوطة'); return; }
    btn.disabled = true; btn.textContent = 'بيحفظ…';
    msg(box, '');
    fetch(PROXY + 'prices', {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'text/plain' }, authHdr()),
      body: JSON.stringify({ code: key, price: v })
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = {}; try { j = JSON.parse(t); } catch (e) {}
        return { s: r.status, j: j };
      });
    }).then(function (res) {
      if (res.s >= 200 && res.s < 300 && res.j && res.j.ok) {
        OV[norm(key)] = v;
        try {
          var loc = JSON.parse(localStorage.getItem('td_pw') || '{}');
          loc[norm(key)] = { v: v, at: Date.now() };
          localStorage.setItem('td_pw', JSON.stringify(loc));
        } catch (e) {}
        closeEditor();
        apply();
        toast('تم حفظ السعر');
      } else {
        btn.disabled = false; btn.textContent = 'حفظ';
        msg(box, (res.s === 403 || res.s === 401) ? 'جلسة الدخول انتهت — ادخل من لوحة التحكم تاني' : ('مقدرتش أحفظ (' + res.s + ')'));
      }
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'حفظ';
      msg(box, 'مفيش نت — جرّب تاني');
    });
  }
  var TAPS = 0;
  function onCardTap(e) {
    if (!editOn()) return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#tdpeBar') || t.closest('.tdpe')) return;
    if (t.closest('a, button')) return; /* لينكات وأزرار الكارت تشتغل عادي */
    var card = t.closest('.card, figure.kcard');
    if (!card) return;
    var p = card.querySelector('.pprice');
    if (!p) { ensurePrice(card); p = card.querySelector('.pprice'); }
    if (!p) return;
    var now = Date.now();
    if (now - TAPS < 400) return; /* نفس الدوسة بتيجي مرتين: pointerdown + click */
    TAPS = now;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    openEditor(card, p);
  }
  window.addEventListener('pointerdown', onCardTap, true);
  window.addEventListener('click', onCardTap, true);

  /* ---------- التشغيل ---------- */
  function editFab() {
    if (!tok() || editOn() || document.getElementById('tdpeFab')) return;
    if (document.body.hasAttribute('data-noedit')) return;
    css();
    var b = document.createElement('button');
    b.id = 'tdpeFab';
    b.type = 'button';
    b.textContent = 'تعديل الأسعار';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      swrite(EKEY, '1');
      location.replace(location.pathname + location.hash);
    });
    document.body.appendChild(b);
  }
  function start() {
    load();
    apply();
    bar();
    editFab();
    /* الثيم بيعيد رسم الشريط من نفسه، فبنعيد تثبيت النصوص كل شوية */
    setInterval(function () { if (OV['TXT-ANN'] || OV['TXT-HOURS'] || OV['TXT-PHONE']) applyTexts(); }, 1500);
    /* أي تغيير في الصفحة (كارت اتضاف، أو سعر قديم اتعاد كتابته) → نرجع نحط أسعارنا */
    try {
      var busy = false;
      var mo = new MutationObserver(function () {
        if (busy) return;
        busy = true;
        setTimeout(function () { busy = false; apply(); }, 150);
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-code'] });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  var ticks = [600, 1500, 3000, 6000, 10000];
  for (var i = 0; i < ticks.length; i++) setTimeout(apply, ticks[i]);
  window.addEventListener('load', apply);
})();
