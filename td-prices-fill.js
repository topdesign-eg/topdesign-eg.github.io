/* توب ديزاين — يضمن إن سطر سعر كارت التصميم (pincard) ياخد سعره من prices.js
   الكروت دي بتترسم بعد prices.js، فسطر السعر بيبقى فاضي؛ الملف ده بيملاه وبيعيد المحاولة
   لو الصفحة أعادت رسم الكروت. أي سعر متعدل من اللوحة (TD_PRICE_OV) بيغلب الملف ومش بنلمسه. */
(function () {
  'use strict';
  var busy = false;
  function fill() {
    try {
      var M = window.TD_CARD_PRICES || {}, O = window.TD_PRICE_OV || {};
      var cards = document.querySelectorAll('.pincard[data-code]');
      for (var i = 0; i < cards.length; i++) {
        var k = String(cards[i].getAttribute('data-code') || '').toUpperCase();
        var v = M[k];
        if (v == null || v === '') continue;
        if (O[k] != null) continue;
        var p = cards[i].querySelector('.pprice');
        if (!p) continue;
        if (/[0-9]/.test(p.innerText || '')) continue;
        var b = p.querySelector('b');
        if (!b) continue;
        var txt = Number(v).toLocaleString('en-US');
        if (b.getAttribute('data-cp') === txt) continue;
        b.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + txt + '</span> <span class="pc">جنيه</span>';
        b.setAttribute('data-cp', txt);
        b.className = String(b.className).replace(/\bmut\b/g, '').trim();
        p.setAttribute('data-card-price', '1');
      }
    } catch (e) {}
  }
  function kick() { if (busy) return; busy = true; setTimeout(function () { busy = false; fill(); }, 120); }
  fill();
  document.addEventListener('DOMContentLoaded', fill);
  window.addEventListener('load', function () { fill(); setTimeout(fill, 400); setTimeout(fill, 1200); });
  var t = 0, iv = setInterval(function () { fill(); if (++t > 25) clearInterval(iv); }, 700);
  try { new MutationObserver(kick).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
