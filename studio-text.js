/* استوديو توب ديزاين — المسار بالكلام: فهم الطلب المصري وتحويله لتصميم كامل */
(function (root) {
  'use strict';

  /* ---------- حدود المقاسات (تتزامن مع DIMS في studio.js) ---------- */
  var BOUNDS = {
    kitchen: { I: { a: [150, 450] }, L: { a: [120, 450], b: [120, 450] }, U: { a: [120, 450], b: [180, 450], c: [120, 450] } },
    dressing: { I: { a: [120, 400], d: [45, 65] }, L: { a: [120, 400], b: [120, 400], d: [45, 65] }, U: { a: [120, 400], b: [120, 400], c: [120, 400], d: [45, 65] } },
    wardrobe: { I: { a: [120, 400], d: [55, 70] }, L: { a: [120, 400], b: [120, 400], d: [55, 70] } }
  };
  var DEFAULT_B = { kitchen: { L: 220, U: 280 }, dressing: { L: 240, U: 280 }, wardrobe: { L: 200 } };

  var AR_DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9', '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9' };
  var WORD_NUM = { 'نص': .5, 'نصف': .5, 'ربع': .25, 'تلات': 3, 'ثلاث': 3, 'تلاته': 3, 'ثلاثه': 3, 'اتنين': 2, 'اثنين': 2, 'تنين': 2, 'اربعه': 4, 'اربع': 4, 'خمسه': 5, 'خمس': 5, 'سته': 6, 'ست': 6, 'سبعه': 7, 'سبع': 7, 'تمانيه': 8, 'تمنيه': 8, 'تمان': 8, 'تسعه': 9, 'تسع': 9, 'عشره': 10, 'عشر': 10, 'حداشر': 11, 'اتناشر': 12, 'عشرين': 20, 'تلاتين': 30, 'تلاتون': 30, 'اربعين': 40, 'خمسين': 50 };

  function norm(s) {
    if (!s) return '';
    s = String(s);
    s = s.replace(/[٠-٩۰-۹]/g, function (d) { return AR_DIGITS[d] || d; });
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');        /* تشكيل وتطويل */
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '');
    s = s.replace(/[،؛]/g, ' ').replace(/[×xX*]/g, ' × ');
    s = s.replace(/\s+/g, ' ').trim().toLowerCase();
    return s;
  }

  /* ---------- أرقام ومقاسات ---------- */
  function toCm(num, unit) {
    if (unit === 'm') return Math.round(num * 100);
    if (unit === 'cm') return Math.round(num);
    return num >= 20 ? Math.round(num) : Math.round(num * 100); /* ٣ لوحده = ٣ متر */
  }

  function lengths(text) {
    var out = [], used = [];
    function free(a, b) { return !used.some(function (u) { return a < u[1] && b > u[0]; }); }
    function add(cm, raw, at) {
      var b = at + raw.length;
      if (!free(at, b)) return;
      used.push([at, b]); out.push({ cm: cm, raw: raw, at: at });
    }
    var re, m;
    /* رقم + وحدة (٣ متر، ٢٥٠ سم، 2.5 m، ٣ متر ونص) */
    re = /(\d+(?:[.,]\d+)?)\s*(سنتيمتر|مترو|متر|سنتي|سم|cm|م|m)(\s*(?:ونص|ونصف))?(?![\u0621-\u064A])/g;
    while ((m = re.exec(text))) {
      var v = parseFloat(String(m[1]).replace(',', '.'));
      var isM = /^(متر|مترو|م|m)$/.test(m[2]);
      var cm = isM ? Math.round(v * 100) : Math.round(v);
      if (m[3]) cm += 50;
      add(cm, m[0], m.index);
    }
    /* نص متر / ربع متر */
    re = /(نص|نصف|ربع)\s*متر/g;
    while ((m = re.exec(text))) add(Math.round(WORD_NUM[m[1]] * 100), m[0], m.index);
    /* مترين / متران */
    re = /متر(ين|ان)(?![\u0621-\u064A])/g;
    while ((m = re.exec(text))) add(200, m[0], m.index);
    /* تلات متر / اربع متر ... */
    re = /(تلات|ثلاث|تلاته|اثنين|اتنين|تنين|اربعه|اربع|خمسه|خمس|سته|ست|سبعه|سبع|تمانيه|تمان|تسعه|تسع|عشره|عشر)\s*متر/g;
    while ((m = re.exec(text))) add(Math.round((WORD_NUM[m[1]] || 0) * 100), m[0], m.index);
    /* متر ونص */
    re = /متر\s*(ونص|ونصف)/g;
    while ((m = re.exec(text))) add(150, m[0], m.index);
    out.sort(function (a, b) { return a.at - b.at; });
    return out;
  }

  /* ---------- قاموس الخيارات ---------- */
  var PROD = [
    ['kitchen', /مطبخ|مطابخ|مطبخك/],
    ['dressing', /دريسنج|دريسينج|درسينج|دريسنج روم|غرفه ملابس|غرفة ملابس/],
    ['wardrobe', /دولاب|دواليب|كلوزيت|خزانه هدوم|خزانه/],
    ['corner', /ركنه|ركنة|بنش|كنبه زاويه/]
  ];
  var COLOR = [
    ['white', /ابيض|بيضا|لابيض/],
    ['offwhite', /اوف وايت|اوفوايت|اوف/],
    ['cream', /كريمي|كريمي/],
    ['beige', /بيج|بيجى/],
    ['darkgrey', /رمادي غامق|رمادي غمق|فحمي/],
    ['grey', /رمادي|رصاصي/],
    ['walnut', /جوزي|جوز|بني غامق|بني/],
    ['oak', /خشبي فاتح|بلوط|خشبي|زان/],
    ['olive', /زيتوني|اخضر/],
    ['navy', /كحلي|ازرق/],
    ['black', /اسود|سودا/]
  ];
  var MAT = [
    ['wood', /خشب طبيعي|خشب زان|زان طبيعي|خشب اصلي/],
    ['hpl', /\bhpl\b|اتش بي ال/],
    ['acrylic', /اكليريك|اكريليك/],
    ['duco', /دوكو|لاكيه|لاکيه/],
    ['pvc', /\bpvc\b|بي في سي/],
    ['melamine', /ميلامين|ام دي اف|mdf/]
  ];

  var LBL = { a: 'الحائط الأول', b: 'الحائط التاني', c: 'الحائط التالت', d: 'العمق' };
  function clampTo(id, shape, key, val, bounds) {
    var b = bounds[id] && bounds[id][shape] && bounds[id][shape][key];
    if (!b) return { v: val, warn: null };
    if (val < b[0]) return { v: b[0], warn: 'أقل مقاس لـ ' + (LBL[key] || key) + ' هو ' + b[0] + ' سم' };
    if (val > b[1]) return { v: b[1], warn: 'أكبر مقاس لـ ' + (LBL[key] || key) + ' هو ' + b[1] + ' سم' };
    return { v: val, warn: null };
  }

  /* ---------- المحلل ---------- */
  function parse(raw, cfg) {
    cfg = cfg || (root.TDConfig || {});
    var B = cfg.DIMS ? toBounds(cfg.DIMS) : BOUNDS;
    var t = norm(raw);
    var res = { ok: false, patch: {}, missing: [], ask: null, warnings: [], notes: [], read: {} };
    if (!t) { res.ask = 'اكتب طلبك بالمصري: مثلاً «عايز دولاب ٣ متر باب سحاب خشب زان لون بني وفيه ٤ أدراج».'; return res; }

    /* 1) النوع */
    var product = null;
    for (var i = 0; i < PROD.length; i++) if (PROD[i][1].test(t)) { product = PROD[i][0]; break; }
    if (!product) {
      res.missing.push('product');
      res.ask = 'تحب نبدأ بإيه: مطبخ، دريسنج روم، دولاب، ولا ركنة؟';
      return res;
    }
    res.patch.product = product;
    res.read.product = product;

    /* 2) الشكل */
    var shape = null;
    if (/\bu\b|حرف u|شكل u|ثلاث حوائط|3 حوائط/.test(t)) shape = 'U';
    else if (/\bl\b|حرف l|شكل l|زاويه|زاوية|كورنر/.test(t)) shape = 'L';
    else if (/مستقيم|حائط واحد|خط واحد|على الحيطة/.test(t)) shape = 'I';
    var shapes = (cfg.PRODUCTS && cfg.PRODUCTS[product]) ? Object.keys(cfg.PRODUCTS[product].shapes) : Object.keys(B[product] || { I: 1 });

    /* 3) المقاسات */
    var L = lengths(t);
    if (!shape) shape = (L.length >= 2 && shapes.indexOf('L') > -1) ? 'L' : (shapes.indexOf('I') > -1 ? 'I' : shapes[0]);
    if (shapes.indexOf(shape) < 0) shape = shapes[0];
    res.patch.shape = shape;
    var bnd = (B[product] && B[product][shape]) || {};
    var dims = {};
    var depthM = t.match(/(عمق|بعمق)\s*(\d+(?:[.,]\d+)?)\s*(سم|سنتيمتر|cm)?/);
    var heightM = t.match(/(ارتفاع|طول الوحده|ارتفاع الوحده)\s*(\d+(?:[.,]\d+)?)\s*(سم|سنتيمتر|cm)?/);

    if (L.length) {
      var keys = Object.keys(bnd).filter(function (k) { return k !== 'd' && k !== 'h'; });
      if (!keys.length) keys = ['a'];
      keys.forEach(function (k, idx) {
        if (L[idx] === undefined) return;
        var c = clampTo(product, shape, k, L[idx].cm, B);
        if (c.warn) res.warnings.push(c.warn + ' — ظبطناها لـ ' + c.v + ' سم.');
        /* حدود الحائط بيتحسب في clampTo بالفعل */
        dims[k] = c.v;
      });
      if (keys.length > 1 && dims[keys[1]] === undefined) {
        var db = (DEFAULT_B[product] || {})[shape] || 220;
        dims[keys[1]] = db;
        res.notes.push('مفيش مقاس للحائط التاني — حطينا ' + db + ' سم، تقدر تغيّره من المقاسات.');
      }
    }
    if (depthM) {
      var dv = Math.round(parseFloat(String(depthM[2]).replace(',', '.')));
      if (dv < 20) dv = dv * 100;
      var dc = clampTo(product, shape, 'd', dv, B);
      if (dc.warn) res.warnings.push(dc.warn + '.');
      dims.d = dc.v;
    }
    if (heightM) dims.h = Math.round(parseFloat(String(heightM[2]).replace(',', '.')));

    if (!Object.keys(dims).length) {
      res.missing.push('dims');
      res.ask = 'المقاس كام؟ اكتب مثلاً «٣ متر» أو «٢٥٠ سم».';
      res.patch.dims = dims;
      return res;
    }
    res.patch.dims = dims;

    /* 4) الخامة */
    for (var mi = 0; mi < MAT.length; mi++) if (MAT[mi][1].test(t)) { res.patch.material = MAT[mi][0]; break; }

    /* 5) اللون (بعد شيل كلمة الخشب عشان «خشب زان» ميتحسبش لون) */
    var tcolor = t.replace(/خشب طبيعي|خشب زان|زان طبيعي|خشب اصلي/g, ' ');
    for (var ci = 0; ci < COLOR.length; ci++) if (COLOR[ci][1].test(tcolor)) { res.patch.color = COLOR[ci][0]; break; }

    /* 6) الأبواب */
    if (/بدون ابواب|من غير ابواب|مفتوح/.test(t)) res.patch.doors = 'none';
    else if (/سحاب|سحب|جرار|sliding|جرار/.test(t)) res.patch.doorType = 'sliding';
    if (/باب زجاج|ابواب زجاج|واجهه زجاج|زجاج/.test(t) && !/ارفف زجاج|زجاج جوه/.test(t)) res.patch.doors = 'glass';
    else if (/باب خشب|ابواب خشب|مقفول/.test(t)) res.patch.doors = 'wood';
    if (/مفصلي|مفصلية|hinged/.test(t)) res.patch.doorType = 'hinged';
    if (res.patch.doorType && !res.patch.doors) res.patch.doors = /زجاج/.test(t) ? 'glass' : 'wood';

    /* 7) التقسيم */
    var steps = {};
    var dm = t.match(/(\d+|تلات|ثلاث|اتنين|اثنين|تنين|اربع|اربعه|خمس|خمسه|ست|سته)\s*(درج|ادراج|درجتين)/);
    if (dm) steps.drawers = num(dm[1]);
    else if (/درج|ادراج/.test(t)) steps.drawers = 3;
    if (/ارفف|رفوف|رف\b/.test(t)) { var sm = t.match(/(\d+|اتنين|تلات|اربع|خمس)\s*(ارفف|رف)/); steps.shelves = sm ? num(sm[1]) : 3; }
    if (/علاق|علاقات|علاقه/.test(t)) { var rm = t.match(/(\d+|اتنين|تلات|اربع)\s*(علاق|علاقات)/); steps.rails = rm ? num(rm[1]) : 2; }
    if (Object.keys(steps).length) res.patch.steps = steps;

    /* 8) الإكسسوار والحوائط */
    var checks = {}, extras = {};
    if (/\bled\b|اضاءه|اضاءة|لمبات|نور/.test(t)) extras.led = true;
    if (/سوفت كلوز|soft close|هادي|بهدوء/.test(t)) extras.softclose = true;
    if (/ارفف زجاج|زجاج جوه/.test(t)) extras.glassEx = true;
    if (/مرايه|مرايا/.test(t)) checks.mirror = true;
    if (/جزيره|جزيرة/.test(t)) checks.island = true;
    if (/وحدات علويه|وحدات علوي|دولاب علوي|علوي/.test(t)) checks.uppers = true;
    if (/تلاجه|ثلاجه|فرن|وحده عاليه|وحده عاليه/.test(t)) checks.tall = true;
    if (Object.keys(checks).length) res.patch.checks = checks;
    if (Object.keys(extras).length) res.patch.extras = extras;

    /* 9) المقابض والسطح */
    if (/بدون مقبض|جورجيا|gola/.test(t)) res.patch.handles = 'gola';
    else if (/push|ضغطه|بضغطه/.test(t)) res.patch.handles = 'push';
    else if (/مقبض بار|بار معدني|بار/.test(t)) res.patch.handles = 'bar';
    else if (/زرار|مقبض زرار/.test(t)) res.patch.handles = 'knob';
    if (/جرانيت/.test(t)) res.patch.counter = 'granite';
    else if (/كوارتز/.test(t)) res.patch.counter = 'quartz';
    else if (/كوريان/.test(t)) res.patch.counter = 'corian';

    /* 10) تنبيهات منطقية */
    if (res.patch.checks && res.patch.checks.island && shape === 'I' && product === 'kitchen') {
      res.warnings.push('الجزيرة مش بتنفع مع المطبخ المستقيم — اختار شكل L أو U.');
      delete res.patch.checks.island;
    }
    if (product === 'corner') {
      res.patch.checks = res.patch.checks || {};
      res.patch.checks.armrests = true;
      if (/قماش|كتان|شامواه|جلد/.test(t)) res.notes.push('الركنة بتتنفذ بقماش — اختار لون القماش من قسم «لون القماش».');
    }

    res.ok = !res.missing.length;
    res.read = {
      product: product, shape: shape, dims: dims,
      material: res.patch.material || null, color: res.patch.color || null,
      doors: res.patch.doorType || res.patch.doors || null,
      drawers: steps.drawers || null, shelves: steps.shelves || null, rails: steps.rails || null
    };
    return res;
  }

  function num(w) { var n = parseInt(w, 10); if (!isNaN(n)) return n; return WORD_NUM[w] || 0; }

  function toBounds(DIMS) {
    var B = {};
    Object.keys(DIMS).forEach(function (p) {
      B[p] = {};
      Object.keys(DIMS[p]).forEach(function (sh) {
        B[p][sh] = {};
        DIMS[p][sh].forEach(function (d) { B[p][sh][d[0]] = [d[2], d[3]]; });
      });
    });
    return B;
  }


  /* ---------- موديلات جاهزة من تصميماتنا ---------- */
  var TEMPLATES = [
    { k: 'kitchen-l', t: 'مطبخ L أبيض لامع', s: 'جزيرة + وحدات علوية',
      p: { product: 'kitchen', shape: 'L', dims: { a: 320, b: 240 }, material: 'hpl', color: 'white', counter: 'quartz',
           checks: { uppers: true, island: true, tall: false, glass: false }, steps: { drawers: 3 },
           handles: 'gola', extras: { led: true, softclose: true, glassEx: false } } },
    { k: 'dressing-u', t: 'دريسنج U زجاج', s: '٣ حوائط + مراية',
      p: { product: 'dressing', shape: 'U', dims: { a: 300, b: 260, c: 240, d: 58 }, material: 'acrylic', color: 'cream',
           doors: 'glass', doorType: 'hinged', checks: { mirror: true, island: false }, steps: { shelves: 3, drawers: 2, rails: 2 },
           handles: 'bar', extras: { led: true, softclose: true, glassEx: true } } },
    { k: 'wardrobe-slide', t: 'دولاب سحاب جوزي', s: '٣ متر + أدراج',
      p: { product: 'wardrobe', shape: 'I', dims: { a: 300, d: 60 }, material: 'wood', color: 'walnut',
           doors: 'wood', doorType: 'sliding', checks: { mirror: false }, steps: { shelves: 3, drawers: 2, rails: 2 },
           handles: 'bar', extras: { led: true, softclose: true, glassEx: false } } },
    { k: 'corner-l', t: 'ركنة زاوية قماش', s: '٣ × ٢٫٢ متر + تخزين',
      p: { product: 'corner', shape: 'L', dims: { a: 300, b: 220, d: 85 }, color: 'grey',
           checks: { storage: true, armrests: true }, steps: { seats: 4, drawers: 2 } } },
    { k: 'kitchen-i', t: 'مطبخ مستقيم صغير', s: '٢ متر اقتصادي',
      p: { product: 'kitchen', shape: 'I', dims: { a: 200 }, material: 'melamine', color: 'beige', counter: 'granite',
           checks: { uppers: true, island: false, tall: false, glass: false }, steps: { drawers: 2 },
           handles: 'bar', extras: { led: false, softclose: true, glassEx: false } } }
  ];

  function tap(el, fn) {
    if (!el) return;
    var busy = false;
    function h(ev) {
      if (busy) return;
      busy = true; setTimeout(function () { busy = false; }, 400);
      try { if (ev && ev.cancelable && ev.type === 'pointerdown') ev.preventDefault(); } catch (e) {}
      fn(ev);
    }
    el.addEventListener('pointerdown', h, { passive: false });
    el.addEventListener('click', h);
  }
  function withApply(patch, tries) {
    if (root.TDApply) { root.TDApply(patch); return true; }
    tries = tries || 0;
    if (tries > 12) return false;
    setTimeout(function () { withApply(patch, tries + 1); }, 250);
    return true;
  }
  function initUI() {
    var go = document.getElementById('tdGo');
    if (!go) { setTimeout(initUI, 300); return; }
    var ta = document.getElementById('tdText');
    var ask = document.getElementById('tdAsk');
    var warn = document.getElementById('tdWarn');
    var done = document.getElementById('tdDone');
    function show(el, msg) { if (!el) return; el.textContent = msg || ''; el.style.display = msg ? 'block' : 'none'; }

    function applyParsed(r) {
      show(ask, ''); show(warn, ''); show(done, '');
      if (r.ask) { show(ask, r.ask); return false; }
      if (r.patch && Object.keys(r.patch).length) {
        if (!withApply(r.patch, 0)) { show(ask, 'الاستوديو لسه بيحمّل — استنى ثانية وجرب تاني.'); return false; }
      }
      var msgs = (r.warnings || []).concat(r.notes || []);
      if (msgs.length) show(warn, msgs.join(' '));
      show(done, 'تم — بنينا التصميم على طلبك، وشوف الملخص تحت وأرسله لنا على واتساب.');
      var sl = document.getElementById('sumList');
      if (sl && sl.scrollIntoView) setTimeout(function () { sl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 500);
      return true;
    }

    tap(go, function () {
      var oldTxt = go.textContent;
      go.textContent = 'بيفهم طلبك…'; go.disabled = true;
      setTimeout(function () { go.textContent = oldTxt; go.disabled = false; }, 500);
      applyParsed(parse(ta.value));
    });
    ta.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); go.click(); } });
    var eg = document.getElementById('tdEg');
    if (eg) tap(eg, function () {
      var list = ['عايز دولاب ٣ متر باب سحاب خشب زان لون بني وفيه ٤ أدراج', 'مطبخ ٣ متر على شكل L أبيض', 'دريسنج ٢٥٠ سم ٦ درج'];
      var cur = ta.value.trim(), idx = list.indexOf(cur);
      ta.value = list[(idx + 1) % list.length]; ta.focus();
    });

    /* مسار النموذج الجاهز */
    var box = document.getElementById('tplBtns');
    if (box) {
      box.innerHTML = '';
      TEMPLATES.forEach(function (tpl) {
        var b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = tpl.t + '<span>' + tpl.s + '</span>';
        tap(b, function () {
          withApply(tpl.p, 0);
          show(document.getElementById('tplWarn'), '');
          var sl = document.getElementById('sumList');
          if (sl && sl.scrollIntoView) setTimeout(function () { sl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 500);
        });
        box.appendChild(b);
      });
    }
    var ws = document.getElementById('waySay'), wm = document.getElementById('wayModel');
    var sayBox = document.getElementById('sayBox'), tplBox = document.getElementById('tplBox');
    if (ws && wm) {
      tap(ws, function () { ws.classList.add('on'); wm.classList.remove('on'); sayBox.style.display = 'block'; tplBox.style.display = 'none'; });
      tap(wm, function () { wm.classList.add('on'); ws.classList.remove('on'); sayBox.style.display = 'none'; tplBox.style.display = 'block'; });
    }
    /* لو الاستوديو اتأخر في التحميل، نعيد المحاولة بدل ما نستسلم */
    if (!root.TDApply) setTimeout(initUI, 500);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initUI, 60); });
    else setTimeout(initUI, 60);
  }
  root.TDTEMPLATES = TEMPLATES;

  root.TDPARSE = parse;
  root.TDPARSE_NORM = norm;
  if (typeof module !== 'undefined' && module.exports) module.exports = { parse: parse, norm: norm };
})(typeof window !== 'undefined' ? window : globalThis);
