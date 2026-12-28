/* توب ديزاين — الشريط العلوي «أسود + ذهبي» (النسخة اللي اختارها محمد، ٢٩ ديسمبر ٢٠٢٦).
   المصدر الوحيد للشريط في الموقع كله، وارتفاعه ٨٠٪ من الشريط القديم (٤٥ موبايل / ٥٤ ديسكتوب).
   بيتحمّل من pixel.js على صفحات الموقع، وبيتحمّل لوحده على visit / pic / kitchen-studio (من غير تتبع).
   أي صفحة عليها data-td-nostrip على <html> مش بتاخد شريط خالص. */
(function () {
  if (window.__tdStrip) return;
  window.__tdStrip = 1;
  var d = document;
  if (d.documentElement.hasAttribute('data-td-nostrip')) return;

  var CSS = "@font-face{font-family:'tdsCairo';src:url('f/cairo-ar.woff2') format('woff2');font-weight:200 900;font-display:swap}" +
    ".tdstr{position:relative;z-index:41;display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:10px;height:54px;padding:0 16px 0 14px;direction:rtl;background:radial-gradient(130% 200% at 88% -60%,rgba(224,186,110,.22) 0,rgba(224,186,110,0) 58%),radial-gradient(90% 160% at 6% 140%,rgba(150,110,50,.18) 0,rgba(150,110,50,0) 60%),linear-gradient(180deg,#221b15,#100c08 78%);border-bottom:1px solid rgba(216,180,112,.42);box-shadow:inset 0 1px 0 rgba(255,236,190,.14),0 2px 10px rgba(0,0,0,.18);color:#f2e8d6;font-family:'tdsCairo','Cairo',system-ui,-apple-system,'Segoe UI',Tahoma,Arial,sans-serif;font-size:13px;line-height:1.15;-webkit-font-smoothing:antialiased;overflow:hidden}" +
    ".tdstr:after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(240,214,158,.9),transparent);pointer-events:none}" +
    ".tdstr *{box-sizing:border-box}.tdstr svg{display:inline-block;vertical-align:middle}" +
    ".tdstr-badge{position:absolute;top:0;right:0;height:100%;width:clamp(58px,4.6vw,70px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;background:linear-gradient(200deg,#fff3d2 0,#eed79f 22%,#d3aa5c 58%,#a8802f 100%);color:#20170a;clip-path:polygon(16px 0,100% 0,100% 100%,0 100%);box-shadow:inset 1px 0 0 rgba(255,255,255,.45)}" +
    ".tdstr-badge:after{content:'';position:absolute;left:6px;top:0;bottom:0;width:1px;background:linear-gradient(180deg,rgba(255,246,220,.85),rgba(120,85,20,.35));transform:skewX(-12deg);pointer-events:none}" +
    ".tdstr-badge s{text-decoration:none;font-size:8px;font-weight:700;opacity:.92;line-height:1;margin-bottom:1px}" +
    ".tdstr-badge b{font-size:clamp(15px,1.25vw,18px);font-weight:900;line-height:1;letter-spacing:-.2px}" +
    ".tdstr-badge.ann{width:auto;min-width:62px;padding:0 14px 0 18px}" +
    ".tdstr-badge.ann s{display:none}.tdstr-badge.ann b{font-size:12.5px;font-weight:800;white-space:nowrap}" +
    ".tdstr-mid{flex:1 1 auto;min-width:0;padding:6px clamp(60px,4.6vw,74px) 9px 0;text-align:center;overflow:hidden}" +
    ".tdstr-txt{display:inline-block;white-space:nowrap;font-size:clamp(15px,1.5vw,22px);font-weight:800;letter-spacing:.1px;color:#f6eedd}" +
    ".tdstr-hl{position:relative;display:inline-block}" +
    ".tdstr-hl:after{content:'';position:absolute;right:-1px;left:-1px;bottom:-6px;height:3px;border-radius:4px;background:linear-gradient(90deg,rgba(232,194,116,0) 0,#e8c274 10%,#fbeec6 50%,#e8c274 90%,rgba(232,194,116,0) 100%);transform:rotate(-.7deg)}" +
    ".tdstr-cta{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;height:clamp(28px,2.35vw,34px);padding:0 clamp(12px,1.2vw,18px);border-radius:999px;background:linear-gradient(180deg,#fbe9bd 0,#e3c07a 48%,#c39a45 100%);color:#241a0d;font:inherit;font-size:clamp(11.5px,0.9vw,13.5px);font-weight:800;text-decoration:none;white-space:nowrap;box-shadow:0 2px 7px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.75);border:0}" +
    ".tdstr-cta .ico{width:clamp(13px,1.05vw,16px);height:clamp(13px,1.05vw,16px);flex:0 0 auto}" +
    "@media(prefers-reduced-motion:no-preference){.tdstr-cta{transition:box-shadow .2s,transform .15s}.tdstr-cta:hover{box-shadow:0 0 18px rgba(216,176,96,.75),inset 0 1px 0 rgba(255,255,255,.85);transform:translateY(-1px)}}" +
    "@media(max-width:760px){.tdstr{height:45px;padding:0 8px 0 8px;gap:6px}" +
    ".tdstr-badge{width:50px;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}" +
    ".tdstr-badge s{font-size:6.8px;margin-bottom:0}.tdstr-badge b{font-size:13px}" +
    ".tdstr-badge.ann{min-width:50px;padding:0 10px 0 14px}.tdstr-badge.ann b{font-size:10.5px}" +
    ".tdstr-mid{padding:5px 52px 8px 0}" +
    ".tdstr-txt{font-size:13px}.tdstr-hl:after{height:2.5px;bottom:-5px}" +
    ".tdstr-cta{height:27px;padding:0 10px;font-size:11px;gap:4px}.tdstr-cta .ico{width:12px;height:12px}}" +
    "@media(max-width:359px){.tdstr{padding:0 6px;gap:5px}.tdstr-txt{font-size:10.6px}.tdstr-cta{font-size:9.6px;padding:0 7px;height:24px;gap:3px}.tdstr-cta .ico{width:11px;height:11px}.tdstr-badge{width:44px}.tdstr-badge b{font-size:12px}.tdstr-mid{padding:5px 46px 8px 0}}";

  var WA = '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.2-1.2l-.4-.2-3 .8.8-2.9-.2-.4A8 8 0 0 1 12 4zm-3.1 4.2c-.2 0-.5 0-.7.2-.3.2-.9.9-.9 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.4 0 1.3-.5 1.5-1.1.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3l-1.6-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.1-.3.2-.5.1-.3-.1-1.2-.5-2.2-1.4-.8-.7-1.3-1.6-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5.3-.5v-.5l-.7-1.7c-.1-.3-.3-.3-.5-.3z"/></svg>';

  var HTML = '<div class="tdstr-badge"><s>خصم</s><b>20%</b></div>' +
    '<div class="tdstr-mid"><span class="tdstr-txt">اختار تصميمك <span class="tdstr-hl">والباقي علينا</span></span></div>' +
    '<a class="tdstr-cta" href="visit.html" aria-label="احجز معاينتك المجانية">' + WA + 'احجز معاينتك</a>';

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
