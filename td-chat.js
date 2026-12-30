/* توب ديزاين — زرار مساعد الموقع (سكربت مشترك لكل الصفحات)
   الزرار بيفتح صفحة الشات الكاملة /chat.html.
   مفتاح الإيقاف السريع: TD_CHAT_ENABLED = false تحت، أو ?chat=off في أي لينك. */
(function () {
  'use strict';

  var TD_CHAT_ENABLED = true;
  var CHAT_URL = '/chat.html';
  var API = 'https://td-assistant.muhammadalsadiqibrahim.workers.dev';

  if (window.__tdChatLoaded) return;
  window.__tdChatLoaded = 1;

  var off = !TD_CHAT_ENABLED;
  try {
    if (/[?&]chat=off/.test(location.search)) { sessionStorage.setItem('td_chat_off', '1'); off = true; }
    if (/[?&]chat=on/.test(location.search)) { sessionStorage.removeItem('td_chat_off'); off = false; }
    if (sessionStorage.getItem('td_chat_off') === '1') off = true;
    if (/^\/chat/.test(location.pathname)) off = true; /* مفيش زرار جوه صفحات الشات */
  } catch (e) {}
  if (off) return;

  var CSS = [
    /* الشمال = نفس جنبة زرار الواتساب، والمساعد فوقه */
    '.tdc-fab{position:fixed;z-index:2147482600;left:18px;right:auto;bottom:100px;display:flex;align-items:center;gap:8px;',
    'text-decoration:none;font:inherit;font-weight:800;font-size:14px;color:#241d15;background:linear-gradient(180deg,#e9a31a,#c97c05);',
    'padding:11px 16px 11px 14px;border-radius:99px;box-shadow:0 10px 24px rgba(160,100,0,.34);',
    'transition:transform .16s ease,box-shadow .16s ease,opacity .18s ease}',
    '.tdc-fab:hover{transform:translateY(-2px);box-shadow:0 14px 28px rgba(160,100,0,.42)}',
    '.tdc-fab svg{width:21px;height:21px;flex:none}',
    '.tdc-fab .tdc-dot{position:absolute;top:-1px;right:-1px;width:10px;height:10px;border-radius:50%;background:#ff5252;border:2px solid #fff}',
    '.tdc-fab.tdc-hide{transform:translateY(160%);opacity:0;pointer-events:none}',
    '@media(max-width:820px){.tdc-fab{left:12px;right:auto;bottom:152px;padding:0;width:50px;height:50px;border-radius:50%;justify-content:center}',
    '.tdc-fab .tdc-lbl{display:none}.tdc-fab svg{width:24px;height:24px}',
    '#toTop{bottom:206px}}',
    '@media(prefers-reduced-motion:reduce){.tdc-fab{transition:none}}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  var a = document.createElement('a');
  a.className = 'tdc-fab';
  a.href = CHAT_URL;
  a.setAttribute('aria-label', 'اسأل مساعد توب ديزاين');
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.9 9.9 0 0 1-3.2-.5L3 21l1.7-4.5A8.3 8.3 0 0 1 3.6 11.5a8.4 8.4 0 0 1 9-8.4 8.4 8.4 0 0 1 8.4 8.4z"/></svg>' +
    '<span class="tdc-lbl">اسأل المساعد</span><i class="tdc-dot"></i>';
  document.body.appendChild(a);

  /* يختفي وقت النزول ويرجع لما تقف */
  (function () {
    var lastY = 0, idle = null;
    window.addEventListener('scroll', function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y > lastY + 6 && y > 120) a.classList.add('tdc-hide');
      else if (y < lastY - 6 || y <= 60) a.classList.remove('tdc-hide');
      lastY = y;
      if (idle) clearTimeout(idle);
      idle = setTimeout(function () { a.classList.remove('tdc-hide'); }, 900);
    }, { passive: true });
  })();

  /* مفتاح الإيقاف من الوسيط */
  try {
    var cached = sessionStorage.getItem('td_chat_health');
    var when = parseInt(sessionStorage.getItem('td_chat_health_at') || '0', 10);
    if (cached && Date.now() - when < 5 * 60 * 1000) {
      if (cached === 'off') a.style.display = 'none';
    } else {
      fetch(API + '/api/health').then(function (r) { return r.json(); }).then(function (j) {
        var v = j && j.chat ? 'on' : 'off';
        try { sessionStorage.setItem('td_chat_health', v); sessionStorage.setItem('td_chat_health_at', String(Date.now())); } catch (e) {}
        if (v === 'off') a.style.display = 'none';
      }).catch(function () {});
    }
  } catch (e) {}
})();
