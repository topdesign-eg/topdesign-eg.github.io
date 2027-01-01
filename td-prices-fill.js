/* توب ديزاين — يضمن إن كل كارت ياخد سعره الخاص من prices.js
   الكروت بتترسم بعد prices.js (كروت التصميمات وكروت جاليري الأقسام)، فسطر السعر بيبقى
   سعر القسم أو فاضي. الملف ده بيملاه بسعر الكارت، وبيعيد المحاولة لو الصفحة أعادت الرسم.
   أي سعر متعدل من اللوحة (TD_PRICE_OV) بيغلب الملف ومش بنلمسه. */
(function () {
  'use strict';
  var busy = false;
  /* سعر المتر المعتمد من محمد: المطبخ 7500 والدريسنج 6800 لكل كارت في القسمين.
     الرقم بيظهر بنفس ستايل السعر (رقم برتقالي + جنيه أصغر) واللافتة بتبقى «سعر المتر». */
  var METER = { KT: 7500, DR: 6800 };
  /* كروت PS (صور بنترست) اللي بتظهر جوه جاليري المطابخ والدريسنج بتاخد نفس سعر القسم
     بدل أرقامها القديمة من prices.js — محمد: متسيبش رقم مخترع في قسم سعره بالمتر. */
  var PAGE_METER = (function () {
    var p = String(location.pathname.split('/').pop() || '').toLowerCase();
    if (/^kitchens/.test(p)) return 7500;
    if (/^dressing/.test(p)) return 6800;
    return null;
  })();
  function meterVal(k) {
    var pre = String(k || '').split('-')[0].toUpperCase();
    if (METER[pre]) return METER[pre];
    if (PAGE_METER && pre === 'PS') return PAGE_METER;
    return null;
  }
  function num(s) {
    var m = String(s || '').replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .match(/[0-9][0-9,]*/);
    return m ? parseInt(m[0].replace(/,/g, ''), 10) : null;
  }
  /* توحيد شكل الأرقام: بعض الكروت (زي كروت الركنات) سعرها مش جاي من TD_CARD_PRICES
     فالسطر اللي فوق مش بيلمسها. الدالة دي بتعيد كتابة نفس الرقم بفاصلة آلاف من غير
     ما تغيّر قيمته: «42000 جنيه» تبقى «42,000 جنيه». */
  function fmtOnly() {
    try {
      var els = document.querySelectorAll('.pprice b');
      for (var i = 0; i < els.length; i++) {
        var b = els[i];
        var txt = String(b.textContent || '').replace(/\s+/g, ' ').trim();
        var m = txt.match(/^([0-9]{4,}) جنيه$/);
        if (!m) continue;
        var n = parseInt(m[1], 10);
        if (!isFinite(n)) continue;
        var f = n.toLocaleString('en-US');
        if (f === m[1]) continue;
        b.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + f + '</span> <span class="pc">جنيه</span>';
        b.setAttribute('data-cp', f);
      }
    } catch (e) {}
  }
  function fill() {
    try {
      var M = window.TD_CARD_PRICES || {}, O = window.TD_PRICE_OV || {};
      var els = document.querySelectorAll('[data-code]');
      for (var i = 0; i < els.length; i++) {
        var k = String(els[i].getAttribute('data-code') || '').toUpperCase();
        if (!k) continue;
        var mv = meterVal(k);
        if (mv) {
          var pm = els[i].querySelector('.pprice');
          if (!pm) {
            pm = document.createElement('div');
            pm.className = 'pprice';
            pm.innerHTML = '<span class="pl">سعر المتر</span><b></b>';
            var anchor = els[i].querySelector('.ord, .kbtn, a.btn, .cart');
            if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(pm, anchor);
            else els[i].appendChild(pm);
          }
          pm.style.display = '';
          pm.style.visibility = '';
          var bm = pm.querySelector('b');
          if (bm) {
            var txtm = Number(mv).toLocaleString('en-US');
            var shown = String(bm.textContent || '').replace(/\s+/g, ' ').trim();
            if (shown !== (txtm + ' جنيه')) {
              bm.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + txtm + '</span> <span class="pc">جنيه</span>';
            }
            bm.setAttribute('data-cp', txtm);
            bm.className = String(bm.className).replace(/\bmut\b/g, '').trim();
          }
          var labm = pm.querySelector('.pl');
          if (labm && labm.textContent.trim() !== 'سعر المتر') labm.textContent = 'سعر المتر';
          pm.setAttribute('data-card-price', '1');
          continue;
        }
        var NP = window.TD_NO_PRICE || [];
        var pz = els[i].querySelector('.pprice');
        /* الصور غير المنتج: قبل كده كان سطر السعر بيتخفي خالص، فالكارت بيبقى أقصر من
           اللي جنبه والأزرار بتطلع لفوق ويسيب فراغ تحتها. دلوقتي بنسيب السطر ونكتب فيه
           نص الموقع نفسه في سطر محجوز، وبعدين النص ده نفسه بيتخفي بvisibility. */
        if (NP.indexOf(k) > -1 && O[k] == null) {
          if (pz) {
            if (pz.style.display === 'none') pz.style.display = '';
            var bz = pz.querySelector('b');
            if (bz && bz.textContent.replace(/\s+/g, ' ').trim() !== 'بيتحدد حسب المقاس') {
              bz.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">بيتحدد حسب المقاس</span>';
              if (String(bz.className).indexOf('mut') < 0) bz.className = (bz.className ? bz.className + ' ' : '') + 'mut';
              bz.removeAttribute('data-cp');
              var lz = pz.querySelector('.pl');
              if (lz && lz.textContent.trim() !== 'يبدأ من') lz.textContent = 'يبدأ من';
              pz.setAttribute('data-card-price', '1');
            }
            /* محمد: النص ما يبانش خالص، بس المساحة تفضل محجوزة عشان الكارت يبقى
               بنفس طول اللي جنبه والأزرار تفضل في نفس الصف. */
            if (pz.style.visibility !== 'hidden') pz.style.visibility = 'hidden';
          }
          continue;
        }
        if (pz && pz.style.display === 'none') pz.style.display = '';
        if (pz && pz.style.visibility === 'hidden') pz.style.visibility = '';
        var v = M[k];
        if (v == null || v === '') continue;
        if (O[k] != null) continue;
        var p = els[i].querySelector('.pprice');
        if (!p) continue;
        var b = p.querySelector('b');
        if (!b) continue;
        var txt = Number(v).toLocaleString('en-US');
        /* الشكل بس: لو الرقم مظبوط بس مكتوب من غير فاصلة آلاف («42000»)، نعيد كتابته
           بالشكل الموحّد («42,000») من غير أي تغيير في القيمة. */
        var shownTxt = String(b.textContent || '').replace(/\s+/g, ' ').trim();
        if (shownTxt === txt + ' جنيه') continue;
        b.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + txt + '</span> <span class="pc">جنيه</span>';
        b.setAttribute('data-cp', txt);
        b.className = String(b.className).replace(/\bmut\b/g, '').trim();
        p.setAttribute('data-card-price', '1');
        var lab = p.querySelector('.pl');
        if (lab && lab.textContent.trim() !== 'يبدأ من') lab.textContent = 'يبدأ من';
      }
      fmtOnly();
    } catch (e) {}
  }
  /* كسر تكرار السعر بين كروت متجاورة: لو كارت جانبه نفس السعر، نحرّكه ١٠٠ جنيه
     لفوق أو لتحت (جوه نطاق أسعار القسم الظاهرة) — من غير ما نغيّر أي كارت تاني. */
  function deAdjacent() {
    try {
      var gal = document.getElementById('gal');
      if (!gal) return;
      var M0 = window.TD_CARD_PRICES || {};
      var cards = [].slice.call(gal.querySelectorAll('.kcard')).filter(function (c) {
        var k = String(c.getAttribute('data-code') || '').toUpperCase();
        if (meterVal(k)) return false;
        if (M0[k] != null) return false;
        return true;
      });
      var seq = cards.map(function (c) {
        var host = (c.parentElement && c.parentElement.classList.contains('pincard')) ? c.parentElement : c;
        var p = host.querySelector('.pprice');
        return { host: host, p: p, v: p ? num(p.textContent) : null };
      });
      var vals = seq.map(function (x) { return x.v; }).filter(function (v) { return v; });
      if (!vals.length) return;
      var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
      for (var i = 1; i < seq.length; i++) {
        var cur = seq[i];
        if (!cur.v || !seq[i - 1].v) continue;
        if (cur.v !== seq[i - 1].v) continue;
        var up = cur.v + 100, dn = cur.v - 100;
        var nxt = seq[i + 1] ? seq[i + 1].v : null;
        var pick = (up <= hi && up !== nxt) ? up : ((dn >= lo && dn !== nxt) ? dn : null);
        if (pick == null) continue;
        var b = cur.p.querySelector('b');
        if (!b) continue;
        var txt = pick.toLocaleString('en-US');
        b.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + txt + '</span> <span class="pc">جنيه</span>';
        b.setAttribute('data-cp', txt);
        cur.p.setAttribute('data-card-price', '1');
        cur.v = pick;
      }
    } catch (e) {}
  }
  function kick() { if (busy) return; busy = true; setTimeout(function () { busy = false; fill(); deAdjacent(); }, 150); }
  fill();
  document.addEventListener('DOMContentLoaded', fill);
  window.addEventListener('load', function () { fill(); deAdjacent(); setTimeout(function(){fill();deAdjacent();}, 600); setTimeout(function(){fill();deAdjacent();}, 1800); setTimeout(function(){fill();deAdjacent();}, 4500); });
  var t = 0, iv = setInterval(function () { fill(); deAdjacent(); if (++t > 40) clearInterval(iv); }, 700);
  try { new MutationObserver(kick).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
