/* توب ديزاين — سعر كل كارت لوحده
   المفتاح = كود الكارت كما هو على الكارت (data-code)، والقيمة = السعر بالجنيه كرقم.
   أمثلة:
     "PS-061": 84000,
     "TD-673": 125000,
   قواعد:
   - الكارت اللي مش موجود هنا بيعرض سعر القسم زي ما هو (محدش بيشوف كارت من غير سعر).
   - أي سعر بيتعدل من الموبايل (وضع التعديل) بيتحفظ في خدمة الأسعار وبيغلب الملف ده،
     وبعدها بننقل الأرقام هنا عشان تفضل مراجعة في مكان واحد.
   - متغيّرش رقم كارت موجود من غير أمر من محمد. */
window.TD_CARD_PRICES = {
};

(function () {
  'use strict';
  function map() { return window.TD_CARD_PRICES || {}; }
  function ov() { return window.TD_PRICE_OV || {}; }
  function fmt(v) {
    var n = Number(String(v).replace(/[^\d.]/g, ''));
    if (!isFinite(n) || n <= 0) return '';
    return n.toLocaleString('en-US');
  }
  function sectionNode() {
    var cands = document.querySelectorAll('#gal .kcard .pprice, #products .card .pprice, .card .pprice');
    for (var i = 0; i < cands.length; i++) {
      if (!cands[i].closest('[data-gal]')) return cands[i];
    }
    return null;
  }
  /* كل كارت لازم يبان له سعر: لو مفيش سطر سعر على الكارت، بنعمل نسخة من سطر سعر القسم */
  function ensure(c) {
    if (c.querySelector('.pprice')) return;
    var src = sectionNode();
    if (!src) return;
    var cl = src.cloneNode(true);
    cl.removeAttribute('data-card-price');
    var b = cl.querySelector('b');
    if (b) b.removeAttribute('data-cp');
    var meta = c.querySelector('.pmeta');
    if (meta && meta.parentNode === c) c.insertBefore(cl, meta);
    else c.appendChild(cl);
  }
  function apply() {
    var M = map(), O = ov(), cards = document.querySelectorAll('[data-code]'), applied = 0, withPrice = 0;
    for (var i = 0; i < cards.length; i++) { ensure(cards[i]); }
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var raw = c.getAttribute('data-code') || '';
      var k = raw.toUpperCase();
      var v = (M[k] != null ? M[k] : (M[raw] != null ? M[raw] : null));
      if (v == null || v === '') continue;
      var txt = fmt(v);
      if (!txt) continue;
      if (O[k] != null) continue; /* تعديل مباشر من الموبايل يغلب الملف */
      var p = c.querySelector('.pprice');
      if (!p) continue;
      var b = p.querySelector('b');
      if (!b) continue;
      if (b.getAttribute('data-cp') === txt) { applied++; continue; }
      b.innerHTML = '<span dir="ltr" style="unicode-bidi:isolate">' + txt + '</span> <span class="pc">جنيه</span>';
      b.setAttribute('data-cp', txt);
      b.classList.remove('mut');
      p.setAttribute('data-card-price', '1');
      applied++;
    }
    var all = document.querySelectorAll('.card[data-code], figure.kcard[data-code], .pincard[data-code]').length;
    window.__tdCardPriceStats = { cardsWithCode: all, cardsWithOwnPrice: applied };
    return applied;
  }
  window.__tdApplyCardPrices = apply;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
  [900, 1800, 3200, 6000, 10000].forEach(function (ms) { setTimeout(apply, ms); });
})();
