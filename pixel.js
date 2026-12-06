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
 '<div class="tdh-g e"></div></div>'+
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

;(function(){
 if(window.__tdCart)return;window.__tdCart=1;
 var P=location.pathname;if(/admin|editor|google/.test(P))return;
 var C='#bc9754',G='#dd940e';
 function ld(k){try{return JSON.parse(localStorage.getItem(k)||'[]')||[]}catch(e){return[]}}
 function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast('المساحة ممتلة، شيل حاجة الأول')}}
 function hs(s){var h=0;s=s||'';for(var i=0;i<s.length;i+=7){h=(h*31+s.charCodeAt(i))|0}return s.length+'.'+(h>>>0)}
 var st=document.createElement('style');
 st.textContent='.tdact{display:flex;gap:8px;margin-top:10px;direction:rtl}.tdact .ac{flex:1;background:'+G+';color:#fff;border:0;border-radius:11px;padding:11px 8px;font-weight:800;font-size:14.5px;font-family:inherit;cursor:pointer}.tdact .ac.in{background:#25602a}'+
 '.tdact .hr,.tdhr{width:44px;flex:0 0 44px;border:1.5px solid #eadfc4;background:#fff;border-radius:11px;color:'+C+';display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.tdhr{height:46px;width:46px;flex:0 0 46px}'+
 '.tdact .hr svg,.tdhr svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.hr.on svg,.tdhr.on svg{fill:#d64545;stroke:#d64545}'+
 'figure.kcard>.tdact{padding:0 12px 12px;background:#fff;margin-top:0}'+
 '#pdp .bar .tdpc{background:'+G+';color:#fff;border:0;border-radius:12px;padding:12px 14px;font-weight:800;font-size:14px;font-family:inherit;white-space:nowrap;cursor:pointer}#pdp .bar .tdpc.in{background:#25602a}'+
 '.tdh-i{position:relative}.tdh-bd{position:absolute;top:2px;right:0;min-width:18px;height:18px;border-radius:9px;background:#d64545;color:#fff;font-size:11px;font-weight:800;display:none;align-items:center;justify-content:center;padding:0 4px;font-family:inherit}.tdh-bd.on{display:flex}'+
 '.tds-bg{position:fixed;inset:0;background:rgba(20,16,10,.55);z-index:100010;opacity:0;pointer-events:none;transition:opacity .25s}.tds-bg.on{opacity:1;pointer-events:auto}'+
 '.tds{position:fixed;left:0;right:0;bottom:0;max-height:86vh;z-index:100011;background:#fff;border-radius:22px 22px 0 0;transform:translateY(105%);transition:transform .3s;display:flex;flex-direction:column;direction:rtl;font-family:inherit;color:#221c17}.tds.on{transform:none}'+
 '.tds-h{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;font-weight:800;font-size:18px;border-bottom:1px solid #eadfc4}.tds-h button{background:#f1ece2;border:0;border-radius:50%;width:32px;height:32px;font-size:16px;cursor:pointer}'+
 '.tds-b{overflow:auto;padding:6px 16px 10px;flex:1}.tds-f{padding:12px 16px calc(12px + env(safe-area-inset-bottom));border-top:1px solid #eadfc4}'+
 '.tds-f .go{display:block;width:100%;box-sizing:border-box;text-align:center;background:#25d366;color:#fff;border:0;border-radius:13px;padding:14px;font-weight:800;font-size:16px;font-family:inherit;text-decoration:none;cursor:pointer}.tds-f small{display:block;text-align:center;color:#6b6257;font-size:12px;margin-top:8px}'+
 '.tds-it{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #f1e6d3}.tds-it img{width:64px;height:64px;border-radius:10px;object-fit:cover;background:#f4f0e8;flex:0 0 64px}.tds-it div{flex:1;min-width:0}.tds-it b{display:block;font-size:14px;line-height:1.5}.tds-it span{font-size:13px;color:#a86a06;font-weight:700}.tds-it a{color:inherit;text-decoration:none}.tds-it .rm{background:none;border:0;font-size:18px;color:#999;cursor:pointer;padding:6px}'+
 '.tds-e{text-align:center;color:#8a7a62;padding:28px 0;font-size:15px}.tds-sec{font-weight:800;font-size:15px;margin:16px 0 4px;color:#7a5a12}.tds-o{padding:10px 0;border-bottom:1px solid #f1e6d3;font-size:13.5px;line-height:1.8;color:#4f483d}.tds-o em{display:block;font-style:normal;font-weight:700;color:#221c17}'+
 '.tds-c a{display:block;text-align:center;border-radius:12px;padding:13px;margin:8px 0;font-weight:800;text-decoration:none;color:#fff;font-size:15px}'+
 '.tdtoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#221c17;color:#fff;padding:10px 18px;border-radius:99px;font-size:14px;font-weight:700;z-index:100020;opacity:0;transition:opacity .2s;pointer-events:none;direction:rtl}.tdtoast.on{opacity:1}';
 document.head.appendChild(st);
 var tt;function toast(m){var t=document.querySelector('.tdtoast');if(!t){t=document.createElement('div');t.className='tdtoast';document.body.appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1600);}
 var HE='<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.7 7.7 3.7 4.5 7 4.5c2 0 3.7 1.2 5 3 1.3-1.8 3-3 5-3 3.300 0 5.300 3.200 4.200 6.600-1.700 4.800-9.200 9.400-9.200 9.400z"/></svg>';
 function thumb(img){try{var c=document.createElement('canvas');var w=img.naturalWidth||200,h=img.naturalHeight||200,s=120/Math.max(w,h);c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.6);}catch(e){return ''}}
 function mk(title,price,img){return {k:P+'|'+title+'|'+hs(img?img.getAttribute('src'):''),t:title,p:price,u:location.origin+P,i:img?thumb(img):''};}
 function fromCard(c){var img=c.querySelector('img');var t=(c.querySelector('.t b')||{}).textContent||(img&&img.alt)||'منتج';var p=(c.querySelector('.pprice b')||{}).textContent||'السعر بيتحدد حسب المقاس';return mk(t.trim(),p.trim(),img);}
 function fromPdp(){var d=document.getElementById('pdp');var img=d.querySelector('.big');return mk((d.querySelector('h2')||{}).textContent||'منتج',(d.querySelector('.pp')||{}).textContent||'',img);}
 function has(k,key){return ld(k).some(function(x){return x.k===key.k});}
 function tog(k,it){var a=ld(k),i=-1;a.forEach(function(x,n){if(x.k===it.k)i=n});if(i>=0){a.splice(i,1);sv(k,a);return false}a.push(it);sv(k,a);return true;}
 function paint(){
  var n=ld('td_cart').length;[].forEach.call(document.querySelectorAll('.tdh-bd'),function(b){b.textContent=n;b.classList.toggle('on',n>0)});
  [].forEach.call(document.querySelectorAll('.card,figure.kcard'),function(c){
   var r=c.querySelector('.tdact');if(!r)return;var it=r._it||(r._it=fromCard(c));
   var ic=has('td_cart',it);var b=r.querySelector('.ac');b.textContent=ic?'✓ في السلة':'أضف للسلة';b.classList.toggle('in',ic);
   r.querySelector('.hr').classList.toggle('on',has('td_fav',it));
  });
  var d=document.getElementById('pdp');if(d&&d.classList.contains('on')){var bar=d.querySelector('.bar');if(bar){var it2=fromPdp();var pc=bar.querySelector('.tdpc');if(pc){var ic2=has('td_cart',it2);pc.textContent=ic2?'✓ في السلة':'أضف للسلة';pc.classList.toggle('in',ic2);}var hr=bar.querySelector('.tdhr');if(hr)hr.classList.toggle('on',has('td_fav',it2));}}
 }
 function addRow(c){
  if(c.querySelector('.tdact'))return;var pp=c.querySelector('.pprice');if(!pp)return;
  var r=document.createElement('div');r.className='tdact';
  r.innerHTML='<button type="button" class="ac">أضف للسلة</button><button type="button" class="hr" aria-label="مفضلة">'+HE+'</button>';
  var host=pp.parentNode;
  if(c.matches('figure.kcard'))c.appendChild(r);else host.insertBefore(r,pp.nextSibling);
  r.addEventListener('click',function(e){
   var b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();
   var it=r._it||(r._it=fromCard(c));
   if(b.classList.contains('ac')){if(has('td_cart',it)){openCart();}else{tog('td_cart',it);toast('اتضاف للسلة');}}
   else{toast(tog('td_fav',it)?'اتضاف للمفضلة':'اتشال من المفضلة');}
   paint();
  });
 }
 function pdpInj(){
  var d=document.getElementById('pdp');if(!d)return;var bar=d.querySelector('.bar');if(!bar||bar.querySelector('.tdpc'))return;
  var pc=document.createElement('button');pc.type='button';pc.className='tdpc';pc.textContent='أضف للسلة';
  var hr=document.createElement('button');hr.type='button';hr.className='tdhr';hr.setAttribute('aria-label','مفضلة');hr.innerHTML=HE;
  bar.insertBefore(hr,bar.firstChild);bar.insertBefore(pc,bar.querySelector('a'));
  pc.onclick=function(){var it=fromPdp();if(has('td_cart',it)){openCart();}else{tog('td_cart',it);toast('اتضاف للسلة');}paint();};
  hr.onclick=function(){toast(tog('td_fav',fromPdp())?'اتضاف للمفضلة':'اتشال من المفضلة');paint();};
  paint();
 }
 function scan(){[].forEach.call(document.querySelectorAll('.card,figure.kcard'),addRow);pdpInj();paint();}
 var mt;new MutationObserver(function(){clearTimeout(mt);mt=setTimeout(scan,250);}).observe(document.body,{childList:true,subtree:true});
 // sheets
 var bg=document.createElement('div');bg.className='tds-bg';
 var sh=document.createElement('div');sh.className='tds';sh.setAttribute('role','dialog');
 document.body.appendChild(bg);document.body.appendChild(sh);
 function close(){bg.classList.remove('on');sh.classList.remove('on');}
 bg.onclick=close;
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function item(x,rm){return '<div class="tds-it"><img alt="" src="'+esc(x.i||'')+'"><div><a href="'+esc(x.u)+'"><b>'+esc(x.t)+'</b></a><span>'+esc(x.p||'')+'</span></div><button type="button" class="rm" data-k="'+esc(x.k)+'" data-l="'+rm+'" aria-label="حذف">✕</button></div>';}
 function show(title,body,foot){sh.innerHTML='<div class="tds-h"><span>'+title+'</span><button type="button" aria-label="إغلاق">✕</button></div><div class="tds-b">'+body+'</div>'+(foot?'<div class="tds-f">'+foot+'</div>':'');sh.querySelector('.tds-h button').onclick=close;
  [].forEach.call(sh.querySelectorAll('.rm'),function(b){b.onclick=function(){var l=b.getAttribute('data-l'),k=b.getAttribute('data-k');sv(l,ld(l).filter(function(x){return x.k!==k}));paint();if(l==='td_cart')openCart();else openAcc();};});
  bg.classList.add('on');sh.classList.add('on');}
 function waLink(items){
  var m='أهلاً توب ديزاين، عايز عرض سعر على المنتجات دي:\n'+items.map(function(x,i){return (i+1)+') '+x.t+(x.p?' ('+x.p+')':'')+'\n'+x.u;}).join('\n');
  return 'https://wa.me/201017265996?text='+encodeURIComponent(m);
 }
 function openCart(){
  var a=ld('td_cart');
  if(!a.length){show('السلة','<div class="tds-e">السلة فاضية. اضغط «أضف للسلة» على أي منتج.</div>','');return;}
  show('السلة ('+a.length+')',a.map(function(x){return item(x,'td_cart')}).join(''),'<a class="go" target="_blank" rel="noopener" href="'+waLink(a)+'">ابعت الطلب على واتساب</a><small>مفيش دفع أونلاين. السعر النهائي بيتحدد بعد المعاينة والمقاسات والخامات.</small>');
  sh.querySelector('.go').addEventListener('click',function(){var o=ld('td_orders');o.unshift({d:Date.now(),n:a.map(function(x){return x.t})});sv('td_orders',o.slice(0,15));setTimeout(function(){sv('td_cart',[]);paint();close();},400);});
 }
 function openAcc(){
  var f=ld('td_fav'),o=ld('td_orders');
  var b='<div class="tds-sec">المفضلة ('+f.length+')</div>'+(f.length?f.map(function(x){return item(x,'td_fav')}).join(''):'<div class="tds-e">لسه مفيش مفضلة. اضغط على القلب في أي منتج.</div>')+
  '<div class="tds-sec">طلباتي</div>'+(o.length?o.map(function(x){var d=new Date(x.d);return '<div class="tds-o"><em>'+d.toLocaleDateString('ar-EG')+' · '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})+'</em>'+x.n.map(esc).join('<br>')+'</div>'}).join(''):'<div class="tds-e">لسه مبعتش طلب عرض سعر.</div>')+
  '<div class="tds-sec">تواصل معنا</div><div class="tds-c"><a style="background:#25d366" target="_blank" rel="noopener" href="https://wa.me/201017265996?text='+encodeURIComponent('أهلاً توب ديزاين، عايز أعرف تفاصيل')+'">واتساب</a><a style="background:'+G+'" href="tel:01017265996">اتصال 01017265996</a></div>';
  show('حسابي',b,'<small style="margin:0">المفضلة والطلبات محفوظة على جهازك بس، من غير تسجيل دخول.</small>');
 }
 // header icons
 var IC={c:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',u:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.600-6.500 8-6.500s8 2.500 8 6.500"/></svg>'};
 function hdr(){
  var g=document.querySelector('.tdh-g.e');if(!g)return false;if(g.children.length)return true;
  g.innerHTML='<button type="button" class="tdh-i" data-cart="1" aria-label="السلة">'+IC.c+'<span class="tdh-bd"></span></button><button type="button" class="tdh-i" data-acc="1" aria-label="حسابي">'+IC.u+'</button>';
  g.querySelector('[data-cart]').onclick=openCart;g.querySelector('[data-acc]').onclick=openAcc;paint();return true;
 }
 var n=0,iv=setInterval(function(){hdr();scan();if(++n>30)clearInterval(iv);},500);
 scan();
})();

