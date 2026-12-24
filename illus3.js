/* توب ديزاين — صور بنترست بعلامة الموقع (ديسمبر ٢٠٢٦)
   بتقرا pin/pin-illus.json وبتضيف كروت القسم: صورة + تاج "تصميم توضيحي" + كود + لينك مباشر للصورة.
   الصور محفوظة في مجلد pin/ جوه الموقع نفسه، فالصفحة مش بتستنى أي خدمة خارجية. */
(function () {
  'use strict';
  var PAGES = {
    '/bath.html': 'bath', '/tv-units.html': 'tv', '/kitchens.html': 'kitchen',
    '/dressing.html': 'dressing', '/bedrooms.html': 'bedroom', '/living.html': 'living',
    '/dining.html': 'dining', '/kids.html': 'kids', '/corners.html': 'corner',
    '/wardrobes.html': 'wardrobe', '/library.html': 'library', '/desks.html': 'desk',
    '/entry.html': 'entry'
  };
  var WA = 'https://wa.me/201017265996';
  var BASE = 'https://topdesign-eg.github.io/pin/';

  function slug() {
    var p = location.pathname;
    if (p.slice(-1) === '/') p += 'index.html';
    if (!/\.html$/.test(p)) p += '.html';
    return PAGES[p] || '';
  }
  var SEC = slug();
  var SEC2CAT = { kitchen: 'kitchens', dressing: 'dressing', bedroom: 'bedrooms', living: 'living',
    corner: 'corners', dining: 'dining', tv: 'tv-units', wardrobe: 'wardrobes', kids: 'kids',
    library: 'library', desk: 'desks', entry: 'entry', bath: 'bath' };
  if (!SEC) return;

  function addCss() {
    if (document.getElementById('g3css')) return;
    var st = document.createElement('style');
    st.id = 'g3css';
    st.textContent =
      '#gal .pincard{margin:0;display:flex;flex-direction:column;gap:6px}' +
      '#gal .pincard .kcard{aspect-ratio:1/1;border-radius:14px;display:block;position:relative;overflow:hidden}' +
      '#gal .pincard .kcard > *:not(img):not(.ktag){display:none!important}' +
      '#gal .pincard .kcard img{width:100%;height:100%;object-fit:cover;display:block}' +
      '#gal .pincard .pmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#6b6459;padding:0 2px}' +
      '#gal .pincard .pcode{font-weight:600;letter-spacing:.4px;color:#2f2a22}' +
      '#gal .pincard .pwa{color:#0b6b4f!important;background:none!important;border:0!important;box-shadow:none!important;' +
      'padding:0!important;margin:0!important;display:inline!important;font-size:12px!important;font-weight:600;' +
      'line-height:1.4;text-decoration:none;border-bottom:1px dotted currentColor!important;border-radius:0!important}' +
      '#gal .pincard .pwa:hover{background:none!important;color:#0b6b4f!important}' +
      '@media (max-width:560px){#gal{grid-template-columns:1fr 1fr;gap:10px}' +
      '#gal .pincard .pmeta{font-size:11px}}';
    document.head.appendChild(st);
  }

  function card(it) {
    var remote = /^https?:/i.test(it.f);
    var src = remote ? it.f : ('pin/' + it.f);
    var thumb = remote ? it.f : ('pin/c/' + it.f);   /* 300px grid copy: the viewer still opens the full image */
    var abs = remote ? it.f.replace(/-s(\.\w+)$/, '$1') : (BASE + it.f);
    var wrap = document.createElement('div');
    wrap.className = 'pincard';

    var a = document.createElement('a');
    a.className = 'kcard';
    a.setAttribute('data-code', it.c);
    a.href = abs;
    a.target = '_blank';
    a.rel = 'noopener';
    var im = document.createElement('img');
    im.loading = 'lazy';
    im.decoding = 'async';
    im.alt = it.t + ' — تصميم توضيحي من توب ديزاين';
    im.src = thumb;
    im.onerror = function () { im.onerror = null; im.src = src; };
    im.width = 300; im.height = 300;
    var tag = document.createElement('span');
    tag.className = 'ktag';
    tag.textContent = 'تصميم توضيحي';
    a.appendChild(im);
    a.appendChild(tag);
    a.addEventListener('click', function (e) {
      if (!window.__tdLb2Open) return;
      e.preventDefault();
      window.__tdLb2Open({ src: abs, title: it.t, code: it.c, cat: SEC2CAT[SEC] || SEC, real: false, price: '' });
    });

    var meta = document.createElement('div');
    meta.className = 'pmeta';
    var code = document.createElement('span');
    code.className = 'pcode';
    code.textContent = it.c;
    var wa = document.createElement('a');
    wa.className = 'pwa';
    wa.href = WA + '?text=' + encodeURIComponent(
      'أهلاً توب ديزاين، عايز أستفسر عن ' + it.c + '\n' + it.t + '\n' + abs
    );
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.textContent = 'اطلب التصميم';
    meta.appendChild(code);
    meta.appendChild(wa);

    wrap.appendChild(a);
    wrap.appendChild(meta);
    return wrap;
  }

  function start() {
    var g = document.getElementById('gal');
    if (!g || !window.fetch) return;
    fetch('pin/pin-illus.json?v=11', { cache: 'force-cache' }).then(function (r) {
      return r.json();
    }).then(function (j) {
      var all = (j && j.items) || [], list = [];
      for (var i = 0; i < all.length; i++) if (all[i].s === SEC) list.push(all[i]);
      if (!list.length) return;
      addCss();
      var PAGE = 48, shown = 0;
      var more = document.getElementById('galMore');
      if (!more) {
        more = document.createElement('button');
        more.id = 'galMore';
        more.type = 'button';
        more.textContent = 'شوف المزيد';
        more.style.cssText = 'display:block;width:min(420px,86vw);margin:16px auto 4px;padding:13px 18px;border:0;border-radius:12px;background:#2b2118;color:#fff;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer';
        g.parentNode.insertBefore(more, g.nextSibling);
      }
      function render(n) {
        var end = Math.min(list.length, shown + n);
        var frag = document.createDocumentFragment();
        for (var k = shown; k < end; k++) frag.appendChild(card(list[k]));
        g.appendChild(frag);
        shown = end;
        if (shown >= list.length) { more.style.display = 'none'; }
        else { more.style.display = 'block'; more.textContent = 'شوف المزيد (' + shown + ' من ' + list.length + ')'; }
      }
      more.addEventListener('click', function () { render(PAGE); });
      render(PAGE);
    }).catch(function () {});
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
