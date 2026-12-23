/* توب ديزاين — Meta Pixel (يُحمّل بعد أول رسم للصفحة من pixel.js) */
/* توب ديزاين — Meta Pixel
   PageView على كل صفحة، و Lead لما الزائر يضغط أي لينك واتساب. */
(function () {
  var ID = '1377965044299081';
  if (window.__tdPixel) return;
  window.__tdPixel = 1;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', ID);
  window.fbq('track', 'PageView');

  function isWa(el) {
    var a = el && el.closest ? el.closest('a[href]') : null;
    if (!a) return false;
    var h = a.getAttribute('href') || '';
    return h.indexOf('wa.me') > -1 || h.indexOf('api.whatsapp.com') > -1 || h.indexOf('whatsapp://') > -1;
  }

  document.addEventListener('click', function (e) {
    if (!isWa(e.target)) return;
    try { window.fbq('track', 'Lead'); } catch (err) {}
  }, true);
  /* ابعث أي ضغطة واتساب اتسجلت قبل ما البيكسل يجهز */
  try { var q = window.__tdLeadQ || []; for (var i = 0; i < q.length; i++) { window.fbq('track', 'Lead'); } window.__tdLeadQ = []; } catch (err) {}
})();
