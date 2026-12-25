/* توب ديزاين — الشريط العلوي «ختم فخم». المصدر الوحيد للشريط في الموقع كله.
   بيتحمّل من pixel.js على صفحات الموقع، وبيتحمّل لوحده على visit / pic / kitchen-studio (من غير تتبع).
   أي صفحة عليها data-td-nostrip على <html> مش بتاخد شريط خالص. */
(function () {
  if (window.__tdStrip) return;
  window.__tdStrip = 1;
  var d = document;
  if (d.documentElement.hasAttribute('data-td-nostrip')) return;

  var CSS = "@font-face{font-family:'tdsCairo';src:url('f/cairo-ar.woff2') format('woff2');font-weight:200 900;font-display:swap}" +
    ".tdstr{position:relative;z-index:41;display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:14px;height:68px;padding:0 20px;direction:rtl;background:linear-gradient(180deg,#28201a,#17120e 72%);border-bottom:1px solid rgba(216,180,112,.34);box-shadow:inset 0 1px 0 rgba(255,236,190,.12);color:#e9e0d2;font-family:'tdsCairo','Cairo',system-ui,-apple-system,'Segoe UI',Tahoma,Arial,sans-serif;font-size:13px;line-height:1.2;-webkit-font-smoothing:antialiased}" +
    ".tdstr:after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(236,208,150,.8),transparent);pointer-events:none}" +
    ".tdstr *{box-sizing:border-box}.tdstr svg{display:inline-block;vertical-align:middle}" +
    ".tdstr .ico{width:14px;height:14px;flex:0 0 auto}" +
    ".tdstr-badge{position:relative;flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 34% 26%,#fff6da,#eed49b 30%,#c19741 62%,#94702a 100%);color:#251b0d;box-shadow:0 0 0 1px rgba(255,244,214,.55),0 0 16px rgba(214,175,95,.4),inset 0 -2px 5px rgba(110,78,18,.4);filter:drop-shadow(0 0 12px rgba(214,175,95,.45))}" +
    ".tdstr-badge:before{content:'';position:absolute;inset:4px;border:1px solid rgba(88,60,12,.4);border-radius:50%;pointer-events:none}" +
    ".tdstr-badge s{text-decoration:none;font-size:7.5px;font-weight:700;opacity:.9;line-height:1;margin-bottom:1px}" +
    ".tdstr-badge b{font-size:15px;font-weight:800;line-height:1}" +
    ".tdstr-badge.ann{width:auto;height:30px;padding:0 12px;border-radius:999px;flex-direction:row;gap:0;filter:drop-shadow(0 0 10px rgba(214,175,95,.4))}" +
    ".tdstr-badge.ann:before{inset:2px;border-radius:999px}.tdstr-badge.ann s{display:none}.tdstr-badge.ann b{font-size:12.5px;white-space:nowrap}" +
    ".tdstr-short{display:none}.tdstr-facts{display:flex;align-items:center;gap:15px;font-size:13px;font-weight:600;letter-spacing:.2px;min-width:0}" +
    ".tdstr-fact{display:flex;align-items:center;gap:6px;white-space:nowrap}.tdstr-fact .ico{color:#d9bd88}" +
    ".tdstr-dia{width:4px;height:4px;transform:rotate(45deg);background:rgba(216,183,120,.65);flex:0 0 auto;display:block}" +
    ".tdstr-end{display:flex;align-items:center;gap:14px;flex:0 0 auto}" +
    ".tdstr-phone{display:flex;align-items:center;gap:6px;font-weight:700;direction:ltr;color:#f3e7ce;font-size:13.5px;letter-spacing:.4px}" +
    ".tdstr-pl{opacity:.75;font-size:12px;font-weight:600}" +
    ".tdstr-cta{display:flex;align-items:center;gap:7px;border-radius:999px;font-weight:800;white-space:nowrap;text-decoration:none;background:linear-gradient(180deg,#fae7b6,#d5a74f 58%,#bd8d31);color:#20180c;font-size:13.5px;padding:9px 17px;border:1px solid rgba(255,240,200,.55);box-shadow:0 0 18px rgba(216,176,96,.5),inset 0 1px 0 rgba(255,255,255,.65);outline:1px solid rgba(255,240,200,.22);outline-offset:2px}" +
    ".tdstr-cta .ico{width:16px;height:16px}.tdstr-cta:active{transform:translateY(1px)}" +
    "@media(max-width:760px){.tdstr{height:56px;padding:0 10px;gap:8px}" +
    ".tdstr .ico{width:11px;height:11px}" +
    ".tdstr-badge{width:auto;height:26px;padding:0 8px;border-radius:999px;flex-direction:row;gap:3px;filter:drop-shadow(0 0 8px rgba(214,175,95,.4))}" +
    ".tdstr-badge:before{inset:2px;border-radius:999px}.tdstr-badge s{font-size:9px;margin:0}.tdstr-badge b{font-size:11px}" +
    ".tdstr-badge.ann{height:26px;padding:0 9px}.tdstr-badge.ann b{font-size:10.5px}" +
    ".tdstr-facts{font-size:10.5px;gap:0;display:grid;grid-template-columns:auto auto;column-gap:9px;row-gap:1px;justify-content:center;align-items:center;line-height:1.25}" +
    ".tdstr-fact{gap:4px}.tdstr-fact .ico{display:none}.tdstr-dia{display:none}.tdstr-phone{display:none}" +
    ".tdstr-long{display:inline}.tdstr-short{display:none}" +
    "@media(max-width:374px){.tdstr-facts{font-size:9.5px;column-gap:7px}.tdstr-long{display:none}.tdstr-short{display:inline}}" +
    ".tdstr-cta{font-size:11px;padding:5px 9px;gap:4px}.tdstr-cta .ico{width:12px;height:12px}}" +
    "@media(prefers-reduced-motion:no-preference){.tdstr-cta{transition:box-shadow .2s}.tdstr-cta:hover{box-shadow:0 0 24px rgba(216,176,96,.7),inset 0 1px 0 rgba(255,255,255,.75)}}";

  var EYE = '<svg class="ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7c1.9-3.1 3.9-4.6 6-4.6S11.1 3.9 13 7c-1.9 3.1-3.9 4.6-6 4.6S2.9 10.1 1 7z"/><circle cx="7" cy="7" r="2"/></svg>';
  var TOOL = '<svg class="ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.9 2.1a3.2 3.2 0 0 0-4.3 4.3L2.4 11.6a1.2 1.2 0 1 0 1.7 1.7l5.2-5.2A3.2 3.2 0 0 0 13.6 3.8l-1.9 1.9-1.4-1.4 1.9-1.9a3.2 3.2 0 0 0-.3-.3z"/></svg>';
  var SHLD = '<svg class="ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 1.3 12.2 3v4.3c0 3.1-2.1 5.1-5.2 6.1-3.1-1-5.2-3-5.2-6.1V3z"/><path d="M4.8 6.9l1.6 1.6 2.9-2.9"/></svg>';
  var CAL = '<svg class="ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.6" y="2.6" width="10.8" height="9.8" rx="1.6"/><path d="M1.6 5.7h10.8M4.6 1.3v2.4M9.4 1.3v2.4"/></svg>';
  var WA = '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.2-1.2l-.4-.2-3 .8.8-2.9-.2-.4A8 8 0 0 1 12 4zm-3.1 4.2c-.2 0-.5 0-.7.2-.3.2-.9.9-.9 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.4 0 1.3-.5 1.5-1.1.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3l-1.6-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.1-.3.2-.5.1-.3-.1-1.2-.5-2.2-1.4-.8-.7-1.3-1.6-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.7-1.7c-.1-.3-.3-.3-.5-.3z"/></svg>';

  var HTML = '<div class="tdstr-badge"><s>خصم</s><b>20%</b></div>' +
    '<div class="tdstr-facts">' +
      '<span class="tdstr-fact tdstr-f1">' + EYE + '<span class="tdstr-long">معاينة مجانية في أبو حماد</span><span class="tdstr-short">معاينة مجانية</span></span><i class="tdstr-dia tdstr-d2"></i>' +
      '<span class="tdstr-fact tdstr-f2">' + TOOL + 'التركيب علينا</span><i class="tdstr-dia tdstr-d3"></i>' +
      '<span class="tdstr-fact tdstr-f3">' + SHLD + 'ضمان 5 سنين</span><i class="tdstr-dia tdstr-d4"></i>' +
      '<span class="tdstr-fact tdstr-f4">' + CAL + 'تنفيذ 15–20 يوم</span>' +
    '</div>' +
    '<div class="tdstr-end">' +
      '<span class="tdstr-phone"><span class="tdstr-pl">واتساب</span>01017265996</span>' +
      '<a class="tdstr-cta" href="visit.html" aria-label="احجز معاينتك المجانية">' + WA + 'احجز معاينتك</a>' +
    '</div>';

  function setAnn(t) {
    var b = d.querySelector('#tdStrip .tdstr-badge');
    if (!b || !t) return;
    var txt = String(t).trim();
    if (!txt) return;
    b.className = 'tdstr-badge ann';
    var s = b.querySelector('s'); if (s) s.style.display = 'none';
    var v = b.querySelector('b'); if (v) v.textContent = txt;
  }
  window.__tdsSetAnn = setAnn;

  function go() {
    if (d.getElementById('tdStrip')) return;
    var st = d.createElement('style'); st.id = 'tdsCss'; st.textContent = CSS;
    (d.head || d.documentElement).appendChild(st);
    var w = d.createElement('div');
    w.id = 'tdStrip'; w.className = 'tdstr';
    w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'معلومات الورشة');
    w.innerHTML = HTML;
    d.body.insertBefore(w, d.body.firstChild);
    var ann = (window.TD_TXT && window.TD_TXT.ann) || '';
    if (ann) setAnn(ann);
    var n = 0, iv = setInterval(function () {
      var a = (window.TD_TXT && window.TD_TXT.ann) || '';
      if (a) { setAnn(a); clearInterval(iv); }
      else if (++n > 12) clearInterval(iv);
    }, 400);
  }
  if (d.body) go(); else d.addEventListener('DOMContentLoaded', go);
})();
