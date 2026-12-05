(function () {
  "use strict";
  /* ============ البيانات الثابتة ============ */
  var MATERIALS = [
    { id: "pb16", name: "حبيبي 16مم", t: 16 },
    { id: "pb18", name: "حبيبي 18مم", t: 18 },
    { id: "mdf18", name: "MDF 18مم", t: 18 },
    { id: "hb3", name: "هاردبورد 3.2مم", t: 3.2 }
  ];
  var COLORS = [
    { id: "white", name: "أبيض", c: 0xf2f1ec },
    { id: "cream", name: "كريمي", c: 0xe9e0cf },
    { id: "grey", name: "رمادي", c: 0x9aa0a3 },
    { id: "dark", name: "رمادي غامق", c: 0x4a4643 },
    { id: "oak", name: "خشب فاتح", c: 0xc8a97e },
    { id: "walnut", name: "خشب غامق", c: 0x8a5a3b },
    { id: "green", name: "أخضر", c: 0x5c7a5f },
    { id: "blue", name: "أزرق", c: 0x4a5d7a }
  ];
  var CODES = [
    ["-", "بدون"], ["I", "شريط طول (I)"], ["II", "شريط طولين (II)"],
    ["L", "طول + عرض (L)"], ["C", "طول + عرضين (C)"], ["U", "طولين + عرض (U)"],
    ["O", "شريط داير (O)"], ["B1", "شريط عرض"], ["B2", "شريط عرضين"],
    ["IM", "طول + مفحار عكس (IM)"], ["IIM", "طولين + مفحار مع الطول (IIM)"],
    ["OM", "داير + مفحار مع الطول (OM)"], ["CM", "طول + عرضين + مفحار (CM)"],
    ["UM", "طولين + عرض + مفحار (UM)"], ["LM", "طول + عرض + مفحار (LM)"],
    ["B1M", "عرض + مفحار"], ["B2M", "عرضين + مفحار"],
    ["DR", "طول + مفحار درج بلوم (DR)"], ["LL", "وحدة زاوية (LL)"],
    ["LS", "ركنة مشطوفة (LS)"], ["LLM", "زاوية + مفحار (LLM)"], ["LSM", "مشطوفة + مفحار (LSM)"]
  ];
  var CATALOG = [
    { id: "base", g: "مطبخ أرضي", ic: "🗄️", name: "خزانة سفلية", w: 600, h: 900, d: 570, doors: 2, shelves: 1, plinth: 100 },
    { id: "sink", g: "مطبخ أرضي", ic: "🚰", name: "وحدة حوض", w: 800, h: 900, d: 570, doors: 2, shelves: 0, plinth: 100 },
    { id: "drawers", g: "مطبخ أرضي", ic: "🗃️", name: "وحدة أدراج", w: 600, h: 900, d: 570, doors: 0, shelves: 0, drawers: 3, plinth: 100 },
    { id: "oven", g: "مطبخ أرضي", ic: "🔥", name: "وحدة فرن بلت إن", w: 600, h: 900, d: 570, doors: 0, shelves: 0, drawers: 1, plinth: 100 },
    { id: "corner", g: "مطبخ أرضي", ic: "📐", name: "ركنة أرضية L", w: 900, h: 900, d: 570, doors: 2, shelves: 1, plinth: 100, wing: 900 },
    { id: "base1", g: "مطبخ أرضي", ic: "🚪", name: "خزانة سفلية درفة واحدة", w: 400, h: 900, d: 570, doors: 1, shelves: 1, plinth: 100 },
    { id: "tower", g: "مطبخ أرضي", ic: "🔥", name: "برج فرن طويل", w: 600, h: 2100, d: 570, doors: 1, shelves: 2, drawers: 1, plinth: 100 },
    { id: "washer", g: "مطبخ أرضي", ic: "🧺", name: "وحدة غسالة", w: 650, h: 850, d: 600, doors: 0, shelves: 1, plinth: 0 },
    { id: "base-open", g: "مطبخ أرضي", ic: "📦", name: "وحدة أرضية مفتوحة أرفف", w: 800, h: 900, d: 570, doors: 0, shelves: 3, plinth: 100 },
    { id: "corner-r", g: "مطبخ أرضي", ic: "📐", name: "ركنة مطبخ يمين", w: 900, h: 900, d: 570, doors: 2, shelves: 1, plinth: 100, wing: 1400 },
    { id: "corner-l", g: "مطبخ أرضي", ic: "📐", name: "ركنة مطبخ شمال", w: 900, h: 900, d: 570, doors: 2, shelves: 1, plinth: 100, wing: 1400 },
    { id: "upper", g: "مطبخ علوي", ic: "📦", name: "دولاب علوي", w: 800, h: 720, d: 320, doors: 2, shelves: 1, y: 1400 },
    { id: "corner-up", g: "مطبخ علوي", ic: "📐", name: "ركنة علوية L", w: 600, h: 720, d: 320, doors: 2, shelves: 1, y: 1400, wing: 600 },
    { id: "trays", g: "مطبخ علوي", ic: "🍽️", name: "صفاية / مطبقية", w: 800, h: 720, d: 300, doors: 0, shelves: 2, y: 1400 },
    { id: "placard", g: "مطبخ علوي", ic: "🗄️", name: "بلاكار علوي (فوق الدولاب)", w: 1200, h: 500, d: 600, doors: 2, shelves: 0, y: 2100 },
    { id: "upper-flip", g: "مطبخ علوي", ic: "⬆️", name: "علوي بضلفة قلاب", w: 800, h: 360, d: 320, doors: 1, shelves: 1, y: 1500 },
    { id: "upper1", g: "مطبخ علوي", ic: "📦", name: "علوي درفة واحدة", w: 400, h: 720, d: 320, doors: 1, shelves: 1, y: 1400 },
    { id: "upper-wide", g: "مطبخ علوي", ic: "📦", name: "علوي أفقي بضلفتين", w: 1000, h: 360, d: 320, doors: 2, shelves: 0, y: 1500 },
    { id: "tall", g: "دواليب ودريسنج", ic: "🚪", name: "دولاب طويل", w: 600, h: 2100, d: 570, doors: 1, shelves: 3 },
    { id: "tall-dev", g: "دواليب ودريسنج", ic: "🎛️", name: "دولاب طويل + أجهزة", w: 600, h: 2100, d: 570, doors: 1, shelves: 1 },
    { id: "wardrobe", g: "دواليب ودريسنج", ic: "👔", name: "بلاكار (دولاب ملابس)", w: 1200, h: 2000, d: 600, doors: 2, shelves: 3 },
    { id: "shelves", g: "دواليب ودريسنج", ic: "📚", name: "دولاب أرفف", w: 800, h: 2000, d: 350, doors: 0, shelves: 4 },
    { id: "shoerack", g: "دواليب ودريسنج", ic: "👟", name: "جزامة", w: 800, h: 1200, d: 320, doors: 2, shelves: 3 },
    { id: "wslide", g: "دواليب ودريسنج", ic: "🚪", name: "دولاب جرار", w: 1600, h: 2000, d: 600, doors: 2, shelves: 3 },
    { id: "w3", g: "دواليب ودريسنج", ic: "🚪", name: "دولاب ٣ درفات", w: 1500, h: 2000, d: 600, doors: 3, shelves: 3 },
    { id: "bedside", g: "دواليب ودريسنج", ic: "🛏️", name: "كومودينو", w: 450, h: 500, d: 400, doors: 0, shelves: 1, drawers: 1 },
    { id: "chest4", g: "دواليب ودريسنج", ic: "🗃️", name: "كومود ٤ أدراج", w: 800, h: 900, d: 450, doors: 0, shelves: 0, drawers: 4 },
    { id: "bookshelf", g: "دواليب ودريسنج", ic: "📚", name: "مكتبة أرفف", w: 800, h: 1800, d: 300, doors: 0, shelves: 5 },
    { id: "entry", g: "دواليب ودريسنج", ic: "🧥", name: "مدخل: علاقة وأحذية", w: 900, h: 2000, d: 400, doors: 2, shelves: 3 },
    { id: "wardrobe4", g: "دواليب ودريسنج", ic: "👔", name: "بلاكار ٢ متر ٤ درفات", w: 2000, h: 2000, d: 600, doors: 4, shelves: 3 },
    { id: "wslide-wide", g: "دواليب ودريسنج", ic: "🚪", name: "دولاب جرار ٢.٥ متر", w: 2500, h: 2200, d: 650, doors: 3, shelves: 4 },
    { id: "tv", g: "وحدات خاصة", ic: "📺", name: "وحدة شاشة سفلية", w: 1800, h: 500, d: 400, doors: 2, shelves: 1 },
    { id: "tv3", g: "وحدات خاصة", ic: "📺", name: "وحدة شاشة ٣ أدراج", w: 1600, h: 500, d: 400, doors: 0, shelves: 0, drawers: 3 },
    { id: "tv4", g: "وحدات خاصة", ic: "📺", name: "وحدة شاشة ٢ متر ٤ درفات", w: 2000, h: 500, d: 400, doors: 4, shelves: 1 },
    { id: "dresser", g: "وحدات خاصة", ic: "🪞", name: "تسريحة / كومود", w: 1000, h: 750, d: 450, doors: 0, shelves: 0, drawers: 3 },
    { id: "panel", g: "وحدات خاصة", ic: "▭", name: "لوح حر", w: 600, h: 400, d: 0, doors: 0, shelves: 0 },
    { id: "bed", g: "سراير", ic: "🛏️", name: "سرير فردي ١٠٠ سم", w: 1000, h: 950, d: 2000, doors: 0, shelves: 0, slats: 12 },
    { id: "bed160", g: "سراير", ic: "🛏️", name: "سرير مزدوج ١٦٠ سم", w: 1600, h: 1000, d: 2000, doors: 0, shelves: 0, slats: 14 },
    { id: "bed-drawer", g: "سراير", ic: "🛏️", name: "سرير بأدراج تخزين", w: 1600, h: 1000, d: 2000, doors: 0, shelves: 0, slats: 14, drawers: 2 },
    { id: "table", g: "طاولات ومكاتب", ic: "🍽️", name: "ترابيزة سفرة ١٤٠ سم", w: 1400, h: 750, d: 900, doors: 0, shelves: 0 },
    { id: "table-lg", g: "طاولات ومكاتب", ic: "🍽️", name: "ترابيزة سفرة ١٨٠ سم", w: 1800, h: 750, d: 950, doors: 0, shelves: 0 },
    { id: "stool", g: "طاولات ومكاتب", ic: "🪑", name: "كرسي بار عالي", w: 400, h: 750, d: 400, doors: 0, shelves: 0 },
    { id: "stool-low", g: "طاولات ومكاتب", ic: "🪑", name: "كرسي بار قصير", w: 380, h: 650, d: 380, doors: 0, shelves: 0 },
    { id: "desk", g: "طاولات ومكاتب", ic: "🗄️", name: "مكتب ١٤٠ سم", w: 1400, h: 750, d: 600, doors: 0, shelves: 0 },
    { id: "desk-drw", g: "طاولات ومكاتب", ic: "🗄️", name: "مكتب بأدراج", w: 1400, h: 750, d: 600, doors: 0, shelves: 0, drawers: 3 },
    { id: "desk-shelf", g: "طاولات ومكاتب", ic: "📚", name: "مكتب بأرفف علوية", w: 1200, h: 750, d: 600, doors: 0, shelves: 2 }
  ];

  /* ============ الحالة ============ */
  var KEY = "td_editor_v1";
  var units = [], selectedId = null, nextId = 1;
  var defaults = { mat: "pb18", color: "white" };
  var projectName = "مشروع جديد";

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, name: projectName, units: units, defaults: defaults }));
      var el = document.getElementById("saveState");
      el.textContent = "محفوظ"; el.className = "savestate";
    } catch (e) {}
  }
  function dirty() {
    var el = document.getElementById("saveState");
    el.textContent = "جارٍ الحفظ…"; el.className = "savestate dirty";
    save();
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s && s.units) {
        units = s.units; defaults = s.defaults || defaults; projectName = s.name || projectName;
        units.forEach(function (u) { var n = parseInt((u.id || "").slice(1), 10); if (n >= nextId) nextId = n + 1; });
      }
    } catch (e) {}
  }
  function matOf(u) { return MATERIALS.filter(function (m) { return m.id === (u || defaults).mat; })[0] || MATERIALS[1]; }
  function colorOf(u) { return COLORS.filter(function (c) { return c.id === (u || defaults).color; })[0] || COLORS[0]; }
  function sel() { return units.filter(function (u) { return u.id === selectedId; })[0] || null; }

  /* ============ توليد القطع (اتفاقات كيوب كت) ============ */
  function partsOf(u) {
    var T = matOf(u).t, W = u.w, H = u.h, D = u.d, P = [];
    var groove = u.groove !== false;
    var codeSide = u.codeSide || (groove ? "OM" : "O");
    var codeBase = u.codeBase || (groove ? "IIM" : "II");
    var codeDoor = u.codeDoor || "O";
    function p(name, len, wid, qty, t, code, grooveM, matId) {
      P.push({ name: name, length: Math.round(len), width: Math.round(wid), qty: qty, thickness: t, code: code, groove: !!grooveM, mat: matId || u.mat });
    }
    if (u.cat === "panel") {
      p(u.name, Math.max(W, H), Math.min(W, H), 1, T, u.codePanel || "-", /M$/.test(u.codePanel || ""));
      return P;
    }
    if (isBed(u)) {
      p("ظهر السرير", W, H, 1, T, codeDoor, false);
      p("قاعدة السرير", W - 60, D - 60, 1, T, "I", false);
      p("جنب السرير", D - 50, 180, 2, T, "I", false);
      p("شريحة سرير", W - 70, 60, u.slats || 12, T, "-", false);
      p("رجل سرير", 280, 60, 4, T, "I", false);
      if (u.cat === "bed-drawer") {
        var bdn = u.drawers || 2, bdk;
        for (bdk = 0; bdk < bdn; bdk++) {
          p("واجهة درج سرير " + (bdk + 1), 170, (W - 120) / bdn, 1, T, codeDoor, false);
          p("جانب درج سرير " + (bdk + 1), D - 140, 140, 2, T, "IM", true);
        }
      }
      return P;
    }
    if (isTable(u)) {
      p("سطح الترابيزة", W, D, 1, T, codeDoor, false);
      p("رجل ترابيزة", H - 35, 70, 4, T, "I", false);
      p("كمرة ترابيزة", W - 200, 90, 2, T, "I", false);
      return P;
    }
    if (isStool(u)) {
      p("قعدة الكرسي", W, D, 1, T, codeDoor, false);
      p("رجل كرسي", H - 40, 50, 4, T, "I", false);
      p("حلقة قدم", W - 80, 30, 2, T, "I", false);
      return P;
    }
    if (isDesk(u)) {
      p("سطح المكتب", W, D, 1, T, codeDoor, false);
      p("جنب المكتب", H - 35, D - 40, 2, T, "I", false);
      p("لوح خلفي", W - 50, Math.round(H / 2), 1, T, "I", false);
      if (u.cat === "desk-drw") {
        var ddn = u.drawers || 3, ddk;
        for (ddk = 0; ddk < ddn; ddk++) {
          p("واجهة درج مكتب " + (ddk + 1), Math.round((H - 40) / ddn) - 6, 420, 1, T, codeDoor, false);
          p("جانب درج مكتب " + (ddk + 1), D - 120, 140, 2, T, "IM", true);
        }
      }
      if (u.cat === "desk-shelf") {
        p("جنب الرفوف", 700, D - 100, 2, T, "I", false);
        p("رف علوي", W - 50, D - 100, Math.max(1, u.shelves || 2), T, "I", false);
      }
      return P;
    }
    if (isCorner(u)) {
      // الركنة: صندوق رئيسي W×D + جناح (wing-D)×D على الاتجاه التاني
      var wingW = Math.max(D + 100, (+u.wing) || 900) - D;
      p("جنب يمين", H, D, 1, T, codeSide, groove);
      p("جنب شمال", H, D, 1, T, codeSide, groove);
      p("قاعدة", W - 2 * T, D, 1, T, codeBase, groove);
      p("سقف", W - 2 * T, D, 1, T, codeBase, groove);
      p("كمرة ركن", H - 2 * T, 100, 1, T, "I", false);
      var shelvesC = u.shelves || 0, ci;
      for (ci = 0; ci < shelvesC; ci++) { p("رف ركنة " + (ci + 1), W - 2 * T - 2, D - 10, 1, T, "I", false); }
      var doorsC = u.doors || 0;
      if (doorsC > 0) {
        var dcw = (W - (doorsC + 1) * 2) / doorsC;
        for (ci = 0; ci < doorsC; ci++) p("ضلفة ركنة " + (ci + 1), H - 4, dcw, 1, T, codeDoor, false);
      }
      p("ظهر", W - 2, H - 2, 1, 3.2, "-", false, "hb3");
      // الجناح: كل باكية لوحدها
      var bl = baysOf(u), bi;
      for (bi = 0; bi < bl.length; bi++) {
        var bb = bl[bi], nb = bi + 1, bln = bb.len;
        p("باكية " + nb + ": جنب", H, D, 1, T, codeSide, groove);
        p("باكية " + nb + ": قاعدة", Math.max(50, bln - T), D, 1, T, codeBase, groove);
        p("باكية " + nb + ": سقف", Math.max(50, bln - T), D, 1, T, codeBase, groove);
        p("باكية " + nb + ": ظهر", H - 2, Math.max(50, bln - 2), 1, 3.2, "-", false, "hb3");
        var bsh = bb.shelves || 0, bk;
        for (bk = 0; bk < bsh; bk++) p("باكية " + nb + ": رف " + (bk + 1), Math.max(50, bln - 2 * T - 2), D - 10, 1, T, "I", false);
        var bdo = bb.doors || 0;
        if (bdo > 0) {
          var bdw = Math.max(60, (bln - (bdo + 1) * 2) / bdo);
          for (bk = 0; bk < bdo; bk++) p("باكية " + nb + ": ضلفة " + (bk + 1), H - 4, bdw, 1, T, codeDoor, false);
        }
        var bdr = bb.drawers || 0;
        if (bdr > 0) {
          var bfh = (H - (bdr + 1) * 2) / bdr;
          for (bk = 0; bk < bdr; bk++) {
            p("باكية " + nb + ": واجهة درج " + (bk + 1), bfh, Math.max(50, bln - 4), 1, T, codeDoor, false);
            p("باكية " + nb + ": جانب درج " + (bk + 1), D - 50, 140, 2, T, "IM", true);
            p("باكية " + nb + ": قاع درج " + (bk + 1), Math.max(50, bln - 2 * T - 30), D - 50, 1, 3.2, "-", false, "hb3");
          }
        }
        if (bb.rails) p("باكية " + nb + ": قضيب علاقة", Math.max(100, bln - 2 * T - 10), 30, 1, 1.5, "-", false);
      }
      if (u.plinth) {
        p("كعب أمامي", W - 60, u.plinth, 1, T, "I", false);
        p("كعب جناح", Math.max(60, D + wingW - 60), u.plinth, 1, T, "I", false);
      }
      return P;
    }
    if (u.plinth) {
      p("كعب أمامي", W - 60, u.plinth, 1, T, "I", false);
      p("كعب جانبي", D - 100, u.plinth, 2, T, "I", false);
    }
    p("جنب يمين", H, D, 1, T, codeSide, groove);
    p("جنب شمال", H, D, 1, T, codeSide, groove);
    p("قاعدة", W - 2 * T, D, 1, T, codeBase, groove);
    if (u.cat === "base" || u.cat === "sink" || u.cat === "drawers") {
      p("كمرة أمامية", W - 2 * T, 100, 1, T, "II", false);
      p("كمرة خلفية", W - 2 * T, 100, 1, T, "II", false);
    } else {
      p("سقف", W - 2 * T, D, 1, T, codeBase, groove);
    }
    var shelves = u.shelves || 0, i;
    for (i = 0; i < shelves; i++) p("رف " + (i + 1), W - 2 * T - 2, D - 10, 1, T, "I", false);
    var doors = u.doors || 0;
    if (doors > 0) {
      var dw = (W - (doors + 1) * 2) / doors, dh = H - 4;
      for (i = 0; i < doors; i++) p("ضلفة " + (i + 1), dh, dw, 1, T, codeDoor, false);
    }
    var drawers = u.drawers || 0;
    if (drawers > 0) {
      var fh = (H - (drawers + 1) * 2) / drawers, dd = D - 50;
      for (i = 0; i < drawers; i++) {
        p("واجهة درج " + (i + 1), fh, W - 4, 1, T, codeDoor, false);
        p("جانب درج " + (i + 1), dd, 140, 2, T, "IM", true);
        p("قاع درج " + (i + 1), W - 2 * T - 30, dd, 1, 3.2, "-", false, "hb3");
      }
    }
    p("ظهر", W - 2, H - 2, 1, 3.2, "-", false, "hb3");
    return P;
  }
  /* ============ باكيات الركنة المستقلة ============ */
  function isBed(u) { return u.cat === "bed" || u.cat === "bed160" || u.cat === "bed-drawer"; }
  function isTable(u) { return u.cat === "table" || u.cat === "table-lg"; }
  function isStool(u) { return u.cat === "stool" || u.cat === "stool-low"; }
  function isDesk(u) { return u.cat === "desk" || u.cat === "desk-drw" || u.cat === "desk-shelf"; }
  function isFurniture(u) { return isBed(u) || isTable(u) || isStool(u) || isDesk(u); }
  function isCorner(u) { return u.cat === "corner" || u.cat === "corner-up" || u.cat === "corner-r" || u.cat === "corner-l"; }
  function bayTotal(u) { return Math.max(200, Math.max(300, (+u.wing) || 900) - (u.d || 570)); }
  function ensureBays(u) {
    if (!isCorner(u)) return null;
    var wing = bayTotal(u);
    if (!u.bays || !u.bays.length) {
      u.bays = [{ len: wing, doors: u.doors || 0, shelves: u.shelves || 0, drawers: u.drawers || 0, rails: 0 }];
    }
    u.bays.forEach(function (b) {
      b.len = Math.max(200, Math.round((+b.len) || 200));
      b.doors = Math.max(0, Math.min(4, (+b.doors) || 0));
      b.shelves = Math.max(0, Math.min(8, (+b.shelves) || 0));
      b.drawers = Math.max(0, Math.min(6, (+b.drawers) || 0));
      b.rails = (+b.rails) ? 1 : 0;
    });
    var sum = u.bays.reduce(function (s2, b) { return s2 + b.len; }, 0);
    if (sum !== wing && sum > 0) {
      var k = wing / sum;
      u.bays.forEach(function (b) { b.len = Math.max(200, Math.round(b.len * k / 10) * 10); });
      var s3 = u.bays.reduce(function (s2, b) { return s2 + b.len; }, 0);
      var last = u.bays[u.bays.length - 1];
      last.len = Math.max(200, last.len + (wing - s3));
    }
    return u.bays;
  }
  function bayLine(b, i) {
    var parts = [(+b.len || 0) + " مم"];
    var d = b.doors || 0, s2 = b.shelves || 0, dr = b.drawers || 0;
    if (d) parts.push(d === 1 ? "درفة واحدة" : (d === 2 ? "درفتين" : d + " درفات"));
    if (dr) parts.push(dr === 1 ? "درج واحد" : dr + " أدراج");
    if (s2) parts.push(s2 === 1 ? "رف واحد" : s2 + " أرفف");
    if (b.rails) parts.push("قضيب علاقة");
    if (parts.length === 1) parts.push("مفتوحة بدون واجهات");
    return parts.join(" · ");
  }
  function baysOf(u) { var b = ensureBays(u); return b || []; }

  function bandMeters(part) {
    var L = part.length / 1000, Wd = part.width / 1000, c = part.code;
    var map = { "I": L, "II": 2 * L, "B1": Wd, "B2": 2 * Wd, "L": L + Wd, "C": L + 2 * Wd, "U": 2 * L + Wd, "O": 2 * (L + Wd), "IM": L, "IIM": 2 * L, "OM": 2 * (L + Wd), "CM": L + 2 * Wd, "UM": 2 * L + Wd, "LM": L + Wd, "B1M": Wd, "B2M": 2 * Wd, "DR": L };
    return (map[c] || 0) * part.qty;
  }

  /* ============ المشهد 3D ============ */
  var canvas = document.getElementById("view3d");
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf1ead9);
  var camera = new THREE.PerspectiveCamera(42, 1, 0.05, 100);
  scene.add(new THREE.HemisphereLight(0xfff6e6, 0x8a7a63, 0.85));
  var dir = new THREE.DirectionalLight(0xfff2dd, 0.9); dir.position.set(3, 6, 4); scene.add(dir);
  var dir2 = new THREE.DirectionalLight(0xdde6ff, 0.3); dir2.position.set(-4, 3, -3); scene.add(dir2);
  var ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshLambertMaterial({ color: 0xe4dbc6 }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var grid = new THREE.GridHelper(14, 28, 0xcbbfa5, 0xdcd2ba); grid.position.y = 0.001; scene.add(grid);
  var unitGroups = [];

  var yaw = -0.55, pitch = 0.30, dist = 4.0, cx = 0, cz = 0, ty = 0.45, userZoomed = false;
  function applyCam() {
    var cy = Math.max(0.05, Math.min(1.45, pitch));
    camera.position.set(cx + dist * Math.sin(yaw) * Math.cos(cy), dist * Math.sin(cy) + ty + 0.05, cz + dist * Math.cos(yaw) * Math.cos(cy));
    camera.lookAt(cx, ty, cz);
  }
  function resize() {
    var r = canvas.parentElement.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);

  function box(w, h, d, color, x, y, z) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: color }));
    m.position.set(x, y, z); return m;
  }
  function buildUnit(u) {
    var g = new THREE.Group();
    var T = matOf(u).t / 1000, W = u.w / 1000, H = u.h / 1000, D = u.d / 1000;
    var cc = colorOf(u).c, dc = new THREE.Color(cc).multiplyScalar(0.82).getHex();
    if (u.cat === "panel") {
      var pw = Math.max(u.w, u.h) / 1000, ph = Math.min(u.w, u.h) / 1000;
      g.add(box(pw, Math.max(T, 0.008), ph, cc, 0, 0.02, 0));
    } else if (isBed(u)) {
      var fab = 0xcdbfa8, fab2 = 0xb9ab93, metalC = 0x8f8f94;
      var frameTop = 0.30, railH = 0.16;
      var hbThick = 0.09;
      // headboard مبطّن
      g.add(box(W, H - 0.1, hbThick, fab, 0, 0.1 + (H - 0.1) / 2, -D / 2 + hbThick / 2));
      g.add(box(W + 0.04, 0.06, hbThick + 0.02, cc, 0, H - 0.03, -D / 2 + hbThick / 2));
      var tN = Math.max(3, Math.round(W / 0.22)), tk;
      for (tk = 1; tk < tN; tk++) {
        g.add(box(0.008, H - 0.22, 0.01, fab2, -W / 2 + tk * (W / tN), 0.1 + (H - 0.1) / 2, -D / 2 + hbThick + 0.003));
      }
      // أرجل الرأس (طويلة) وأرجل القدم
      g.add(box(0.07, H, 0.07, cc, -W / 2 + 0.035, H / 2, -D / 2 + 0.035));
      g.add(box(0.07, H, 0.07, cc, W / 2 - 0.035, H / 2, -D / 2 + 0.035));
      g.add(box(0.06, frameTop - 0.02, 0.06, cc, -W / 2 + 0.03, (frameTop - 0.02) / 2, D / 2 - 0.03));
      g.add(box(0.06, frameTop - 0.02, 0.06, cc, W / 2 - 0.03, (frameTop - 0.02) / 2, D / 2 - 0.03));
      // جنبات الإطار + قدم السرير
      g.add(box(0.04, railH, D - hbThick, cc, -W / 2 + 0.02, frameTop - railH / 2 + 0.06, hbThick / 2));
      g.add(box(0.04, railH, D - hbThick, cc, W / 2 - 0.02, frameTop - railH / 2 + 0.06, hbThick / 2));
      g.add(box(W, 0.22, 0.04, cc, 0, 0.28, D / 2 - 0.02));
      // الشرائح (باينة جنب المرتبة)
      var slN = Math.max(2, u.slats || 12), sk;
      for (sk = 0; sk < slN; sk++) {
        var sz = -D / 2 + hbThick + 0.05 + sk * ((D - hbThick - 0.12) / Math.max(1, slN - 1));
        g.add(box(W - 0.08, 0.02, 0.06, 0xc9a56f, 0, frameTop + 0.02, sz));
      }
      // المرتبة
      var mTop = frameTop + 0.03;
      g.add(box(W - 0.1, 0.2, D - hbThick - 0.06, 0xf3efe6, 0, mTop + 0.1, hbThick / 2 - 0.0));
      g.add(box(W - 0.095, 0.012, D - hbThick - 0.055, 0xe2dac9, 0, mTop + 0.1, hbThick / 2));
      g.add(box(W - 0.1, 0.03, D - hbThick - 0.06, 0xf8f5ee, 0, mTop + 0.215, hbThick / 2));
      // مخدات
      var pN = W > 1300 ? 2 : 1, pk, pwid = (W - 0.2) / pN - 0.06;
      for (pk = 0; pk < pN; pk++) {
        var px0 = -W / 2 + 0.1 + (pk + 0.5) * ((W - 0.2) / pN);
        g.add(box(Math.min(0.62, pwid), 0.12, 0.36, 0xffffff, px0, mTop + 0.28, -D / 2 + hbThick + 0.24));
      }
      // بطانية
      g.add(box(W - 0.16, 0.035, D * 0.5, fab2, 0, mTop + 0.235, D / 2 - D * 0.25 - 0.04));
      if (u.cat === "bed-drawer") {
        var dN2 = u.drawers || 2, dk;
        for (dk = 0; dk < dN2; dk++) {
          var dwf = (W - 0.14) / dN2;
          var dxp = -W / 2 + 0.07 + dwf / 2 + dk * dwf;
          g.add(box(dwf - 0.01, 0.16, 0.022, dc, dxp, 0.17, D / 2 + 0.0));
          g.add(box(0.14, 0.014, 0.014, metalC, dxp, 0.2, D / 2 + 0.018));
        }
      }
    } else if (isTable(u)) {
      var topT = 0.04, apH = 0.1, lg = 0.07;
      g.add(box(W, topT, D, cc, 0, H - topT / 2, 0));
      g.add(box(W - 0.01, 0.012, D - 0.01, dc, 0, H - topT - 0.006, 0));
      // إطار تحت السطح
      g.add(box(W - 0.2, apH, 0.02, cc, 0, H - topT - apH / 2, D / 2 - 0.1));
      g.add(box(W - 0.2, apH, 0.02, cc, 0, H - topT - apH / 2, -D / 2 + 0.1));
      g.add(box(0.02, apH, D - 0.2, cc, W / 2 - 0.1, H - topT - apH / 2, 0));
      g.add(box(0.02, apH, D - 0.2, cc, -W / 2 + 0.1, H - topT - apH / 2, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p2) {
        var lx = p2[0] * (W / 2 - 0.1), lz = p2[1] * (D / 2 - 0.1);
        g.add(box(lg, H - topT, lg, cc, lx, (H - topT) / 2, lz));
        g.add(box(lg + 0.012, 0.02, lg + 0.012, dc, lx, 0.01, lz));
      });
      // رباط سفلي بين الرجلين
      g.add(box(0.04, 0.04, D - 0.2, dc, 0, 0.22, 0));
    } else if (isStool(u)) {
      var seatT = 0.05;
      g.add(box(W, seatT, D, 0x7b5a3c, 0, H - seatT / 2, 0));
      g.add(box(W - 0.03, 0.02, D - 0.03, cc, 0, H - seatT - 0.01, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p2) {
        g.add(box(0.04, H - seatT, 0.04, cc, p2[0] * (W / 2 - 0.045), (H - seatT) / 2, p2[1] * (D / 2 - 0.045)));
      });
      g.add(box(W - 0.09, 0.025, 0.025, 0x8f8f94, 0, H * 0.32, D / 2 - 0.045));
      g.add(box(W - 0.09, 0.025, 0.025, 0x8f8f94, 0, H * 0.32, -D / 2 + 0.045));
      g.add(box(0.025, 0.025, D - 0.09, 0x8f8f94, W / 2 - 0.045, H * 0.32, 0));
      g.add(box(0.025, 0.025, D - 0.09, 0x8f8f94, -W / 2 + 0.045, H * 0.32, 0));
    } else if (isDesk(u)) {
      var dT = 0.035, metalD = 0x8f8f94, hasPed = (u.cat === "desk-drw");
      g.add(box(W, dT, D, cc, 0, H - dT / 2, 0));
      g.add(box(W - 0.01, 0.01, D - 0.01, dc, 0, H - dT - 0.005, 0));
      var pedW = hasPed ? Math.min(0.5, W * 0.36) : 0.025;
      // الجنب اليسار (رجل)
      g.add(box(0.025, H - dT, D - 0.06, cc, -W / 2 + 0.0125 + 0.02, (H - dT) / 2, -0.01));
      // ظهر ساتر للركب
      g.add(box(W - pedW - 0.07, H * 0.38, 0.018, dc, -pedW / 2, H - dT - H * 0.19, -D / 2 + 0.05));
      if (hasPed) {
        var px = W / 2 - pedW / 2 - 0.02, dN3 = u.drawers || 3, dk3;
        g.add(box(pedW, H - dT, D - 0.06, cc, px, (H - dT) / 2, -0.01));
        var fh5 = (H - dT - 0.04) / dN3;
        for (dk3 = 0; dk3 < dN3; dk3++) {
          var fy5 = 0.02 + fh5 * dk3 + fh5 / 2;
          g.add(box(pedW - 0.02, fh5 - 0.012, 0.02, dc, px, fy5, D / 2 - 0.04 + 0.01));
          g.add(box(Math.min(0.16, pedW * 0.5), 0.014, 0.014, metalD, px, fy5 + fh5 * 0.25, D / 2 - 0.01));
        }
      } else {
        g.add(box(0.025, H - dT, D - 0.06, cc, W / 2 - 0.0125 - 0.02, (H - dT) / 2, -0.01));
        // درج رفيع تحت السطح
        g.add(box(W * 0.4, 0.09, 0.02, dc, 0, H - dT - 0.06, D / 2 - 0.04));
        g.add(box(0.14, 0.014, 0.014, metalD, 0, H - dT - 0.055, D / 2 - 0.02));
      }
      if (u.cat === "desk-shelf") {
        var hd = Math.max(0.2, D * 0.45), hz = -D / 2 + hd / 2 + 0.01, hh2 = 0.7;
        g.add(box(0.022, hh2, hd, cc, -W / 2 + 0.011 + 0.02, H + hh2 / 2, hz));
        g.add(box(0.022, hh2, hd, cc, W / 2 - 0.011 - 0.02, H + hh2 / 2, hz));
        g.add(box(W - 0.04, 0.022, hd, cc, 0, H + hh2, hz));
        g.add(box(W - 0.08, 0.022, hd - 0.01, cc, 0, H + hh2 * 0.5, hz));
        g.add(box(W - 0.04, hh2, 0.01, dc, 0, H + hh2 / 2, -D / 2 + 0.015));
      }
    } else {
      g.add(box(T, H, D, cc, -W / 2 + T / 2, H / 2, 0));
      g.add(box(T, H, D, cc, W / 2 - T / 2, H / 2, 0));
      g.add(box(W - 2 * T, T, D, cc, 0, T / 2, 0));
      if (u.cat === "base" || u.cat === "sink" || u.cat === "drawers") {
        g.add(box(W - 2 * T, T, 0.1, cc, 0, H - T / 2, D / 2 - 0.05));
        g.add(box(W - 2 * T, T, 0.1, cc, 0, H - T / 2, -D / 2 + 0.05));
      } else {
        g.add(box(W - 2 * T, T, D, cc, 0, H - T / 2, 0));
      }
      g.add(box(W - 0.004, H - 0.004, 0.004, new THREE.Color(cc).multiplyScalar(0.8).getHex(), 0, H / 2, -D / 2 + 0.003));
      var i, shelves = u.shelves || 0;
      for (i = 0; i < shelves; i++) {
        var sy = (H - 2 * T) * (i + 1) / (shelves + 1) + T;
        g.add(box(W - 2 * T - 0.004, T, D - 0.02, cc, 0, sy, 0));
      }
      var doors = u.doors || 0;
      for (i = 0; i < doors; i++) {
        var dw = (W - (doors + 1) * 0.002) / doors, dx = -W / 2 + 0.002 + dw / 2 + i * (dw + 0.002);
        g.add(box(dw, H - 0.004, T, dc, dx, H / 2, D / 2 + T / 2 + 0.001));
      }
      var drawers = u.drawers || 0;
      for (i = 0; i < drawers; i++) {
        var fh = (H - (drawers + 1) * 0.002) / drawers, fy = 0.002 + fh / 2 + i * (fh + 0.002);
        g.add(box(W - 0.004, fh, T, dc, 0, fy, D / 2 + T / 2 + 0.001));
      }
      if (isCorner(u)) {
        var W2 = Math.max(D + 0.1, ((+u.wing) || 900) / 1000);
        var b3 = baysOf(u), sumLen = b3.reduce(function (s2, b) { return s2 + b.len; }, 0) / 1000;
        var sc = 1, zc0 = D / 2, sgn = (u.cat === "corner-l") ? -1 : 1;
        var xw = sgn * (-W / 2 + D / 2), fx = sgn * (-W / 2 + D + T / 2 + 0.001);
        b3.forEach(function (b) {
          var L = Math.max(0.15, (b.len / 1000) * sc), zc = zc0 + L / 2;
          g.add(box(T, H, L - T, cc, sgn * (-W / 2 + T / 2), H / 2, zc));
          g.add(box(D - T, T, Math.max(0.05, L - T), cc, xw, T / 2, zc));
          g.add(box(D - T, T, Math.max(0.05, L - T), cc, xw, H - T / 2, zc));
          var openBay = !((b.doors || 0) + (b.drawers || 0));
          g.add(box(D - T, H - 2 * T, T, openBay ? new THREE.Color(cc).multiplyScalar(0.62).getHex() : cc, xw, H / 2, zc0 + T / 2));
          var sN = b.shelves || 0, si;
          for (si = 0; si < sN; si++) {
            var sy = (H - 2 * T) * (si + 1) / (sN + 1) + T;
            g.add(box(D - T - 0.01, T, Math.max(0.05, L - 2 * T), cc, xw, sy, zc));
          }
          var dN = b.doors || 0;
          for (si = 0; si < dN; si++) {
            var dwd = (L - (dN + 1) * 0.002) / dN;
            g.add(box(T, H - 0.004, Math.max(0.03, dwd), dc, fx, H / 2, zc0 + 0.002 + dwd / 2 + si * (dwd + 0.002)));
            g.add(box(0.014, 0.18, 0.012, 0x8f8f94, fx + T / 2 + 0.01, H * 0.55, zc0 + 0.002 + dwd / 2 + si * (dwd + 0.002) + (dwd / 2 - 0.04)));
          }
          var rN = b.drawers || 0;
          for (si = 0; si < rN; si++) {
            var fh3 = (H - (rN + 1) * 0.002) / rN;
            g.add(box(T, Math.max(0.03, fh3 - 0.012), Math.max(0.05, L - 0.004), dc, fx, 0.002 + fh3 / 2 + si * (fh3 + 0.002), zc));
            g.add(box(0.014, 0.014, Math.min(0.2, L * 0.4), 0x8f8f94, fx + T / 2 + 0.01, 0.002 + fh3 * 0.65 + si * (fh3 + 0.002), zc));
          }
          if (b.rails) {
            g.add(box(0.03, 0.03, Math.max(0.05, L - 2 * T), 0x9a9aa0, xw, H - 0.12, zc));
            var hgN = Math.max(2, Math.floor(L / 0.07)), hk, hcols = [0xd9d2c4, 0x6f7f8f, 0xa8616a, 0xcbb892, 0x4f5b4a];
            for (hk = 0; hk < hgN; hk++) g.add(box(0.2, H * 0.5, 0.025, hcols[hk % hcols.length], xw, H - 0.14 - H * 0.25, zc - L / 2 + 0.04 + hk * ((L - 0.08) / Math.max(1, hgN - 1))));
          }
          zc0 += L;
        });
      }
      if (u.handle === "bar") {
        var hc = 0x8f8f94, hz = D / 2 + T + 0.014;
        for (i = 0; i < doors; i++) {
          var dw2 = (W - (doors + 1) * 0.002) / doors, dx2 = -W / 2 + 0.002 + dw2 / 2 + i * (dw2 + 0.002);
          var hx = dx2 + dw2 / 2 - 0.03, hh = Math.min(0.16, (H - 0.004) * 0.35);
          g.add(box(0.012, hh, 0.012, hc, hx, H - 0.08 - hh / 2, hz));
        }
        for (i = 0; i < drawers; i++) {
          var fh2 = (H - (drawers + 1) * 0.002) / drawers, fy2 = 0.002 + fh2 / 2 + i * (fh2 + 0.002);
          g.add(box(Math.min(0.18, (W - 0.004) * 0.4), 0.012, 0.012, hc, 0, fy2 + fh2 / 2 - 0.045, hz));
        }
      }
      if (u.plinth && u.cat !== "upper" && u.cat !== "corner-up" && u.cat !== "trays" && u.cat !== "placard") {
        var pm = u.plinth / 1000;
        g.children.forEach(function (ch) { ch.position.y += pm; });
        g.add(box(W - 0.06, pm, D - 0.06, 0x3a342c, 0, pm / 2, -0.02));
      }
    }
    g.userData.unitId = u.id;
    return g;
  }
  function rebuild() {
    unitGroups.forEach(function (g) { scene.remove(g); });
    unitGroups = [];
    var totalW = 0, gap = 0.02;
    units.forEach(function (u) { if (!(u.y > 0)) totalW += u.w / 1000 + gap; });
    var x = -totalW / 2, lastFloorX = 0;
    units.forEach(function (u) {
      var g = buildUnit(u);
      var w = u.w / 1000;
      if (u.y > 0) { g.position.x = lastFloorX; }
      else { g.position.x = x + w / 2 + gap / 2; lastFloorX = g.position.x; x += w + gap; }
      if (u.id === selectedId) {
        g.traverse(function (o) { if (o.isMesh) { o.material.emissive = new THREE.Color(0x6a5210); o.material.emissiveIntensity = 0.35; } });
      }
      if (u.y) g.position.y = u.y / 1000;
      scene.add(g); unitGroups.push(g);
    });
    if (wallMesh) { scene.remove(wallMesh); wallMesh = null; }
    var floorUnits = units.filter(function (u) { return u.cat !== "panel"; });
    if (floorUnits.length) {
      var maxD = Math.max.apply(null, floorUnits.map(function (u) { return u.d / 1000; }));
      wallMesh = new THREE.Mesh(new THREE.PlaneGeometry(totalW + 2, 2.8), new THREE.MeshLambertMaterial({ color: 0xf2ede2 }));
      wallMesh.position.set(0, 1.4, -maxD / 2 - 0.015);
      scene.add(wallMesh);
    }
    var hasUppers = units.some(function (u) { return (u.y || 0) > 0; });
    var maxH = 0.9, maxD2 = 0.6;
    units.forEach(function (u) {
      if (u.cat === "panel") return;
      var hh = ((u.h || 0) + (u.y || 0) + (u.cat === "desk-shelf" ? 720 : 0)) / 1000, dd = (u.d || 0) / 1000;
      if (hh > maxH) maxH = hh;
      if (dd > maxD2) maxD2 = dd;
    });
    ty = hasUppers ? 0.95 : Math.max(0.4, Math.min(0.85, maxH * 0.5));
    var wpx = canvas.clientWidth || 390, hpx = canvas.clientHeight || 700;
    var tanV = Math.tan(21 * Math.PI / 180), tanH = tanV * (wpx / Math.max(1, hpx));
    var halfW = totalW / 2 + 0.3, halfH = Math.max(0.6, maxH * 0.62) + maxD2 * 0.35;
    var need = Math.max(halfW / Math.max(0.05, tanH), halfH / tanV) * 1.12;
    var wingX = 0;
    units.forEach(function (u) { if (isCorner(u)) wingX = Math.max(wingX, bayTotal(u) / 1000); });
    need += wingX * 1.1;
    if (!userZoomed) dist = Math.max(2.2, need);
    document.getElementById("emptyState").hidden = units.length > 0;
    updateWa();
  }
  var wallMesh = null;
  function updateWa() {
    var lines = ["ملخص مشروع «" + projectName + "» من محرر توب ديزاين:"];
    var totalQty = 0, band = 0;
    units.forEach(function (u) {
      lines.push("- " + u.name + ": " + u.w + "×" + u.h + (u.d ? "×" + u.d : "") + " مم");
      if (isCorner(u)) baysOf(u).forEach(function (b, i2) { lines.push("   باكية " + (i2 + 1) + ": " + bayLine(b, i2)); });
      partsOf(u).forEach(function (p) { totalQty += p.qty; band += bandMeters(p); });
    });
    lines.push("عدد القطع: " + totalQty + " · شريط حواف تقديري: " + band.toFixed(1) + " م");
    lines.push("ملحوظة: يلزم اعتماد فني قبل القص.");
    document.getElementById("waSend").href = "https://wa.me/201017265996?text=" + encodeURIComponent(lines.join("\n"));
  }
  function loop() { requestAnimationFrame(loop); applyCam(); renderer.render(scene, camera); }

  /* تدوير بالسحب + زووم */
  var pointers = {}, moved = 0;
  canvas.addEventListener("pointerdown", function (e) { pointers[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = 0; });
  canvas.addEventListener("pointermove", function (e) {
    var p = pointers[e.pointerId]; if (!p) return;
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var o = pointers[ids[0] === e.pointerId ? ids[1] : ids[0]];
      var d0 = Math.hypot(p.x - o.x, p.y - o.y);
      p.x = e.clientX; p.y = e.clientY;
      var d1 = Math.hypot(p.x - o.x, p.y - o.y);
      dist = Math.max(0.8, Math.min(16, dist * d0 / Math.max(1, d1))); moved += 3; userZoomed = true;
    } else {
      yaw -= (e.clientX - p.x) * 0.008; pitch += (e.clientY - p.y) * 0.006;
      moved += Math.abs(e.clientX - p.x) + Math.abs(e.clientY - p.y);
      p.x = e.clientX; p.y = e.clientY;
    }
  });
  canvas.addEventListener("wheel", function (e) { e.preventDefault(); dist = Math.max(0.8, Math.min(16, dist + e.deltaY * 0.003)); userZoomed = true; }, { passive: false });
  canvas.addEventListener("pointerup", function (e) {
    delete pointers[e.pointerId];
    if (moved < 6) pick(e);
  });
  canvas.addEventListener("pointercancel", function (e) { delete pointers[e.pointerId]; });
  var ray = new THREE.Raycaster(), mv = new THREE.Vector2();
  function pick(e) {
    var r = canvas.getBoundingClientRect();
    mv.x = ((e.clientX - r.left) / r.width) * 2 - 1; mv.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(mv, camera);
    var hits = ray.intersectObjects(unitGroups, true);
    if (hits.length) {
      var o = hits[0].object;
      while (o && !o.userData.unitId) o = o.parent;
      if (o) { selectedId = o.userData.unitId; rebuild(); openSheet("props"); return; }
    }
    selectedId = null; rebuild(); closeSheet();
  }

  /* ============ الشِّيتس ============ */
  var sheet = document.getElementById("sheet"), sheetBody = document.getElementById("sheetBody"), sheetTitle = document.getElementById("sheetTitle");
  var TITLES = { lib: "المكتبة", mat: "الخامات", props: "الخصائص", docs: "المستندات" };
  var openTab = null;
  function openSheet(tab) {
    openTab = tab;
    sheet.hidden = false; sheetTitle.textContent = TITLES[tab];
    document.querySelectorAll(".tab").forEach(function (b) { b.classList.toggle("active", b.dataset.tab === tab); });
    RENDER[tab]();
  }
  function closeSheet() {
    openTab = null; sheet.hidden = true;
    document.querySelectorAll(".tab").forEach(function (b) { b.classList.remove("active"); });
  }
  document.querySelectorAll(".tab").forEach(function (b) {
    b.addEventListener("click", function () { openTab === b.dataset.tab ? closeSheet() : openSheet(b.dataset.tab); });
  });
  document.getElementById("sheetClose").addEventListener("click", closeSheet);

  function h(html) { sheetBody.innerHTML = html; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function codeOptions(cur) {
    return CODES.map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === cur ? " selected" : "") + ">" + esc(c[1]) + "</option>"; }).join("");
  }

  var RENDER = {
    lib: function () {
      var els = units.map(function (u) {
        var sub = "";
        if (isCorner(u)) {
          var bL = baysOf(u);
          sub = '<span style="display:block;font-size:11px;line-height:1.6;color:#6f6555;margin-top:3px">' +
            bL.map(function (b, i2) { return "باكية " + (i2 + 1) + ": " + bayLine(b, i2); }).join(" · ") + "</span>";
        }
        return '<div class="el' + (u.id === selectedId ? " on" : "") + '" data-sel="' + u.id + '"><span class="sp">' + esc(u.name) + " — " + u.w + "×" + u.h + (u.d ? "×" + u.d : "") + sub + '</span><button type="button" data-del="' + u.id + '">حذف</button></div>';
      }).join("");
      var gseen = [], cards = "";
      CATALOG.forEach(function (c) {
        if (gseen.indexOf(c.g) < 0) { gseen.push(c.g); cards += '<div class="cathdr">' + esc(c.g) + "</div>"; }
        cards += '<button type="button" class="card" data-add="' + c.id + '"><span class="ic">' + c.ic + '</span><span class="nm">' + esc(c.name) + "</span></button>";
      });
      h('<div class="sect"><b>العناصر في المشهد (' + units.length + ')</b><div class="elist">' + (els || '<div class="hint">لسه مفيش عناصر.</div>') + '</div></div>' +
        '<div class="sect"><b>إضافة من الكتالوج</b><div class="cards">' + cards + '</div></div>' +
        '<div class="btnrow"><button type="button" class="btn ghost" id="libRestart">ابدأ من جديد (بداية سريعة)</button></div>' +
        '<div class="hint">العلوية بتتعلّق تلقائيًا على ارتفاعها، وتقدر تغيّر «ارتفاع عن الأرض» من الخصائص. الركنة L ليها جناح بيطوّل براحتك.</div>');
      document.getElementById("libRestart").addEventListener("click", function () {
        units = []; selectedId = null; localStorage.removeItem(WELCOME_DONE);
        rebuild(); dirty(); closeSheet(); showWelcome();
      });
      sheetBody.querySelectorAll("[data-add]").forEach(function (b) {
        b.addEventListener("click", function () { addUnit(b.dataset.add); });
      });
      sheetBody.querySelectorAll("[data-sel]").forEach(function (b) {
        b.addEventListener("click", function (e) {
          if (e.target.dataset.del) return;
          selectedId = b.dataset.sel; rebuild(); openSheet("props");
        });
      });
      sheetBody.querySelectorAll("[data-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          units = units.filter(function (u) { return u.id !== b.dataset.del; });
          if (selectedId === b.dataset.del) selectedId = null;
          rebuild(); dirty(); openSheet("lib");
        });
      });
    },
    mat: function () {
      var u = sel();
      var who = u ? u.name : "الافتراضي للوحدات الجديدة";
      var curMat = u ? u.mat : defaults.mat, curColor = u ? u.color : defaults.color, curGrain = u ? (u.grain || "طولي") : "طولي";
      var mchips = MATERIALS.map(function (m) { return '<button type="button" class="chip' + (m.id === curMat ? " on" : "") + '" data-m="' + m.id + '">' + esc(m.name) + "</button>"; }).join("");
      var sws = COLORS.map(function (c) {
        return '<button type="button" class="sw' + (c.id === curColor ? " on" : "") + '" data-c="' + c.id + '" style="background:#' + c.c.toString(16).padStart(6, "0") + '" title="' + esc(c.name) + '"><span class="lb">' + esc(c.name) + "</span></button>";
      }).join("");
      h('<div class="sect"><b>خامة ولون: ' + esc(who) + '</b></div>' +
        '<div class="sect"><b>الخامة والسماكة</b><div class="chips">' + mchips + '</div></div>' +
        '<div class="sect" style="padding-bottom:14px"><b>اللون / الديكور</b><div class="swatches">' + sws + '</div></div>' +
        '<div class="sect"><b>اتجاه العروق</b><div class="chips"><button type="button" class="chip' + (curGrain === "طولي" ? " on" : "") + '" data-g="طولي">طولي</button><button type="button" class="chip' + (curGrain === "عرضي" ? " on" : "") + '" data-g="عرضي">عرضي</button></div></div>' +
        (u ? "" : '<div class="hint">حدد وحدة من المشهد عشان تغير خامتها هي بس.</div>'));
      sheetBody.querySelectorAll("[data-m]").forEach(function (b) {
        b.addEventListener("click", function () { if (u) u.mat = b.dataset.m; else defaults.mat = b.dataset.m; rebuild(); dirty(); RENDER.mat(); });
      });
      sheetBody.querySelectorAll("[data-c]").forEach(function (b) {
        b.addEventListener("click", function () { if (u) u.color = b.dataset.c; else defaults.color = b.dataset.c; rebuild(); dirty(); RENDER.mat(); });
      });
      sheetBody.querySelectorAll("[data-g]").forEach(function (b) {
        b.addEventListener("click", function () { if (u) { u.grain = b.dataset.g; dirty(); } RENDER.mat(); });
      });
    },
    props: function () {
      var u = sel();
      if (!u) { h('<div class="hint">اضغط على وحدة في المشهد (أو من المكتبة) عشان تظهر خصائصها هنا.</div>'); return; }
      var groove = u.groove !== false;
      var dimRows = u.cat === "panel"
        ? '<div class="row"><label>طول اللوح (مم)</label><input type="number" id="pW" value="' + u.w + '"></div><div class="row"><label>عرض اللوح (مم)</label><input type="number" id="pH" value="' + u.h + '"></div>'
        : '<div class="row"><label>العرض (مم)</label><input type="number" id="pW" value="' + u.w + '"></div><div class="row"><label>الارتفاع (مم)</label><input type="number" id="pH" value="' + u.h + '"></div><div class="row"><label>العمق (مم)</label><input type="number" id="pD" value="' + u.d + '"></div>';
      var codeRows = u.cat === "panel"
        ? '<div class="row"><label>كود الشريط</label><select id="pCodeP">' + codeOptions(u.codePanel || "-") + "</select></div>"
        : '<div class="row"><label>شريط الجناب</label><select id="pCodeS">' + codeOptions(u.codeSide || (groove ? "OM" : "O")) + '</select></div><div class="row"><label>شريط القاعدة/السقف</label><select id="pCodeB">' + codeOptions(u.codeBase || (groove ? "IIM" : "II")) + '</select></div>' + (u.doors ? '<div class="row"><label>شريط الضلف</label><select id="pCodeD">' + codeOptions(u.codeDoor || "O") + "</select></div>" : "");
      var extraRows = "";
      if (isFurniture(u)) {
        extraRows += '<div class="row"><label>ارتفاع عن الأرض (مم)</label><input type="number" id="pY" min="0" max="2400" step="10" value="' + (u.y || 0) + '"></div>';
        if (isBed(u)) extraRows += '<div class="row"><label>عدد الشرائح</label><input type="number" id="pSlats" min="4" max="30" step="1" value="' + (u.slats || 12) + '"></div>';
      }
      if (u.cat !== "panel" && !isFurniture(u)) {
        extraRows += '<div class="row"><label>عدد الضلف</label><input type="number" id="pDoors" min="0" max="4" value="' + (u.doors || 0) + '"></div>' +
          '<div class="row"><label>عدد الأرفف</label><input type="number" id="pShelves" min="0" max="8" value="' + (u.shelves || 0) + '"></div>' +
          '<div class="row"><label>ارتفاع عن الأرض (مم)</label><input type="number" id="pY" min="0" max="2400" step="10" value="' + (u.y || 0) + '"></div>';
        if (u.cat === "base" || u.cat === "sink" || u.cat === "drawers" || u.cat === "oven" || isCorner(u)) {
          extraRows += '<div class="row"><label>كعب / سوكلو (مم، 0 بدون)</label><input type="number" id="pPlinth" min="0" max="200" step="10" value="' + (u.plinth || 0) + '"></div>';
        }
        if (isCorner(u)) {
          extraRows += '<div class="row"><label>طول جناح الركنة (مم)</label><input type="number" id="pWing" min="300" max="2000" step="10" value="' + (u.wing || 900) + '"></div>' +
            '<div class="row"><label>عدد باكيات الحيطة الجانبية</label><input type="number" id="pBayN" min="1" max="6" step="1" value="' + baysOf(u).length + '"></div>';
        }
        if ((u.doors || 0) + (u.drawers || 0) > 0) {
          var hcur = u.handle || "none";
          extraRows += '<div class="row"><label>نوع المقبض</label><select id="pHandle">' +
            '<option value="none"' + (hcur === "none" ? " selected" : "") + '>بدون (بروفايل)</option>' +
            '<option value="bar"' + (hcur === "bar" ? " selected" : "") + '>مقبض بار معدني</option>' +
            '<option value="builtin"' + (hcur === "builtin" ? " selected" : "") + '>بيلت إن (في الضلفة)</option></select></div>';
        }
      }
      var advRows = (u.cat !== "panel" ? '<div class="row"><label>الظهر</label><select id="pGroove"><option value="1"' + (groove ? " selected" : "") + '>مفحار (فحر في الجناب)</option><option value="0"' + (!groove ? " selected" : "") + '>لطش (من بره)</option></select></div>' : "") + codeRows;
      var bayHtml = "";
      if (isCorner(u)) {
        var bq = baysOf(u), btot = bq.reduce(function (s2, b) { return s2 + b.len; }, 0);
        bayHtml = '<div class="sect"><b id="bayTot">باكيات الحيطة الجانبية (' + bq.length + ') — إجمالي ' + btot + ' مم</b>' +
          bq.map(function (b, i) {
            return '<div style="border:1px solid #e2d8c6;border-radius:12px;padding:10px;margin:8px 0;background:#fdfbf6">' +
              '<div id="bayh-' + i + '" style="font-weight:700;font-size:13px;margin-bottom:6px;color:#7a5c1e">باكية ' + (i + 1) + ' — ' + bayLine(b, i) + '</div>' +
              '<div class="rows">' +
              '<div class="row"><label>عرض الباكية (مم)</label><input type="number" data-bay="len" data-i="' + i + '" min="200" max="2000" step="10" value="' + b.len + '"></div>' +
              '<div class="row"><label>عدد الدرفات</label><input type="number" data-bay="doors" data-i="' + i + '" min="0" max="4" step="1" value="' + b.doors + '"></div>' +
              '<div class="row"><label>عدد الأرفف</label><input type="number" data-bay="shelves" data-i="' + i + '" min="0" max="8" step="1" value="' + b.shelves + '"></div>' +
              '<div class="row"><label>عدد الأدراج</label><input type="number" data-bay="drawers" data-i="' + i + '" min="0" max="6" step="1" value="' + b.drawers + '"></div>' +
              '<div class="row"><label>قضيب علاقة</label><select data-bay="rails" data-i="' + i + '"><option value="0"' + (b.rails ? "" : " selected") + '>بدون</option><option value="1"' + (b.rails ? " selected" : "") + '>قضيب علاقة</option></select></div>' +
              '</div></div>';
          }).join("") + '<div class="hint">كل باكية مستقلة: عدد درفاتها وأرففها وأدراجها والعلاقة بتاعتها. مجموع عروض الباكيات = طول الجناح.</div></div>';
      }
      h('<div class="sect"><b>' + esc(u.name) + '</b></div><div class="rows">' + dimRows + extraRows +
        '<div class="row"><label>ملاحظات</label><input type="text" id="pNotes" value="' + esc(u.notes || "") + '" placeholder="مثال: تتفتح شمال"></div></div>' + bayHtml +
        '<details class="adv"><summary>إعدادات متقدمة (أكواد الشريط والفحر — للورشة)</summary><div class="rows" style="margin-top:10px">' + advRows + "</div></details>" +
        '<div class="btnrow"><button type="button" class="btn ghost" id="pDup">نسخ الوحدة</button><button type="button" class="btn danger" id="pDel">حذف الوحدة</button></div>');
      function read() {
        var W = +document.getElementById("pW").value, Hv = +document.getElementById("pH").value;
        if (W >= 100 && W <= 3000) u.w = Math.round(W);
        if (Hv >= 100 && Hv <= 3000) u.h = Math.round(Hv);
        var D = document.getElementById("pD"); if (D && +D.value >= 100 && +D.value <= 1200) u.d = Math.round(+D.value);
        var cs = document.getElementById("pCodeS"); if (cs) u.codeSide = cs.value;
        var cb = document.getElementById("pCodeB"); if (cb) u.codeBase = cb.value;
        var cd = document.getElementById("pCodeD"); if (cd) u.codeDoor = cd.value;
        var cp = document.getElementById("pCodeP"); if (cp) u.codePanel = cp.value;
        var dr = document.getElementById("pDoors"); if (dr) u.doors = Math.max(0, Math.min(4, +dr.value | 0));
        var sh = document.getElementById("pShelves"); if (sh) u.shelves = Math.max(0, Math.min(8, +sh.value | 0));
        var gr = document.getElementById("pGroove"); if (gr) u.groove = gr.value === "1";
        var py = document.getElementById("pY"); if (py) u.y = Math.max(0, Math.min(2400, +py.value | 0));
        var pp = document.getElementById("pPlinth"); if (pp) u.plinth = Math.max(0, Math.min(200, +pp.value | 0));
        var pw2 = document.getElementById("pWing"); if (pw2) u.wing = Math.max(300, Math.min(2000, +pw2.value | 0));
        var bayEls = sheetBody.querySelectorAll("[data-bay]");
        var bArr = (isCorner(u)) ? baysOf(u) : null;
        if (bayEls.length && bArr) {
          bayEls.forEach(function (el) {
            var i2 = +el.dataset.i, k2 = el.dataset.bay; if (!bArr[i2]) return;
            var v2 = +el.value | 0;
            if (k2 === "len") bArr[i2].len = Math.max(200, Math.min(2000, v2));
            else if (k2 === "rails") bArr[i2].rails = v2 ? 1 : 0;
            else bArr[i2][k2] = Math.max(0, Math.min(8, v2));
          });
          var sSum = bArr.reduce(function (s2, b) { return s2 + b.len; }, 0);
          if (sSum >= 200 && sSum <= 4000) u.wing = sSum + (u.d || 570);
        }
        var pbn = document.getElementById("pBayN"), needRerender = false;
        if (pbn && bArr) {
          var want = Math.max(1, Math.min(6, +pbn.value | 0));
          if (want !== bArr.length) {
            var oldB = bArr.slice(), even = Math.round((bayTotal(u) / want) / 10) * 10, nb2 = [], qi;
            for (qi = 0; qi < want; qi++) {
              nb2.push({ len: even, doors: oldB[qi] ? oldB[qi].doors : 0, shelves: oldB[qi] ? oldB[qi].shelves : 0, drawers: oldB[qi] ? oldB[qi].drawers : 0, rails: oldB[qi] ? oldB[qi].rails : 0 });
            }
            nb2[want - 1].len = Math.max(200, even + (bayTotal(u) - even * want));
            u.bays = nb2; needRerender = true;
          }
        }
        var ph2 = document.getElementById("pHandle"); if (ph2) u.handle = ph2.value;
        var psl = document.getElementById("pSlats"); if (psl) u.slats = Math.max(4, Math.min(30, +psl.value | 0));
        u.notes = document.getElementById("pNotes").value;
        rebuild(); dirty();
        if (needRerender) { var sc0 = sheetBody.scrollTop; RENDER.props(); sheetBody.scrollTop = sc0; return; }
        if (bArr) {
          bArr.forEach(function (b, i2) { var hh = document.getElementById("bayh-" + i2); if (hh) hh.textContent = "باكية " + (i2 + 1) + " — " + bayLine(b, i2); });
          var bt = document.getElementById("bayTot");
          if (bt) bt.textContent = "باكيات الحيطة الجانبية (" + bArr.length + ") — إجمالي " + bArr.reduce(function (s2, b) { return s2 + b.len; }, 0) + " مم";
        }
      }
      sheetBody.querySelectorAll("input,select").forEach(function (el) { el.addEventListener("change", read); });
      document.getElementById("pDup").addEventListener("click", function () {
        var c = JSON.parse(JSON.stringify(u)); c.id = "u" + nextId++; c.name = u.name + " (نسخة)";
        units.push(c); selectedId = c.id; rebuild(); dirty(); openSheet("props");
      });
      document.getElementById("pDel").addEventListener("click", function () {
        units = units.filter(function (x) { return x.id !== u.id; }); selectedId = null;
        rebuild(); dirty(); closeSheet();
      });
    },
    docs: function () {
      var all = [];
      units.forEach(function (u) { partsOf(u).forEach(function (p) { all.push({ unit: u.name, p: p }); }); });
      if (!all.length) { h('<div class="hint">أضف وحدات الأول من المكتبة عشان تطلع قائمة القطع هنا.</div>'); return; }
      var rows = all.map(function (r) {
        var p = r.p;
        return "<tr><td>" + esc(r.unit) + "</td><td>" + esc(p.name) + "</td><td>" + p.length + "</td><td>" + p.width + "</td><td>" + p.qty + "</td><td>" + p.thickness + "</td><td>" + esc(p.code) + "</td><td>" + (p.groove ? "م" : "") + "</td></tr>";
      }).join("");
      var totalQty = all.reduce(function (s, r) { return s + r.p.qty; }, 0);
      var area = all.reduce(function (s, r) { return s + r.p.length * r.p.width * r.p.qty / 1000000; }, 0);
      var band = all.reduce(function (s, r) { return s + bandMeters(r.p); }, 0);
      var hcount = units.reduce(function (s, u) { return s + ((u.handle === "bar" || u.handle === "builtin") ? (u.doors || 0) + (u.drawers || 0) : 0); }, 0);
      h('<div class="sect"><b>قائمة القطع — كل المقاسات بالملليمتر</b><div style="overflow-x:auto"><table class="parts"><tr><th>الوحدة</th><th>القطعة</th><th>الطول</th><th>العرض</th><th>العدد</th><th>السمك</th><th>الكود</th><th>فحر</th></tr>' + rows + "</table></div>" +
        '<div class="tot"><span>عدد القطع: ' + totalQty + '</span><span>المساحة: ' + area.toFixed(2) + ' م²</span><span>شريط الحواف: ' + band.toFixed(1) + " م</span>" + (hcount ? '<span>مقابض: ' + hcount + "</span>" : "") + "</div></div>" +
        '<div class="btnrow"><button type="button" class="btn gold" id="dCut" style="flex:1;font-size:15px">حوّل لكاتنج ليست جاهز للتقطيع ⬅</button></div>' +
        '<div class="btnrow"><button type="button" class="btn ghost" id="dCsv">تنزيل CSV</button><a class="btn wa" id="dWa" target="_blank" rel="noopener">إرسال ملخص واتساب</a></div>' +
        '<div class="hint">زر «حوّل لكاتنج ليست» بينقل القطع بمقاساتها بالظبط لأداة توزيع الألواح: هتلاقيها جاهزة ترصّ على اللوح برسم المحار والفحر. الحسابات تقديرية ومحتاجة اعتماد فني قبل القص.</div>');
      document.getElementById("dCut").addEventListener("click", function () {
        try {
          var map = JSON.parse(localStorage.getItem("td_cutlist_projects_v1") || "{}") || {};
          var pname = "من المحرر - " + projectName;
          var out = [], nid = 1;
          units.forEach(function (u) {
            partsOf(u).forEach(function (p) {
              var edge = "none";
              if (p.code === "O" || p.code === "OM") edge = "all";
              else if (p.code === "II" || p.code === "IIM" || p.code === "U" || p.code === "UM") edge = "two-long";
              else if (p.code !== "-") edge = "front";
              out.push({ id: nid++, name: u.name + " " + p.name, length: p.length, width: p.width, qty: p.qty, thickness: p.thickness, edge: edge, groove: p.groove ? "long" : "none" });
            });
          });
          map[pname] = { units: [], parts: out, project: { project: projectName, customer: "", phone: "" }, nextId: nid };
          localStorage.setItem("td_cutlist_projects_v1", JSON.stringify(map));
          location.href = "cutlist.html?open=" + encodeURIComponent(pname);
        } catch (e) { alert("تعذر نقل القطع لقائمة القص."); }
      });
      document.getElementById("dCsv").addEventListener("click", function () {
        var lines = [["الوحدة", "القطعة", "الطول", "العرض", "العدد", "السمك", "الكود", "فحر"].join(",")];
        all.forEach(function (r) { lines.push([r.unit, r.p.name, r.p.length, r.p.width, r.p.qty, r.p.thickness, r.p.code, r.p.groove ? "م" : ""].join(",")); });
        var blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = (projectName || "cutlist") + ".csv"; a.click();
      });
      var lines = ["ملخص مشروع «" + projectName + "» من محرر توب ديزاين:"];
      units.forEach(function (u) {
        lines.push("- " + u.name + ": " + u.w + "×" + u.h + (u.d ? "×" + u.d : "") + " مم");
        if (isCorner(u)) baysOf(u).forEach(function (b, i2) { lines.push("   باكية " + (i2 + 1) + ": " + bayLine(b, i2)); });
      });
      lines.push("عدد القطع: " + totalQty + " · شريط حواف تقديري: " + band.toFixed(1) + " م");
      lines.push("ملحوظة: يلزم اعتماد فني قبل القص.");
      document.getElementById("dWa").href = "https://wa.me/201017265996?text=" + encodeURIComponent(lines.join("\n"));
    }
  };

  function addUnit(catId) {
    var c = CATALOG.filter(function (x) { return x.id === catId; })[0];
    if (!c) return;
    var u = mkUnit(c, {});
    units.push(u); selectedId = u.id;
    rebuild(); dirty(); openSheet("props");
  }
  function mkUnit(c, over) {
    var u = {
      id: "u" + nextId++, cat: c.id, name: c.name + " " + (units.filter(function (x) { return x.cat === c.id; }).length + 1),
      w: c.w, h: c.h, d: c.d, doors: c.doors, shelves: c.shelves, drawers: c.drawers || 0,
      mat: defaults.mat, color: defaults.color, groove: true, notes: "", y: c.y || 0,
      plinth: c.plinth || 0, handle: "none", wing: c.wing || 0, slats: c.slats || 0,
      bays: (c.id === "corner" || c.id === "corner-up" || c.id === "corner-r" || c.id === "corner-l") ? [{ len: c.wing || 900, doors: c.doors || 0, shelves: c.shelves || 0, drawers: 0, rails: 0 }] : null
    };
    for (var k in over) u[k] = over[k];
    return u;
  }
  function catOf(id) { return CATALOG.filter(function (x) { return x.id === id; })[0]; }

  /* ============ البداية السريعة (تصميم جاهز على طول) ============ */
  var WELCOME_DONE = "td_editor_welcome";
  var welcome = document.getElementById("welcome"), wBody = document.getElementById("wBody"), wTitle = document.getElementById("wTitle"), wSub = document.getElementById("wSub");
  function showWelcome() {
    if (units.length || localStorage.getItem(WELCOME_DONE)) { welcome.hidden = true; return; }
    welcome.hidden = false;
    wTitle.textContent = "بتصمم إيه النهارده؟";
    wSub.textContent = "اختار وإحنا نجهزلك التصميم على طول";
    var types = [
      ["kitchen", "🍳", "مطبخ", "وحدات سفلية وعلوية جاهزة على مقاس حيطتك"],
      ["wardrobe", "👔", "دولاب ملابس", "بلاكار بضلف وأرفف على العرض اللي تحدده"],
      ["tv", "📺", "وحدة شاشة", "وحدة تلفزيون بضلف وأرفف"],
      ["kids", "🧸", "غرفة أطفال", "دولاب + تسريحة صغيرة"]
    ];
    wBody.innerHTML = types.map(function (t) {
      return '<button type="button" class="wbig" data-wt="' + t[0] + '"><span class="ic">' + t[1] + '</span><span><b>' + t[2] + "</b><small>" + t[3] + "</small></span></button>";
    }).join("");
    wBody.querySelectorAll("[data-wt]").forEach(function (b) {
      b.addEventListener("click", function () { welcomeSize(b.dataset.wt); });
    });
  }
  function welcomeSize(kind) {
    var conf = {
      kitchen: ["عرض الحيطة كام سم تقريبًا؟", "هنوزع عليه وحدات مطبخ جاهزة", [120, 180, 240, 300, 360]],
      wardrobe: ["عرض الدولاب كام سم؟", "هنجهز بلاكار بالعرض ده", [100, 150, 200, 250]],
      tv: ["عرض وحدة الشاشة كام سم؟", "هنجهزها بالعرض ده", [120, 160, 180, 220]],
      kids: ["عرض الدولاب كام سم؟", "دولاب أطفال + تسريحة", [100, 120, 150]]
    }[kind];
    wTitle.textContent = conf[0]; wSub.textContent = conf[1];
    wBody.innerHTML = '<div class="wchips">' + conf[2].map(function (v) {
      return '<button type="button" class="wchip" data-wv="' + v + '">' + v + "</button>";
    }).join("") + "</div>";
    wBody.querySelectorAll("[data-wv]").forEach(function (b) {
      b.addEventListener("click", function () { compose(kind, +b.dataset.wv * 10); });
    });
  }
  function compose(kind, W) {
    var added = [];
    function push(catId, over) { var u = mkUnit(catOf(catId), over || {}); units.push(u); added.push(u); return u; }
    if (kind === "kitchen") {
      var rem = W;
      var seq = rem >= 1400 ? ["sink", "drawers", "base"] : ["base", "drawers"];
      var i = 0;
      while (rem >= 600) {
        var id = seq[i % seq.length];
        var cw = id === "sink" ? 800 : 600;
        if (cw > rem) { id = "base"; cw = 600; }
        var bu = push(id, { w: cw });
        if (id !== "sink") push("upper", { w: cw, y: 1560 });
        rem -= cw; i++;
      }
      projectName = "مطبخ " + (W / 10) + " سم";
    } else if (kind === "wardrobe") {
      push("wardrobe", { w: W, doors: W >= 1800 ? 3 : 2 });
      projectName = "دولاب ملابس " + (W / 10) + " سم";
    } else if (kind === "tv") {
      push("tv", { w: W });
      projectName = "وحدة شاشة " + (W / 10) + " سم";
    } else if (kind === "kids") {
      push("wardrobe", { w: W, h: 1800, d: 500, doors: 2, shelves: 3, name: "دولاب أطفال" });
      push("shelves", { w: 800, h: 900, d: 400, shelves: 2, name: "تسريحة أطفال" });
      projectName = "غرفة أطفال";
    }
    if (added.length) selectedId = added[0].id;
    document.getElementById("projectName").value = projectName;
    localStorage.setItem(WELCOME_DONE, "1");
    welcome.hidden = true;
    rebuild(); dirty();
  }
  document.getElementById("wSkip").addEventListener("click", function () {
    localStorage.setItem(WELCOME_DONE, "1"); welcome.hidden = true;
  });

  /* ============ تشغيل ============ */
  document.getElementById("projectName").addEventListener("change", function (e) { projectName = e.target.value.trim() || "مشروع جديد"; dirty(); });
  load();
  document.getElementById("projectName").value = projectName;
  resize(); rebuild(); loop();
  showWelcome();
})();
