/* صفحة تفاصيل التصميم — بتقرا الكود من اللينك وتبني الصفحة كلها منه.
   مفيش بيانات مخترعة: العنوان والصورة والسعر من ملفات الموقع، والخامسات/المقاسات نص وصفي صادق. */
(function () {
  'use strict';
  var PHONE = '201017265996', HOST = 'https://topdesign-eg.github.io/';
  var SECAR = { kitchen: 'مطابخ', dressing: 'دريسنج روم', bedroom: 'غرف نوم', living: 'ريسبيشن وليفنج', dining: 'سفرة', tv: 'وحدات تلفزيون', bath: 'وحدات حمام', wardrobe: 'دواليب', library: 'مكتبات ورفوف', desk: 'مكاتب وترابيزات', entry: 'مداخل وأحذية', kids: 'غرف أطفال', corners: 'ركن وكنب' };
  var SECURL = { kitchen: 'kitchens.html', dressing: 'dressing.html', bedroom: 'bedrooms.html', living: 'living.html', dining: 'dining.html', tv: 'tv-units.html', bath: 'bath.html', wardrobe: 'wardrobes.html', library: 'library.html', desk: 'desks.html', entry: 'entry.html', kids: 'kids.html', corners: 'corners.html' };
  var q = new URLSearchParams(location.search);
  var CODE = String(q.get('c') || q.get('code') || '').trim().toUpperCase();
  var el = function (id) { return document.getElementById(id); };
  var im = el('im'), ti = el('ti'), cd = el('cd'), pr = el('pr'), sp = el('sp'), wa = el('wa'), sh = el('sh'), ms = el('ms'), sim = el('sim'), back = el('back'), tag = el('tag');

  function money(n) { return Number(n).toLocaleString('en-US') + ' جنيه'; }
  function absFromMap() {
    var m = (window.TD_PICMAP || {})[CODE];
    if (!m) return '';
    if (/^https?:/i.test(m)) return m;
    return HOST + String(m).replace(/^\.?\//, '');
  }
  function setMeta(title, desc, img, canonical) {
    document.title = title;
    function set(sel, attr, val) { var e = document.querySelector(sel); if (e && val) e.setAttribute(attr, val); }
    set('meta[name="description"]', 'content', desc);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', desc);
    set('meta[property="og:image"]', 'content', img);
    set('meta[property="og:url"]', 'content', canonical);
    set('link[rel="canonical"]', 'href', canonical);
  }
  function ld(name, data) {
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }
  function specs(sec, title) {
    var mats = 'MDF مقاوم للرطوبة · HPL · بولي لاك · أكريليك · خشب زان';
    var colors = 'ألوان حسب اختيارك من كتالوج الدهانات والأخشاب';
    var rows = [
      ['القسم', SECAR[sec] || 'أثاث'],
      ['الخامة', mats],
      ['الألوان', colors],
      ['المقاسات', 'بتتفصّل على مقاس مكانك بعد المعاينة'],
      ['التقسيم', 'الأدراج والأرفف بتتوزع حسب استخدامك'],
      ['المميزات', 'ضمان 5 سنين ضد عيوب الصناعة · تنفيذ 15–20 يوم · تركيب في الشرقية والقاهرة']
    ];
    sp.innerHTML = rows.map(function (r) { return '<div class="spec"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>'; }).join('');
  }
  function share() {
    var url = location.href;
    var t = (ti.textContent || 'تصميم') + ' — توب ديزاين';
    var done = function () { if (!sh) return; sh.textContent = 'اتنسخ الرابط ✓'; setTimeout(function () { sh.textContent = 'شارك التصميم'; }, 2000); };
    var copy = function () {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(done).catch(function () { legacyCopy(url, done); }); return; }
      } catch (e) {}
      legacyCopy(url, done);
    };
    if (navigator.share) {
      navigator.share({ title: t, url: url }).catch(function (e) {
        if (e && e.name === 'AbortError') return;
        copy();
      });
      return;
    }
    copy();
  }
  function legacyCopy(url, done) {
    var ta = document.createElement('textarea');
    ta.value = url; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }
  function render(item, price) {
    var title = item.title || ('تصميم كود ' + CODE);
    var sec = item.sec || '';
    var img = item.img || '';
    ti.textContent = title;
    var bc = el('bc');
    if (bc) {
      var su = sec && SECURL[sec] ? SECURL[sec] : '';
      bc.innerHTML = '<a href="index.html">الرئيسية</a>' +
        (su ? '<i>›</i><a href="' + su + '">' + (SECAR[sec] || 'الكتالوج') + '</a>' : '') +
        '<i>›</i><b>' + title + '</b>';
    }
    ti.className = '';
    cd.textContent = 'كود ' + CODE;
    if (img) { im.src = img; im.hidden = false; im.alt = title + ' — توب ديزاين'; }
    if (tag) tag.hidden = !!(item.real);
    if (tag && item.real) { tag.textContent = 'شغل منفذ'; }
    var _np = window.TD_NO_PRICE || [];
    if (_np.indexOf(CODE) > -1) { pr.textContent = ''; pr.style.display = 'none'; }
    else { pr.style.display = ''; pr.textContent = price ? money(price) : 'حسب المقاسات'; }
    specs(sec, title);
    var canon = HOST + 'design.html?c=' + encodeURIComponent(CODE);
    var msg = 'عايز أنفذ التصميم ده: ' + title + '\nكود ' + CODE + '\n' + canon;
    wa.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
    if (back) back.href = SECURL[sec] || 'catalog.html';
    var desc = (SECAR[sec] ? SECAR[sec] + ' — ' : '') + title + '. تصميم من توب ديزاين بكود ' + CODE + (price ? '، السعر يبدأ من ' + money(price) : '') + '، تنفيذ على المقاس بعد المعاينة.';
    setMeta(title + ' · توب ديزاين', desc, img, canon);
    ld('Product', {
      '@context': 'https://schema.org', '@type': 'Product',
      name: title, sku: CODE, image: img ? [img] : [],
      brand: { '@type': 'Brand', name: 'توب ديزاين' },
      description: desc,
      offers: price ? { '@type': 'Offer', priceCurrency: 'EGP', price: String(price), availability: 'https://schema.org/InStock', url: canon } : undefined
    });
    ld('Breadcrumb', {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: HOST },
        { '@type': 'ListItem', position: 2, name: SECAR[sec] || 'الكتالوج', item: HOST + (SECURL[sec] || 'catalog.html') },
        { '@type': 'ListItem', position: 3, name: title, item: canon }
      ]
    });
  }
  function similar(sec, imgSrc) {
    fetch('pin/pin-illus.json?v=20').then(function (r) { return r.json(); }).then(function (j) {
      var items = ((j && j.items) || []).filter(function (x) { return x.s === sec && x.c !== CODE; }).slice(0, 6);
      sim.innerHTML = items.map(function (x) {
        return '<a class="sim" href="design.html?c=' + encodeURIComponent(x.c) + '"><img loading="lazy" alt="' + (x.t || '') + ' — توب ديزاين" src="pin/c/' + x.f + '"><span>' + (x.t || x.c) + '</span></a>';
      }).join('');
    }).catch(function () {});
  }
  function fail(msg) {
    ti.textContent = msg; ti.className = 'err'; im.hidden = true;
    if (sp) sp.innerHTML = '';
    if (pr) pr.textContent = '—';
    ms.textContent = 'اللينك مش مظبوط أو التصميم مش موجود. تقدر ترجع للكتالوج أو تكلمنا على واتساب.';
  }
  function boot() {
    if (sh) sh.addEventListener('click', share);
    if (!CODE) { fail('مفيش كود تصميم في اللينك'); return; }
    var price = (window.TD_CARD_PRICES || {})[CODE];
    var img = absFromMap();
    fetch('pin/pin-illus.json?v=20').then(function (r) { return r.json(); }).then(function (j) {
      var hit = null, items = (j && j.items) || [];
      for (var i = 0; i < items.length; i++) { if (String(items[i].c).toUpperCase() === CODE) { hit = items[i]; break; } }
      if (hit) {
        var src = /^https?:/i.test(hit.f) ? hit.f : HOST + 'pin/' + hit.f;
        render({ title: hit.t, sec: hit.s, img: src, real: false }, price);
        similar(hit.s, src);
      } else if (img) {
        render({ title: 'تصميم كود ' + CODE, sec: '', img: img, real: true }, price);
      } else {
        fail('التصميم مش موجود');
      }
    }).catch(function () {
      if (img) render({ title: 'تصميم كود ' + CODE, sec: '', img: img, real: true }, price);
      else fail('التصميم مش موجود');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