;(function(){
 if(window.__tdBar)return;window.__tdBar=1;
 var s=document.createElement('style');
 s.textContent='#pdp .bar{flex-wrap:wrap;gap:8px;box-sizing:border-box;margin-inline:0;width:100%}#pdp .bar b{flex:1 1 100%;font-size:15px}#pdp .bar a,#pdp .bar .tdpc{flex:1 1 0;text-align:center;padding:12px 6px;font-size:14px;box-sizing:border-box}#pdp .bar .tdhr{order:3}';
 document.head.appendChild(s);
})();

;(function(){
 if(window.__tdNm)return;window.__tdNm=1;
 var p=location.pathname;if(/admin|editor|google/.test(p))return;
 var SL=['kitchens','dressing','bedrooms','living','dining','corners','tv-units','wardrobes','desks','kids','library','entry','bath'];
 var LBL={kitchens:'مطابخ',dressing:'دريسنج روم',bedrooms:'غرف نوم',living:'ريسبشن وليفنج',dining:'سفرة',corners:'ركن وكنب','tv-units':'وحدات تلفزيون',wardrobes:'دواليب',desks:'مكاتب',kids:'غرف أطفال',library:'مكتبات ورفوف',entry:'مداخل وأحذية',bath:'وحدات حمام'};
 var CUR=(p.split('/').pop()||'').replace('.html','');
 if(SL.indexOf(CUR)<0)CUR='';
 var C='#bc9754',G='#dd940e',DK='#b06c05',GRY='#8a8177';
 var SYN={مطبخ:['kitchens'],مطابخ:['kitchens'],المنيوم:['kitchens'],المونيوم:['kitchens'],جرانيت:['kitchens'],
  دريسنج:['dressing'],دريسنجات:['dressing'],غرفه:['bedrooms'],نوم:['bedrooms'],سرير:['bedrooms','kids'],سراير:['bedrooms','kids'],
  دولاب:['wardrobes','dressing'],دواليب:['wardrobes','dressing'],خزانه:['wardrobes'],كلوزيت:['dressing'],
  ركنه:['corners'],كنب:['corners'],كنبه:['corners'],انتريه:['corners','living'],صالون:['living'],ريسبشن:['living'],ليفنج:['living'],
  سفره:['dining'],ترابيزه:['dining'],طاوله:['dining'],تلفزيون:['tv-units'],شاشه:['tv-units'],
  مكتب:['desks','library'],مكاتب:['desks'],مكتبه:['library'],مكتبات:['library'],رف:['library'],رفوف:['library'],
  اطفال:['kids'],اولاد:['kids'],بنات:['kids'],حمام:['bath'],بانيو:['bath'],مغسله:['bath'],
  مدخل:['entry'],انتريه_مدخل:['entry'],احذيه:['entry'],جزامه:['entry'],كونسول:['living','entry'],مرايا:['living']};

 var st=document.createElement('style');
 st.textContent=
 '.tdn{display:block;padding:9px 12px 0;background:#fff;font-weight:800;font-size:14px;line-height:1.5;color:#221c17;direction:rtl;text-align:right}'+
 '.tdg{border-top:1px solid #f1e6d3;margin-top:6px;padding-top:4px}'+
 '.tdg:first-child{border-top:0;margin-top:0}'+
 '.tdg-h{display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:13px;color:'+DK+';padding:8px 4px 2px}'+
 '.tdg-h small{font-weight:600;color:#8a7a62;font-size:11.5px}'+
 '.tdg-i{display:flex!important;direction:rtl!important;text-align:right!important;gap:10px;align-items:center;padding:8px 4px!important;border-bottom:0!important;text-decoration:none;color:#2b2118}.tdg-i div{text-align:right!important;direction:rtl!important}.tdg-i b{text-align:right!important}.tdg-i span{text-align:right!important}.tdh-res{padding:4px 4px 10px}.tdg-h{padding:10px 4px 4px}'+
 '.tdg-i .tdsp{width:40px;height:30px;border-radius:8px;background-repeat:no-repeat;background-color:#f4f0e8;flex:0 0 40px;display:block}'+
 '.tdg-i div{flex:1;min-width:0}'+
 '.tdg-i b{display:block;font-weight:700;font-size:13.5px;line-height:1.5;color:#2b2118}'+
 '.tdg-i span{display:block;font-weight:500;font-size:11.5px;color:#8a7a62;margin-top:1px}'+
 '.tdh-res .sug{background:#fff8ec;border:1px solid #f0dfc2;border-radius:12px;padding:12px 14px;margin:8px 0;color:#2b2118;font-weight:700;font-size:14px;line-height:1.7;text-align:right}'+
 '.tdh-res .sug a{display:inline-block!important;border:0!important;padding:6px 0 0!important;color:'+DK+'!important;font-weight:800;font-size:13.5px!important}'+
 '.bnav{display:grid!important;grid-template-columns:repeat(4,1fr)!important;grid-auto-flow:row!important;align-items:stretch!important;gap:0!important;position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;height:58px!important;box-sizing:content-box!important;padding:0 0 env(safe-area-inset-bottom)!important;background:#fff!important;border-top:1px solid #efe3cf!important;box-shadow:0 -4px 18px rgba(60,40,10,.07)!important;z-index:9000!important;direction:rtl!important;overflow:hidden!important;transform:none!important}'+
 '.bnav a{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;min-width:0!important;width:auto!important;padding:0 2px!important;margin:0!important;border:0!important;background:none!important;text-decoration:none!important;color:'+GRY+'!important;font-family:inherit!important;font-size:10.5px!important;font-weight:600!important;line-height:1.2!important;white-space:nowrap!important;position:static!important;flex:initial!important}'+
 '.bnav a svg{width:22px!important;height:22px!important;display:block!important;fill:none!important;stroke:currentColor!important;stroke-width:1.6!important;stroke-linecap:round!important;stroke-linejoin:round!important}'+
 '.bnav a.on{color:'+DK+'!important;font-weight:800!important}'+
 '.bnav a.on svg{fill:currentColor!important;fill-opacity:.14!important;stroke-width:1.9!important}';
 document.head.appendChild(st);

 function loadIdx(cb){
  if(window.TD_CATS){IDX=window.TD_CATS;if(cb)cb();return;}
  if(cb)Q.push(cb);
  if(loadIdx.x)return;loadIdx.x=1;
  var s=document.createElement('script');s.src='/tdnames.js?v=20261206a';
  s.onload=function(){IDX=window.TD_CATS||[];SPW=window.TD_CW||40;SPH=window.TD_CH||30;SPC=window.TD_COLS||10;spCSS();var a=Q;Q=[];a.forEach(function(f){try{f()}catch(e){}})};
  s.onerror=function(){IDX=[];Q=[]};
  document.head.appendChild(s);
 }
 var IDX=null,Q=[],SPW=40,SPH=30,SPC=10;
 function spCSS(){
  if(!window.TD_SPR||document.getElementById('tdspC'))return;
  var st2=document.createElement('style');st2.id='tdspC';
  st2.textContent='.tdg-i .tdsp{background-image:url('+window.TD_SPR+');background-size:'+(SPW*SPC)+'px auto}';
  document.head.appendChild(st2);
 }

 function catOf(s){for(var i=0;i<(IDX||[]).length;i++)if(IDX[i].s===s)return IDX[i];return null}

 function names(){
  if(!CUR)return;
  var c=catOf(CUR);if(!c)return;
  var figs=document.querySelectorAll('figure.kcard');
  for(var i=0;i<figs.length;i++){
   var f=figs[i],im=f.querySelector('img');if(!im)continue;
   var n=(c.n||[])[i];if(!n)continue;
   var r0=f.querySelector('.tdact');if(r0)r0._it=null;
   if(im.getAttribute('data-nm')===n)continue;
   im.setAttribute('data-nm',n);im.alt=n;var r0=f.querySelector('.tdact');if(r0)r0._it=null;
   var d=f.querySelector('.tdn');
   if(!d){d=document.createElement('div');d.className='tdn';var pr=f.querySelector('.pprice');if(pr&&pr.parentNode===f)f.insertBefore(d,pr);else f.appendChild(d);}
   d.textContent=n;
  }
 }

 function nrm(s){
  return (s||'').toLowerCase()
   .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'')
   .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
   .replace(/\u0626/g,'\u064A').replace(/\u0624/g,'\u0648')
   .replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064A')
   .replace(/[^\u0621-\u064A0-9\u0660-\u0669a-z\s]/g,' ')
   .replace(/\s+/g,' ').trim();
 }
 function words(s){
  var a=nrm(s).split(' '),o=[];
  for(var i=0;i<a.length;i++){var w=a[i].replace(/^\u0627\u0644/,'');if(w.length>1)o.push(w)}
  return o;
 }
 function skel(w){return w.replace(/[\u0627\u0648\u064A]/g,'').slice(0,3)}

 var E=[];
 function buildIdx(){
  E=[];if(!IDX)return;
  for(var a=0;a<IDX.length;a++){
   var c=IDX[a],nm=c.n||[],hs=c.h||[];
   for(var i=0;i<nm.length;i++)E.push({s:c.s,t:c.t,n:nm[i],k:(c.x||0)+i,i:i,txt:c.t+' '+nm[i],cat:0});
  }
 }

 function score(e,qw){
  var W=words(e.txt),SK=[],j;
  for(j=0;j<W.length;j++)SK.push(skel(W[j]));
  var hits=0,sc=0;
  for(var i=0;i<qw.length;i++){
   var q=qw[i],qs=skel(q),got=0;
   for(var k=0;k<W.length;k++){
    var w=W[k];
    if(w===q)got=Math.max(got,6);
    else if(w.indexOf(q)===0)got=Math.max(got,5);
    else if(w.indexOf(q)>0)got=Math.max(got,3);
    else if(q.indexOf(w)===0&&w.length>=3)got=Math.max(got,4);
    else if(qs.length>=2&&SK[k].indexOf(qs)===0)got=Math.max(got,2);
   }
   if(got){hits++;sc+=got}
  }
  return {h:hits,s:sc};
 }

 function find(q){
  var qw=words(q);if(!qw.length)return null;
  var boost={},i;
  for(i=0;i<qw.length;i++){var sy=SYN[qw[i]];if(sy)for(var z=0;z<sy.length;z++)boost[sy[z]]=1}
  var full=[],near=[];
  for(i=0;i<E.length;i++){
   var e=E[i],r=score(e,qw);
   if(!r.h)continue;
   var add=boost[e.s]?4:0;
   if(r.h===qw.length)full.push({e:e,v:r.s+add});else near.push({e:e,v:r.s+add});
  }
  full.sort(function(a,b){return b.v-a.v});near.sort(function(a,b){return b.v-a.v});
  return {qw:qw,full:full,near:near,boost:boost};
 }

 function href(e){return '/'+e.s+'.html#p='+e.i}

 function render(q,res){
  var r=find(q);
  if(!r){res.innerHTML='';return}
  var list=r.full.length?r.full:(r.near.length?r.near:[]);
  if(!list.length){
   var best='',bv=0;
   for(var s in LBL){
    var m=score({txt:LBL[s]},r.qw);
    if(m.h>bv||(m.h===bv&&m.s>0)){bv=m.h;best=s}
   }
   var h='<div class="sug">مفيش نتايج لـ«'+q+'».<br>يمكن تقصد: <a href="/'+best+'.html">'+LBL[best]+'</a></div>';
   res.innerHTML=h;return;
  }
  var groups={},order=[];
  for(var i=0;i<list.length;i++){
   var e=list[i].e;
   if(!groups[e.s]){groups[e.s]=[];order.push(e.s)}
   if(groups[e.s].length<5)groups[e.s].push(e);
  }
  var h2='',shown=0;
  for(var g=0;g<order.length&&g<6;g++){
   var s=order[g],arr=groups[s],cnt=0;
   for(var x=0;x<list.length;x++)if(list[x].e.s===s)cnt++;
   h2+='<div class="tdg"><div class="tdg-h"><span>'+LBL[s]+'</span><small>'+cnt+' نتيجة</small></div>';
   for(var y=0;y<arr.length;y++){
    var it=arr[y];
    h2+='<a class="tdg-i" href="'+href(it)+'"><span class="tdsp" style="background-position:-'+((it.k%SPC)*SPW)+'px -'+(Math.floor(it.k/SPC)*SPH)+'px"></span><div><b>'+it.n+'</b><span>'+LBL[s]+'</span></div></a>';
   }
   h2+='</div>';shown++;
  }
  res.innerHTML=h2;
 }

 function searchInit(){
  var sp=document.querySelector('.tdh-s');if(!sp)return false;
  var old=sp.querySelector('.tdh-res');if(!old)return false;
  if(old.getAttribute('data-nm'))return true;
  var res=old.cloneNode(false);res.setAttribute('data-nm','1');old.parentNode.replaceChild(res,old);
  var inp=sp.querySelector('input');if(!inp)return false;
  var t=null;
  function go(){var q=inp.value.trim();if(!q){res.innerHTML='';return}render(q,res)}
  inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(go,120)});
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){clearTimeout(t);go()}});
  var sb=document.querySelector('.tdh-sb');
  if(sb)sb.addEventListener('click',function(){loadIdx(function(){buildIdx()})});
  loadIdx(buildIdx);
  return true;
 }

 function deep(){
  var m=(location.hash||'').match(/^#p=(\d+)$/);if(!m)return;
  var n=+m[1],t=0;
  var iv=setInterval(function(){
   var figs=document.querySelectorAll('figure.kcard');
   if(figs.length>n){clearInterval(iv);setTimeout(function(){try{figs[n].click()}catch(e){}},450)}
   if(++t>60)clearInterval(iv);
  },300);
 }

 function bnav(){
  var n=document.querySelector('.bnav');if(!n)return false;
  if(n.getAttribute('data-td5'))return true;
  n.setAttribute('data-td5','1');
  var I={
   g:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/></svg>',
   h:'<svg viewBox="0 0 24 24"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.8 20v-5.5h4.4V20"/></svg>',
   w:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.6" cy="10" r="1.7"/><path d="M3.4 17.6 9 12.4l4.4 4.2 2.8-2.4 4.4 4"/></svg>',
   m:'<svg viewBox="0 0 24 24"><path d="M20.5 12a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1-4.4A8.5 8.5 0 1 1 20.5 12z"/></svg>'
  };
  var wa='https://wa.me/201017265996?text='+encodeURIComponent('أهلاً توب ديزاين، عايز أعرف تفاصيل');
  var cats=SL.filter(function(s){return s.charAt(0)!=='/'});
  var act='';
  if(p==='/'||/index\.html$/.test(p))act='h';
  else if(CUR)act='g';
  else if(/realwork/.test(p))act='w';
  n.innerHTML='<a href="#" data-menu="1" class="'+(act==='g'?'on':'')+'">'+I.g+'<span>الأقسام</span></a>'+
   '<a href="/" class="'+(act==='h'?'on':'')+'">'+I.h+'<span>الرئيسية</span></a>'+
   '<a href="/#realwork" class="'+(act==='w'?'on':'')+'">'+I.w+'<span>شغل منفذ</span></a>'+
   '<a href="'+wa+'" target="_blank" rel="noopener">'+I.m+'<span>تواصل معنا</span></a>';
  [].forEach.call(n.querySelectorAll('a'),function(a){
   var on=a.classList.contains('on'),col=on?DK:GRY,Q=String.fromCharCode(34);
   a.style.setProperty('color',col,'important');
   var sv=a.querySelector('svg');
   if(sv){
    var mk=sv.outerHTML.replace('<svg ','<svg xmlns='+Q+'http://www.w3.org/2000/svg'+Q+' stroke='+Q+col+Q+' fill='+Q+(on?'rgba(176,108,5,.14)':'none')+Q+' stroke-width='+Q+'1.7'+Q+' ');
    var w=document.createElement('span');
    w.setAttribute('aria-hidden','true');
    w.style.cssText='width:22px;height:22px;display:block;background-repeat:no-repeat;background-size:22px 22px;background-position:center;filter:none!important;background-image:url('+Q+'data:image/svg+xml;charset=utf8,'+encodeURIComponent(mk)+Q+')';
    sv.parentNode.replaceChild(w,sv);
   }
   var sp=a.querySelector('span:not([aria-hidden])');if(sp){sp.style.setProperty('color',col,'important');sp.style.setProperty('font-weight',on?'800':'600','important')}
  });
  return true;
 }

 var tries=0;
 var iv=setInterval(function(){
  var ok1=true;
  if(CUR){if(IDX)names();}
  ok1=searchInit();
  var ok2=bnav();
  if(ok1&&ok2&&(!CUR||IDX))clearInterval(iv);
  if(++tries>80)clearInterval(iv);
 },400);

 if(CUR){loadIdx(function(){buildIdx();names()})}else{loadIdx(buildIdx)}
 deep();
 document.addEventListener('DOMContentLoaded',function(){if(CUR)names();deep()});
 window.addEventListener('load',function(){if(CUR)names()});
})();

