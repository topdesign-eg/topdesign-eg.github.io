(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var STORE = "td_cutlist_v1";
  var PROJECTS = "td_cutlist_projects_v1";
  var LEGACY = { kitchen: "base", wardrobe: "wardrobe-hinged", dressing: "dressing", tv: "tv" };
  var GROUPS = { "مطبخ": ["base", "upper", "sink", "corner", "oven", "drawers", "trays"], "دواليب ودريسنج": ["wardrobe-hinged", "wardrobe-sliding", "dressing", "placard", "shoerack"], "وحدات أخرى": ["tv", "vanity", "glass"] };
  var PRODUCT = {
    "base": "وحدة أرضية", "upper": "وحدة علوية", "sink": "وحدة حوض", "corner": "ركنة أرضية L", "oven": "وحدة فرن",
    "drawers": "وحدة أدراج", "trays": "صواني علوية", "wardrobe-hinged": "دولاب ضلف مفصلي", "wardrobe-sliding": "دولاب ضلف جرار",
    "dressing": "دريسنج روم", "placard": "بلاكار", "shoerack": "جزامة", "tv": "وحدة شاشة", "vanity": "تسريحة", "glass": "وحدة زجاج"
  };
  var SHAPES = {
    "base": { I: "مستقيم I", L: "زاوية L", U: "حرف U" }, "upper": { I: "مستقيم", L: "زاوية" },
    "sink": { under: "تحت الحوض", free: "حوض قائم" }, "corner": { blind: "ركنة عمياء", diag: "ركنة بضلفة مائلة" },
    "oven": { built: "فرن بلت إن", tower: "عمود فرن" }, "drawers": { chest: "عمود أدراج", under: "أدراج تحت سطح" },
    "trays": { open: "أرفف مفتوحة", plate: "صواني أطباق" },
    "wardrobe-hinged": { hinged: "مفصلي" }, "wardrobe-sliding": { sliding: "جرار" },
    "dressing": { I: "حائط واحد I", L: "حائطين L", U: "ثلاثة حوائط U" },
    "placard": { over: "فوق الدولاب", wall: "حائطي عميق" }, "shoerack": { tilt: "أرفف مائلة", flat: "أرفف مستوية" },
    "tv": { wall: "حائطية", low: "سفلية" }, "vanity": { desk: "تسريحة بمراية", side: "وحدة جانبية" }, "glass": { display: "عرض زجاج", china: "نيش" }
  };
  var DEFAULTS = {
    "base": { shape: "I", width: 600, height: 720, depth: 560, shelves: 1, dividers: 0, doors: 2, drawers: 0, back: true },
    "upper": { shape: "I", width: 600, height: 720, depth: 320, shelves: 1, dividers: 0, doors: 2, drawers: 0, back: true },
    "sink": { shape: "under", width: 800, height: 720, depth: 560, shelves: 0, dividers: 0, doors: 2, drawers: 0, back: false },
    "corner": { shape: "blind", width: 900, height: 720, depth: 560, shelves: 1, dividers: 0, doors: 2, drawers: 0, back: true },
    "oven": { shape: "built", width: 600, height: 720, depth: 560, shelves: 0, dividers: 0, doors: 0, drawers: 1, back: false },
    "drawers": { shape: "chest", width: 450, height: 720, depth: 560, shelves: 0, dividers: 0, doors: 0, drawers: 4, back: true },
    "trays": { shape: "open", width: 600, height: 720, depth: 300, shelves: 2, dividers: 0, doors: 0, drawers: 0, back: true },
    "wardrobe-hinged": { shape: "hinged", width: 800, height: 2100, depth: 600, shelves: 3, dividers: 1, doors: 2, drawers: 2, back: true },
    "wardrobe-sliding": { shape: "sliding", width: 1600, height: 2400, depth: 650, shelves: 3, dividers: 1, doors: 2, drawers: 0, back: true },
    "dressing": { shape: "I", width: 800, height: 2400, depth: 580, shelves: 3, dividers: 1, doors: 0, drawers: 2, back: false },
    "placard": { shape: "over", width: 800, height: 600, depth: 600, shelves: 0, dividers: 0, doors: 2, drawers: 0, back: true },
    "shoerack": { shape: "tilt", width: 600, height: 1200, depth: 320, shelves: 3, dividers: 0, doors: 2, drawers: 0, back: true },
    "tv": { shape: "low", width: 1200, height: 450, depth: 420, shelves: 1, dividers: 1, doors: 0, drawers: 2, back: true },
    "vanity": { shape: "desk", width: 1000, height: 750, depth: 450, shelves: 0, dividers: 1, doors: 0, drawers: 3, back: true },
    "glass": { shape: "display", width: 800, height: 1800, depth: 400, shelves: 3, dividers: 0, doors: 2, drawers: 0, back: true }
  };
  var CODE_DEFS = [
    { c: "-", t: "بدون", band: [] },
    { c: "I", t: "شريط طول", band: ["f"] },
    { c: "L", t: "شريط (طول + عرض)", band: ["f", "r"] },
    { c: "LM", t: "شريط (طول + عرض) + مفحار", band: ["f", "r"], groove: "len" },
    { c: "C", t: "شريط (طول + 2 عرض)", band: ["f", "r", "l"] },
    { c: "U", t: "شريط (2 طول + عرض)", band: ["f", "b", "r"] },
    { c: "O", t: "شريط داير", band: ["f", "b", "r", "l"] },
    { c: "\\", t: "شريط عرض", band: ["r"] },
    { c: "II", t: "شريط 2 طول", band: ["f", "b"] },
    { c: "\\\\", t: "شريط 2 عرض", band: ["r", "l"] },
    { c: "IM", t: "شريط طول + مفحار عكس", band: ["f"], groove: "wid" },
    { c: "CM", t: "شريط (طول + 2 عرض) + مفحار عكس", band: ["f", "r", "l"], groove: "wid" },
    { c: "UM-R", t: "شريط (2 طول + عرض) + مفحار يمين", band: ["f", "b", "l"], groove: "wid-r" },
    { c: "UM-L", t: "شريط (2 طول + عرض) + مفحار شمال", band: ["f", "b", "r"], groove: "wid-l" },
    { c: "IIM", t: "شريط 2 طول + مفحار مع الطول", band: ["f", "b"], groove: "len" },
    { c: "\\M", t: "شريط عرض + مفحار عكس", band: ["r"], groove: "len" },
    { c: "\\\\M", t: "شريط 2 عرض + مفحار مع العرض", band: ["r", "l"], groove: "wid" },
    { c: "OM", t: "شريط داير + مفحار مع الطول", band: ["f", "b", "r", "l"], groove: "len" },
    { c: "DR", t: "شريط طول + مفحار درج بلوم", band: ["f"], groove: "blum" },
    { c: "LL", t: "وحدة زاوية حرف L", band: ["f", "r"], shape: "L" },
    { c: "LS", t: "وحدة ركنة مشطوفة", band: ["f"], shape: "chamfer" },
    { c: "LLM", t: "وحدة زاوية L + مفحار", band: ["f", "r"], groove: "len", shape: "L" },
    { c: "LSM", t: "ركنة مشطوفة + مفحار", band: ["f"], groove: "len", shape: "chamfer" }
  ];
  var CODE_MAP = {}; CODE_DEFS.forEach(function (d) { CODE_MAP[d.c] = d; });
  function codeDef(code) { return CODE_MAP[code] || CODE_MAP["-"]; }
  function legacyCode(edge, groove) {
    var g = groove === "long";
    if (edge === "all") return g ? "OM" : "O";
    if (edge === "two-long") return g ? "IIM" : "II";
    if (edge === "front") return g ? "IM" : "I";
    return g ? "IM" : "-";
  }
  function partCode(part) { return (part.code && CODE_MAP[part.code]) ? part.code : legacyCode(part.edge, part.groove); }
  var units = [], parts = [], nextId = 1, lastResult = null;
  var hardware = { hingePairs: 0, slideSets: 0, slidingKits: 0, rods: 0, shelfPins: 0, handles: 0, glassArea: 0, legSets: 0, hangRails: 0, butterflies: 0 };
  function num(value) { var v = Number(value); return Number.isFinite(v) ? v : 0; }
  function intIn(value, min, max) { return Math.max(min, Math.min(max, Math.floor(num(value)))); }
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function normType(p) { return PRODUCT[p] ? p : (LEGACY[p] || "base"); }
  function newUnit(product) {
    product = normType(product);
    var d = DEFAULTS[product];
    return { id: nextId++, product: product, name: PRODUCT[product] + " جديدة", shape: d.shape,
      width: d.width, height: d.height, depth: d.depth, shelves: d.shelves,
      dividers: d.dividers, doors: d.doors, drawers: d.drawers, back: d.back };
  }
  var SETTING_IDS = ["stockLength", "stockWidth", "bodyThickness", "backThickness", "kerf", "edgeThickness", "doorGap", "edgeWastePct", "sheetPrice", "backSheetPrice", "edgePrice", "hingePrice", "slidePrice", "rodPrice", "pinPrice", "handlePrice", "slidingKitPrice"];
  var PRICE_IDS = ["sheetPrice", "backSheetPrice", "edgePrice", "hingePrice", "slidePrice", "rodPrice", "pinPrice", "handlePrice", "slidingKitPrice"];
  function settings() {
    var s = { allowRotate: $("allowRotate").checked, grainLock: $("grainLock").checked };
    SETTING_IDS.forEach(function (id) {
      s[id] = PRICE_IDS.indexOf(id) >= 0 ? ($(id).value === "" ? null : num($(id).value)) : num($(id).value);
    });
    return s;
  }
  function setSettings(s) {
    if (!s) return;
    SETTING_IDS.forEach(function (k) { if (s[k] !== undefined && s[k] !== null) $(k).value = s[k]; });
    $("allowRotate").checked = s.allowRotate !== false;
    $("grainLock").checked = !!s.grainLock;
  }
  function projectInfo() {
    return { project: $("projectName").value.trim(), customer: $("customerName").value.trim(), phone: $("customerPhone").value.trim() };
  }
  function setProjectInfo(p) {
    if (!p) return;
    $("projectName").value = p.project || ""; $("customerName").value = p.customer || ""; $("customerPhone").value = p.phone || "";
  }
  function snapshot() {
    return { units: units, parts: parts, settings: settings(), project: projectInfo(), nextId: nextId };
  }
  function persist() {
    if (!$("saveLocal").checked) return;
    try { localStorage.setItem(STORE, JSON.stringify(snapshot())); }
    catch (e) { showMessage("تعذر حفظ المسودة على هذا الجهاز.", true); }
  }
  function applySnapshot(data) {
    if (!data) return false;
    if (Array.isArray(data.units)) units = data.units.map(function (u) { u.product = normType(u.product); return u; });
    if (Array.isArray(data.parts)) parts = data.parts;
    nextId = Math.max(nextId, num(data.nextId) || 1);
    setSettings(data.settings); setProjectInfo(data.project);
    return true;
  }
  function restore() {
    try {
      var data = JSON.parse(localStorage.getItem(STORE) || "null");
      if (!data) return false;
      var ok = applySnapshot(data);
      $("saveLocal").checked = true;
      return ok;
    } catch (e) { return false; }
  }
  function readProjects() {
    try { return JSON.parse(localStorage.getItem(PROJECTS) || "{}") || {}; } catch (e) { return {}; }
  }
  function writeProjects(map) {
    try { localStorage.setItem(PROJECTS, JSON.stringify(map)); return true; }
    catch (e) { showMessage("تعذر حفظ المشاريع على هذا الجهاز.", true); return false; }
  }
  function refreshProjectList() {
    var map = readProjects(), sel = $("projectList");
    var names = Object.keys(map).sort();
    sel.innerHTML = '<option value="">المشاريع المحفوظة على هذا الجهاز…</option>' + names.map(function (n) {
      return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + "</option>";
    }).join("");
  }
  function showMessage(text, error) {
    var el = $("message"); el.textContent = text; el.className = "message on " + (error ? "error" : "ok");
  }
  function clearMessage() { $("message").textContent = ""; $("message").className = "message"; }
  function shapeOptions(unit) {
    var map = SHAPES[unit.product] || {};
    return Object.keys(map).map(function (key) {
      return '<option value="' + key + '" ' + (unit.shape === key ? "selected" : "") + '>' + map[key] + "</option>";
    }).join("");
  }
  function productOptions(unit) {
    return Object.keys(GROUPS).map(function (g) {
      return '<optgroup label="' + g + '">' + GROUPS[g].map(function (key) {
        return '<option value="' + key + '" ' + (unit.product === key ? "selected" : "") + '>' + PRODUCT[key] + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }
  // كتالوج كيوبكات: 57 نوع وحدة. [الاسم, المنتج, الشكل, عرض, ارتفاع, عمق, أرفف, قواطع, ضلف, أدراج, ظهر]
  var KGROUPS = [
    ["وحدات أرضية", [
      ["خزانة سفلية","base","I",600,720,560,1,0,2,0,1],["وحدة حوض","sink","under",800,720,560,0,0,2,0,0],
      ["ارضي ثابت","base","I",600,720,560,1,0,0,0,1],["حوض ثابت","sink","free",800,720,560,0,0,0,0,0],
      ["ادراج","drawers","under",600,720,560,0,0,0,3,1],["ادراج م سفلية","drawers","under",600,720,560,0,0,0,3,1],
      ["ارضي بها قاطع 3 ضلف","base","I",900,720,560,1,1,3,0,1],["ركنه L ارضي","corner","blind",900,720,560,1,0,2,0,1],
      ["وحدة درج م جانبية + ضلف","base","I",600,720,560,0,0,1,1,1],["وحدة درج م سفلية + ضلف","base","I",600,720,560,0,0,1,1,1],
      ["ادراج تاندوم","drawers","chest",600,720,560,0,0,0,2,1],["وحدة 3 تربو","drawers","chest",600,720,560,0,0,0,3,1],
      ["ادراج مخصصة","drawers","chest",600,720,560,0,0,0,4,1],["وحدة فرن + درج م جانبية","oven","built",600,720,560,0,0,0,1,0],
      ["وحدة فرن + درج م سفلية","oven","built",600,720,560,0,0,0,1,0],["2درج صغير20سم + درج كبير م جانبية","drawers","chest",600,720,560,0,0,0,3,1],
      ["2 درج صغير 60 سم + درج كبير م سفلية","drawers","chest",600,720,560,0,0,0,3,1],["درج صغير 16 سم + 2 درج كبير م جانبية","drawers","chest",600,720,560,0,0,0,3,1],
      ["درج صغير 16 سم + 2 درج كبير م سفلية","drawers","chest",600,720,560,0,0,0,3,1]]],
    ["دواليب مطبخ", [
      ["دولاب ضلف","wardrobe-hinged","hinged",600,2100,560,3,0,2,0,1],["دولاب ضلف طويلة","wardrobe-hinged","hinged",600,2300,560,4,0,2,0,1],
      ["دولاب ضلف + اجهزة","wardrobe-hinged","hinged",600,2300,560,1,0,2,0,1],["دولاب ادراج م جانبية + ضلف علوية","wardrobe-hinged","hinged",600,2100,560,2,0,2,2,1],
      ["دولاب ادراج م سفلية + ضلف علوية","wardrobe-hinged","hinged",600,2100,560,2,0,2,2,1],["دولاب ادراج جانبية + اجهزة + ضلف علوية","wardrobe-hinged","hinged",600,2300,560,1,0,2,2,1],
      ["دولاب ادراج م سفلية + اجهزة + ضلف علوية","wardrobe-hinged","hinged",600,2300,560,1,0,2,2,1],["بلاكار قاعدة خشبية","placard","wall",600,2300,560,4,0,2,0,1],
      ["بلاكار ثابت","placard","wall",600,2300,560,4,0,0,0,1]]],
    ["وحدات علوية", [
      ["علوي ضلف","upper","I",600,720,320,1,0,2,0,1],["علوي ثابت","upper","I",600,720,320,1,0,0,0,1],
      ["علوي قلاب + ضلف","upper","I",600,720,320,1,0,2,0,1],["علوي قلاب ضلفة زجاج و ضلفة","glass","display",600,720,320,1,0,2,0,1],
      ["صفاية / مطبقية","trays","plate",600,720,300,0,0,0,0,1],["علوي ميكرويف","upper","I",600,360,320,0,0,1,0,1],
      ["علوي L ركنة","upper","L",600,720,320,1,0,2,0,1],["وحدة صواني علوية","trays","open",600,720,300,2,0,0,0,1],
      ["علوي بها قاطع 3 ضلف","upper","I",900,720,320,1,1,3,0,1]]],
    ["وحدات خاصة", [
      ["جنب لطش","base","I",100,720,560,0,0,0,0,0],["وحدة زجاج من الجنب","glass","display",400,720,320,2,0,1,0,1],
      ["جزامة ضلف","shoerack","flat",600,1200,320,3,0,2,0,1],["جزامة درج + ضلف","shoerack","flat",600,1200,320,2,0,1,1,1],
      ["وحدة شاشة ضلف","tv","wall",1200,450,420,1,1,2,0,1],["وحدة شاشة ٣ ادراج","tv","low",1200,450,420,0,0,0,3,1]]],
    ["وحدات الدريسينج", [
      ["دولاب ارفف","dressing","I",800,2400,580,5,0,0,0,0],["دولاب ارفف + ادراج","dressing","I",800,2400,580,4,0,0,2,0],
      ["دولاب ارفف + ادراج + درج بناطيل","dressing","I",800,2400,580,3,0,0,3,0],["ارفف L ركنة دريسنج شكل L","dressing","L",900,2400,580,5,0,0,0,0],
      ["ركنة دريسنج ارفف عدله","dressing","L",900,2400,580,5,1,0,0,0],["رفوف L ركنة دريسنج جانبية","dressing","L",900,2400,580,5,0,0,0,0],
      ["درج + تسريحة/كمود ضلف","vanity","desk",1000,750,450,0,1,1,1,1],["ادراج ( تسريحة / كومود )","vanity","desk",1000,750,450,0,0,0,3,1],
      ["ادراج افقية درج واحد","vanity","side",800,300,450,0,0,0,1,1],["ادراج افقية 2 درج","vanity","side",800,450,450,0,0,0,2,1],
      ["جلسة / سوكلو خشب","vanity","side",1000,450,400,0,0,0,0,0]]],
    ["دواليب ملابس", [
      ["دولاب 4 أجزاء متساوية","wardrobe-hinged","hinged",1600,2100,600,3,3,4,0,1],["دولاب أرفف جانبية","wardrobe-hinged","hinged",1200,2100,600,5,1,2,0,1],
      ["أدراج داخل دولاب","wardrobe-hinged","hinged",800,2100,600,3,1,2,3,1]]]
  ];
  var KTYPES = {};
  KGROUPS.forEach(function (g) { g[1].forEach(function (r) { KTYPES[r[0]] = { product: r[1], shape: r[2], width: r[3], height: r[4], depth: r[5], shelves: r[6], dividers: r[7], doors: r[8], drawers: r[9], back: !!r[10] }; }); });
  function ktypeOptions(unit) {
    return '<option value="">— اختر من ٥٧ نوع —</option>' + KGROUPS.map(function (g) {
      return '<optgroup label="' + g[0] + '">' + g[1].map(function (r) { return '<option value="' + escapeHtml(r[0]) + '" ' + (unit.ktype === r[0] ? "selected" : "") + '>' + escapeHtml(r[0]) + "</option>"; }).join("") + "</optgroup>";
    }).join("");
  }
  function unitField(unit, key, label, min, max) {
    return '<label>' + label + '<input type="number" min="' + min + '" max="' + max + '" step="1" data-unit="' + unit.id + '" data-key="' + key + '" value="' + escapeHtml(unit[key]) + '"></label>';
  }
  function renderUnits() {
    $("units").innerHTML = units.map(function (unit, index) {
      return '<article class="unit-card" data-unit-card="' + unit.id + '">' +
        '<div class="unit-head"><h3>وحدة ' + (index + 1) + ': ' + escapeHtml(unit.name || PRODUCT[unit.product]) + '</h3>' +
        '<button type="button" class="remove-unit" data-remove-unit="' + unit.id + '">حذف الوحدة</button></div>' +
        '<div class="unit-fields"><label class="ktype-pick">نوع الوحدة (كتالوج كيوبكات)<select data-unit="' + unit.id + '" data-key="ktype">' + ktypeOptions(unit) + '</select></label><label>النوع<select data-unit="' + unit.id + '" data-key="product">' + productOptions(unit) + '</select></label>' +
        '<label>الشكل / الاستخدام<select data-unit="' + unit.id + '" data-key="shape">' + shapeOptions(unit) + '</select></label>' +
        unitField(unit, "width", "العرض / طول الوحدة (مم)", 100, 6000) +
        unitField(unit, "height", "الارتفاع (مم)", 100, 4000) +
        unitField(unit, "depth", "العمق (مم)", 50, 2000) +
        unitField(unit, "dividers", "القواطع الرأسية", 0, 20) +
        unitField(unit, "shelves", "الأرفف بكل خانة", 0, 30) +
        unitField(unit, "doors", "عدد الضلف", 0, 40) +
        unitField(unit, "drawers", "عدد الأدراج", 0, 30) + '</div>' +
        '<div class="unit-options"><label><input type="checkbox" data-unit="' + unit.id + '" data-key="back" ' + (unit.back ? "checked" : "") + '> إضافة ظهر</label>' +
        '<span class="micro-note">كل صف وحدة مستقلة. أشكال I/L/U وصفية فقط؛ أضف كل دولاب/وحدة على الحائط كسطر منفصل، والقواطع والأرفف تتوزع بالتساوي.</span></div></article>';
    }).join("");
    $("units").querySelectorAll("[data-unit]").forEach(function (element) {
      element.addEventListener("change", function () {
        var unit = units.find(function (x) { return x.id == element.dataset.unit; });
        if (!unit) return;
        var key = element.dataset.key;
        if (key === "ktype") {
          var kp = KTYPES[element.value];
          unit.ktype = element.value;
          if (kp) { Object.keys(kp).forEach(function (k) { unit[k] = kp[k]; }); unit.name = element.value; renderUnits(); persist(); if (!$("results").hidden) generate(); }
          return;
        }
        unit[key] = element.type === "checkbox" ? element.checked : ((key === "product" || key === "shape") ? element.value : num(element.value));
        if (key === "product") {
          unit.ktype = "";
          var d = DEFAULTS[unit.product]; Object.keys(d).forEach(function (k) { unit[k] = d[k]; });
          unit.name = PRODUCT[unit.product] + " " + unit.id; renderUnits();
        }
        persist();
        if (!$("results").hidden) generate();
      });
    });
    $("units").querySelectorAll("[data-remove-unit]").forEach(function (button) {
      button.onclick = function () {
        units = units.filter(function (u) { return u.id != button.dataset.removeUnit; });
        renderUnits(); persist();
        if (!$("results").hidden) {
          if (units.length) generate();
          else { $("results").hidden = true; $("parts").innerHTML = ""; $("summary").innerHTML = ""; $("sheets").innerHTML = ""; showMessage("أضف وحدة واحدة على الأقل لعرض النتائج.", true); }
        }
      };
    });
  }
  function addUnit(product) {
    var unit = newUnit(product); unit.name = PRODUCT[unit.product] + " " + unit.id;
    units.push(unit); renderUnits(); persist();
    if (!$("results").hidden) generate();
  }
  function addPart(data) {
    var s = settings();
    parts.push(Object.assign({ id: nextId++, name: "قطعة جديدة", length: 400, width: 300, qty: 1, thickness: s.bodyThickness, code: "I" }, data || {}));
    renderParts();
  }
  function generateParts() {
    var s = settings(), output = [];
    hardware = { hingePairs: 0, slideSets: 0, slidingKits: 0, rods: 0, shelfPins: 0, handles: 0, glassArea: 0, legSets: 0, hangRails: 0, butterflies: 0 };
    var gap = s.doorGap > 0 ? s.doorGap : 3;
    function push(name, length, width, qty, thickness, code) {
      if (length > 0 && width > 0 && qty > 0) output.push({ id: nextId++, name: name, length: Math.round(length), width: Math.round(width), qty: intIn(qty, 1, 999), thickness: thickness, code: code || "-" });
    }
    units.forEach(function (unit) {
      var type = normType(unit.product), W = num(unit.width), H = num(unit.height), D = num(unit.depth), T = s.bodyThickness, BT = s.backThickness;
      if (W <= 2 * T || H <= 2 * T || D <= 0) return;
      if (type === "upper" || type === "placard" || type === "trays") hardware.hangRails += 2;
      else if (type !== "glass") hardware.legSets += 4;
      hardware.butterflies += 8;
      var dividers = intIn(unit.dividers, 0, 20), bays = dividers + 1;
      var bayWidth = (W - 2 * T - dividers * T) / bays;
      var label = (unit.name || PRODUCT[type]) + " ";
      var isUpper = type === "upper" || type === "trays" || type === "placard";
      push(label + "جنب يمين", H, D, 1, T, unit.back ? "OM" : "O");
      push(label + "جنب شمال", H, D, 1, T, unit.back ? "OM" : "O");
      push(label + "قاعدة", W - 2 * T, D, 1, T, unit.back ? "IIM" : "II");
      if (type !== "oven" || unit.shape === "tower") push(label + "سقف", W - 2 * T, D, 1, T, unit.back ? "IIM" : "II");
      if (dividers) push(label + "قاطع رأسي", H - 2 * T, D, dividers, T, unit.back ? "IIM" : "II");
      var shelvesPerBay = intIn(unit.shelves, 0, 30);
      if (shelvesPerBay) for (var bay = 0; bay < bays; bay++) {
        var shelfName = type === "shoerack" && unit.shape === "tilt" ? "رف مائل خانة " : "رف خانة ";
        push(label + shelfName + (bay + 1), bayWidth - 2, D - (unit.back ? BT : 0) - (type === "shoerack" ? 60 : 0), shelvesPerBay, T, "I");
        hardware.shelfPins += shelvesPerBay * 4;
      }
      if (unit.back) push(label + "ظهر", W - 2 * T, H - 2 * T, 1, BT, "-");
      if (type === "upper" || type === "placard") push(label + "كمرة تعليق", W - 2 * T, 100, 2, T, "I");
      if (type === "sink") push(label + "كمرة واجهة علوية", W - 2 * T, 100, 2, T, "I");
      if (type === "oven") push(label + "كمرة تثبيت الفرن", W - 2 * T, 80, 2, T, "I");
      if (type === "corner") push(label + "كمرة ركن", H - 2 * T, 100, 1, T, "I");
      if (type === "wardrobe-hinged" || type === "wardrobe-sliding" || type === "dressing") {
        hardware.rods += bays * bayWidth / 1000;
      }
      var doors = intIn(unit.doors, 0, 40);
      if (doors && type !== "glass") {
        if (type === "wardrobe-sliding") {
          var overlap = 40;
          var panelWidth = (W + (doors - 1) * overlap) / doors;
          push(label + "ضلفة جرار", H - gap, panelWidth, doors, T, "O");
          hardware.slidingKits += doors; hardware.handles += doors;
        } else {
          var doorWidth = (W - (doors + 1) * gap) / doors;
          push(label + "ضلفة", H - 2 * gap, doorWidth, doors, T, "O");
          hardware.hingePairs += doors * (H <= 900 ? 1 : 2) * (type === "corner" && unit.shape === "blind" ? 2 : 1);
          hardware.handles += doors;
        }
      }
      if (doors && type === "glass") {
        hardware.glassArea += doors * (H - 2 * gap) * ((W - (doors + 1) * gap) / doors) / 1000000;
      }
      var drawers = intIn(unit.drawers, 0, 30);
      if (drawers) {
        var drawerWidth = Math.max(80, W - 2 * T - 50), drawerDepth = Math.max(80, D - 50);
        var drawerHeight = Math.max(90, (H - 2 * T) / drawers - 15);
        push(label + "جنب درج", drawerDepth, drawerHeight, 2 * drawers, T, "DR");
        push(label + "أمام/خلف صندوق درج", drawerWidth - 2 * T, drawerHeight, 2 * drawers, T, "I");
        push(label + "واجهة درج", drawerWidth, drawerHeight, drawers, T, "O");
        push(label + "قاعدة درج", drawerWidth - 2 * T, drawerDepth - 2 * T, drawers, BT, "-");
        hardware.slideSets += drawers; hardware.handles += drawers;
      }
    });
    parts = output;
  }
  function validateUnits() {
    var fields = [
      { key: "width", label: "العرض", min: 100, max: 6000 }, { key: "height", label: "الارتفاع", min: 100, max: 4000 },
      { key: "depth", label: "العمق", min: 50, max: 2000 }, { key: "dividers", label: "القواطع الرأسية", min: 0, max: 20 },
      { key: "shelves", label: "الأرفف بكل خانة", min: 0, max: 30 }, { key: "doors", label: "الضلف", min: 0, max: 40 },
      { key: "drawers", label: "الأدراج", min: 0, max: 30 }
    ];
    for (var i = 0; i < units.length; i++) {
      for (var j = 0; j < fields.length; j++) {
        var field = fields[j], value = Number(units[i][field.key]);
        if (!Number.isFinite(value) || value < field.min || value > field.max || !Number.isInteger(value)) {
          return "راجع " + field.label + " في " + (units[i].name || ("الوحدة " + (i + 1))) + ": أدخل عددًا صحيحًا من " + field.min + " إلى " + field.max + ".";
        }
      }
    }
    return "";
  }
  function edgeMeters(part) {
    var def = codeDef(partCode(part)), total = 0;
    def.band.forEach(function (side) { total += (side === "f" || side === "b") ? num(part.length) : num(part.width); });
    return total * intIn(part.qty, 0, 999) / 1000;
  }
  function renderParts() {
    $("parts").innerHTML = parts.map(function (part) {
      var code = partCode(part);
      return '<tr data-part="' + part.id + '"><td><input class="part-name" data-pkey="name" value="' + escapeHtml(part.name) + '" aria-label="اسم القطعة"></td>' +
        '<td><input type="number" min="1" data-pkey="length" value="' + escapeHtml(part.length) + '" aria-label="الطول"></td>' +
        '<td><input type="number" min="1" data-pkey="width" value="' + escapeHtml(part.width) + '" aria-label="العرض"></td>' +
        '<td><input type="number" min="1" max="999" data-pkey="qty" value="' + escapeHtml(part.qty) + '" aria-label="الكمية"></td>' +
        '<td><input type="number" min="1" data-pkey="thickness" value="' + escapeHtml(part.thickness) + '" aria-label="السُمك"></td>' +
        '<td><select class="part-code" data-pkey="code" aria-label="كود التقطيع">' + CODE_DEFS.map(function (def) { return '<option value="' + def.c + '" ' + (code === def.c ? "selected" : "") + '>' + escapeHtml(def.c + " · " + def.t) + "</option>"; }).join("") + '</select></td>' +
        '<td class="edge-m">' + edgeMeters(part).toFixed(2) + '</td>' +
        '<td class="row-actions"><button class="view-part" type="button" data-view-part="' + part.id + '" aria-label="معاينة حواف القطعة" title="معاينة الحواف والفحر">◱</button><button class="remove-part" type="button" data-del-part="' + part.id + '" aria-label="حذف القطعة">×</button></td></tr>';
    }).join("");
    $("parts").querySelectorAll("[data-pkey]").forEach(function (element) {
      element.addEventListener("change", function () {
        var row = element.closest("tr"), part = parts.find(function (p) { return p.id == row.dataset.part; });
        if (!part) return;
        var key = element.dataset.pkey; part[key] = (key === "name" || key === "code") ? element.value : num(element.value);
        var meterCell = row.querySelector(".edge-m");
        if (meterCell) meterCell.textContent = edgeMeters(part).toFixed(2);
        persist(); packAndRender();
      });
    });
    $("parts").querySelectorAll("[data-del-part]").forEach(function (button) {
      button.onclick = function () { parts = parts.filter(function (p) { return p.id != button.dataset.delPart; }); renderParts(); persist(); packAndRender(); };
    });
    $("parts").querySelectorAll("[data-view-part]").forEach(function (button) {
      button.onclick = function () {
        var part = parts.find(function (p) { return p.id == button.dataset.viewPart; });
        if (part) openPiecePreview(part);
      };
    });
  }
  function packGroup(items, s) {
    var sorted = items.slice().sort(function (a, b) { return Math.max(b.length, b.width) - Math.max(a.length, a.width) || b.length * b.width - a.length * a.width; });
    var sheets = [], unplaced = [], canRotate = s.allowRotate && !s.grainLock;
    sorted.forEach(function (item) {
      var pad = Math.max(0, s.kerf), options = [{ w: item.width + pad, h: item.length + pad, rot: false }];
      if (canRotate && item.width !== item.length) options.push({ w: item.length + pad, h: item.width + pad, rot: true });
      var best = null;
      sheets.forEach(function (sheet, sheetIndex) {
        sheet.free.forEach(function (rect, rectIndex) {
          options.forEach(function (option) {
            if (option.w <= rect.w && option.h <= rect.h) {
              var dx = rect.w - option.w, dy = rect.h - option.h;
              var score = Math.min(dx, dy) * 100000 + Math.max(dx, dy);
              if (!best || score < best.score) best = { sheetIndex: sheetIndex, rectIndex: rectIndex, rect: rect, option: option, score: score };
            }
          });
        });
      });
      if (!best) {
        var newSheet = { free: [{ x: 0, y: 0, w: s.stockWidth, h: s.stockLength }], placed: [], thickness: item.thickness };
        sheets.push(newSheet);
        var firstFit = options.find(function (option) { return option.w <= s.stockWidth && option.h <= s.stockLength; });
        if (!firstFit) { sheets.pop(); unplaced.push(item); return; }
        best = { sheetIndex: sheets.length - 1, rectIndex: 0, rect: newSheet.free[0], option: firstFit };
      }
      var sheet = sheets[best.sheetIndex], rect = best.rect, option = best.option;
      sheet.free.splice(best.rectIndex, 1);
      sheet.placed.push({ x: rect.x, y: rect.y, w: option.rot ? item.length : item.width, h: option.rot ? item.width : item.length, rot: option.rot, item: item });
      var remainW = rect.w - option.w, remainH = rect.h - option.h;
      if (remainW > 0 && remainH > 0) {
        if (remainW * rect.h > rect.w * remainH) {
          sheet.free.push({ x: rect.x + option.w, y: rect.y, w: remainW, h: rect.h });
          sheet.free.push({ x: rect.x, y: rect.y + option.h, w: option.w, h: remainH });
        } else {
          sheet.free.push({ x: rect.x + option.w, y: rect.y, w: remainW, h: option.h });
          sheet.free.push({ x: rect.x, y: rect.y + option.h, w: rect.w, h: remainH });
        }
      } else if (remainW > 0) sheet.free.push({ x: rect.x + option.w, y: rect.y, w: remainW, h: rect.h });
      else if (remainH > 0) sheet.free.push({ x: rect.x, y: rect.y + option.h, w: rect.w, h: remainH });
    });
    sheets.forEach(function (sheet) {
      var usedArea = sheet.placed.reduce(function (sum, p) { return sum + p.w * p.h; }, 0);
      sheet.util = usedArea / (s.stockWidth * s.stockLength);
    });
    return { sheets: sheets, unplaced: unplaced };
  }
  function colorFor(text) {
    var hash = 0; for (var i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0;
    var colors = ["#dfbd78", "#b8d5c2", "#d8b5a7", "#b9cce0", "#d6ca9e", "#c5b3d4", "#a6d2cf"];
    return colors[Math.abs(hash) % colors.length];
  }
  function cmText(mm) { var v = mm / 10; return (Math.round(v * 10) / 10 % 1 === 0 ? Math.round(v) : Math.round(v * 10) / 10) + ""; }
  function drawSheet(sheet, s) {
    var scale = Math.min(900 / s.stockWidth, 540 / s.stockLength);
    var canvas = document.createElement("canvas");
    var mTop = 15, mRight = 15;
    var sheetW = Math.max(1, Math.round(s.stockWidth * scale)), sheetH = Math.max(1, Math.round(s.stockLength * scale));
    canvas.width = sheetW + mRight; canvas.height = sheetH + mTop;
    canvas.className = "sheet-canvas"; canvas.setAttribute("aria-label", "مخطط توزيع قطع اللوح");
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#eee4d1"; ctx.fillRect(0, mTop, sheetW, sheetH);
    ctx.strokeStyle = "#826b49"; ctx.lineWidth = 2; ctx.strokeRect(1, mTop + 1, sheetW - 2, sheetH - 2);
    ctx.fillStyle = "#241b13"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold 10px Cairo, sans-serif";
    ctx.fillText(cmText(s.stockWidth), sheetW / 2, mTop / 2);
    ctx.save(); ctx.translate(sheetW + mRight / 2, mTop + sheetH / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(cmText(s.stockLength), 0, 0); ctx.restore();
    var prefix = "";
    if (sheet.placed.length > 1) {
      prefix = sheet.placed[0].item.name;
      sheet.placed.forEach(function (p) {
        var i = 0;
        while (i < prefix.length && p.item.name.slice(0, i + 1) === prefix.slice(0, i + 1)) i++;
        prefix = prefix.slice(0, i);
      });
      if (prefix.length < 4) prefix = ""; else if (prefix.slice(-1) !== " ") prefix = prefix.slice(0, prefix.lastIndexOf(" ") + 1);
      if (prefix && prefix === sheet.placed[0].item.name) { var li = prefix.lastIndexOf(" "); prefix = li > 0 ? prefix.slice(0, li + 1) : ""; }
    }
    sheet.placed.forEach(function (piece) {
      var x = piece.x * scale, y = piece.y * scale + mTop, w = piece.w * scale, h = piece.h * scale;
      ctx.fillStyle = colorFor(piece.item.name); ctx.fillRect(x, y, w, h); ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
      var lengthVertical = !piece.rot;
      var pieceDef = codeDef(partCode(piece.item));
      var sideMap = lengthVertical ? { f: "right", b: "left", r: "bottom", l: "top" } : { f: "bottom", b: "top", r: "left", l: "right" };
      var bandSides = pieceDef.band.map(function (side) { return sideMap[side]; });
      ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.lineCap = "round";
      bandSides.forEach(function (side) {
        ctx.beginPath();
        if (side === "left") { ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + 3, y + h - 3); }
        if (side === "right") { ctx.moveTo(x + w - 3, y + 3); ctx.lineTo(x + w - 3, y + h - 3); }
        if (side === "top") { ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + w - 3, y + 3); }
        if (side === "bottom") { ctx.moveTo(x + 3, y + h - 3); ctx.lineTo(x + w - 3, y + h - 3); }
        ctx.stroke();
      });
      ctx.lineCap = "butt"; ctx.setLineDash([]);
      var grooveKind = pieceDef.groove;
      if (grooveKind) {
        var lenParallel = (grooveKind === "len" || grooveKind === "blum");
        var verticalLine = (lenParallel === lengthVertical);
        var gSide;
        if (grooveKind === "wid-r") gSide = lengthVertical ? "bottom" : "left";
        else if (grooveKind === "wid-l") gSide = lengthVertical ? "top" : "right";
        else if (lenParallel) gSide = lengthVertical ? (pieceDef.band.indexOf("b") === -1 ? "left" : "right") : (pieceDef.band.indexOf("b") === -1 ? "top" : "bottom");
        else gSide = lengthVertical ? (pieceDef.band.indexOf("l") === -1 ? "top" : "bottom") : (pieceDef.band.indexOf("l") === -1 ? "right" : "left");
        ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
        ctx.beginPath();
        var mx, my;
        if (verticalLine) {
          var gx = (gSide === "left") ? x + 8 : x + w - 8;
          ctx.moveTo(gx, y + 3); ctx.lineTo(gx, y + h - 3); mx = gx; my = y + h / 2;
        } else {
          var gy = (gSide === "top") ? y + 8 : y + h - 8;
          ctx.moveTo(x + 3, gy); ctx.lineTo(x + w - 3, gy); mx = x + w / 2; my = gy;
        }
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#b91c1c"; ctx.font = "bold 10px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("م", mx, my);
      }
      if (pieceDef.shape === "chamfer") {
        ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1.5; ctx.beginPath();
        ctx.moveTo(x + 14, y + 1); ctx.lineTo(x + 1, y + 14); ctx.stroke();
      } else if (pieceDef.shape === "L") {
        ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath();
        ctx.moveTo(x + w * 0.5, y + 2); ctx.lineTo(x + w * 0.5, y + h * 0.5); ctx.lineTo(x + 2, y + h * 0.5); ctx.stroke(); ctx.setLineDash([]);
      }
      if (w > 34 && h > 18) {
        ctx.fillStyle = "#241b13"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.font = "bold 10px Cairo, sans-serif";
        if (lengthVertical) {
          if (h > 46 && w > 20) {
            ctx.save(); ctx.translate(x + w - 9, y + h / 2); ctx.rotate(-Math.PI / 2);
            ctx.fillText(cmText(piece.item.length), 0, 0); ctx.restore();
          }
          if (w > 40) ctx.fillText(cmText(piece.item.width), x + w / 2, y + h - 8);
        } else {
          if (w > 40) ctx.fillText(cmText(piece.item.length), x + w / 2, y + 8);
          if (h > 46 && w > 20) {
            ctx.save(); ctx.translate(x + 9, y + h / 2); ctx.rotate(-Math.PI / 2);
            ctx.fillText(cmText(piece.item.width), 0, 0); ctx.restore();
          }
        }
      }
      var label = piece.item.name.slice(prefix.length) || piece.item.name;
      if (label.length > 22) label = label.slice(0, 20) + "…";
      ctx.fillStyle = "#241b13"; ctx.font = "bold 11px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      if (w > 54 && h > 34) {
        var showCode = h > 52 && partCode(piece.item) !== "-";
        ctx.fillText(label, x + w / 2, y + h / 2 - (showCode ? 6 : 0));
        if (showCode) { ctx.fillStyle = "#0f766e"; ctx.font = "bold 9px Cairo, sans-serif"; ctx.fillText(partCode(piece.item), x + w / 2, y + h / 2 + 9); }
      }
      else if (h > 110 && w > 20) { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(label, 0, 0); ctx.restore(); }
    });
    return canvas;
  }
  function openPiecePreview(part) {
    var dlg = $("pieceDlg");
    if (!dlg) return;
    var code = partCode(part), def = codeDef(code);
    $("pieceTitle").textContent = part.name + " (" + cmText(num(part.length)) + " × " + cmText(num(part.width)) + "، سُمك " + part.thickness + " مم)";
    $("pieceDesc").textContent = "كود " + code + " · " + def.t + " · شريط " + edgeMeters(part).toFixed(2) + " م" + (def.groove ? " · فيه فحر (م)" : "");
    var canvas = $("pieceCanvas"), ctx = canvas.getContext("2d");
    var L = Math.max(num(part.length), 1), W = Math.max(num(part.width), 1);
    var scale = Math.min(240 / L, 150 / W);
    var w = Math.max(50, L * scale), h = Math.max(36, W * scale);
    canvas.width = 340; canvas.height = 240;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var x = (canvas.width - w) / 2, y = (canvas.height - h) / 2 + 8;
    ctx.fillStyle = "#f4e7ca"; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
    var sideMap = { f: "bottom", b: "top", r: "left", l: "right" };
    ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 3; ctx.setLineDash([7, 5]); ctx.lineCap = "round";
    def.band.forEach(function (local) {
      var side = sideMap[local];
      ctx.beginPath();
      if (side === "left") { ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + 3, y + h - 3); }
      if (side === "right") { ctx.moveTo(x + w - 3, y + 3); ctx.lineTo(x + w - 3, y + h - 3); }
      if (side === "top") { ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + w - 3, y + 3); }
      if (side === "bottom") { ctx.moveTo(x + 3, y + h - 3); ctx.lineTo(x + w - 3, y + h - 3); }
      ctx.stroke();
    });
    ctx.lineCap = "butt"; ctx.setLineDash([]);
    if (def.groove) {
      var lenParallel = (def.groove === "len" || def.groove === "blum");
      var gSide;
      if (def.groove === "wid-r") gSide = "left";
      else if (def.groove === "wid-l") gSide = "right";
      else if (lenParallel) gSide = def.band.indexOf("b") === -1 ? "top" : "bottom";
      else gSide = def.band.indexOf("l") === -1 ? "right" : "left";
      ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath();
      var mx, my;
      if (lenParallel) {
        var gy = gSide === "top" ? y + 10 : y + h - 10;
        ctx.moveTo(x + 3, gy); ctx.lineTo(x + w - 3, gy); mx = x + w / 2; my = gy;
      } else {
        var gx = gSide === "left" ? x + 10 : x + w - 10;
        ctx.moveTo(gx, y + 3); ctx.lineTo(gx, y + h - 3); mx = gx; my = y + h / 2;
      }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#b91c1c"; ctx.font = "bold 11px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("م", mx, my);
    }
    if (def.shape === "chamfer") {
      ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.moveTo(x + 18, y + 1); ctx.lineTo(x + 1, y + 18); ctx.stroke();
    } else if (def.shape === "L") {
      ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath();
      ctx.moveTo(x + w * 0.5, y + 2); ctx.lineTo(x + w * 0.5, y + h * 0.5); ctx.lineTo(x + 2, y + h * 0.5); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.fillStyle = "#241b13"; ctx.font = "bold 12px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(cmText(num(part.length)), x + w / 2, y - 12);
    ctx.save(); ctx.translate(x + w + 14, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(cmText(num(part.width)), 0, 0); ctx.restore();
    ctx.fillStyle = "#0f766e"; ctx.font = "bold 13px Cairo, sans-serif";
    ctx.fillText(code, x + w / 2, y + h / 2);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function hardwareRows() {
    var rows = [];
    if (hardware.hingePairs) rows.push(["مفصلات (أزواج)", hardware.hingePairs]);
    if (hardware.slideSets) rows.push(["أطقم سحّاب أدراج", hardware.slideSets]);
    if (hardware.slidingKits) rows.push(["أطقم جرار", hardware.slidingKits]);
    if (hardware.legSets) rows.push(["طقم رجل (أرجل)", hardware.legSets]);
    if (hardware.hangRails) rows.push(["علاقة مطبخ", hardware.hangRails]);
    if (hardware.butterflies) rows.push(["فراشات تجميع", hardware.butterflies]);
    if (hardware.rods) rows.push(["أعواد تعليق", hardware.rods.toFixed(2) + " م"]);
    if (hardware.shelfPins) rows.push(["دعامات أرفف (تكاية)", hardware.shelfPins]);
    if (hardware.handles) rows.push(["مقابض", hardware.handles]);
    if (hardware.glassArea) rows.push(["زجاج تقريبي", hardware.glassArea.toFixed(2) + " م²"]);
    return rows;
  }
  function metric(label, value) { return '<div class="metric"><span>' + label + '</span><b>' + value + "</b></div>"; }
  function packAndRender() {
    var s = settings();
    if (s.stockLength <= 0 || s.stockWidth <= 0) { showMessage("أدخل مقاس لوح صالحًا.", true); return; }
    var invalidPart = parts.find(function (part) {
      var length = Number(part.length), width = Number(part.width), qty = Number(part.qty), thickness = Number(part.thickness);
      return !Number.isFinite(length) || length <= 0 || !Number.isFinite(width) || width <= 0 ||
        !Number.isInteger(qty) || qty < 1 || qty > 999 || !Number.isFinite(thickness) || thickness <= 0;
    });
    if (invalidPart) { showMessage("راجع أبعاد وسُمك القطعة، وتأكد أن الكمية عدد صحيح من 1 إلى 999.", true); return; }
    var groups = {};
    parts.forEach(function (part) { var thickness = num(part.thickness) || s.bodyThickness; (groups[thickness] || (groups[thickness] = [])).push(part); });
    var results = [], unplaced = [];
    Object.keys(groups).sort(function (a, b) { return num(b) - num(a); }).forEach(function (thickness) {
      var expanded = [];
      groups[thickness].forEach(function (part) {
        for (var i = 0; i < intIn(part.qty, 1, 999); i++) expanded.push({ name: part.name + (part.qty > 1 ? " " + (i + 1) : ""), length: num(part.length), width: num(part.width), thickness: num(thickness), code: partCode(part) });
      });
      var packed = packGroup(expanded, s); results.push({ thickness: num(thickness), sheets: packed.sheets, unplaced: packed.unplaced }); unplaced = unplaced.concat(packed.unplaced);
    });
    lastResult = { results: results, unplaced: unplaced };
    var totalSheets = results.reduce(function (sum, result) { return sum + result.sheets.length; }, 0);
    var totalArea = results.reduce(function (sum, result) {
      return sum + result.sheets.reduce(function (sheetSum, sheet) {
        return sheetSum + sheet.placed.reduce(function (placedSum, placed) { return placedSum + placed.w * placed.h; }, 0);
      }, 0);
    }, 0);
    var stockArea = s.stockLength * s.stockWidth * totalSheets;
    var utilization = stockArea ? totalArea * 100 / stockArea : 0;
    var wasteFactor = 1 + Math.max(0, num(s.edgeWastePct)) / 100;
    var edgeNet = parts.reduce(function (sum, part) { return sum + edgeMeters(part); }, 0);
    var edgeLength = edgeNet * wasteFactor;
    var bodySheets = results.filter(function (r) { return r.thickness === s.bodyThickness; }).reduce(function (sum, r) { return sum + r.sheets.length; }, 0);
    var backSheets = s.backThickness === s.bodyThickness ? 0 : results.filter(function (r) { return r.thickness === s.backThickness; }).reduce(function (sum, r) { return sum + r.sheets.length; }, 0);
    var unknownThicknessSheets = totalSheets - bodySheets - backSheets, cost = null;
    var boardPriced = unknownThicknessSheets === 0 && s.sheetPrice !== null && (backSheets === 0 || s.backSheetPrice !== null);
    var hardwarePriced = (!hardware.hingePairs || s.hingePrice !== null) && (!hardware.slideSets || s.slidePrice !== null) &&
      (!hardware.slidingKits || s.slidingKitPrice !== null) && (!hardware.rods || s.rodPrice !== null) &&
      (!hardware.shelfPins || s.pinPrice !== null) && (!hardware.handles || s.handlePrice !== null);
    if (boardPriced && (!edgeLength || s.edgePrice !== null) && hardwarePriced) {
      cost = bodySheets * s.sheetPrice + backSheets * (s.backSheetPrice || 0) + edgeLength * (s.edgePrice || 0) +
        hardware.hingePairs * (s.hingePrice || 0) + hardware.slideSets * (s.slidePrice || 0) + hardware.slidingKits * (s.slidingKitPrice || 0) +
        hardware.rods * (s.rodPrice || 0) + hardware.shelfPins * (s.pinPrice || 0) + hardware.handles * (s.handlePrice || 0);
    }
    var wasteAreaMm = Math.max(0, stockArea - totalArea), wastePctAll = stockArea ? wasteAreaMm * 100 / stockArea : 0;
    var reusable = 0;
    results.forEach(function (result) { result.sheets.forEach(function (sheet) { (sheet.free || []).forEach(function (r) { if (r.w >= 300 && r.h >= 300) reusable++; }); }); });
    var wasteValue = (boardPriced && wastePctAll > 0) ? (bodySheets * s.sheetPrice + backSheets * (s.backSheetPrice || 0)) * wastePctAll / 100 : null;
    $("summary").innerHTML = metric("أنواع قطع بالقائمة", parts.length) +
      metric("إجمالي القطع", parts.reduce(function (sum, part) { return sum + intIn(part.qty, 0, 999); }, 0)) +
      metric("قطع لا تلائم الألواح", unplaced.length) +
      metric("ألواح مطلوبة", totalSheets) + metric("استغلال الألواح", utilization.toFixed(1) + "٪") + metric("مساحة الهالك", (wasteAreaMm / 1000000).toFixed(2) + " م²") + metric("نسبة الهالك", wastePctAll.toFixed(1) + "٪") + metric("بقايا صالحة لإعادة الاستخدام", reusable) + metric("قيمة الهالك", wasteValue === null ? "أدخل سعر اللوح" : wasteValue.toLocaleString("ar-EG", { maximumFractionDigits: 0 }) + " ج.م") +
      metric("شريط الحافة + الهدر", edgeLength.toFixed(2) + " م") +
      metric("مفصلات / أزواج", hardware.hingePairs) + metric("أطقم سحّاب الأدراج", hardware.slideSets) +
      (hardware.slidingKits ? metric("أطقم جرار", hardware.slidingKits) : "") +
      (hardware.rods ? metric("أعواد تعليق", hardware.rods.toFixed(2) + " م") : "") +
      (hardware.shelfPins ? metric("دعامات أرفف", hardware.shelfPins) : "") +
      (hardware.handles ? metric("مقابض", hardware.handles) : "") +
      (hardware.legSets ? metric("طقم رجل", hardware.legSets) : "") +
      (hardware.hangRails ? metric("علاقة مطبخ", hardware.hangRails) : "") +
      (hardware.butterflies ? metric("فراشات تجميع", hardware.butterflies) : "") +
      (hardware.glassArea ? metric("زجاج تقريبي", hardware.glassArea.toFixed(2) + " م²") : "") +
      metric("تكلفة تقريبية", unplaced.length ? "غير مكتملة — راجع القطع" : (cost === null ? (unknownThicknessSheets ? "أدخل سعر كل سُمك" : "أدخل الأسعار") : cost.toLocaleString("ar-EG", { maximumFractionDigits: 2 }) + " ج.م"));
    var markup = "", globalIndex = 0;
    results.forEach(function (result) {
      result.sheets.forEach(function (sheet) {
        globalIndex++;
        var usedCm2 = sheet.placed.reduce(function (sum, p) { return sum + p.w * p.h; }, 0) / 100;
        var wastePct = (1 - sheet.util) * 100;
        var largest = null;
        (sheet.free || []).forEach(function (r) { if (!largest || r.w * r.h > largest.w * largest.h) largest = r; });
        var remnant = largest ? " · أكبر بقية " + Math.round(largest.w / 10) + "×" + Math.round(largest.h / 10) + " سم (" + ((largest.w >= 300 && largest.h >= 300) ? "صالحة لإعادة الاستخدام" : "غير صالحة") + ")" : "";
        markup += '<article class="sheet-card"><div class="sheet-head"><b>لوح ' + globalIndex + ' · سُمك ' + result.thickness + ' مم</b><span>استغلال ' + (sheet.util * 100).toFixed(1) + '٪ · هدر ' + wastePct.toFixed(1) + '٪</span></div>' +
          '<div class="sheet-canvas-wrap"></div><p class="sheet-foot">الأبعاد: ' + s.stockLength + ' × ' + s.stockWidth + ' مم · القطع: ' + sheet.placed.length + ' · المستخدم ' + Math.round(usedCm2).toLocaleString("ar-EG") + ' سم²' + remnant + ' · متقطع تركوازي = شريط · م = فحر</p></article>';
      });
    });
    $("sheets").innerHTML = markup || '<p class="micro-note">أضف قطعًا لتظهر خريطة الألواح.</p>';
    var cards = $("sheets").querySelectorAll(".sheet-card"), cardIndex = 0;
    results.forEach(function (result) { result.sheets.forEach(function (sheet) { cards[cardIndex++].querySelector(".sheet-canvas-wrap").appendChild(drawSheet(sheet, s)); }); });
    if (unplaced.length) showMessage("فيه " + unplaced.length + " قطعة لا تلائم مقاس اللوح الحالي. راجع الأبعاد أو إعدادات اللوح.", true);
    else showMessage("تم تحديث التوزيع. راجع قائمة القطع ومخططات الألواح قبل اعتمادها.", false);
    updateWhatsApp(); persist();
  }
  function generate() {
    clearMessage();
    if (!units.length) { showMessage("أضف وحدة واحدة على الأقل.", true); return; }
    var invalid = validateUnits();
    if (invalid) { $("results").hidden = true; $("parts").innerHTML = ""; $("summary").innerHTML = ""; $("sheets").innerHTML = ""; showMessage(invalid, true); return; }
    generateParts(); renderParts(); $("results").hidden = false; packAndRender();
  }
  function tableRows() {
    var rows = [["اسم القطعة", "الطول مم", "العرض مم", "الكمية", "السُمك مم", "كود التقطيع", "وصف الكود", "فحر (م)", "إجمالي الحافة م"]];
    parts.forEach(function (part) { var def = codeDef(partCode(part)); rows.push([part.name, part.length, part.width, part.qty, part.thickness, partCode(part), def.t, (def.groove ? "م" : "-"), edgeMeters(part).toFixed(3)]); });
    return rows;
  }
  function csvDownload() {
    if (!parts.length) return;
    var info = projectInfo();
    var head = [["المشروع", info.project || "-"], ["العميل", info.customer || "-"], ["تليفون العميل", info.phone || "-"], []];
    var csv = "﻿" + head.concat(tableRows()).map(function (row) { return row.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
    var link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); link.download = "top-design-cutlist.csv"; link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }

  function csvParse(text) {
    var rows = [], row = [], cell = "", q = false, i, c;
    text = String(text || "").replace(/^\uFEFF/, "");
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (c !== "\r") cell += c;
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function importCsvText(text) {
    var rows = csvParse(text), hi = -1, i, j;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].some(function (c) { return /الطول/.test(String(c)); })) { hi = i; break; }
    }
    if (hi < 0) { showMessage("الملف مافيهوش صف عناوين فيه «الطول مم». نزّل CSV من نفس الصفحة، املأه، وارجع ارفعه.", true); return 0; }
    var head = rows[hi].map(function (c) { return String(c).trim(); });
    function col(re) { for (var k = 0; k < head.length; k++) { if (re.test(head[k])) return k; } return -1; }
    var ci = { name: col(/اسم/), len: col(/الطول/), wid: col(/العرض/), qty: col(/الكمية/), th: col(/السُمك|السمك/), code: col(/كود/) };
    if (ci.len < 0 || ci.wid < 0) { showMessage("محتاج عمودين على الأقل: الطول مم والعرض مم.", true); return 0; }
    var st = settings(), added = 0, skipped = 0;
    for (i = hi + 1; i < rows.length; i++) {
      var row = rows[i];
      if (!row || !row.length) continue;
      var L = num(String(row[ci.len] || "").replace(/[^\d.]/g, "")), Wd = num(String(row[ci.wid] || "").replace(/[^\d.]/g, ""));
      if (!L || !Wd) { skipped++; continue; }
      var nm = ci.name >= 0 ? String(row[ci.name] || "").trim() : "";
      var q = ci.qty >= 0 ? intIn(String(row[ci.qty] || "1").replace(/[^\d]/g, ""), 1, 999) : 1;
      var th = ci.th >= 0 ? num(String(row[ci.th] || "").replace(/[^\d.]/g, "")) : st.bodyThickness;
      var code = ci.code >= 0 ? String(row[ci.code] || "").trim() : "-";
      parts.push({ id: nextId++, name: nm || ("قطعة مستوردة " + (added + 1)), length: Math.round(L), width: Math.round(Wd), qty: q || 1, thickness: th || st.bodyThickness, code: CODE_MAP[code] ? code : "-" });
      added++;
    }
    renderParts(); persist(); packAndRender();
    $("results").hidden = false;
    showMessage("اتضاف " + added + " قطعة من الملف" + (skipped ? (" · اتجاهل " + skipped + " صف من غير مقاسات") : ""), added === 0);
    return added;
  }
  function csvImport() {
    var inp = document.getElementById("csvFile");
    if (!inp) {
      inp = document.createElement("input");
      inp.type = "file"; inp.id = "csvFile"; inp.accept = ".csv,text/csv,.txt"; inp.style.display = "none";
      inp.addEventListener("change", function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () { importCsvText(String(reader.result || "")); inp.value = ""; };
        reader.readAsText(f, "utf-8");
      });
      document.body.appendChild(inp);
    }
    inp.click();
  }
  function excelDownload() {
    if (!parts.length) return;
    var info = projectInfo(), s = settings();
    var css = "table{border-collapse:collapse;font-family:Arial,Tahoma}td,th{border:1px solid #999;padding:4px 8px;font-size:12px;text-align:right}th{background:#f0e6d2;font-weight:700}.meta td{border:0;font-size:13px}.meta td:first-child{font-weight:700;background:#fff6df}";
    var html = '<html dir="rtl"><head><meta charset="utf-8"><style>' + css + '</style></head><body>';
    html += '<table class="meta"><tr><td>المشروع</td><td>' + escapeHtml(info.project || "-") + '</td></tr>' +
      '<tr><td>العميل</td><td>' + escapeHtml(info.customer || "-") + '</td></tr>' +
      '<tr><td>تليفون العميل</td><td>' + escapeHtml(info.phone || "-") + '</td></tr>' +
      '<tr><td>التاريخ</td><td>' + new Date().toLocaleDateString("ar-EG") + '</td></tr>' +
      '<tr><td>اللوح</td><td>' + s.stockLength + ' × ' + s.stockWidth + ' مم · منشار ' + s.kerf + ' مم</td></tr></table><br>';
    html += '<table><tr><th>م</th><th>اسم القطعة</th><th>الطول مم</th><th>العرض مم</th><th>الكمية</th><th>السُمك مم</th><th>كود التقطيع</th><th>وصف الكود</th><th>فحر</th><th>شريط م</th></tr>';
    parts.forEach(function (part, i) {
      var def = codeDef(partCode(part));
      html += '<tr><td>' + (i + 1) + '</td><td>' + escapeHtml(part.name) + '</td><td>' + part.length + '</td><td>' + part.width + '</td><td>' + part.qty + '</td><td>' + part.thickness + '</td><td>' + escapeHtml(partCode(part)) + '</td><td>' + escapeHtml(def.t) + '</td><td>' + (def.groove ? "م" : "-") + '</td><td>' + edgeMeters(part).toFixed(3) + '</td></tr>';
    });
    html += '</table>';
    if (lastResult) {
      html += '<br><table><tr><th>لوح</th><th>السُمك مم</th><th>القطع</th><th>استغلال ٪</th><th>هدر ٪</th><th>أكبر بقية سم</th></tr>';
      var gi = 0;
      lastResult.results.forEach(function (result) {
        result.sheets.forEach(function (sheet) {
          gi++;
          var largest = null;
          (sheet.free || []).forEach(function (r) { if (!largest || r.w * r.h > largest.w * largest.h) largest = r; });
          html += '<tr><td>' + gi + '</td><td>' + result.thickness + '</td><td>' + sheet.placed.length + '</td><td>' + (sheet.util * 100).toFixed(1) + '</td><td>' + ((1 - sheet.util) * 100).toFixed(1) + '</td><td>' + (largest ? Math.round(largest.w / 10) + "×" + Math.round(largest.h / 10) : "-") + '</td></tr>';
        });
      });
      html += '</table>';
    }
    var hw = hardwareRows();
    if (hw.length) {
      html += '<br><table><tr><th>الإكسسوار</th><th>الكمية</th></tr>';
      hw.forEach(function (row) { html += '<tr><td>' + escapeHtml(row[0]) + '</td><td>' + escapeHtml(row[1]) + '</td></tr>'; });
      html += '</table>';
    }
    html += '<p style="font-size:11px;color:#666">قائمة قص تقديرية من توب ديزاين — يلزم اعتماد فني قبل القص.</p></body></html>';
    var link = document.createElement("a"); link.href = URL.createObjectURL(new Blob(["﻿" + html], { type: "application/vnd.ms-excel;charset=utf-8" })); link.download = "top-design-cutlist.xls"; link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }
  function printLabels() {
    if (!parts.length) return;
    var info = projectInfo();
    var sheet = $("labelsSheet"), html = "";
    parts.forEach(function (part) {
      var code = partCode(part), def = codeDef(code), qty = intIn(part.qty, 1, 999);
      for (var i = 1; i <= qty; i++) {
        html += '<div class="lbl"><b class="lbl-name">' + escapeHtml(part.name) + (qty > 1 ? " (" + i + "/" + qty + ")" : "") + '</b>' +
          '<span class="lbl-dims">' + cmText(num(part.length)) + " × " + cmText(num(part.width)) + ' · سُمك ' + part.thickness + ' مم</span>' +
          '<span class="lbl-code">كود ' + escapeHtml(code) + ' · ' + escapeHtml(def.t) + '</span>' +
          '<span class="lbl-proj">' + escapeHtml(info.project || "توب ديزاين") + (info.customer ? " · " + escapeHtml(info.customer) : "") + '</span></div>';
      }
    });
    sheet.innerHTML = '<div class="lbl-grid">' + html + '</div>';
    document.body.classList.add("print-labels");
    window.print();
    setTimeout(function () { document.body.classList.remove("print-labels"); }, 500);
  }
  function updateWhatsApp() {
    var s = settings(), info = projectInfo();
    var lines = [];
    if (info.project) lines.push("مشروع: " + info.project);
    if (info.customer) lines.push("العميل: " + info.customer + (info.phone ? " · " + info.phone : ""));
    lines.push("قائمة قص تقديرية من توب ديزاين");
    units.forEach(function (unit) { lines.push("- " + unit.name + ": " + unit.width + "×" + unit.height + "×" + unit.depth + " مم"); });
    lines.push("عدد القطع: " + parts.reduce(function (sum, part) { return sum + intIn(part.qty, 0, 999); }, 0));
    lines.push("إعداد اللوح: " + s.stockLength + "×" + s.stockWidth + " مم");
    lines.push("ملحوظة: يلزم اعتماد فني قبل القص.");
    $("whatsapp").href = "https://wa.me/201017265996?text=" + encodeURIComponent(lines.join("\n"));
  }
  function importDesigner() {
    var hint = $("designerHint");
    try {
      var saved = JSON.parse(localStorage.getItem("td3d") || "null");
      if (!saved || !saved.S) { hint.hidden = false; hint.textContent = "مش لاقي تصميم محفوظ من استوديو 3D على نفس الجهاز. افتح المصمم واحفظ اختيارك، وبعدها ارجع هنا."; return; }
      var state = saved.S, product = normType(state.product), unit = newUnit(product), dims = state.dims || {};
      unit.name = PRODUCT[product] + " من المصمم"; unit.shape = SHAPES[product][state.shape] ? state.shape : unit.shape;
      if (product === "wardrobe-hinged" || product === "wardrobe-sliding") {
        unit.width = Math.round(num(dims.w) * 10) || unit.width; unit.height = Math.round(num(dims.h) * 10) || unit.height; unit.depth = Math.round(num(dims.d) * 10) || unit.depth;
      } else if (product === "tv") {
        unit.width = Math.round(num(dims.w) * 10) || unit.width; unit.height = Math.round(num(dims.h) * 10) || unit.height;
      } else if (product === "dressing") unit.depth = Math.round(num(dims.d) * 10) || unit.depth;
      units.push(unit); renderUnits(); persist(); hint.hidden = false;
      var isKitchen = product === "base" || product === "upper" || product === "sink" || product === "corner" || product === "oven";
      var msg = isKitchen ? "المصمم يسجل أطوال الحوائط، مش عرض كل خزانة؛ أضف وحدات الخزائن لكل حائط وعدّل المقاسات يدويًا. استخدمت قيم الخزانة الافتراضية ولم أعتبر طول الحائط عرضًا لوحدة." :
        product === "dressing" ? "المصمم يسجل أطوال الحوائط؛ استوردت العمق فقط، أما عرض وارتفاع الوحدات فافتراضيان. أضف وحدات لكل حائط وراجع المقاسات يدويًا." :
        "ملأت مقاسات الوحدة المتاحة كقيم أولية. راجعها وتقسيمات الداخل قبل الحساب.";
      hint.textContent = "اتسحب تصميم " + PRODUCT[product] + " (" + (SHAPES[product][unit.shape] || unit.shape) + ") — " + msg;
      hint.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (e) { hint.hidden = false; hint.textContent = "تعذر قراءة التصميم المحفوظ. افتح استوديو التصميم على نفس المتصفح ثم أعد المحاولة."; }
  }
  function saveProject() {
    var name = $("projectName").value.trim();
    if (!name) { showMessage("اكتب اسم المشروع الأول عشان تحفظه.", true); return; }
    var map = readProjects(); map[name] = snapshot();
    if (writeProjects(map)) { refreshProjectList(); showMessage("اتحفظ المشروع «" + name + "» على هذا الجهاز.", false); }
  }
  function loadProject(name) {
    var map = readProjects();
    if (!map[name]) return;
    applySnapshot(map[name]); renderUnits();
    if (parts.length) { renderParts(); $("results").hidden = false; packAndRender(); }
    else { $("results").hidden = true; }
    showMessage("اتفتح المشروع «" + name + "».", false);
  }
  function init() {
    units = [newUnit("base")]; units[0].name = "وحدة مطبخ سفلية"; renderUnits(); restore(); if (!units.length) { units = [newUnit("base")]; units[0].name = "وحدة مطبخ سفلية"; } renderUnits(); refreshProjectList();
    var openName = "";
    try { openName = new URLSearchParams(location.search).get("open") || ""; } catch (e) {}
    if (openName && readProjects()[openName]) { loadProject(openName); showMessage("اتنقلت قطع التصميم من المحرر — راجعها واضغط «احسب» لو مش اتحسبت لوحدها.", false); }
    $("addUnit").onclick = function () { addUnit("base"); };
    $("importDesigner").onclick = importDesigner;
    $("generate").onclick = generate;
    $("repack").onclick = packAndRender;
    $("addPart").onclick = function () { addPart(); $("results").hidden = false; renderParts(); packAndRender(); };
    $("csv").onclick = csvDownload; $("csvImport").onclick = csvImport; $("excel").onclick = excelDownload; $("print").onclick = function () { window.print(); };
    $("labels").onclick = printLabels;
    var pieceDlg = $("pieceDlg");
    if (pieceDlg) {
      $("pieceClose").onclick = function () { if (pieceDlg.close) pieceDlg.close(); else pieceDlg.removeAttribute("open"); };
      pieceDlg.addEventListener("click", function (e) { if (e.target === pieceDlg && pieceDlg.close) pieceDlg.close(); });
    }
    $("reset").onclick = function () {
      localStorage.removeItem(STORE); units = [newUnit("base")]; units[0].name = "وحدة مطبخ سفلية"; parts = [];
      setSettings({ stockLength: 2440, stockWidth: 1220, bodyThickness: 18, backThickness: 3, kerf: 3, edgeThickness: 1, doorGap: 3, edgeWastePct: 10, allowRotate: true });
      PRICE_IDS.forEach(function (id) { $(id).value = ""; });
      setProjectInfo({}); $("saveLocal").checked = false; renderUnits(); $("results").hidden = true; clearMessage();
    };
    $("clearSaved").onclick = function () { localStorage.removeItem(STORE); $("saveLocal").checked = false; showMessage("تم مسح المسودة المحفوظة من هذا الجهاز.", false); };
    $("saveLocal").onchange = function () { if (!this.checked) localStorage.removeItem(STORE); else persist(); };
    $("saveProject").onclick = saveProject;
    $("loadProject").onclick = function () { var n = $("projectList").value; if (n) loadProject(n); };
    $("deleteProject").onclick = function () {
      var n = $("projectList").value; if (!n) return;
      var map = readProjects(); delete map[n];
      if (writeProjects(map)) { refreshProjectList(); showMessage("اتحذف المشروع «" + n + "» من هذا الجهاز.", false); }
    };
    ["projectName", "customerName", "customerPhone"].forEach(function (id) { $(id).addEventListener("change", function () { updateWhatsApp(); persist(); }); });
    SETTING_IDS.concat(["allowRotate", "grainLock"]).forEach(function (id) {
      $(id).addEventListener("change", function () { if (parts.length) packAndRender(); persist(); });
    });
    $("whatsapp").addEventListener("click", updateWhatsApp);
  }
  init();
})();
