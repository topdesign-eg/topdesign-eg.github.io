/* توب ديزاين — دفعة صور ٢١ ديسمبر ٢٠٢٦
   بتقرا أكواد الصور من خدمة صور الموقع وبتضيفها في جاليري القسم بنفس شكل الكروت.
   الصور نفسها محفوظة في خدمة الصور، مش جوّه الموقع، فالصفحة بتفضل خفيفة. */
(function () {
  'use strict';
  var API = String(window.TD_PRICES_API || 'https://topdesign-prices.muhammadalsadiqibrahim.workers.dev').replace(/\/+$/, '');
  var PAGES = {
    '/bath.html': 'bath', '/tv-units.html': 'tv', '/kitchens.html': 'kitchen',
    '/dressing.html': 'dressing', '/bedrooms.html': 'bedrooms', '/living.html': 'living',
    '/dining.html': 'dining', '/kids.html': 'kids', '/corners.html': 'corners',
    '/wardrobes.html': 'wardrobe', '/library.html': 'library', '/desks.html': 'desk',
    '/entry.html': 'entry'
  };
  function slug() {
    var p = location.pathname;
    if (p.slice(-1) === '/') p += 'index.html';
    if (!/\.html$/.test(p)) p += '.html';
    return PAGES[p] || '';
  }
  var SEC = slug();
  if (!SEC) return;
  var PREFIX = 'G3-' + SEC + '-';

  function addCss() {
    if (document.getElementById('g3css')) return;
    var st = document.createElement('style');
    st.id = 'g3css';
    st.textContent = '@media (max-width:560px){#gal{grid-template-columns:1fr 1fr;gap:10px}}';
    document.head.appendChild(st);
  }

  function start() {
    var g = document.getElementById('gal');
    if (!g || !window.fetch) return;
    fetch(API + '/prices', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      var imgs = (j && j.imgs) || [];
      var codes = [];
      for (var i = 0; i < imgs.length; i++) {
        if (String(imgs[i]).indexOf(PREFIX) === 0) codes.push(String(imgs[i]));
      }
      if (!codes.length) return;
      codes.sort();
      addCss();
      for (var k = 0; k < codes.length; k++) {
        var f = document.createElement('figure');
        f.className = 'kcard';
        var im = document.createElement('img');
        im.loading = 'lazy';
        im.decoding = 'async';
        im.alt = 'تصميم توضيحي من توب ديزاين';
        im.src = API + '/img/' + codes[k] + '?v=3';
        var t = document.createElement('span');
        t.className = 'ktag';
        t.textContent = 'تصميم توضيحي';
        f.appendChild(im);
        f.appendChild(t);
        g.appendChild(f);
      }
    }).catch(function () {});
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