;(function(){
 if(window.__tdLogo)return;window.__tdLogo=1;
 var p=location.pathname;if(/admin|editor|google/.test(p))return;
 window.TD_MARK='data:image/webp;base64,UklGRuocAABXRUJQVlA4WAoAAAAQAAAApwAAXgAAQUxQSJ8MAAABsMb//yHJ0feP2di2bdvJ2bZjO6/L2bbtOGfHxuIQ28ka2R30////fR5UTU1Vd+fuaURMgP7/9j7EqXrv/sdwMYaglkOIwf1v4GPwqt1o49cf+4FjTzzr1BNPPOHYY4/9wLHv2WqjqKoP0b/Aheglaa03nfjtq+6cmGDKaeKuq7584hHrqRqDe4FyIUrSxu/73nVzqM9pqtQvvO7nx20jSSG4Fx4fJLmDv3TjEoCcUs5mTNms5JQMIM/44uvXlBTCC4oLXlr5xZ/+D0BK2ejYck4Az1z0xjUlF90LhYuSdvruY4ClbDS2kpvaZFUrqQDPfPMYScG/ELggLf/mP49BSYWGJadkTLmklLPVVC0X4OZT15CCH3YuSqudcz+QCpNaTon63qzp06dPv+H626dPnz59EfWWcqkBLBk889XtpeCHWpDW+NiTkLNRbzlRffyGj56+1w5bqvGGO7z0/I/dfMcEQEmlBigJxn+zpxTc0PJeq174FKRCfckFWHbzd07cbWXVuqr3rqr6LQ745E1PA5aLVcAypIt2lYIbSi5I73sYslFruQBP/e79m6rqY/Teq7H3IUbvJGn1l33t3wDJKmAZxn+5lRSGUJAOvBGSUWsJeOS7r15dkg/RO7XvQ/SSwuE/ebBAtgqQYeGnV1PwQ8ZFrf31CXKh1hKM//41K0kK0asPXQiSVtzpy7Mh5xosw8NvlcJQ8dJLH4FMrWWY96XtJIXg1LcuBEnrfugJyLkCluCSTeXd8Iia9n1IRtUSPPOVzSUfnPrc+Sit+r7rgFyBknnuOCkMCRe0552UQm2CxR9fR4peA+mipFf/FaxUIMPv11ccCt7p1HkkajOMfXpTKXoNrIte2v8PkKyCZZ48VN4NXpD7FalQtUz61vZScBrs4KUjpkOuQCKdJPlBi1r/TyRqM/xtbyk4Db73mvahxRSrUDKXr6QwWEG7PkyiNvP48VL0Go5B2vIiyBUs89+tFQdpRK8cI1MtmT+vIe81NF2U3jWfXgUST+6jODgjelOhUM1woVPUUPVB211PsQqZsfcqDMqI3pqKUU3MeZucU4fO+xCnGLx3HUlR4cuQKxQ4QdENRNS7UzKqibt2UlTLzofonVp2IXrXhbz0mvmkCpb5gqIbgKB3k4xqjytXUlSrPnrV+u123ufkCz94YcNzXrXzztNUjb4DuRHteC2pgiW+pNB/US/rlQJgiV9GBbXoopPkd3z5R/84695Cmw/O/MFJuwYpdCBFTfsjuQKJLyv2W9DOCxYZgBkflfNqMUja4cTL7jFqzdIUi1F7/zd2k3MdKDj3dbJVSHxQI/3ltcXd1Jr1zlV0mrqTVjn2qh5ASbkUo81SUgLKx+VdB3JeZ5CtYokTFfvJuZX+S65Y7r1XI2rRyZ/2KJBzMTouqfA9BdeBXNTpFAOwwnsV+8fF8KulPQBLvE0jatFp1T9DykZf2gRfU+hCGtGJJRuAFY5R6JsRfY1xAyzzTo2oRRfiX5ko9G/iZQqdKOoNFAMoZc428n0S9KrRHoAlzldUm0HfpEc/F3tkZec60Yg+QDKAzAOretcXXtvf8hAG9PiMotoMbnfL1ldk3qHYjaKOJRlA4seK/eDCyM3z5heDxE8UXTu6jESf2TXyHWlEZ5MqJE5V7IOoC+ZnkpXMVdOiU5tem02Y9Rkl763QkYv6BaliOe0j31nQEYsXYjDOk2vJq9WoD5Lo98QvOpOL8a8kgGL3rOBdRy6s/6/nMbDS20tB7brlH6X0XWH2ynIdybnlbiYDJD6v2FHQj0eXAiTOUFS7QYdR6P/Ma13sSkFbzy0GWLYXK3QS9JJsAJmfKqrlqE+RBuIa+c4UdCDZAOPR1b3rwPlVpo+ZQbGHVvSuLe+uJw+A2fMbyHemqA+RARJfVewg6BPPJ8CyHaKglp02WIoNAImPKnbngptBBiynPRVa827L+3oAmV8pqO2oV5MZxMIDTn3oteNYNiBzi+9An1lgBqU8t7b3HXyBNBCUcowL3SnoQ2SAxDsVWgo6fP4ygMz7FNW6i/dSBiPxS/WDi/4my0Ap963kXTve/2IpBpnrXXCtee2YjME0Fq4r352CDqFC5iTFVoI78tbnClhJeyqo9aiTSANC5u0u9oGCLicDxZ5a2/s2vK6YGC+Q+L6i2vf+KvKgJLtU05zrzvu1nrICJM5WaCFo36syYOX5jZ1vz2m1RdigGAvWlhRijDGE4FtT1JvIQCnPrOZcGz94nAKJ7yiq/aCjS2FgjZlv22hEk7vQlvPLPWoFyHxIYUpeuzyQALP5GzjfQdRHSIODwaLHLv7Od77z+dccddSmUnDtKOo8ElDsiRXlphLcx+8zg8TXFdVh0OUDRck0XPLP16pt51Z90gqQebPiVLTaNQsAK6NbOd+B0/LPYIMEVlI15wx8bVpwrSjqHFLN7+WnEPTOBJC4XEGtuxDjig9SBqup5R5fVGjHuZVmWwHK2M7yzZx+t9QMMq9xsbWg6k9Kb1iA9Wxf+VYU9SESkPi0YiOvnR8qQLFHVnauJSet88o3nPnVpxmmie8rtOO0zjIMzJ5aVa5J1Pl3FIPEpxXVrnPutEv+chfjM29egg2Nwq1y7SjoMhJQeJNiE/lvPmOG2ewtnG/H+Xjxf6YvXFYYe+wphqdx20pybR1hGch2hXwDr+3+vhDI/E5B7QZ9ftEEgAEpD5HZa7Ylt8JjFDCWbig3WdT7ZyzJleNcbMdr14lxM6pmZVkeHk+2F/V1EpB5t4uTef2s93ixwtx15NqJ+ibjxuRjQ6Pwr5HWvLYeNYNkFytM4rTmvQCZPymoXRduzAzjzJ1yatvrZjIYz60iVxf1siXFKse72I7Xlncsavb0xJAonUR9iAQUXqNQF/QVzDDGNpJva/u7lzUbY2jc3oHXdj0zSPYFxToX/pAMErd6r3adVr07NVs4BxsKmRkdyLs7yJCZNeJqnDa6dsKwUb6o2JKcbpgwm8x44G7KkPiFQntRXyaBkTeRr0S9YS4GhVcotBV0MYmmC5YwHBMfUmwv6GWWgcwbFCpBF8w3wxjdUL6tqDOnkK7HhsSHu/DaOGGQOE2x4vXLsWRk7gxe7Z06hfwowzHxsS6cm3YXBTIXKVS0/M8TkPmlQmteu2ONMBsOmbcqtKegn5Og8MRqzkleG982apA4Q7GDTcdoasyZGA7GzvIdRJ1RMcqG8lLQS57MQLa3dSDn7yI3GJ7Gbp14HUYBSj5YQYp668OjGLCNfHtel1MamQ2FwrNryHWyBdXESYpS0JsfIhfjgVWcay/qnGVmTUoeEv+WU5duxXsolU/WXYJB5gZ5tR/08kSjIVm4qyOvW8mQ+auC5PVTq7nVdeG1zX0TNLVlQyHzD/lOgr5HqlzjvBR0OaVys7qQwpW50fiz2BBIfFxxCs571yTq3IqxYG055+JdlcTnFLsIuqyUJmmuMRQ+3cg7FyUpNAh6I6XS20jeab3ZGKXHmd1EnUIjZvaGQS7HNfCq3WyzteQm89oaKuMbynut9x8MS1zQjdeBi1MDs1lDwdhHoS5KW6651skz08TcLym4yXZotvEdGGRO6sZp3QeyTZb5/R2UgTNGt5SvCdrpH+XZ2dR+Sr6lnedgjCferNCFgi4iT2bc85DZELjBq9brhKUAuZiVXtnDhRqnjRZjGGkr+aBDxzKUwuEdRXdsE8j/ZvAKM1TrwzchY0Y1cZEmW/0ZChReqhD06iWjVLeX7yRoN7MGVv61EBu0ZD9UkBTcQSRjcivj+ynUrfx4JfNuxaAXY33htOIDWAPm3Ezpv7LEGmXepSgp6pcl0zRximLdKk9UEu+tHDFnWV8o6KekyTBuvw/rG5sEo6kxb005KegkMo0zr51szeewyvsUo1753OL+iHqvNcHGLrqPwS42U04a8S/K2Rple2BF7ypem49B5b2KQS++Z15/eG2+wKwJ5cczUp0BZoZVbGrjy54aW9ZrIXOBi5L0ZxJNLfEqBdXtQN37Fb22v3y0Zqeu5HQdpQFWFs59akE2Wu9NVGz02adH51nOUzOb2EzeaddvpELTkviYgibZfpJ3VNb+5axRrHCUQkfRnUduUltKZeEYLH5odl6cJsYfv+lJrJJTBTNazlypENxXjSl/SkFTgf0UvNa/Z8YYJM5U7Mhr8wlrZkb9aA9GZy8uo2W8lFyYqmFtWOlt73zUzxhvVOyelyqowbZ1tmtl3UULUuWczuT1F3qNBrvwTQV57b7MrEnmFgXXZM+KMb6RvLz7x1ipfE+hq+COnBjrwKyfzMb/s5p3UtAnyE3IfFZhsqiTSDUbygMAVlA4ICQQAABQPgCdASqoAF8APkkejEQioaEVWdagKASEoA0Ewhy1Ss7n3EY6/bDna/3Hql8wbna+YDzp/Rx/k/R0/wHWa+hR5dP7VfB5/ZP/L6UvUAcKX/YPxE8I/8J+Sfnn5pvYPuLyxmcH73zZ8E/kLqEeyPAR3M+uf4z0DvYz6h/uf7X+MvpEarneX2AP5l/Uf9h62/6r/Y+Qh9j/v3+59wP+S/0v/dfmr/mfpW/mf/B/lfzK9un5j/gP+7/nf3X+gT+S/0z/hf3P8mvml9lX7Gex9+vbkGL3IH+dhyvnL0Fe+U/m2KbPDa42VOm+D9fdHnUCs/BPWry8nLFvScyhMrC781O1jiHatOrnJ7BGSAfPuCa+Vl3MsfTLu3TeezJ/M239GGpniQ5vKzc1ZI9AP4kx5KLKscfCs3bSBtuwdoypwqUSvzE0iOSkzKguB5WfQ8eCZ0HRc8jUbSBDqN4JuENNDtiDbKSDtUP/kZvcLZ3H09fdcVSP6r5kg5lLG8pLcKWYLlbPLNHaJ1uVKDMyiUWFpllmzQPLrbYRmW4TwcXh7o2z7dUsGSaekcOtyNkupHcJcwqvo4dznt4Dx6W/lEM/gVcNju1CAqMsIgJMVECn1OjDt0lsm2AGQu6aR2bKkQ7Sx2s4XuHtrby+spSfEm2fRJv0Cl4SSG5h3jZ27SAA/v8NZIXDek2+4W4J9u2E9tgwG20Z4aCIOogYI3KCycaD0eHqwkQqFglJ6iTZOTClyb9UiOMgUPo6vWv+zFaY5EEB7MFMSOQ97n7oENBvUQpz5tL0wEpgmCHE8C46JL/hqlpCoCX55+l/210MM+RJNd8Y9nebSBOZflJR8dn3owqRRMCbC35gD9Vh+CUEldfBvf+UX3QI87g373pH8fqJgOefmsIFnxMQ5QryXbTRT9/6LQNR+lMFnc2hDRkJUl7357EmBQToZcweDO6e7pyGo+hzJJ626a/BjP58NocSU6I025BrnLYa5jbitxEZuEQEf/NdhMbglQnsPYCnR1zbWVAwOHc21I4HJuo7u8sfvqr/ojTpOgN2l0avcusX/ZIjwJFaKYQubpuERXXAuhWoYJnMIU+Xq5shkDrZ82u3Ah+ssyMrlIQSEERcPUgZltSKs/EOd8L6rHYNIGyFn91hip6rHsV/Xzs6zIEAy+hGfrqTdkob6kmdtFcL7ID7NpVu7NK0WQP5Y1kOz7fjaYc25KsWbxP8nZTfmO/HANnai1+y/VKNZLKjbqaTzaWQ3iOvXWgrxGjgZYkjW1gSqtvC3cZmMln/AARpM3lZubvVi6kdlit7qK7Qjdj63VNPVowpxxELFtiuOiG8ARXOjzH+wH8hmUaUR1m0sfDAWpMysQp/qZyGJr/XTFEiFqFVBwM0dYgWdrRT86PEVTZx7BSqoC6W1OJl5VkK64Fzwx98sQH55beY2gI6j2t9SB+RWykgfMzj3f88jsApG6eZzvkgxoycYhCjkm8vWCWur1u7ip3T7KTn4xFiHznptQwirP1yx7ouZ5ufqoGxCm7sj3qe+XvLMGuFA33JV8Yjt/kF56rDTKsgdZrleSp/cAQ6SOT91fxtZIfDpGnyMB9/FSj6RQohfsHJPI6Zd6fdgHOJsRJZjR5noARsPwt0faqexV4atqZmfeUEkuvaXnplKIV+9wwNUrlGSQleI+meEzguMkX/ag++ocrlzFF0bOos96S9F3J0sBK/c04u65YbQBwh/UgOMlZcAaR6ZW4ERtz+Eus/HJgNJ10K3hvey+CtFAa5z869qrhYFgWn4OzQaIiL85HGulY7ZZYjqnktoBPYtGKpFGunJMU5zk7/4m5n+IaRZnTPpCKhwLQjJrpo6BAD9KAgvbcNgM7Ah9Dqv4PzvLLNLUr3ZV/3fLxiG8oawt62xLsORtt/qLS5tiecS2wzVe2lejLM7hnasXKK28QRG9lC7agHbHfvNzDbWOCdAwxPJumomXgMv98hRO2IUINTZh7BEdoqJr4koogGhGx8iTJIAzgNTjeIn6hIJXWdTl/Yf52RCqjWY3Crz8k82f3tixwxcEXs30Kaz76r+d0avGTZ6P43Roon037W0rI0Ado38/ibX/O5vN24AI9rdxn+NHA96SMYhntTcwLlT5x7J2qVb6SGRy3SFmTqcf/VZHOo7eLPbWqsoQehfb4Br1QXu6PodLCrq1Ziz1sVeElGFEfOosZJBXno/s9ir3anVaxBgcG6YI+10BxeiXVdarWgfHDBGPEuswV1WkaspEbCfFWIkBgK8E+yBhTf6sRTbL/cAys9IBvE+VOnUY+50Q2CupJst5/J9Incus3nXMaHmCuRdX9AjLd+ys//wv3/4Uv//whNN7nMY14mM7FNe/4tAeCE+e805Ev8rt0Vc1gpOLYStPOYwV1gUPIWp3xc/wXUso3+m4+NjswT6XytmmPGsRZ8FaY1G/I/bNVmTH0A5/FeJMbVmupjCz3sy/52gY/fnrOUN+qvZtbexPQJSgu++nxSNr4Vw2gluFbpKtGjZutFlCyswrEaHiAJxWIJcem2npTFIosc6e6EtpMWHWjgUqI+ovGN2jXhapsUpjKGPHrx2QyPeSW+0Jfek7qJe3oFlhu0QrrGQPRgofdv5Ey9Q55TtTQp5oU+apIkDA99gKv0t8mQ0iw9H/2j0GMwQl92NY0RYD6/knWnN3GoQmTMuKuJKoH3MpR+NF3Fr9XX/59b2roaWZnxrHjbktReJXy1l742r+Pa6oOo2/wTl7Uh2nyt92KAdSNhK7l+tnuRDUxEsAxXZenfC1AP6L/kFaTeMjmTN9H3pRmyyZ9Ru5Spj5EF9m1/n+d/WrMikIqy8/phDKU4sAEdt/wm2khUWRCwPHx7i7xNIMeEbSFLGfb4xR4km5iYnBxVFR33+2X4fbPtk9+U5vJL+iIkrgAyDSS3s897IHrg1GLiUTFswTsuahgh9Z5bgubmagY61ph205sWKhsofgBGr/Re4PRSqGAuo7MKFQU6u45UYWaRJCfKYEpraMTW59Fa/vz0POUEF6ApUiP9FNvYPES1u32jg1m7xoRXiwwF0pYYpygNcWN6im/LfTcn7N0bMc8ELGqN1u5zH7pSFax6Akl1cB/y7CXuzBGgJa49bChRCogK/skqibpGpvJp23Wmj96QvQhm8a4PwO93szlxGdgbF3MkQ4IG+DtLhZNYvEnTbnTv4ksatHGvwAD/aGFaIT28elFdiXd9MMc8NM/CNycclZdh6Q5AxRYxDTmh0ta8MsZOKvxSzQV2TtpFPFYkgW4FDekNXXSR+aJEyoBEsddNNMje2V+7o5Sw4B3jZoyiXBuZ4vgUZSrT3zz2269V2GAgFxLC5VMBGFHzEyCd/0h5qxU238N5d+qiZ6yf94Gkf2Tc9OO50gvdMGVRCdJdP+BMHHuNbhT7Iqhh6V1EU9oOTmYb+5eqwLRgT/c7k14pYcaobBYWCUgc0RdONf3CJ2vSOxwLNl4LEqqxGqejqfm/4/vtxubNXbLwzwuWCLVP3WoHU/sgp3bkWzDgoT/FD69OVI3Z9CFVwCU31y2RnshRzVsCeV/EUzFGRoDgQXJYiEtQzCvKRTi1SZbsaiq5dLMcJMI7Y/oCQ/v9rjrV5s8SKuYXHwK0px+BGPqZbHnug7mAcL8qPqvB0imDJxU434EO+b6t3VbsoBCvyLjfN+ZhBpF6lerBBpPEKwVsvHfMT5jTulq85SuOkqP1yNtRGLgUMUF/1GKrUi5egRWu2UjfJPFmBI9XvNQgeqdWCezZOV4TCjRAewaESdAItW9fsZSE/DLbsjuch5FpWc73W8DT82LwCpoq2pCull8Y3WxoVd5uDYSiSvb3dFCmZ/Tr79u0zf7q7iztiyGx/FZTojy9n5CCzynBtwntn6ntEv61xxCfiK41/nTrdCTJ+5kRZMCTEC3opPdz/XlNmMMIvsqnqNXVV7KCg8ScdvajCNRlkUDJRzZErUIIwqXjsn+WkMaGSI6MpYkAKtfqFAmAqdNe57ayB/kaVnVZ/a3JMLRlcqsXI1V9jRVgXJj7b2NgF+w3daZeecX9zSv2BudEpqMlr99e5nLX6RklzcEpU46mCvimVLXk167GVf/Clzm6PoIaEQEZt7aQN+Qs7sEBRzfZlZKTfKdDfjafgR3jXfkKU/GwV3Jp98c4qtH9kjsAEghU9dmCZ57TB7xcHLjoo4Pe7EdADJdSjxZTcRd+rjBBh01ojhoJiYMgxyeee7xvILjET9Ukgwum+2JE+xZXNXr8C+Gtw0Xyob2Bbv6ytRaCwlytiiODuQw2CQ0ivIRMa+UYffAHWwzUJrmcGJ47qomkZ1TXfdDUHZ2Xs8zBYhA1glRbl/OKRNxOc5caRhXOS/rxEnTI4IoiKkByZkL1EH/DD7TWdyOp0s7DC6Esi5rfd7aWF59vLs3Ns7Z9eQTSzgBoMih8nolfrqQFECnHluxjGOQqYwevkb26JS72aeOIUOlvHT3iO8nm1KiSeVXn91Wt735NgDbRBP03F+h5h7yT7y6+Pd1AMKvqwoMyOvYlYkZiy77jeWTRZD0Rv9XyH7Gp11ZT3WqljSRYK1trDmrvt/x+qGl0e1zoAbpM2ryt4ct6V8+iEf3/hkd4OAmm1h2Fdgx5b0CxCDsdjijy+7XuU45AmDK1gX4e3/kqf+fI86YYmdmJtNEV1jzHyTZ3ix6CbQPuPkk26M0Amip7vrMRvO5PFDweJEgDHSmukfAB0DaLGTqIq1D6MN1UMgUqrjvI4V1lcDSk9mfKC9Eltzd/g9mCuMX/HdhLSrysCSNG6J+So1+jFeYLpqQj8rvw0nwV5FrpGMEU2ik5O9uxdGb6yOVbF3/7sBrEejNfGGehJUxMpRl/eCZ+g39eRB0Rx6SvmBN9Bkm3i6xw9Hyj5zUlbBpMUkTwNEZEag8KblV0UFKlmhWcu+Vx+TCw36ZT8WWPhtAcce3RElvwAunST/Uc9ooTBHx3T5QrA54eqqa9VABZUZzRjh6u6KVLWHOQ+LhEY4mOuCX62fUijXzzTJyUB1g4U/qOVf/HnyVxr3Tnw9Z6fVJ6qm3qwlZk5/lQo5KYVDUIY1zPXamuVO6s0N/BOLPfNHlp9BuGrUGY9CW59MDUfjE4kyQVkKNMoE8EQ/UwmlTmhWWK8uq2+52B/7ZHvjwW/VUchHcp+n+sYrYO3xcrgs5Ok91slMpnY0nKXbrUtARzF59VdsO2JaZF1lefHWhuJ+RJ7OZxptwpm8irNvFVwIXCwZeSEBk6K14m8w/VqaTFUXxP4VDaxE8NAqVPoL8JLOj5YEfuG22UA3SSNJunwFrZa5P3OxYsm0L5Txnu9U4wjz8dDP7oobJ3wvO/HP+E9SKiESag3g0P88ynY1UnFyPX3s0kbMX4a3XcLIm7H5BK/xr0Ex5O8ci+hyX3mHn4aUFPRRjniM/pyXXXBhF2UNwdpw9CSj1ehmDDRFy1c3lFJVi/96V0RZWtnGJJoYeVeFhJjpHuLmRNphtwcDk01BdBlKqFb4FZpaAA';
 var q=(location.search.match(/[?&]logo=(\d)/)||[])[1]||'1';
 if(['1','2','3'].indexOf(q)<0)q='1';
 var lk=document.createElement('link');lk.rel='stylesheet';
 lk.href='https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Tajawal:wght@400;500;700&display=swap';
 document.head.appendChild(lk);
 var st=document.createElement('style');
 st.textContent=
 'a.tdh-l{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;text-decoration:none!important}'+
 'a.tdh-l img.tdl-m{height:40px!important;width:auto!important;max-width:none!important;display:block!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;object-fit:contain}'+
 'a.tdh-l .tdl-t{font-family:Cairo,system-ui,-apple-system,sans-serif;font-weight:800;font-size:20px;line-height:1;color:#2b2118;white-space:nowrap;letter-spacing:0}'+
 'a.tdh-l.v2{flex-direction:column!important;gap:2px!important}a.tdh-l.v2 img.tdl-m{height:34px!important}'+
 'a.tdh-l.v2 .tdl-t{font-size:11px;font-weight:900;letter-spacing:.6px;color:#3a2f22}'+
 'a.tdh-l.v3{gap:10px!important}a.tdh-l.v3 img.tdl-m{height:46px!important}'+
 'a.tdh-l.v3 .tdl-t{font-family:Tajawal,Cairo,sans-serif;font-weight:500;font-size:18px;color:#b06c05;letter-spacing:0}';
 document.head.appendChild(st);
 function apply(){
  var a=document.querySelector('a.tdh-l');if(!a)return false;
  var cur=a.querySelector('img.tdl-m');
  if(cur&&cur.getAttribute('src')===window.TD_MARK&&a.getAttribute('data-lv')===q)return true;
  a.className='tdh-l v'+q;a.setAttribute('data-lv',q);
  a.innerHTML='<img class="tdl-m" alt="توب ديزاين" src="'+window.TD_MARK+'"><span class="tdl-t">توب ديزاين</span>';
  return true;
 }
 var n=0,iv=setInterval(function(){apply();if(++n>60)clearInterval(iv);},400);
 apply();
 window.addEventListener('load',function(){apply()});
 document.addEventListener('DOMContentLoaded',function(){apply()});
})();
