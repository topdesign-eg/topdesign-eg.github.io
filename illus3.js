/* توب ديزاين — صور بنترست بعلامة الموقع (ديسمبر ٢٠٢٦)
   بتقرا pin/pin-illus.json وبتضيف كروت القسم: صورة + تاج "تصميم توضيحي" + كود + لينك مباشر للصورة.
   الصور محفوظة في مجلد pin/ جوه الموقع نفسه، فالصفحة مش بتستنى أي خدمة خارجية. */
(function () {
  'use strict';
  /* أي نسخة كارت مصغرة ناقصة ترجع للصورة الأصلية بدل ما الكارت يبان مكسور */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && /\/pin\/c\//.test(t.src)) { t.src = t.src.replace('/pin/c/', '/pin/'); }
  }, true);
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
    return PAGES[p] || PAGES['/' + p.split('/').pop()] || '';
  }
  var SEC = slug();
  var COLW = ['أبيض','أسود','جوز','بلوط','رمادي','بيج','بني','طيني','أخضر','أزرق','ذهبي','كريمي','وردي'];
  var SHPW = ['مودرن','عصري','كلاسيك','مينيمال','مقوّس','مقوس','منحني','دائري','هندسي'];
  var SECAR = { kitchen: 'مطبخ', dressing: 'دريسنج', bedroom: 'غرفة نوم', living: 'ريسبيشن وليفنج', dining: 'سفرة', tv: 'وحدة تلفزيون', bath: 'وحدة حمام', wardrobe: 'دولاب', library: 'مكتبة', desk: 'مكتب', entry: 'مدخل', kids: 'غرفة أطفال', corners: 'ركنة' };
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
      '#gal .pincard .pmeta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:12px;color:#6b6459;padding:0 2px}' +
      '#gal .pincard .pcode{white-space:nowrap;font-weight:600;letter-spacing:.4px;color:#2f2a22}' +
      '#gal .pincard .pdesc{margin:0 2px;font-size:11.5px;line-height:1.7;color:#7a7062;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '#gal .pincard .pdet{display:inline-flex;align-items:center;gap:4px;border:1px solid #e6dcc6;background:#fffdf8;color:#7a5f1f;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;text-decoration:none;white-space:nowrap}' +
      '#gal .pincard .pdet:hover{background:#f6efe1}' +
      '#gal .pincard .tdn .pcode{display:block;font-size:10.5px;color:#a4967f;font-weight:600;letter-spacing:.3px;margin-top:2px}' +
      '#gal .pincard .pmeta{gap:8px!important;justify-content:space-between!important}' +
      '#gal .pincard .pmeta .pdet,#gal .pincard .pmeta .pwa{flex:0 0 auto}' +
      '#gal .pincard .kcard > .fav{display:inline-flex!important;position:absolute;top:6px;left:6px;z-index:2;width:28px!important;height:28px!important;flex:0 0 28px!important}' +
      '#gal .pincard .pwa{color:#0b6b4f!important;background:none!important;border:0!important;box-shadow:none!important;' +
      'padding:0!important;margin:0!important;display:inline!important;font-size:11px!important;font-weight:600;white-space:nowrap;' +
      'line-height:1.4;text-decoration:none;border-bottom:1px dotted currentColor!important;border-radius:0!important}' +
      '#gal .pincard .pwa:hover{background:none!important;color:#0b6b4f!important}' +
      '@media (max-width:560px){#gal{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
      '#gal .pincard,#gal .pincard .pmeta{min-width:0}' +
      '#gal .pincard .pwa,#gal .pincard .pcode{white-space:normal}' +
      '#gal .pincard .pmeta{font-size:11px}}';
    document.head.appendChild(st);
  }

  function card(it) {
    var remote = /^https?:/i.test(it.f);
    var src = remote ? it.f : ('pin/' + it.f);
    var thumb = remote ? (/\/g\/gal-\d+\.\w+$/.test(it.f) ? it.f.replace('/g/gal-','/thumbs/gal-')
        : (/topdesign-eg\.github\.io\//.test(it.f) ? ('thumbs/' + it.f.split('/').pop()) : it.f)) : ('pin/c/' + it.f);   /* 300px grid copy: the viewer still opens the full image */
    var abs = remote ? it.f.replace(/-s(\.\w+)$/, '$1') : (BASE + it.f);
    var wrap = document.createElement('div');
    wrap.className = 'pincard';
    if (it.c) wrap.setAttribute('data-code', it.c); /* كود الكارت: مفتاح سعره في prices.js */

    var a = document.createElement('a');
    a.className = 'kcard';
    a.href = abs;
    a.target = '_blank';
    a.rel = 'noopener';
    var im = document.createElement('img');
    im.loading = 'lazy';
    im.decoding = 'async';
    im.alt = it.t + ' — تصميم توضيحي من توب ديزاين';
    im.onerror = function () { im.onerror = null; im.src = src; };
    im.src = thumb;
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

    var ttl = document.createElement('div');
    ttl.className = 'tdn';
    ttl.textContent = it.t || '';

    var desc = document.createElement('p');
    desc.className = 'pdesc';
    var ttlTxt = String(it.t || '');
    var trait = '';
    for (var ci = 0; ci < COLW.length; ci++) { if (ttlTxt.indexOf(COLW[ci]) > -1) { trait = 'لون ' + COLW[ci]; break; } }
    if (!trait) { for (var si = 0; si < SHPW.length; si++) { if (ttlTxt.indexOf(SHPW[si]) > -1) { trait = 'ستايل ' + SHPW[si]; break; } } }
    desc.textContent = (trait ? trait + ' · ' : '') + (SECAR[SEC] || 'تصميم') + ' بتفصيل على المقاس — الخامة والمقاسات بتتظبط معاك قبل التنفيذ.';

    var fav = document.createElement('button');
    fav.type = 'button';
    fav.className = 'hr';
    fav.setAttribute('aria-label', 'مفضلة');
    fav.style.cssText = 'width:30px;height:30px;flex:0 0 30px;border-radius:50%;border:1px solid #eadfc4;background:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;color:#8a7b5f';
    fav.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.6-7-9.3A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7 2.7C19 15.4 12 20 12 20z"/></svg>';
    fav.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (window.__tdFavCard) { var on = window.__tdFavCard(wrap); fav.classList.toggle('on', !!on); }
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
    wa.textContent = 'اطلب زي ده';
    wa.className = 'pwa wbtn';
    var det = document.createElement('a');
    det.className = 'pdet';
    det.href = 'pic.html?c=' + encodeURIComponent(it.c || '');
    det.textContent = 'تفاصيل';
    ttl.appendChild(code);
    meta.appendChild(det);
    meta.appendChild(wa);

    a.addEventListener('click', function (e) {
      if (!window.__tdLb2Open) return;
      e.preventDefault();
      window.__tdLb2Open({ src: abs, title: it.t, code: it.c, cat: SEC2CAT[SEC] || SEC, real: false, price: '' });
    });

    wrap.appendChild(a);
    wrap.appendChild(ttl);
    wrap.appendChild(desc);
    wrap.appendChild(meta);
    a.appendChild(fav);
    return wrap;
  }

  function start() {
    var g = document.getElementById('gal');
    if (!g || !window.fetch) return;
    fetch('pin/pin-illus.json?v=12', { cache: 'force-cache' }).then(function (r) {
      return r.json();
    }).then(function (j) {
      var all = (j && j.items) || [], list = [];
      try { window.TD_PINSEC = window.TD_PINSEC || {}; for (var z = 0; z < all.length; z++) { if (all[z] && all[z].c) window.TD_PINSEC[String(all[z].c).toUpperCase()] = all[z].s; } } catch (e) {}
      for (var i = 0; i < all.length; i++) if (all[i].s === SEC) list.push(all[i]);
      if (!list.length) return;
      addCss();
      var frag = document.createDocumentFragment();
      for (var k = 0; k < list.length; k++) frag.appendChild(card(list[k]));
      g.appendChild(frag);
      try { window.dispatchEvent(new Event('tdgal:ready')); } catch (e) {}
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

/* __tdPinCodes v1: كود الكارت من اسم الصورة (PS-296 وأخواتها) — زيادة بس، مش بيغيّر أي كود موجود ومش بيعرضه */
;(function(){'use strict';
 function run(){try{
  var cs=document.querySelectorAll('#gal .kcard'),n=0;
  for(var i=0;i<cs.length;i++){
   var c=cs[i];if(c.getAttribute('data-code'))continue;
   var im=c.querySelector('img');if(!im)continue;
   var f=String(im.getAttribute('data-full')||im.getAttribute('src')||'').split('/').pop().split('?')[0];
   var m=f.match(/^((?:PS|GAL)-\d+)\.\w+$/i);if(!m)continue;
   c.setAttribute('data-code',m[1].toUpperCase());n++;
  }
  if(n){try{window.dispatchEvent(new Event('tdcodes:ready'));}catch(e){}}
 }catch(e){}}
 run();
 window.addEventListener('load',function(){setTimeout(run,200);});
 var t=0,iv=setInterval(function(){run();if(++t>10)clearInterval(iv);},500);
})();
