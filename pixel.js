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

/* ---- price under image + product sheet ---- */
(function(){
 if(window.__pbInit)return; window.__pbInit=1;
 var PHONE='201017265996',DEF='السعر بيتحدد حسب المقاس';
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
  if(t.indexOf('ريسيبشن')>=0||t.indexOf('ريسبشن')>=0||t.indexOf('ليفينج')>=0||t.indexOf('ليفنج')>=0||t.indexOf('صالون')>=0)return 'living';
  return 'other';
 }
 function pk(){var p=(location.pathname.split('/').pop()||'').replace('.html','');return PAGES[p]||'';}
 function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
 function info(el){
  var o={el:el};
  var img=el.querySelector('img');
  o.src=img?img.getAttribute('src'):'';
  if(el.classList.contains('card')){
   var b=el.querySelector('.t b'),c=el.querySelector('.c'),g=el.querySelector('.tag');
   o.title=b?b.textContent:(img?img.alt:'');
   var ct=c?c.textContent:'';
   o.cat=ct.split('·')[0].trim();
   o.tag=g?g.textContent:'';
   o.k=pk()||byText(ct);
  }else{
   var kt=el.querySelector('.ktag');
   o.title=img?img.alt:'';
   o.tag=kt?kt.textContent:'تصميم توضيحي';
   var h=document.querySelector('h1');
   o.cat=h?h.textContent.trim():'';
   o.k=pk()||'other';
  }
  o.price=PR[o.k]||DEF;
  o.real=o.tag.indexOf('منفذ')>=0;
  o.desc=o.real?'شغل منفذ من توب ديزاين.':'بنفصّله على مقاس مكانك بالخامات والألوان اللي تختارها.';
  return o;
 }
 function css(){
  if(document.getElementById('pbCss'))return;
  var st=document.createElement('style');st.id='pbCss';
  st.textContent=
  '.pprice{padding:2px 0 6px;direction:rtl;text-align:right}.pprice b{display:block;color:#a86a06;font-size:15px;font-weight:800;line-height:1.5}.pprice span{display:block;color:#6b6257;font-size:12.5px;line-height:1.6;margin-top:2px}'+
  'figure.kcard{aspect-ratio:auto!important}figure.kcard>img{height:auto!important;aspect-ratio:4/3}figure.kcard>.pprice{padding:10px 12px 12px;background:#fff}'+
  '#pdpB{position:fixed;inset:0;background:rgba(20,16,10,.55);z-index:9998;opacity:0;pointer-events:none;transition:opacity .25s}#pdpB.on{opacity:1;pointer-events:auto}'+
  '#pdp{position:fixed;left:0;right:0;bottom:0;top:26px;z-index:9999;background:#fff;border-radius:22px 22px 0 0;overflow-y:auto;overscroll-behavior:contain;transform:translateY(105%);transition:transform .3s ease;direction:rtl;font-family:inherit;color:#221c17;-webkit-overflow-scrolling:touch}#pdp.on{transform:translateY(0)}'+
  '#pdp .gr{position:sticky;top:0;z-index:4;background:#fff;height:34px;display:flex;align-items:center;justify-content:center;border-radius:22px 22px 0 0}#pdp .gr i{width:42px;height:5px;border-radius:9px;background:#d8d2c6}'+
  '#pdp .x{position:absolute;inset-inline-start:12px;top:3px;width:30px;height:30px;border-radius:50%;border:0;background:#f1ece2;font-size:16px;line-height:30px;color:#221c17;cursor:pointer;padding:0}'+
  '#pdp .pi{padding:0 14px}#pdp .big{width:100%;display:block;border-radius:16px;max-height:62vh;object-fit:cover;background:#f4f0e8}'+
  '#pdp .tg{display:inline-block;margin:14px 0 6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;background:#f1ece2;color:#5b5347}#pdp .tg.real{background:#e6f3e4;color:#25602a}'+
  '#pdp h2{font-size:19px;line-height:1.6;margin:2px 0 6px}#pdp .pp{font-size:22px;font-weight:800;color:#a86a06;line-height:1.5}'+
  '#pdp .ds{font-size:14.5px;line-height:2;color:#4f483d;margin:8px 0}'+
  '#pdp ul.f{list-style:none;margin:12px 0;padding:14px;background:#faf6ec;border:1px solid #eadfc4;border-radius:14px}#pdp ul.f li{font-size:14px;line-height:2;color:#4f483d}#pdp ul.f li:before{content:"✓ ";color:#25602a;font-weight:800}'+
  '#pdp .nt{font-size:12.5px;color:#6b6257;margin:6px 0 4px}'+
  '#pdp .bar{position:sticky;bottom:0;z-index:5;display:flex;align-items:center;gap:10px;background:#fff;border-top:1px solid #eadfc4;padding:10px 14px calc(10px + env(safe-area-inset-bottom));margin:16px -14px 0}#pdp .bar b{flex:1;font-size:15px;color:#a86a06;line-height:1.4}#pdp .bar a{background:#25d366;color:#fff;font-weight:800;text-decoration:none;border-radius:12px;padding:12px 18px;font-size:15px;white-space:nowrap}'+
  '#pdp h3{font-size:16px;margin:20px 0 10px}#pdp .sm{display:flex;gap:10px;overflow-x:auto;padding:0 0 18px;scroll-snap-type:x proximity}#pdp .mc{flex:0 0 160px;scroll-snap-align:start;border:1px solid #eadfc4;border-radius:14px;overflow:hidden;background:#fff;cursor:pointer}#pdp .mc img{width:100%;height:120px;object-fit:cover;display:block;background:#f4f0e8}#pdp .mc div{padding:8px 10px 10px}#pdp .mc b{display:block;font-size:13px;line-height:1.5;color:#221c17}#pdp .mc span{display:block;font-size:12px;color:#a86a06;font-weight:700;margin-top:3px;line-height:1.5}';
  document.head.appendChild(st);
 }
 function decorate(){
  var els=document.querySelectorAll('.card,figure.kcard');
  for(var i=0;i<els.length;i++){
   var el=els[i];
   if(el.getAttribute('data-pp'))continue;
   var img=el.querySelector('img');if(!img)continue;
   el.setAttribute('data-pp','1');
   var o=info(el);
   var d=document.createElement('div');d.className='pprice';
   d.innerHTML='<b>'+esc(o.price)+'</b><span>'+esc(o.desc)+'</span>';
   if(el.classList.contains('card')){
    var t=el.querySelector('.t'),w=t&&t.querySelector('.wbtn');
    if(t){if(w)t.insertBefore(d,w);else t.appendChild(d);}
   }else el.appendChild(d);
  }
 }
 var sh,bd,pc,isOpen=false,list=[];
 function build(){
  if(sh)return;
  bd=document.createElement('div');bd.id='pdpB';
  sh=document.createElement('div');sh.id='pdp';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
  document.body.appendChild(bd);document.body.appendChild(sh);
  bd.addEventListener('click',function(){close(true)});
  var y0=null,dy=0;
  sh.addEventListener('touchstart',function(e){if(sh.scrollTop<=0){y0=e.touches[0].clientY;dy=0;}else y0=null;},{passive:true});
  sh.addEventListener('touchmove',function(e){if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0&&sh.scrollTop<=0){sh.style.transition='none';sh.style.transform='translateY('+dy+'px)';}},{passive:true});
  sh.addEventListener('touchend',function(){if(y0===null)return;sh.style.transition='';sh.style.transform='';if(dy>110)close(true);y0=null;dy=0;},{passive:true});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen)close(true)});
  window.addEventListener('popstate',function(){if(isOpen)close(false)});
 }
 function fill(el){
  var o=info(el);
  var wa='https://wa.me/'+PHONE+'?text='+encodeURIComponent('عايز تفاصيل عن: '+o.title);
  var sim=[];var same=[],other=[];
  list.forEach(function(x){if(x===el)return;var oi=info(x);(oi.k===o.k?same:other).push(x)});
  sim=same.concat(other).slice(0,10);
  var h='<div class="gr"><button type="button" class="x" aria-label="إغلاق">✕</button><i></i></div><div class="pi">'+
   '<img class="big" alt="'+esc(o.title)+'" src="'+esc(o.src)+'">'+
   '<span class="tg'+(o.real?' real':'')+'">'+esc(o.tag)+'</span>'+
   '<h2>'+esc(o.title)+'</h2><div class="pp">'+esc(o.price)+'</div>'+
   '<p class="ds">'+esc(o.desc)+(o.cat?' القسم: '+esc(o.cat)+'.':'')+'</p>'+
   '<ul class="f"><li>ضمان 5 سنين على التصنيع والتركيب</li><li>تنفيذ من 15 لـ 20 يوم من اعتماد التصميم</li><li>تصميم على مقاس مكانك بالخامات والألوان اللي تختارها</li><li>توصيل وتركيب لكل المحافظات</li></ul>'+
   '<div class="nt">السعر النهائي بيتحدد بعد المعاينة والمقاسات والخامات.</div>'+
   '<div class="bar"><b>'+esc(o.price)+'</b><a target="_blank" rel="noopener" href="'+wa+'">كلمنا على واتساب</a></div>';
  if(sim.length){
   h+='<h3>منتجات مشابهة</h3><div class="sm">'+sim.map(function(x,i){var oi=info(x);return '<div class="mc" data-i="'+i+'"><img alt="'+esc(oi.title)+'" src="'+esc(oi.src)+'"><div><b>'+esc(oi.title)+'</b><span>'+esc(oi.price)+'</span></div></div>'}).join('')+'</div>';
  }
  h+='</div>';
  sh.innerHTML=h;
  sh.scrollTop=0;
  sh.querySelector('.x').addEventListener('click',function(){close(true)});
  var mcs=sh.querySelectorAll('.mc');
  for(var i=0;i<mcs.length;i++)(function(i){mcs[i].addEventListener('click',function(){fill(sim[i])})})(i);
 }
 function open(el){
  build();
  list=[].slice.call(document.querySelectorAll('.card,figure.kcard')).filter(function(x){return x.querySelector('img')});
  fill(el);
  if(!isOpen){
   isOpen=true;
   try{history.pushState({pdp:1},'')}catch(e){}
   document.body.style.overflow='hidden';
   bd.classList.add('on');
   requestAnimationFrame(function(){requestAnimationFrame(function(){sh.classList.add('on')})});
  }
 }
 function close(viaBtn){
  if(!isOpen)return;
  isOpen=false;
  sh.classList.remove('on');bd.classList.remove('on');
  document.body.style.overflow='';
  if(viaBtn&&history.state&&history.state.pdp){try{history.back()}catch(e){}}
 }
 document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest('#pdp'))return;
  var el=t.closest('.card,figure.kcard');
  if(!el||t.closest('a,button'))return;
  if(!el.querySelector('img'))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  open(el);
 },true);
 function run(){css();decorate();}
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

