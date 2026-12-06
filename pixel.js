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
})();

/* ---- price badges: price on every product image ---- */
(function(){
 if(window.__pbInit)return; window.__pbInit=1;
 var DEF='السعر بيتحدد حسب المقاس';
 var PR={kitchen:'المتر من 7,500 لـ9,500 جنيه',dressing:'المتر من 6,200 لـ8,900 جنيه',bedrooms:'تبدأ من 84,000 جنيه',kids:'تبدأ من 50,000 جنيه',living:'تبدأ من 69,000 جنيه',corners:'تبدأ من 58,000 جنيه',dining:'تبدأ من 87,000 جنيه'};
 var PAGES={kitchens:'kitchen',dressing:'dressing',bedrooms:'bedrooms',kids:'kids',living:'living',corners:'corners',dining:'dining'};
 function byText(t){
  t=t||'';
  if(t.indexOf('مطابخ')>=0||t.indexOf('مطبخ')>=0)return 'kitchen';
  if(t.indexOf('دريسنج')>=0)return 'dressing';
  if(t.indexOf('أطفال')>=0||t.indexOf('اطفال')>=0)return 'kids';
  if(t.indexOf('سفرة')>=0||t.indexOf('سفره')>=0)return 'dining';
  if(t.indexOf('أركان')>=0||t.indexOf('اركان')>=0||t.indexOf('ركن')>=0||t.indexOf('انتريه')>=0)return 'corners';
  if(t.indexOf('نوم')>=0)return 'bedrooms';
  if(t.indexOf('ريسيبشن')>=0||t.indexOf('ليفينج')>=0||t.indexOf('صالون')>=0)return 'living';
  return 'other';
 }
 function pageKey(){
  var p=(location.pathname.split('/').pop()||'').replace('.html','');
  return PAGES[p]||'';
 }
 function css(){
  if(document.getElementById('pbCss'))return;
  var st=document.createElement('style');st.id='pbCss';
  st.textContent='.pbadge{position:absolute;inset-inline-start:8px;bottom:8px;z-index:3;background:#fff;color:#221c17;border:1px solid #e2cf9f;border-radius:99px;padding:5px 11px;font-family:inherit;font-size:12px;font-weight:800;line-height:1.35;box-shadow:0 2px 10px rgba(0,0,0,.15);direction:rtl;pointer-events:none;max-width:calc(100% - 16px);white-space:normal;text-align:center}@media(max-width:520px){.pbadge{font-size:11px;padding:4px 9px;bottom:6px;inset-inline-start:6px}}';
  document.head.appendChild(st);
 }
 function add(el,key){
  if(!el||el.getAttribute('data-pb'))return;
  el.setAttribute('data-pb','1');
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  var s=document.createElement('span');
  s.className='pbadge';
  s.textContent=PR[key]||DEF;
  el.appendChild(s);
 }
 function run(){
  css();
  var pk=pageKey();
  var cards=document.querySelectorAll('.card');
  for(var i=0;i<cards.length;i++){
   var c=cards[i],ph=c.querySelector('.ph');if(!ph)continue;
   var cc=c.querySelector('.c');
   add(ph,pk||byText(cc?cc.textContent:''));
  }
  var figs=document.querySelectorAll('figure.kcard');
  for(var j=0;j<figs.length;j++)add(figs[j],pk||'other');
 }
 run();
 setTimeout(run,700);setTimeout(run,1800);setTimeout(run,3500);setTimeout(run,6000);
 try{
  var mo=new MutationObserver(function(){
   if(window.__pbT)return;
   window.__pbT=setTimeout(function(){window.__pbT=0;run();},300);
  });
  mo.observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 window.addEventListener('scroll',function(){
  if(window.__pbS)return;
  window.__pbS=setTimeout(function(){window.__pbS=0;run();},400);
 },{passive:true});
})();
