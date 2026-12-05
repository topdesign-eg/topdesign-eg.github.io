/* توب ديزاين — صور المالك المرفوعة من لوحة التحكم
   بتقرا العناصر من سكربت جوجل وبتضيفها جوه الأقسام على الموقع. */
(function () {
  var W = 'https://td-proxy.muhammadalsadiqibrahim.workers.dev/';
  var WA = 'https://wa.me/201017265996?text=' + encodeURIComponent('عايز تفاصيل عن الشغل ده');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function card(it) {
    var f = document.createElement('figure');
    f.className = 'card own-card';
    f.setAttribute('data-own', it.id);
    f.innerHTML =
      '<img loading="lazy" decoding="async" alt="' + esc(it.title || 'شغل توب ديزاين') + '" src="' + esc(it.src) + '">' +
      '<figcaption><b>' + esc(it.title || 'شغل منفذ') + '</b>' +
      '<a class="wbtn" target="_blank" rel="noopener" href="' + WA + '">اطلب تفاصيل</a></figcaption>';
    return f;
  }

  function add(target, list) {
    var el = document.getElementById(target);
    if (!el || !list.length) return;
    list.forEach(function (it) {
      if (document.querySelector('[data-own="' + it.id + '"]')) return;
      el.appendChild(card(it));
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
    // بنستنى لحد ما app.js يرسم الشبكات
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
