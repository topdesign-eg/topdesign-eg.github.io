/* توب ديزاين — صور المالك المرفوعة من لوحة التحكم
   بتقرا العناصر من سكربت جوجل وبتضيفها جوه الأقسام بنفس شكل كروت الموقع. */
(function () {
  var W = 'https://td-proxy.muhammadalsadiqibrahim.workers.dev/';

  function waLink(title) {
    return 'https://wa.me/201017265996?text=' +
      encodeURIComponent('عايز تفاصيل عن: ' + (title || 'الشغل ده'));
  }

  function makeCard(it, grid) {
    var base = grid.querySelector('.card');
    var f;
    if (base) {
      f = base.cloneNode(true);
    } else {
      f = document.createElement('article');
      f.className = 'card';
      f.innerHTML = '<div class="ph"><span class="tag real">شغل منفذ</span><img></div>' +
        '<div class="t"><b></b><span class="c"></span><a class="wbtn" target="_blank" rel="noopener"></a></div>';
    }
    f.removeAttribute('data-rid');
    f.removeAttribute('data-code');
    var _a=f.querySelector('.wbtn');
    if(_a){_a.removeAttribute('data-code');_a.removeAttribute('data-img');}
    f.setAttribute('data-own', it.id);

    var img = f.querySelector('img');
    if (img) {
      img.removeAttribute('srcset');
      img.setAttribute('src', it.src);
      img.setAttribute('alt', (it.title || 'شغل توب ديزاين') + ' — شغل منفذ من توب ديزاين');
    }
    var b = f.querySelector('.t b');
    if (b) b.textContent = it.title || 'شغل منفذ';
    var c = f.querySelector('.t .c');
    if (c) c.textContent = 'من ورشة توب ديزاين';
    var a = f.querySelector('.wbtn');
    if (a) a.setAttribute('href', waLink(it.title));
    return f;
  }

  function add(target, list) {
    var el = document.getElementById(target);
    if (!el || !list.length) return;
    list.forEach(function (it) {
      if (document.querySelector('[data-own="' + it.id + '"]')) return;
      el.appendChild(makeCard(it, el));
    });
  }

  function go() {
    fetch(W + '?what=items&t=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var items = ((d && d.items) || []).filter(function (x) {
          return x && x.src && String(x.hidden) !== '1';
        });
        if (!items.length) return;
        add('realGrid', items.filter(function (x) { return x.section === 'real'; }));
        add('wsGrid', items.filter(function (x) { return x.section === 'workshop'; }));
        add('socialGrid', items.filter(function (x) { return x.section === 'social'; }));
      })
      .catch(function () {});
  }

  function start() {
    var tries = 0;
    (function wait() {
      var g = document.getElementById('realGrid') || document.getElementById('wsGrid');
      if ((g && g.children.length) || tries > 24) { go(); return; }
      tries++;
      setTimeout(wait, 400);
    })();
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
