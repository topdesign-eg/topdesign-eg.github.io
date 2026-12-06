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
/* ---- price badges (per-image prices) ---- */
(function(){
 if(window.__pbInit)return; window.__pbInit=1;
 var PR={kitchen:'المتر من 7,500 لـ9,500 جنيه',dressing:'المتر من 6,200 لـ8,900 جنيه',bedrooms:'تبدأ من 84,000 جنيه',kids:'تبدأ من 50,000 جنيه',living:'تبدأ من 69,000 جنيه',corners:'تبدأ من 58,000 جنيه',dining:'تبدأ من 87,000 جنيه'};
 var PAGES={kitchens:'kitchen',dressing:'dressing',bedrooms:'bedrooms',kids:'kids',living:'living',corners:'corners',dining:'dining'};
 function byText(t){
  t=t||'';
  if(t.indexOf('مطبخ')>=0)return 'kitchen';
  if(t.indexOf('دريسنج')>=0)return 'dressing';
  if(t.indexOf('أطفال')>=0||t.indexOf('اطفال')>=0)return 'kids';
  if(t.indexOf('نوم')>=0)return 'bedrooms';
  if(t.indexOf('سفرة')>=0||t.indexOf('سفره')>=0)return 'dining';
  if(t.indexOf('أركان')>=0||t.indexOf('اركان')>=0||t.indexOf('انتريه')>=0)return 'corners';
  if(t.indexOf('ريسيبشن')>=0||t.indexOf('ليفينج')>=0||t.indexOf('صالون')>=0)return 'living';
  return '';
 }
 function pageKey(){
  var p=(location.pathname.split('/').pop()||'').replace('.html','');
  return PAGES[p]||'';
 }
 function add(el,key){
  if(!el||el.getAttribute('data-pb'))return;
  var txt=PR[key]; if(!txt)return;
  el.setAttribute('data-pb','1');
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  var s=document.createElement('span');
  s.className='pbadge';
  s.textContent=txt;
  el.appendChild(s);
 }
 function css(){
  if(document.getElementById('pbCss'))return;
  var st=document.createElement('style');st.id='pbCss';
  st.textContent='.pbadge{position:absolute;inset-inline-start:8px;bottom:8px;z-index:3;background:#fff;color:#221c17;border:1px solid #e2cf9f;border-radius:99px;padding:5px 11px;font-family:inherit;font-size:12px;font-weight:800;line-height:1.35;box-shadow:0 2px 10px #00000026;direction:rtl;pointer-events:none;max-width:calc(100% - 16px)}@media(max-width:520px){.pbadge{font-size:11px;padding:4px 9px;bottom:6px;inset-inline-start:6px}}';
  document.head.appendChild(st);
 }
 function run(){
  css();
  var pk=pageKey();
  var cards=document.querySelectorAll('.card');
  for(var i=0;i<cards.length;i++){
   var c=cards[i],ph=c.querySelector('.ph');if(!ph)continue;
   var cc=c.querySelector('.c');var k=pk||byText(cc?cc.textContent:'');
   add(ph,k);
  }
  var figs=document.querySelectorAll('figure.kcard');
  for(var j=0;j<figs.length;j++)add(figs[j],pk);
 }
 run();
 var n=0,t=setInterval(function(){run();if(++n>25)clearInterval(t);},600);
 document.addEventListener('click',function(){setTimeout(run,400)},true);
})();

    try { window.fbq('track', 'Lead'); } catch (err) {}
  }, true);
})();
