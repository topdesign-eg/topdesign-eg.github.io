/* توب ديزاين — سعر كل كارت لوحده
   المفتاح = كود الكارت كما هو على الكارت (data-code)، والقيمة = السعر بالجنيه كرقم.
   القواعد:
   - الكارت اللي مش موجود هنا بيعرض سعر القسم زي ما هو (محدش بيشوف كارت من غير سعر).
   - أي سعر بيتعدل من الموبايل (وضع التعديل) بيتحفظ في خدمة الأسعار وبيغلب الملف ده،
     وبعدها بننقل الأرقام هنا عشان تفضل مراجعة في مكان واحد.
   - متغيّرش رقم كارت موجود من غير أمر من محمد.
   آخر مزامنة من خدمة الأسعار: ٢٥ ديسمبر ٢٠٢٦. */
window.TD_CARD_PRICES = {
  "CN-02": 42000,
  "CN-03": 39000,
  "CN-04": 38000,
  "CN-05": 58000,
  "CN-06": 16200,
  "CN-07": 19300,
  "CN-08": 33600,
  "CN-10": 34000,
  "CN-11": 35000,
  "CN-12": 35000,
  "CN-15": 33500,
  "CN-16": 35000,
  "DESK-H1eofebq": 6200,
  "DESK-H1j2efum": 8900,
  "DESK-H3lq3dt": 6900,
  "DESK-H7ujzxb": 9200,
  "DESK-Ha635uc": 6800,
  "DESK-Hfvx0my": 12800,
  "LIVING-H1lxcecq": 19000,
  "LIVING-H7mccfy": 22000,
  "LIVING-H8bq8ng": 16800,
  "TV-01": 12300,
  "TD-174": 12300,
  "TV-02": 22000,
  "TD-175": 22000,
  "TV-03": 14700,
  "TD-176": 14700,
  "TV-06": 9200,
  "TD-179": 9200,
  "TV-07": 12600,
  "TD-180": 12600,
  "TV-11": 17800,
  "TD-351": 17800,
  "TV-H1qk2rw3": 16500,
  "TV-H974o50": 17600,
  "TV-Hwiqseb": 22900,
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
  function priceNode(c) {
    var p = c.querySelector('.pprice');
    if (p) return p;
    var n = c.nextElementSibling;
    if (n && n.classList && n.classList.contains('pprice')) return n;
    return null;
  }
  /* سطر السعر على كروت التصميمات (pincard) بس — باقي الكروت ليها سطرها من القسم */
  function ensure(c) {
    if (!c.classList || !c.classList.contains('pincard')) return;
    if (priceNode(c)) return;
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
      var p = priceNode(c);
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
