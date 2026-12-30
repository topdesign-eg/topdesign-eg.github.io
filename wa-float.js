/* توب ديزاين — زر واتساب مباشر على كل صفحة
   بيفتح واتساب على 01017265996 برسالة فيها اسم الصفحة (أو اسم التصميم وكوده) والرابط.
   لو الصفحة فيها زر واتساب أصلًا، بيكمّل النص بتاعه بدل ما يكرر الزر. */
(function () {
  'use strict';
  var PHONE = '201017265996';
  var SVG = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5 13.9c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.3z"/></svg>';

  function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function pageName() {
    /* لو في تصميم مفتوح (كود على الشاشة) نستخدمه، وإلا عنوان الصفحة */
    try {
      var q = new URLSearchParams(location.search);
      var code = q.get('c') || q.get('code') || '';
      var pdp = document.querySelector('#pdp [data-code], #pdp .tdpdp-code, .tdpdp-code');
      if (!code && pdp) code = (pdp.getAttribute('data-code') || pdp.textContent || '').trim();
      var name = '';
      var h1 = document.querySelector('#pdp h1, #pdp .pi h3, h1');
      if (h1) name = clean(h1.innerText || h1.textContent);
      var home = (location.pathname === '/' || /\/index\.html$/.test(location.pathname));
      if (!name || home || name.length > 70) {
        var t = clean(document.title || '');
        var first = t.split(/\s*[|—–]\s*/)[0] || t;
        if (first) name = first;
      }
      if (code && name.indexOf(code) === -1) name = name + ' (كود ' + code + ')';
      return name.slice(0, 90);
    } catch (e) { return clean(document.title || '').slice(0, 90); }
  }

  function url() {
    try { var l = document.querySelector('link[rel="canonical"]'); if (l && l.href) return l.href; } catch (e) {}
    return location.href.split('#')[0];
  }

  function message() {
    var n = pageName();
    return 'أهلاً توب ديزاين، كنت ببص على: ' + n + '\n' + url();
  }

  function href() { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message()); }

  function ensure() {
    var a = document.querySelector('a.wafloat');
    if (!a) {
      a = document.createElement('a');
      a.className = 'wafloat';
      a.setAttribute('aria-label', 'واتساب');
      a.innerHTML = SVG;
      document.body.appendChild(a);
    }
    if (!a.querySelector('svg')) a.innerHTML = SVG;
    /* الزر يفضل ظاهر على الموبايل حتى لو صفحة تانية بتخفيه مع السكرول */
    if (a.classList.contains('tdhid')) a.classList.remove('tdhid');
    if (!a.__tdWaObs) {
      a.__tdWaObs = 1;
      try {
        new MutationObserver(function () {
          if (a.classList.contains('tdhid')) a.classList.remove('tdhid');
        }).observe(a, { attributes: true, attributeFilter: ['class'] });
      } catch (e) {}
    }
    a.setAttribute('href', href());
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
    a.setAttribute('data-wa', message());
    return a;
  }

  function go() { try { ensure(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('load', go);
  /* بعض السكربتات بتغيّر محتوى الصفحة بعد التحميل (كروت/تصميم مفتوح) — نحدّث الرسالة */
  setTimeout(go, 1500);
  setTimeout(go, 4000);
})();