/* ---- announcement bar + category circles ---- */
(function(){
 if(window.__tdAnn)return;window.__tdAnn=1;
 var p=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
 if(/^(studio|privacy|terms|cutlist|404|admin|editor|about)$/.test(p))return;
 var st=document.createElement('style');
 st.textContent='.tdann{background:#dd940e;color:#fff;overflow:hidden;white-space:nowrap;font-size:13px;font-weight:700;padding:8px 0;direction:ltr;position:relative;z-index:31}.tdann div{display:inline-block;white-space:nowrap;animation:tdm 26s linear infinite}.tdann span{display:inline-block;padding:0 22px;direction:rtl}.tdann span:after{content:"•";margin-inline-start:22px;opacity:.8}@keyframes tdm{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){.tdann div{animation:none}}'+
 '.tdcats{display:flex;gap:14px;overflow-x:auto;padding:12px 14px 6px;background:#fff;border-bottom:1px solid #eadfca;direction:rtl;scrollbar-width:none}.tdcats::-webkit-scrollbar{display:none}.tdcats button{flex:0 0 auto;width:68px;border:0;background:none;padding:0;text-align:center;font-family:inherit;cursor:pointer}.tdcats img{width:60px;height:60px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 4px;border:2px solid #f0dfb8;background:#f4f0e8}.tdcats span{display:block;font-size:12px;font-weight:700;color:#221c17;line-height:1.4}';
 document.head.appendChild(st);
 var msg='ورشة توب ديزاين في عمريط - أبو حماد، الشرقية';
 var items=[msg,'ضمان 5 سنين على التصنيع والتركيب','تنفيذ من 15 لـ 20 يوم','تصميم على مقاس مكانك','توصيل وتركيب لـ 27 محافظة'];
 var one=items.map(function(t){return '<span>'+t+'</span>'}).join('');
 var bar=document.createElement('div');bar.className='tdann';bar.setAttribute('aria-label','معلومات الورشة');
 bar.innerHTML='<div>'+one+one+'</div>';
 document.body.insertBefore(bar,document.body.firstChild);
 if(false){
  var tries=0;
  (function build(){
   var btns=document.querySelectorAll('#catRow .catc');
   if(!btns.length){if(++tries<30)setTimeout(build,500);return;}
   if(document.querySelector('.tdcats'))return;
   var w=document.createElement('div');w.className='tdcats';
   btns.forEach(function(b){
    var im=b.querySelector('img'),nm=(b.querySelector('span')||{}).firstChild;
    var c=document.createElement('button');c.type='button';
    c.innerHTML='<img alt="" src="'+(im?im.getAttribute('src'):'')+'"><span>'+(nm?nm.textContent:'')+'</span>';
    c.addEventListener('click',function(){b.click()});
    w.appendChild(c);
   });
   var top=document.querySelector('.top');
   if(top&&top.parentNode)top.parentNode.insertBefore(w,top.nextSibling);
  })();
 }
})();

