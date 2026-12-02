(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var STORE = "td_cutlist_v1";
  var PRODUCT = { kitchen: "مطبخ", wardrobe: "دولاب", dressing: "دريسنج روم", tv: "وحدة تلفزيون" };
  var SHAPES = {
    kitchen: { I: "مستقيم I", L: "زاوية L", U: "حرف U" },
    wardrobe: { hinged: "مفصلي", sliding: "جرار" },
    dressing: { I: "حائط واحد I", L: "حائطين L", U: "ثلاثة حوائط U" },
    tv: { wall: "حائطية", low: "سفلية" }
  };
  var DEFAULTS = {
    kitchen: { shape: "I", width: 600, height: 720, depth: 560, shelves: 1, dividers: 0, doors: 2, drawers: 0, back: true },
    wardrobe: { shape: "hinged", width: 800, height: 2100, depth: 600, shelves: 3, dividers: 1, doors: 2, drawers: 2, back: true },
    dressing: { shape: "I", width: 800, height: 2400, depth: 580, shelves: 3, dividers: 1, doors: 0, drawers: 2, back: false },
    tv: { shape: "low", width: 1200, height: 450, depth: 420, shelves: 1, dividers: 1, doors: 0, drawers: 2, back: true }
  };
  var units = [], parts = [], nextId = 1, lastResult = null, hardware = { hingePairs: 0, slideSets: 0 };

  function num(value) { var v = Number(value); return Number.isFinite(v) ? v : 0; }
  function intIn(value, min, max) { return Math.max(min, Math.min(max, Math.floor(num(value)))); }
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function newUnit(product) {
    product = PRODUCT[product] ? product : "kitchen";
    var d = DEFAULTS[product];
    return { id: nextId++, product: product, name: PRODUCT[product] + " جديدة", shape: d.shape,
      width: d.width, height: d.height, depth: d.depth, shelves: d.shelves,
      dividers: d.dividers, doors: d.doors, drawers: d.drawers, back: d.back };
  }
  function settings() {
    return {
      stockLength: num($("stockLength").value), stockWidth: num($("stockWidth").value),
      bodyThickness: num($("bodyThickness").value), backThickness: num($("backThickness").value),
      kerf: num($("kerf").value), edgeThickness: num($("edgeThickness").value),
      sheetPrice: $("sheetPrice").value === "" ? null : num($("sheetPrice").value),
      backSheetPrice: $("backSheetPrice").value === "" ? null : num($("backSheetPrice").value),
      edgePrice: $("edgePrice").value === "" ? null : num($("edgePrice").value),
      hingePrice: $("hingePrice").value === "" ? null : num($("hingePrice").value),
      slidePrice: $("slidePrice").value === "" ? null : num($("slidePrice").value),
      allowRotate: $("allowRotate").checked, grainLock: $("grainLock").checked
    };
  }
  function setSettings(s) {
    if (!s) return;
    ["stockLength", "stockWidth", "bodyThickness", "backThickness", "kerf", "edgeThickness", "sheetPrice", "backSheetPrice", "edgePrice", "hingePrice", "slidePrice"].forEach(function (k) {
      if (s[k] !== undefined && s[k] !== null) $(k).value = s[k];
    });
    $("allowRotate").checked = s.allowRotate !== false;
    $("grainLock").checked = !!s.grainLock;
  }
  function persist() {
    if (!$("saveLocal").checked) return;
    try { localStorage.setItem(STORE, JSON.stringify({ units: units, parts: parts, settings: settings(), nextId: nextId })); }
    catch (e) { showMessage("تعذر حفظ المسودة على هذا الجهاز.", true); }
  }
  function restore() {
    try {
      var data = JSON.parse(localStorage.getItem(STORE) || "null");
      if (!data) return false;
      if (Array.isArray(data.units) && data.units.length) units = data.units;
      if (Array.isArray(data.parts)) parts = data.parts;
      nextId = Math.max(nextId, num(data.nextId) || 1);
      setSettings(data.settings);
      $("saveLocal").checked = true;
      return true;
    } catch (e) { return false; }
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
  function unitField(unit, key, label, min, max) {
    return '<label>' + label + '<input type="number" min="' + min + '" max="' + max + '" step="1" data-unit="' + unit.id + '" data-key="' + key + '" value="' + escapeHtml(unit[key]) + '"></label>';
  }
  function renderUnits() {
    $("units").innerHTML = units.map(function (unit, index) {
      var productOptions = Object.keys(PRODUCT).map(function (key) {
        return '<option value="' + key + '" ' + (unit.product === key ? "selected" : "") + '>' + PRODUCT[key] + "</option>";
      }).join("");
      return '<article class="unit-card" data-unit-card="' + unit.id + '">' +
        '<div class="unit-head"><h3>وحدة ' + (index + 1) + ': ' + escapeHtml(unit.name || PRODUCT[unit.product]) + '</h3>' +
        '<button type="button" class="remove-unit" data-remove-unit="' + unit.id + '">حذف الوحدة</button></div>' +
        '<div class="unit-fields"><label>النوع<select data-unit="' + unit.id + '" data-key="product">' + productOptions + '</select></label>' +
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
        unit[key] = element.type === "checkbox" ? element.checked : ((key === "product" || key === "shape") ? element.value : num(element.value));
        if (key === "product") {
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
    parts.push(Object.assign({ id: nextId++, name: "قطعة جديدة", length: 400, width: 300, qty: 1, thickness: s.bodyThickness, edge: "front" }, data || {}));
    renderParts();
  }
  function generateParts() {
    var s = settings(), output = [];
    hardware = { hingePairs: 0, slideSets: 0 };
    function push(name, length, width, qty, thickness, edge) {
      if (length > 0 && width > 0 && qty > 0) output.push({ id: nextId++, name: name, length: Math.round(length), width: Math.round(width), qty: intIn(qty, 1, 999), thickness: thickness, edge: edge || "none" });
    }
    units.forEach(function (unit) {
      var W = num(unit.width), H = num(unit.height), D = num(unit.depth), T = s.bodyThickness, BT = s.backThickness;
      if (W <= 2 * T || H <= 2 * T || D <= 0) return;
      var dividers = intIn(unit.dividers, 0, 20), bays = dividers + 1;
      var bayWidth = (W - 2 * T - dividers * T) / bays;
      var label = (unit.name || PRODUCT[unit.product]) + " ";
      push(label + "جنب يمين", H, D, 1, T, "front");
      push(label + "جنب شمال", H, D, 1, T, "front");
      push(label + "قاعدة", W - 2 * T, D, 1, T, "front");
      push(label + "سقف", W - 2 * T, D, 1, T, "front");
      if (dividers) push(label + "قاطع رأسي", H - 2 * T, D, dividers, T, "front");
      var shelvesPerBay = intIn(unit.shelves, 0, 30);
      if (shelvesPerBay) for (var bay = 0; bay < bays; bay++) {
        push(label + "رف خانة " + (bay + 1), bayWidth - 2, D - (unit.back ? BT : 0), shelvesPerBay, T, "front");
      }
      if (unit.back) push(label + "ظهر", W - 2 * T, H - 2 * T, 1, BT, "none");
      var doors = intIn(unit.doors, 0, 40), gap = 3;
      if (doors) {
        var doorWidth = (W - (doors + 1) * gap) / doors;
        push(label + "ضلفة", H - 2 * gap, doorWidth, doors, T, "front");
        hardware.hingePairs += doors * (H <= 900 ? 1 : 2);
      }
      var drawers = intIn(unit.drawers, 0, 30);
      if (drawers) {
        var drawerWidth = Math.max(80, W - 2 * T - 50), drawerDepth = Math.max(80, D - 50);
        var drawerHeight = Math.max(90, (H - 2 * T) / drawers - 15);
        push(label + "جنب درج", drawerDepth, drawerHeight, 2 * drawers, T, "front");
        push(label + "أمام/خلف صندوق درج", drawerWidth - 2 * T, drawerHeight, 2 * drawers, T, "front");
        push(label + "واجهة درج", drawerWidth, drawerHeight, drawers, T, "all");
        push(label + "قاعدة درج", drawerWidth - 2 * T, drawerDepth - 2 * T, drawers, BT, "none");
        hardware.slideSets += drawers;
      }
    });
    parts = output;
  }
  function validateUnits() {
    var fields = [
      { key: "width", label: "العرض", min: 100, max: 6000 },
      { key: "height", label: "الارتفاع", min: 100, max: 4000 },
      { key: "depth", label: "العمق", min: 50, max: 2000 },
      { key: "dividers", label: "القواطع الرأسية", min: 0, max: 20 },
      { key: "shelves", label: "الأرفف بكل خانة", min: 0, max: 30 },
      { key: "doors", label: "الضلف", min: 0, max: 40 },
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
    var lengths = { none: 0, front: part.length, "two-long": 2 * part.length, all: 2 * (part.length + part.width) };
    return (lengths[part.edge] || 0) * part.qty / 1000;
  }
  function renderParts() {
    var edgeChoices = [["none", "بدون"], ["front", "حافة أمامية واحدة"], ["two-long", "الضلعان الطويلان"], ["all", "الأربع جهات"]];
    $("parts").innerHTML = parts.map(function (part) {
      return '<tr data-part="' + part.id + '"><td><input class="part-name" data-pkey="name" value="' + escapeHtml(part.name) + '" aria-label="اسم القطعة"></td>' +
        '<td><input type="number" min="1" data-pkey="length" value="' + escapeHtml(part.length) + '" aria-label="الطول"></td>' +
        '<td><input type="number" min="1" data-pkey="width" value="' + escapeHtml(part.width) + '" aria-label="العرض"></td>' +
        '<td><input type="number" min="1" max="999" data-pkey="qty" value="' + escapeHtml(part.qty) + '" aria-label="الكمية"></td>' +
        '<td><input type="number" min="1" data-pkey="thickness" value="' + escapeHtml(part.thickness) + '" aria-label="السُمك"></td>' +
        '<td><select data-pkey="edge">' + edgeChoices.map(function (choice) { return '<option value="' + choice[0] + '" ' + (part.edge === choice[0] ? "selected" : "") + '>' + choice[1] + "</option>"; }).join("") + '</select></td>' +
        '<td><button class="remove-part" type="button" data-del-part="' + part.id + '" aria-label="حذف القطعة">×</button></td></tr>';
    }).join("");
    $("parts").querySelectorAll("[data-pkey]").forEach(function (element) {
      element.addEventListener("change", function () {
        var row = element.closest("tr"), part = parts.find(function (p) { return p.id == row.dataset.part; });
        if (!part) return;
        var key = element.dataset.pkey; part[key] = (key === "name" || key === "edge") ? element.value : num(element.value);
        persist(); packAndRender();
      });
    });
    $("parts").querySelectorAll("[data-del-part]").forEach(function (button) {
      button.onclick = function () { parts = parts.filter(function (p) { return p.id != button.dataset.delPart; }); renderParts(); persist(); packAndRender(); };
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
  function drawSheet(sheet, s) {
    var scale = Math.min(900 / s.stockWidth, 540 / s.stockLength);
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(s.stockWidth * scale)); canvas.height = Math.max(1, Math.round(s.stockLength * scale));
    canvas.className = "sheet-canvas"; canvas.setAttribute("aria-label", "مخطط توزيع قطع اللوح");
    var ctx = canvas.getContext("2d"); ctx.fillStyle = "#eee4d1"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#826b49"; ctx.lineWidth = 2; ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
    sheet.placed.forEach(function (piece) {
      var x = piece.x * scale, y = piece.y * scale, w = piece.w * scale, h = piece.h * scale;
      ctx.fillStyle = colorFor(piece.item.name); ctx.fillRect(x, y, w, h); ctx.strokeStyle = "#604a2c"; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
      if (w > 54 && h > 26) {
        var label = piece.item.name.length > 22 ? piece.item.name.slice(0, 20) + "…" : piece.item.name;
        ctx.fillStyle = "#241b13"; ctx.font = "bold 11px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(label, x + w / 2, y + h / 2); ctx.font = "10px Cairo, sans-serif";
        ctx.fillText(Math.round(piece.item.length) + "×" + Math.round(piece.item.width), x + w / 2, y + h / 2 + 13);
      }
    });
    return canvas;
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
        for (var i = 0; i < intIn(part.qty, 1, 999); i++) expanded.push({ name: part.name + (part.qty > 1 ? " " + (i + 1) : ""), length: num(part.length), width: num(part.width), thickness: num(thickness), edge: part.edge });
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
    var edgeLength = parts.reduce(function (sum, part) { return sum + edgeMeters(part); }, 0);
    var bodySheets = results.filter(function (r) { return r.thickness === s.bodyThickness; }).reduce(function (sum, r) { return sum + r.sheets.length; }, 0);
    var backSheets = s.backThickness === s.bodyThickness ? 0 : results.filter(function (r) { return r.thickness === s.backThickness; }).reduce(function (sum, r) { return sum + r.sheets.length; }, 0);
    var unknownThicknessSheets = totalSheets - bodySheets - backSheets, cost = null;
    var boardPriced = unknownThicknessSheets === 0 && s.sheetPrice !== null && (backSheets === 0 || s.backSheetPrice !== null);
    var hardwarePriced = (!hardware.hingePairs || s.hingePrice !== null) && (!hardware.slideSets || s.slidePrice !== null);
    if (boardPriced && (!edgeLength || s.edgePrice !== null) && hardwarePriced) {
      cost = bodySheets * s.sheetPrice + backSheets * (s.backSheetPrice || 0) + edgeLength * (s.edgePrice || 0) + hardware.hingePairs * (s.hingePrice || 0) + hardware.slideSets * (s.slidePrice || 0);
    }
    $("summary").innerHTML = metric("أنواع قطع بالقائمة", parts.length) +
      metric("إجمالي القطع", parts.reduce(function (sum, part) { return sum + intIn(part.qty, 0, 999); }, 0)) +
      metric("قطع لا تلائم الألواح", unplaced.length) +
      metric("ألواح مطلوبة", totalSheets) + metric("استغلال الألواح", utilization.toFixed(1) + "٪") +
      metric("شريط الحافة", edgeLength.toFixed(2) + " م") +
      metric("مفصلات / أزواج", hardware.hingePairs) + metric("أطقم سحّاب الأدراج", hardware.slideSets) +
      metric("تكلفة تقريبية", unplaced.length ? "غير مكتملة — راجع القطع" : (cost === null ? (unknownThicknessSheets ? "أدخل سعر كل سُمك" : "أدخل الأسعار") : cost.toLocaleString("ar-EG", { maximumFractionDigits: 2 }) + " ج.م"));
    var markup = "", globalIndex = 0;
    results.forEach(function (result) {
      result.sheets.forEach(function (sheet) {
        globalIndex++;
        markup += '<article class="sheet-card"><div class="sheet-head"><b>لوح ' + globalIndex + ' · سُمك ' + result.thickness + ' مم</b><span>استغلال ' + (sheet.util * 100).toFixed(1) + '٪</span></div>' +
          '<div class="sheet-canvas-wrap"></div><p class="sheet-foot">الأبعاد: ' + s.stockLength + ' × ' + s.stockWidth + ' مم · القطع: ' + sheet.placed.length + ' · المساحة الفارغة غير المعبأة بلون اللوح.</p></article>';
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
  function csvDownload() {
    if (!parts.length) return;
    var rows = [["اسم القطعة", "الطول مم", "العرض مم", "الكمية", "السُمك مم", "الحواف", "إجمالي الحافة م"]];
    parts.forEach(function (part) { rows.push([part.name, part.length, part.width, part.qty, part.thickness, part.edge, edgeMeters(part).toFixed(3)]); });
    var csv = "\ufeff" + rows.map(function (row) { return row.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
    var link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); link.download = "top-design-cutlist.csv"; link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }
  function updateWhatsApp() {
    var s = settings();
    var text = "قائمة قص تقديرية من توب ديزاين\n" + units.map(function (unit) {
      return "- " + unit.name + ": " + unit.width + "×" + unit.height + "×" + unit.depth + " مم";
    }).join("\n") + "\nعدد القطع: " + parts.reduce(function (sum, part) { return sum + intIn(part.qty, 0, 999); }, 0) +
      "\nإعداد اللوح: " + s.stockLength + "×" + s.stockWidth + " مم\nملحوظة: يلزم اعتماد فني قبل القص.";
    $("whatsapp").href = "https://wa.me/201017265996?text=" + encodeURIComponent(text);
  }
  function importDesigner() {
    var hint = $("designerHint");
    try {
      var saved = JSON.parse(localStorage.getItem("td3d") || "null");
      if (!saved || !saved.S) { hint.hidden = false; hint.textContent = "مش لاقي تصميم محفوظ من استوديو 3D على نفس الجهاز. افتح المصمم واحفظ اختيارك، وبعدها ارجع هنا."; return; }
      var state = saved.S, product = PRODUCT[state.product] ? state.product : "kitchen", unit = newUnit(product), dims = state.dims || {};
      unit.name = PRODUCT[product] + " من المصمم"; unit.shape = state.shape || unit.shape;
      if (product === "wardrobe") {
        unit.width = Math.round(num(dims.w) * 10) || unit.width; unit.height = Math.round(num(dims.h) * 10) || unit.height; unit.depth = Math.round(num(dims.d) * 10) || unit.depth;
      } else if (product === "tv") {
        unit.width = Math.round(num(dims.w) * 10) || unit.width; unit.height = Math.round(num(dims.h) * 10) || unit.height;
      } else if (product === "dressing") unit.depth = Math.round(num(dims.d) * 10) || unit.depth;
      units.push(unit); renderUnits(); persist(); hint.hidden = false;
      var msg = product === "kitchen" ? "المصمم يسجل أطوال الحوائط، مش عرض كل خزانة؛ أضف وحدات الخزائن لكل حائط وعدّل المقاسات يدويًا. استخدمت قيم الخزانة الافتراضية ولم أعتبر طول الحائط عرضًا لوحدة." :
        product === "dressing" ? "المصمم يسجل أطوال الحوائط؛ استوردت العمق فقط، أما عرض وارتفاع الوحدات فافتراضيان. أضف وحدات لكل حائط وراجع المقاسات يدويًا." :
        "ملأت مقاسات الوحدة المتاحة كقيم أولية. راجعها وتقسيمات الداخل قبل الحساب.";
      hint.textContent = "اتسحب تصميم " + PRODUCT[product] + " (" + (SHAPES[product][unit.shape] || unit.shape) + ") — " + msg;
      hint.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (e) { hint.hidden = false; hint.textContent = "تعذر قراءة التصميم المحفوظ. افتح استوديو التصميم على نفس المتصفح ثم أعد المحاولة."; }
  }
  function init() {
    units = [newUnit("kitchen")]; units[0].name = "وحدة مطبخ سفلية"; renderUnits(); restore(); if (!units.length) units = [newUnit("kitchen")]; renderUnits();
    $("addUnit").onclick = function () { addUnit("kitchen"); };
    $("importDesigner").onclick = importDesigner;
    $("generate").onclick = generate;
    $("repack").onclick = packAndRender;
    $("addPart").onclick = function () { addPart(); $("results").hidden = false; renderParts(); packAndRender(); };
    $("csv").onclick = csvDownload; $("print").onclick = function () { window.print(); };
    $("reset").onclick = function () {
      localStorage.removeItem(STORE); units = [newUnit("kitchen")]; units[0].name = "وحدة مطبخ سفلية"; parts = [];
      setSettings({ stockLength: 2440, stockWidth: 1220, bodyThickness: 18, backThickness: 3, kerf: 3, edgeThickness: 1, allowRotate: true });
      ["sheetPrice", "backSheetPrice", "edgePrice", "hingePrice", "slidePrice"].forEach(function (id) { $(id).value = ""; });
      $("saveLocal").checked = false; renderUnits(); $("results").hidden = true; clearMessage();
    };
    $("clearSaved").onclick = function () { localStorage.removeItem(STORE); $("saveLocal").checked = false; showMessage("تم مسح المسودة المحفوظة من هذا الجهاز.", false); };
    $("saveLocal").onchange = function () { if (!this.checked) localStorage.removeItem(STORE); else persist(); };
    ["stockLength", "stockWidth", "bodyThickness", "backThickness", "kerf", "edgeThickness", "sheetPrice", "backSheetPrice", "edgePrice", "hingePrice", "slidePrice", "allowRotate", "grainLock"].forEach(function (id) {
      $(id).addEventListener("change", function () { if (parts.length) packAndRender(); persist(); });
    });
    $("whatsapp").addEventListener("click", updateWhatsApp);
  }
  init();
})();
