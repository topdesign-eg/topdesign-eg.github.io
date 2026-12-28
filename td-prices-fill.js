/* توب ديزاين — يضمن إن كل كارت ياخد سعره الخاص من prices.js
   الكروت بتترسم بعد prices.js (كروت التصميمات وكروت جاليري الأقسام)، فسطر السعر بيبقى
   سعر القسم أو فاضي. الملف ده بيملاه بسعر الكارت، وبيعيد المحاولة لو الصفحة أعادت الرسم.
   أي سعر متعدل من اللوحة (TD_PRICE_OV) بيغلب الملف ومش بنلمسه. */
(function () {
  'use strict';
  var busy = false;
  function num(s) {
    var m = String(s || '').replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .match(/[0-9][0-9,]*/);
    return m ? parseInt(m[0].replace(/,/g, ''), 10) : null;
  }
  function fill() {
    try {
      var M = window.TD_CARD_PRICES || {}, O = window.TD_PRICE_OV || {};
      var els = document.querySelectorAll('[data-code]');
      for (var i = 0; i < els.length; i++) {
        var k = String(els[i].getAttribute('data-code') || '').toUpperCase();
        if (!k) continue;
        var v = M[k];
        if (v == null || v === '') continue;
        if (O[k] != null) continue;
        var p = els[i].querySelector('.pprice');
        if (!p) continue;
        var b = p.querySelector('b');
        if (!b) continue;
        if (num(p.textContent) === Number(v)) continue;
        var txt = Number(v).toLocaleString('en-US');
        b.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + txt + '</span> <span class="pc">جنيه</span>';
        b.setAttribute('data-cp', txt);
        b.className = String(b.className).replace(/\bmut\b/g, '').trim();
        p.setAttribute('data-card-price', '1');
        var lab = p.querySelector('.pl');
        if (lab && lab.textContent.trim() !== 'يبدأ من') lab.textContent = 'يبدأ من';
      }
    } catch (e) {}
  }
  function kick() { if (busy) return; busy = true; setTimeout(function () { busy = false; fill(); }, 120); }
  fill();
  document.addEventListener('DOMContentLoaded', fill);
  window.addEventListener('load', function () { fill(); setTimeout(fill, 500); setTimeout(fill, 1500); setTimeout(fill, 4000); });
  var t = 0, iv = setInterval(function () { fill(); if (++t > 40) clearInterval(iv); }, 700);
  try { new MutationObserver(kick).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
