/* توب ديزاين — قائمة ☰ جانبية (سكشنز الموقع + السوشيال) */
(function () {
  if (window.__tdDrawer) return;
  window.__tdDrawer = 1;
  var GOLD = "#b8912f", DARK = "#1f1c17";
  var LINKS = [
    { t: "الرئيسية", h: "/", i: "🏠" },
    { t: "التصميمات", h: "/#products", i: "🖼️" },
    { t: "شغل منفذ", h: "/#realwork", i: "🔨" },
    { t: "استوديو التصميم 3D", h: "/studio.html", i: "🧊" },
    { t: "قبل وبعد", h: "/#beforeafter", i: "↔️" },
    { t: "الخامات والمواد", h: "/#materials", i: "🎨" },
    { t: "أسئلة شائعة", h: "/#faq", i: "❓" },
    { t: "اطلب تصميمك", h: "/#request", i: "✉️" }
  ];
  var SOCIAL = [
    { t: "فيسبوك", h: "https://www.facebook.com/share/1NnqDREUi3/", s: "f" },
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
    + ".tdw{position:fixed;top:0;right:0;height:100%;width:84%;max-width:330px;background:#fffdf8;z-index:9999;transform:translateX(105%);transition:transform .28s ease;display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.18);font-family:inherit}"
    + ".tdw.on{transform:translateX(0)}"
    + ".tdw-h{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 12px;border-bottom:1px solid #eee6d6;background:linear-gradient(180deg,#fffdf8,#faf4e6)}"
    + ".tdw-h b{font-size:17px;color:" + DARK + ";letter-spacing:.3px}"
    + ".tdw-h b em{font-style:normal;color:" + GOLD + "}"
    + ".tdw-x{width:34px;height:34px;border-radius:10px;border:1px solid #e6dcc6;background:#fff;color:" + DARK + ";font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}"
    + ".tdw-l{flex:1;overflow:auto;padding:8px 10px 14px}"
    + ".tdw-l a{display:flex;align-items:center;gap:10px;padding:12px 10px;border-radius:12px;color:#2a2620;text-decoration:none;font-size:15px;font-weight:600}"
    + ".tdw-l a:active{background:#f6efdd}"
    + ".tdw-l a i{font-style:normal;width:26px;height:26px;border-radius:9px;background:#f7efdb;display:flex;align-items:center;justify-content:center;font-size:14px}"
    + ".tdw-s{border-top:1px solid #eee6d6;padding:12px 14px 18px}"
    + ".tdw-s p{margin:0 0 10px;font-size:12px;color:#8b8271;font-weight:600}"
    + ".tdw-sr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}"
    + ".tdw-sr a{height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:11px;font-weight:700;color:#fff;white-space:nowrap}"
    + ".tdw-fb{background:#1877f2}.tdw-wa{background:#25d366}.tdw-ig{background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)}.tdw-tt{background:#010101}"
    + "@media(min-width:900px){.tdw-btn{top:14px;left:auto;right:14px;width:44px;height:44px}}";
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
    return '<a class="tdw-' + s.s + '" href="' + s.h + '" target="_blank" rel="noopener">' + s.t + "</a>";
  }).join("");
  pn.innerHTML =
    '<div class="tdw-h"><b>توب <em>ديزاين</em></b><button class="tdw-x" type="button" aria-label="إغلاق">✕</button></div>' +
    '<div class="tdw-l">' +
    LINKS.map(function (l) { return '<a href="' + l.h + '"><i>' + l.i + "</i>" + l.t + "</a>"; }).join("") +
    "</div>" +
    '<div class="tdw-s"><p>تابعنا</p><div class="tdw-sr">' + soc + "</div></div>";

  function open() {
    document.body.appendChild(ov); document.body.appendChild(pn);
    ov.classList.add("on"); pn.classList.add("on");
    document.documentElement.style.overflow = "hidden";
  }
  function close() {
    ov.classList.remove("on"); pn.classList.remove("on");
    document.documentElement.style.overflow = "";
  }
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
