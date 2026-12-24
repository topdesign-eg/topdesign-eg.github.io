/* توب ديزاين — قائمة ☰ جانبية (سوشيال فوق + سكشنز الموقع) */
(function () {
  if (window.__tdDrawer) return;
  window.__tdDrawer = 1;
  var GOLD = "#b8912f", DARK = "#1f1c17";
  var LOGO = "l/logo-sm.webp";
  var LINKS = [
    { t: "الرئيسية", h: "/", i: "🏠" },
    { t: "التصميمات", h: "/#products", i: "🖼️" },
    { t: "شغل منفذ", h: "/#realwork", i: "🔨" },
    { t: "استوديو التصميم 3D", h: "/studio.html", i: "🧊" },
    { t: "قائمة القص", h: "/cutlist.html", i: "📐" },
    { t: "المحرر", h: "/editor.html", i: "✏️" },
    { t: "قبل وبعد", h: "/#beforeafter", i: "↔️" },
    { t: "الخامات والمواد", h: "/#materials", i: "🎨" },
    { t: "أسئلة شائعة", h: "/#faq", i: "❓" },
    { t: "اطلب تصميمك", h: "/#request", i: "✉️" }
  ];
  var SVG = {
    fb: '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#1877f2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#25d366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><defs><linearGradient id="tdig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#f09433"/><stop offset=".35" stop-color="#dc2743"/><stop offset="1" stop-color="#bc1888"/></linearGradient></defs><path fill="url(#tdig)" d="M12 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.899.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0-2.16C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 01-2.88 0 1.44 1.44 0 012.88 0z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#010101" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>'
  };
  var SOCIAL = [
    { t: "فيسبوك", h: "https://www.facebook.com/share/1NnqDREUi3/", s: "fb" },
    { t: "واتساب", h: "https://wa.me/201017265996", s: "wa" },
    { t: "إنستجرام", h: "https://www.instagram.com/topdesign_111/", s: "ig" },
    { t: "تيك توك", h: "https://www.tiktok.com/@.top.design", s: "tt" }
  ];
  var css = ""
    + ".tdw-btn{position:fixed;top:10px;left:10px;z-index:9998;width:40px;height:40px;border:0;border-radius:12px;background:" + DARK + ";display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);padding:0}"
    + ".tdw-btn span{display:block;width:18px;height:2px;border-radius:2px;background:" + GOLD + "}"
    + ".tdw-btn:active{transform:scale(.95)}"
    + ".tdw-ov{position:fixed;inset:0;background:rgba(20,17,12,.55);opacity:0;pointer-events:none;transition:opacity .25s;z-index:9998}"
    + ".tdw-ov.on{opacity:1;pointer-events:auto}"
    + ".tdw{position:fixed;top:0;right:0;height:100%;width:84%;max-width:330px;background:rgba(255,252,245,.58);backdrop-filter:blur(24px) saturate(.85) brightness(1.06);-webkit-backdrop-filter:blur(24px) saturate(.85) brightness(1.06);z-index:9999;transform:translateX(105%);transition:transform .28s ease;display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.18);font-family:inherit}"
    + ".tdw.on{transform:translateX(0)}"
    + ".tdw-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 14px 12px;border-bottom:1px solid rgba(184,145,47,.5);background:linear-gradient(180deg,#272119,#191510)}"
    + ".tdw-hc{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0}"
    + ".tdw-logo{width:42px;height:42px;border-radius:50%;object-fit:cover;background:transparent;padding:0;display:block;border:1px solid rgba(184,145,47,.6);box-shadow:0 2px 10px rgba(0,0,0,.45)}"
    + ".tdw-tag{font-size:11px;color:#d8c9a9;font-weight:600;letter-spacing:.2px;white-space:nowrap}"
    + ".tdw-x{width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,253,248,.35);background:rgba(255,253,248,.08);color:#f6efdf;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;flex:0 0 auto}"
    + ".tdw-soc{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:14px 8px 10px;border-bottom:0;background:transparent}"
    + ".tdw-soc a{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:#4a443a;font-size:11px;font-weight:700;padding:0}"
    + ".tdw-soc a span.c{width:46px;height:46px;border-radius:50%;background:#f5efe2;border:1px solid #ece2cd;display:flex;align-items:center;justify-content:center;transition:transform .15s}"
    + ".tdw-soc a:active span.c{transform:scale(.94)}"
    + ".tdw-l{flex:1;overflow:auto;padding:8px 10px 14px}"
    + ".tdw-l a{display:flex;align-items:center;gap:10px;padding:12px 10px;border-radius:12px;color:#1b1712;text-decoration:none;font-size:15px;font-weight:600}"
    + ".tdw-l a:active{background:rgba(246,239,221,.75)}"
    + ".tdw-l a i{font-style:normal;width:26px;height:26px;border-radius:9px;background:rgba(247,239,219,.85);display:flex;align-items:center;justify-content:center;font-size:14px}"
    + "header.top{padding-left:56px}"
    + "@media(min-width:900px){.tdw-btn{top:14px;left:auto;right:14px;width:44px;height:44px}header.top{padding-left:0}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.className = "tdw-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "قائمة الموقع");
  btn.innerHTML = "<span></span><span></span><span></span>";

  var ov = document.createElement("div");
  ov.className = "tdw-ov";

  var pn = document.createElement("div");
  pn.className = "tdw";
  pn.setAttribute("role", "dialog");
  pn.setAttribute("aria-label", "قائمة توب ديزاين");
  var soc = SOCIAL.map(function (s) {
    return '<a href="' + s.h + '" target="_blank" rel="noopener" aria-label="' + s.t + '"><span class="c">' + SVG[s.s] + "</span><span>" + s.t + "</span></a>";
  }).join("");
  pn.innerHTML =
    '<div class="tdw-h"><div class="tdw-hc"><img class="tdw-logo" alt="توب ديزاين"><span class="tdw-tag">زور صفحاتنا على السوشيال ميديا</span></div><button class="tdw-x" type="button" aria-label="إغلاق">✕</button></div>' +
    '<div class="tdw-soc">' + soc + "</div>" +
    '<div class="tdw-l">' +
    LINKS.map(function (l) { return '<a href="' + l.h + '"><i>' + l.i + "</i>" + l.t + "</a>"; }).join("") +
    "</div>";

  function open() {
    document.body.appendChild(ov); document.body.appendChild(pn);
    try{history.pushState({tdd:1},'');}catch(e){}
    var li = pn.querySelector(".tdw-logo");
    if (li && !li.getAttribute("src")) { li.src = LOGO; }
    ov.classList.add("on"); pn.classList.add("on");
    document.documentElement.style.overflow = "hidden";
  }
  function close(fh) {
    ov.classList.remove("on"); pn.classList.remove("on");
    document.documentElement.style.overflow = "";
    if(!fh&&history.state&&history.state.tdd){try{history.back();}catch(e){}}
  }
  window.addEventListener("popstate", function(e){
    if(pn.classList.contains("on")&&!(e.state&&e.state.tdd)) close(true);
  });
  btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); open(); });
  ov.addEventListener("click", close);
  pn.addEventListener("click", function (e) {
    if (e.target.closest(".tdw-x")) { e.stopPropagation(); close(); return; }
    if (e.target.closest("a")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  function mount() { if (!document.body.contains(btn)) document.body.appendChild(btn); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