/* ---- site-wide layout: circles strip, 4-icon bottom bar, drawer accordion ---- */
(function(){
 if(window.__tdLay)return;window.__tdLay=1;
 var p=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
 if(/^(studio|privacy|terms|cutlist|404|admin|editor|about)$/.test(p))return;
 var CATS=[['kitchen','مطابخ','kitchens'],['dressing','دريسنج روم','dressing'],['bedroom','غرف نوم','bedrooms'],['living','ريسبشن وليفنج','living'],['dining','سفرة','dining'],['corner','ركن وكنب','corners'],['tv','وحدات تلفزيون','tv-units'],['wardrobe','دواليب','wardrobes'],['desk','مكاتب','desks'],['tables','ترابيزات',''],['kids','غرف أطفال','kids'],['library','مكتبات ورفوف','library'],['entry','مداخل وأحذية','entry'],['bath','وحدات حمام','bath']];
 var isIdx=(p==='index');
 function href(c){return c[2]?'/'+c[2]+'.html':'/#products'}
 function cover(k){try{return (window.TD_COVERS||{})[k]||''}catch(e){return ''}}
 var st=document.createElement('style');
 st.textContent='.cats-sec{display:none!important}'+
 '.tdacc{margin:0 0 6px;border-bottom:1px solid rgba(184,145,47,.25)}.tdacc-h{width:100%;display:flex;align-items:center;justify-content:space-between;background:none;border:0;padding:13px 10px;font:inherit;font-size:15px;font-weight:800;color:#1b1712;cursor:pointer}.tdacc-h:after{content:"⌄";font-size:18px;transition:transform .2s}.tdacc.open .tdacc-h:after{transform:rotate(180deg)}.tdacc-b{display:none;padding:0 4px 8px}.tdacc.open .tdacc-b{display:block}.tdacc-b a{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;color:#1b1712;text-decoration:none;font-size:14.5px;font-weight:600}.tdacc-b a img{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#f4f0e8}.tdw-help{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px calc(12px + env(safe-area-inset-bottom));border-top:1px solid rgba(184,145,47,.35);background:rgba(255,252,245,.9)}.tdw-help span{display:block;font-size:12px;color:#6b5f52}.tdw-help b{display:block;font-size:16px;color:#1b1712;direction:ltr;text-align:right}.tdw-help a{width:44px;height:44px;border-radius:50%;background:#dd940e;color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:20px}'+
 '.tdcats button.on img{border-color:#dd940e}.bnav{display:flex!important}.bnav a svg{display:block;margin:0 auto 2px}';
 document.head.appendChild(st);
 function strip(){
  if(document.querySelector('.tdcats'))return;
  var w=document.createElement('div');w.className='tdcats';
  CATS.forEach(function(c){
   var b=document.createElement('button');b.type='button';
   if(c[2]===p)b.className='on';
   b.innerHTML='<img alt="" src="'+cover(c[0])+'"><span>'+c[1]+'</span>';
   b.addEventListener('click',function(){
    if(isIdx){var o=document.querySelector('#catRow .catc[data-k="'+c[0]+'"]');if(o){o.click();return;}}
    location.href=href(c);
   });
   w.appendChild(b);
  });
  var top=document.querySelector('header.top,.top,.topbar,header');
  if(top&&top.parentNode)top.parentNode.insertBefore(w,top.nextSibling);else document.body.insertBefore(w,document.body.children[1]||null);
  [].forEach.call(w.querySelectorAll('img'),function(i){});
 }
 function refreshImgs(){
  var w=document.querySelector('.tdcats');if(!w)return;
  [].forEach.call(w.querySelectorAll('button'),function(b,i){var im=b.querySelector('img');if(im&&!im.getAttribute('src'))im.src=cover(CATS[i][0]);});
 }
 function bnav(){
  var n=document.querySelector('.bnav');
  if(!n){n=document.createElement('nav');n.className='bnav';n.setAttribute('aria-label','قائمة سفلية');document.body.appendChild(n);}
  if(n.getAttribute('data-td4'))return;n.setAttribute('data-td4','1');
  var I={g:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"/></svg>',h:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',c:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 2 7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/></svg>',m:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>'};
  var wa='https://wa.me/201017265996?text='+encodeURIComponent('أهلاً توب ديزاين، عايز أعرف تفاصيل');
  n.innerHTML='<a href="#" data-menu="1">'+I.g+'الأقسام</a><a href="/">'+I.h+'الرئيسية</a><a href="/#realwork">'+I.c+'شغل منفذ</a><a href="'+wa+'" target="_blank" rel="noopener">'+I.m+'تواصل معنا</a>';
  n.querySelector('[data-menu]').addEventListener('click',function(e){e.preventDefault();var b=document.querySelector('.tdw-btn');if(b)b.click();});
 }
 function drawer(){
  var l=document.querySelector('.tdw-l'),pn=document.querySelector('.tdw');
  if(!l||!pn||pn.getAttribute('data-acc'))return false;pn.setAttribute('data-acc','1');
  var a=document.createElement('div');a.className='tdacc open';
  a.innerHTML='<button type="button" class="tdacc-h">الأقسام</button><div class="tdacc-b">'+CATS.map(function(c){return '<a href="'+href(c)+'"><img alt="" src="'+cover(c[0])+'"><span>'+c[1]+'</span></a>'}).join('')+'</div>';
  a.querySelector('.tdacc-h').addEventListener('click',function(){a.classList.toggle('open')});
  l.insertBefore(a,l.firstChild);
  var h=document.createElement('div');h.className='tdw-help';
  h.innerHTML='<div><span>تحتاج مساعدة؟</span><b>01017265996</b></div><a href="tel:+201017265996" aria-label="اتصل بينا">☎</a>';
  pn.appendChild(h);
  return true;
 }
 function go(){strip();refreshImgs();bnav();drawer();
  [].forEach.call(document.querySelectorAll('.tdacc-b img'),function(im,i){if(!im.getAttribute('src'))im.src=cover(CATS[i][0]);});
 }
 if(!isIdx&&!window.TD_COVERS){var s=document.createElement('script');s.src='/covers.js?v=20261204-daily4';s.onload=go;document.head.appendChild(s);}
 var n=0,t=setInterval(function(){go();if(++n>20)clearInterval(t);},500);
 go();
})();

;(function(){
 if(window.__tdDrw)return;window.__tdDrw=1;
 var p=location.pathname;if(/admin|editor|google/.test(p))return;
 var SL=['kitchens','dressing','bedrooms','living','dining','corners','tv-units','wardrobes','desks','/#products','kids','library','entry','bath'];
 var st=document.createElement('style');
 st.textContent='.tdd-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100000;opacity:0;pointer-events:none;transition:opacity .25s}.tdd-bg.on{opacity:1;pointer-events:auto}'+
 '.tdd{position:fixed;top:0;bottom:0;right:0;width:84%;max-width:340px;background:#fffaf2;z-index:100001;transform:translateX(105%);transition:transform .28s;display:flex;flex-direction:column;direction:rtl;font-family:inherit;box-shadow:-6px 0 24px rgba(0,0,0,.2)}.tdd.on{transform:none}'+
 '.tdd-h{background:#dd940e;color:#fff;padding:16px 18px;font-weight:800;font-size:18px;display:flex;justify-content:space-between;align-items:center}.tdd-h button{background:none;border:0;color:#fff;font-size:24px;cursor:pointer}'+
 '.tdd-b{flex:1;overflow:auto;padding:6px 0}.tdd-b a,.tdd-sum{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;color:#2b2118;text-decoration:none;font-weight:700;font-size:16px;border-bottom:1px solid #efe3cf;background:none;border-left:0;border-right:0;border-top:0;width:100%;font-family:inherit;cursor:pointer}'+
 '.tdd-sub{display:none;background:#fff}.tdd-sub.on{display:block}.tdd-sub a{font-weight:600;font-size:15px;padding:12px 30px;color:#5a4a36}.tdd-sum i{font-style:normal;transition:transform .2s}.tdd-sum.on i{transform:rotate(180deg)}'+
 '.tdd-f{padding:14px 18px;border-top:1px solid #efe3cf;background:#fff}.tdd-f a{display:flex;align-items:center;justify-content:center;gap:8px;background:#dd940e;color:#fff;border-radius:12px;padding:13px;font-weight:800;font-size:17px;text-decoration:none;direction:ltr}';
 document.head.appendChild(st);
 function build(){
  if(document.querySelector('.tdd'))return;
  var names=[].map.call(document.querySelectorAll('.tdcats button span'),function(s){return s.textContent.trim();});
  var subs=names.map(function(n,i){var s=SL[i];var h=s.charAt(0)==='/'?s:'/'+s+'.html';return '<a href="'+h+'">'+n+'</a>';}).join('');
  var bg=document.createElement('div');bg.className='tdd-bg';
  var d=document.createElement('aside');d.className='tdd';d.setAttribute('aria-label','القائمة');
  d.innerHTML='<div class="tdd-h"><span>توب ديزاين</span><button type="button" aria-label="إغلاق">✕</button></div><div class="tdd-b"><a href="/">الرئيسية</a><button type="button" class="tdd-sum">الأقسام <i>▾</i></button><div class="tdd-sub">'+subs+'</div><a href="/#realwork">شغل منفذ</a></div><div class="tdd-f"><a href="tel:01017265996">📞 01017265996</a></div>';
  document.body.appendChild(bg);document.body.appendChild(d);
  function cl(){bg.classList.remove('on');d.classList.remove('on');}
  bg.onclick=cl;d.querySelector('.tdd-h button').onclick=cl;
  var sm=d.querySelector('.tdd-sum'),sb=d.querySelector('.tdd-sub');
  sm.onclick=function(){sm.classList.toggle('on');sb.classList.toggle('on');};
  [].forEach.call(d.querySelectorAll('.tdd-b a'),function(a){a.addEventListener('click',cl);});
  window.__tdOpen=function(){sm.classList.add('on');sb.classList.add('on');bg.classList.add('on');d.classList.add('on');};
 }
 document.addEventListener('click',function(e){
  var m=e.target.closest&&e.target.closest('[data-menu],.tdw-btn');
  if(!m)return;e.preventDefault();e.stopImmediatePropagation();build();if(window.__tdOpen)window.__tdOpen();
 },true);
 var n=0,iv=setInterval(function(){if(document.querySelector('.tdcats')){build();clearInterval(iv);}if(++n>40)clearInterval(iv);},400);
})();

;(function(){
 if(window.__tdFix)return;window.__tdFix=1;
 if(/admin|editor|google/.test(location.pathname))return;
 var st=document.createElement('style');
 st.textContent='.tdw-btn{display:none!important}header.top{padding-left:14px!important}';
 document.head.appendChild(st);
 var q=document.getElementById('q');if(q)q.setAttribute('placeholder','ابحث...');
 var T=['مطابخ ودريسنج على مقاسك بالظبط'];
 function fx(){
  [].forEach.call(document.querySelectorAll('.gslide .gmeta b'),function(b){
   if(/^تصميم\s+\d/.test(b.textContent.trim())){
    b.textContent=T[0];
    var im=b.closest('.gslide').querySelector('img');if(im)im.alt=T[0];
    var tg=b.parentNode.querySelector('.tag');if(tg)tg.textContent='تصميم توضيحي';
   }
  });
 }
 var n=0,iv=setInterval(function(){fx();if(++n>20)clearInterval(iv);},700);
})();

;(function(){
 if(window.__tdHdr)return;window.__tdHdr=1;
 var P=location.pathname;if(/admin|editor|google/.test(P))return;
 var SL=['kitchens','dressing','bedrooms','living','dining','corners','tv-units','wardrobes','desks','/#products','kids','library','entry','bath'];
 var C='#bc9754';
 var st=document.createElement('style');
 st.textContent='header.top,header.phead{display:none!important}'+
 '.tdh{position:sticky;top:0;z-index:95;background:#fff;border-bottom:1px solid #efe3cf;direction:ltr}'+
 '.tdh-r{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:60px;padding:0 8px}'+
 '.tdh-g{display:flex;align-items:center;gap:2px}.tdh-g.e{justify-content:flex-end}'+
 '.tdh-i{width:42px;height:42px;display:flex;align-items:center;justify-content:center;background:none;border:0;padding:0;cursor:pointer;color:'+C+';text-decoration:none}'+
 '.tdh-i svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}'+
 '.tdh-l{display:flex;align-items:center;justify-content:center}.tdh-l img{height:46px;width:auto;display:block}'+
 '.tdh-s{display:none;padding:8px 12px 12px;background:#fff;direction:rtl;border-top:1px solid #f3e9d8;max-height:70vh;overflow:auto}.tdh-s.on{display:block}'+
 '.tdh-s input{width:100%;box-sizing:border-box;border:1.5px solid '+C+';border-radius:12px;padding:11px 14px;font-size:16px;font-family:inherit;outline:0;background:#fffaf2}'+
 '.tdh-res a,.tdh-res div{display:block;padding:12px 6px;border-bottom:1px solid #f1e6d3;color:#2b2118;text-decoration:none;font-weight:700;font-size:15px;cursor:pointer}.tdh-res small{display:block;font-weight:500;color:#8a7a62;font-size:12px;margin-top:2px}.tdh-res .no{color:#8a7a62;text-align:center;cursor:default}';
 document.head.appendChild(st);
 var I={m:'<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',s:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',w:'<svg viewBox="0 0 24 24"><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5L3 21z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.8l1.2-1.3-1.8-.9-.8.6c-.7-.3-1.5-1.1-1.8-1.8l.6-.8-.9-1.8z"/></svg>',p:'<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>'};
 var wa='https://wa.me/201017265996?text='+encodeURIComponent('أهلاً توب ديزاين، عايز أعرف تفاصيل');
 function norm(s){return (s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
 function logo(cb){
  if(window.TD_LOGO&&window.TD_LOGO.sm)return cb(window.TD_LOGO.sm);
  var s=document.createElement('script');s.src='/logo.js?v=20261204-daily4';s.onload=function(){cb(window.TD_LOGO&&window.TD_LOGO.sm||'')};s.onerror=function(){cb('')};document.head.appendChild(s);
 }
 var h=document.createElement('div');h.className='tdh';
 h.innerHTML='<div class="tdh-r"><div class="tdh-g"><button type="button" class="tdh-i" data-menu="1" aria-label="القائمة">'+I.m+'</button><button type="button" class="tdh-i tdh-sb" aria-label="بحث">'+I.s+'</button></div>'+
 '<a class="tdh-l" href="/" aria-label="توب ديزاين"><span style="font-weight:800;font-size:18px;color:#2b2118">توب ديزاين</span></a>'+
 '<div class="tdh-g e"><a class="tdh-i" href="'+wa+'" target="_blank" rel="noopener" aria-label="واتساب">'+I.w+'</a><a class="tdh-i" href="tel:01017265996" aria-label="اتصال">'+I.p+'</a></div></div>'+
 '<div class="tdh-s"><input type="search" placeholder="ابحث عن منتج أو قسم" aria-label="بحث"><div class="tdh-res"></div></div>';
 var o=document.querySelector('header.top,header.phead,header');
 if(o&&o.parentNode)o.parentNode.insertBefore(h,o);else document.body.insertBefore(h,document.body.children[1]||null);
 logo(function(src){if(src){var l=h.querySelector('.tdh-l');l.innerHTML='<img alt="توب ديزاين" src="'+src+'">';}});
 var sp=h.querySelector('.tdh-s'),inp=sp.querySelector('input'),res=sp.querySelector('.tdh-res');
 h.querySelector('.tdh-sb').onclick=function(){sp.classList.toggle('on');if(sp.classList.contains('on'))setTimeout(function(){inp.focus()},50);};
 function run(){
  var q=norm(inp.value.trim());res.innerHTML='';if(!q)return;
  var out=[];
  [].forEach.call(document.querySelectorAll('.tdcats button span'),function(s,i){
   var n=s.textContent.trim();if(norm(n).indexOf(q)>=0){var u=SL[i];u=u.charAt(0)==='/'?u:'/'+u+'.html';out.push('<a href="'+u+'">'+n+'<small>قسم</small></a>');}
  });
  var seen={};
  [].forEach.call(document.querySelectorAll('.card,figure.kcard'),function(c,i){
   var t=(c.querySelector('.t b')||{}).textContent||(c.querySelector('img')||{}).alt||'';
   t=t.replace(/\s*—\s*تصميم توضيحي$/,'').trim();
   if(t&&!seen[t]&&norm(t).indexOf(q)>=0){seen[t]=1;out.push('<div data-i="'+i+'">'+t+'<small>منتج</small></div>');}
  });
  res.innerHTML=out.length?out.slice(0,12).join(''):'<div class="no">مفيش نتائج</div>';
  [].forEach.call(res.querySelectorAll('[data-i]'),function(d){d.onclick=function(){
   var c=document.querySelectorAll('.card,figure.kcard')[+d.getAttribute('data-i')];
   sp.classList.remove('on');if(c){c.scrollIntoView({block:'center'});setTimeout(function(){c.click();},350);}
  };});
 }
 inp.addEventListener('input',run);
})();
