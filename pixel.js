window.__tdGalUrl=function(u){try{var p=String(u),H='https://topdesign-eg.github.io/';if(p.indexOf(H)!==0)return p;var b=location.pathname.replace(/\/[^\/]*$/,'/');if(b==='/')return p;return location.origin+b+p.slice(H.length);}catch(e){return u;}};
/* __tdScrollLock: قفل سكرول واحد بيتشال في كل الحالات (زر الإغلاق، رجوع المتصفح، bfcache، رجوع للتاب) */
window.__tdLockN = window.__tdLockN || 0;
window.__tdLock = function () { window.__tdLockN = (window.__tdLockN || 0) + 1; };  /* never touch page scroll: panel is fixed + overscroll-behavior:contain */
window.__tdHardUnlock = function () { window.__tdLockN = 0; document.body.style.overflow = ''; document.body.style.position = ''; document.body.style.top = ''; document.body.classList.remove('td-noscroll'); };
window.__tdUnlock = function () { window.__tdLockN = Math.max(0, (window.__tdLockN || 0) - 1); if (!window.__tdLockN) window.__tdHardUnlock(); };
window.__tdAnyOpen = function () { var ids = ['lb2', 'lb2F', 'pdp', 'tdd']; for (var i = 0; i < ids.length; i++) { var e = document.getElementById(ids[i]); if (e && e.classList.contains('on')) return true; } return false; };
window.__tdEnsureUnlock = function () { setTimeout(function () { if (!window.__tdAnyOpen()) window.__tdHardUnlock(); }, 0); };
window.__tdCloseViewers = function () {
  try { var a = document.getElementById('lb2'), b = document.getElementById('lb2F');
    if (a) a.classList.remove('on');
    if (b) { b.classList.remove('on'); }
    var bd = document.getElementById('lb2B'); if (bd) bd.classList.remove('on');
    document.documentElement.style.touchAction = '';
  } catch (e) {}
  window.__tdHardUnlock();
};
['popstate', 'pageshow'].forEach(function (ev) { window.addEventListener(ev, function (e) { if (ev === 'pageshow' && e && e.persisted) { window.__tdCloseViewers(); } else { window.__tdEnsureUnlock(); } }, true); });
window.addEventListener('pagehide', function () { window.__tdCloseViewers(); }, true);
window.addEventListener('pagehide', function () { window.__tdHardUnlock(); }, true);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') window.__tdEnsureUnlock(); }, true);
window.__tdViewerOpen = function () { var a = document.getElementById('lb2'), b = document.getElementById('lb2F'); return !!((a && a.classList.contains('on')) || (b && b.classList.contains('on'))); };
['touchstart', 'touchmove', 'wheel', 'scroll'].forEach(function (ev) { window.addEventListener(ev, function () { if (!window.__tdViewerOpen() && (document.body.style.overflow === 'hidden' || document.body.style.position === 'fixed')) window.__tdHardUnlock(); }, { passive: true, capture: true }); });
/* ---- price under image + product sheet ---- */
(function(){
 if(window.__pbInit)return; window.__pbInit=1;
 var PHONE='201017265996',DEF=['يبدأ من','بيتحدد حسب المقاس'];
 var PR={kitchen:['سعر المتر (من مساحة الغرفة)','يبدأ من 8,200'],dressing:['سعر المتر (من مساحة الغرفة)','يبدأ من 6,800'],bedrooms:['يبدأ من','84,000'],kids:['يبدأ من','50,000'],living:['يبدأ من','69,000'],corners:['يبدأ من','58,000'],dining:['يبدأ من','47,000']};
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
  o.src=img?(img.getAttribute('data-full')||img.getAttribute('src')):'';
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
  o.pl=PR[o.k]||DEF;o.price=(/[0-9]/.test(o.pl[1])?o.pl[1]+' جنيه':o.pl[1]);
  o.real=o.tag.indexOf('منفذ')>=0;
  o.desc=o.real?'شغل منفذ من توب ديزاين.':'بنفصّله على مقاس مكانك بالخامات والألوان اللي تختارها.';
  return o;
 }
 function css(){
  if(document.getElementById('pbCss'))return;
  var st=document.createElement('style');st.id='pbCss';
  st.textContent=
  '.pprice{padding:2px 0 6px;direction:rtl;text-align:right}.pprice .pl{display:block;font-size:12px;font-weight:600;color:#8a8177;line-height:1.5;margin-bottom:2px}.pprice b{display:block;color:#f15a24;font-size:19px;font-weight:900;line-height:1.45;white-space:nowrap}.pprice b>span{display:inline!important;color:inherit}.pprice b .pc{font-size:12px;font-weight:700;opacity:.9}.pprice b.mut{color:#6b6257;font-size:15px;font-weight:800}'+
  'figure.kcard{aspect-ratio:auto!important}figure.kcard>img{height:auto!important;aspect-ratio:4/3}figure.kcard>.pprice{padding:10px 12px 12px;background:#fff}'+
  '#pdpB{position:fixed;inset:0;background:rgba(20,16,10,.55);z-index:9998;opacity:0;pointer-events:none;transition:opacity .25s}#pdpB.on{opacity:1;pointer-events:auto}'+
  '#pdp{position:fixed;left:0;right:0;bottom:0;top:26px;z-index:9999;background:#fff;border-radius:22px 22px 0 0;overflow-y:auto;overscroll-behavior:contain;transform:translateY(105%);transition:transform .3s ease;direction:rtl;font-family:inherit;color:#221c17;-webkit-overflow-scrolling:touch}#pdp.on{transform:translateY(0)}'+
  '#pdp .gr{position:sticky;top:0;z-index:4;background:#fff;height:34px;display:flex;align-items:center;justify-content:center;border-radius:22px 22px 0 0}#pdp .gr i{width:42px;height:5px;border-radius:9px;background:#d8d2c6}'+
  '#pdp .x{position:absolute;inset-inline-start:12px;top:3px;width:30px;height:30px;border-radius:50%;border:0;background:#f1ece2;font-size:16px;line-height:30px;color:#221c17;cursor:pointer;padding:0}'+
  '#pdp .pi{padding:0 14px}#pdp .big{width:100%;display:block;border-radius:16px;max-height:62vh;object-fit:cover;background:#f4f0e8}'+
  '#pdp .tg{display:inline-block;margin:14px 0 6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;background:#f1ece2;color:#5b5347}#pdp .tg.real{background:#e6f3e4;color:#25602a}'+
  '#pdp h2{font-size:19px;line-height:1.6;margin:2px 0 6px}#pdp .pp{padding:2px 0 4px}#pdp .pp .pl{display:block;font-size:12.5px;font-weight:600;color:#8a8177;line-height:1.5}#pdp .pp b{display:block;font-size:22px;font-weight:900;color:#f15a24;line-height:1.4;white-space:nowrap}#pdp .pp b>span{display:inline!important;color:inherit}#pdp .pp .pc{font-size:13px;font-weight:700;opacity:.9}#pdp .pp b.mut{color:#6b6257;font-size:17px}'+
  '#pdp .ds{font-size:14.5px;line-height:2;color:#4f483d;margin:8px 0}'+
  '#pdp ul.f{list-style:none;margin:12px 0;padding:14px;background:#faf6ec;border:1px solid #eadfc4;border-radius:14px}#pdp ul.f li{font-size:14px;line-height:2;color:#4f483d}#pdp ul.f li:before{content:"✓ ";color:#25602a;font-weight:800}'+
  '#pdp .nt{font-size:12.5px;color:#6b6257;margin:6px 0 4px}'+
  '#pdp .bar{position:sticky;bottom:0;z-index:5;display:flex;align-items:center;gap:10px;background:#fff;border-top:1px solid #eadfc4;padding:10px 14px calc(10px + env(safe-area-inset-bottom));margin:16px -14px 0}#pdp .bar b{flex:1;font-size:16px;color:#f15a24;font-weight:900;line-height:1.35;white-space:nowrap}#pdp .bar b .pl{display:block;font-size:11.5px;font-weight:600;color:#8a8177;line-height:1.4}#pdp .bar b .pc{font-size:11.5px;font-weight:700;opacity:.9}#pdp .bar a{background:#25d366;color:#fff;font-weight:800;text-decoration:none;border-radius:12px;padding:12px 18px;font-size:15px;white-space:nowrap}'+
  '#pdp h3{font-size:16px;margin:20px 0 10px}#pdp .sm{display:flex;gap:10px;overflow-x:auto;padding:0 0 18px;scroll-snap-type:x proximity}#pdp .mc{flex:0 0 160px;scroll-snap-align:start;border:1px solid #eadfc4;border-radius:14px;overflow:hidden;background:#fff;cursor:pointer}#pdp .mc img{width:100%;height:120px;object-fit:cover;display:block;background:#f4f0e8}#pdp .mc div{padding:8px 10px 10px}#pdp .mc b{display:block;font-size:13px;line-height:1.5;color:#221c17}#pdp .mc .pl{display:block;font-size:10.5px;font-weight:600;color:#8a8177;margin-top:3px;line-height:1.4}#pdp .mc .pv{display:block;font-size:13px;font-weight:900;color:#f15a24;line-height:1.45;white-space:nowrap}';
  document.head.appendChild(st);
 }
 function numH(v){var d=/[0-9]/.test(v);return '<span dir="ltr" style="unicode-bidi:isolate">'+esc(v)+'</span>'+(d?' <span class="pc">جنيه</span>':'');}
 function mkpp(o){var v=o.pl[1];return '<span class="pl">'+esc(o.pl[0])+'</span><b'+(/[0-9]/.test(v)?'':' class="mut"')+'>'+numH(v)+'</b>';}
 function decorate(){
  var els=document.querySelectorAll('.card,figure.kcard');
  for(var i=0;i<els.length;i++){
   var el=els[i];
   if(el.getAttribute('data-pp'))continue;
   var img=el.querySelector('img');if(!img)continue;
   el.setAttribute('data-pp','1');
   var o=info(el);
   var d=document.createElement('div');d.className='pprice';
   d.innerHTML=mkpp(o);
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
   '<h2>'+esc(o.title)+'</h2><div class="pp"><span class="pl">'+esc(o.pl[0])+'</span><b'+(/[0-9]/.test(o.pl[1])?'':' class="mut"')+'>'+numH(o.pl[1])+'</b></div>'+
   '<p class="ds">'+esc(o.desc)+(o.cat?' القسم: '+esc(o.cat)+'.':'')+'</p>'+
   '<ul class="f"><li>ضمان 5 سنين ضد عيوب الصناعة</li><li>تنفيذ من 15 لـ 20 يوم من اعتماد التصميم</li><li>تصميم على مقاس مكانك بالخامات والألوان اللي تختارها</li><li>توصيل وتركيب لكل المحافظات</li></ul>'+
   '<div class="nt">السعر النهائي بيتحدد بعد المعاينة والمقاسات والخامات.</div>'+
   '<div class="bar"><b><span class="pl">'+esc(o.pl[0])+'</span>'+numH(o.pl[1])+'</b><a target="_blank" rel="noopener" href="'+wa+'">كلمنا على واتساب</a></div>';
  if(sim.length){
   h+='<h3>منتجات مشابهة</h3><div class="sm">'+sim.map(function(x,i){var oi=info(x);return '<div class="mc" data-i="'+i+'"><img alt="'+esc(oi.title)+'" src="'+esc(oi.src)+'"><div><b>'+esc(oi.title)+'</b><span class="pl">'+esc(oi.pl[0])+'</span><span class="pv">'+esc(oi.price)+'</span></div></div>'}).join('')+'</div>';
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
   window.__tdLock();
   bd.classList.add('on');
   requestAnimationFrame(function(){requestAnimationFrame(function(){sh.classList.add('on')})});
  }
 }
 function close(viaBtn){
  if(!isOpen)return;
  isOpen=false;
  sh.classList.remove('on');bd.classList.remove('on');
  window.__tdUnlock();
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

/* ---- الشريط العلوي: بيتعمل في td-strip.js (مصدر واحد للشريط في الموقع كله) ---- */
(function(){
 if(window.__tdStripLoad)return;window.__tdStripLoad=1;
 if(document.documentElement.hasAttribute('data-td-nostrip'))return;
 if(document.getElementById('tdStrip'))return;
 var s=document.createElement('script');s.src='td-strip.js?v=5';
 (document.head||document.documentElement).appendChild(s);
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
 /* صورة قسم صغيرة: بنستخدم نسخة th/ (480px) مباشرة بدل الأصل، وبنحدد المقاس */
 function covImg(k,alt,cls){var s=cover(k);if(!s)return '';var th=/^[A-Za-z0-9_-]+\.webp$/.test(s)?('th/'+s):s;
  return '<img'+(cls?' class="'+cls+'"':'')+' alt="'+alt+'" src="'+th+'" width="120" height="120" decoding="async">';}
 var st=document.createElement('style');
 st.textContent='.cats-sec{display:none!important}'+
 '.tdacc{margin:0 0 6px;border-bottom:1px solid rgba(184,145,47,.25)}.tdacc-h{width:100%;display:flex;align-items:center;justify-content:space-between;background:none;border:0;padding:13px 10px;font:inherit;font-size:15px;font-weight:800;color:#1b1712;cursor:pointer}.tdacc-h:after{content:"⌄";font-size:18px;transition:transform .2s}.tdacc.open .tdacc-h:after{transform:rotate(180deg)}.tdacc-b{display:none;padding:0 4px 8px}.tdacc.open .tdacc-b{display:block}.tdacc-b a{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;color:#1b1712;text-decoration:none;font-size:14.5px;font-weight:600}.tdacc-b a img{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#f4f0e8}.tdw-help{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px calc(12px + env(safe-area-inset-bottom));border-top:1px solid rgba(184,145,47,.35);background:rgba(255,252,245,.9)}.tdw-help span{display:block;font-size:12px;color:#6b5f52}.tdw-help b{display:block;font-size:16px;color:#1b1712;direction:ltr;text-align:right}.tdw-help a{width:44px;height:44px;border-radius:50%;background:#dd940e;color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:20px}'+
 '.tdcats button.on img{border-color:#dd940e}';
 document.head.appendChild(st);
 function strip(){
  var w0=document.querySelector('.tdcats');
  if(w0){
   [].forEach.call(w0.querySelectorAll('button'),function(b,i){
    if(b.getAttribute('data-tdb'))return;b.setAttribute('data-tdb','1');
    b.addEventListener('click',function(){
     var c=CATS[i];if(!c)return;
     if(isIdx){var o=document.querySelector('#catRow .catc[data-k="'+c[0]+'"]');if(o){o.click();return;}}
     location.href=href(c);
    });
   });
   return;
  }
  var w=document.createElement('div');w.className='tdcats';
  CATS.forEach(function(c){
   var b=document.createElement('button');b.type='button';
   if(c[2]===p)b.className='on';
   b.innerHTML=covImg(c[0],c[1]+' — توب ديزاين')+'<span>'+c[1]+'</span>';
   b.addEventListener('click',function(){
    if(isIdx){var o=document.querySelector('#catRow .catc[data-k="'+c[0]+'"]');if(o){o.click();return;}}
    location.href=href(c);
   });
   w.appendChild(b);
  });
  var hero=document.querySelector('.slider')||document.querySelector('.slides');
  if(hero&&hero.tagName!=='SECTION'&&hero.closest){var _s=hero.closest('section');if(_s)hero=_s;}
  if(hero&&hero.parentNode)hero.parentNode.insertBefore(w,hero.nextSibling);
  else{var top=document.querySelector('header.top,.top,.topbar,header');
  if(top&&top.parentNode)top.parentNode.insertBefore(w,top.nextSibling);else document.body.insertBefore(w,document.body.children[1]||null);}
  [].forEach.call(w.querySelectorAll('img'),function(i){});
 }
 function refreshImgs(){
  var w=document.querySelector('.tdcats');if(!w)return;
  [].forEach.call(w.querySelectorAll('button'),function(b,i){var im=b.querySelector('img');if(im&&!im.getAttribute('src'))im.src=cover(CATS[i][0]);});
 }
 function bnav(){
  var n=document.querySelector('.bnav');
  if(!n){n=document.createElement('nav');n.className='bnav';n.setAttribute('aria-label','قائمة سفلية');document.body.appendChild(n);}
  if(n.getAttribute('data-td4')||n.getAttribute('data-td3'))return;n.setAttribute('data-td4','1');
  var I={g:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"/></svg>',h:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',c:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 2 7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/></svg>',m:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>'};
  var wa='https://wa.me/201017265996?text='+encodeURIComponent('أهلاً توب ديزاين، عايز أعرف تفاصيل');
  n.innerHTML='<a href="#" data-menu="1">'+I.g+'الأقسام</a><a href="/">'+I.h+'الرئيسية</a><a href="/#realwork">'+I.c+'شغل منفذ</a><a href="'+wa+'" target="_blank" rel="noopener">'+I.m+'تواصل معنا</a>';
  n.querySelector('[data-menu]').addEventListener('click',function(e){e.preventDefault();var b=document.querySelector('.tdw-btn');if(b)b.click();});
 }
 function drawer(){
  var l=document.querySelector('.tdw-l'),pn=document.querySelector('.tdw');
  if(!l||!pn||pn.getAttribute('data-acc'))return false;pn.setAttribute('data-acc','1');
  var a=document.createElement('div');a.className='tdacc open';
  a.innerHTML='<button type="button" class="tdacc-h">الأقسام</button><div class="tdacc-b">'+CATS.map(function(c){return '<a href="'+href(c)+'">'+covImg(c[0],c[1]+' — توب ديزاين')+'<span>'+c[1]+'</span></a>'}).join('')+'</div>';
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
 var h=document.querySelector('.tdh');
 if(!h){
  h=document.createElement('div');h.className='tdh';
  h.innerHTML='<div class="tdh-r"><div class="tdh-g"><button type="button" class="tdh-i" data-menu="1" aria-label="القائمة">'+I.m+'</button><button type="button" class="tdh-i tdh-sb" aria-label="بحث">'+I.s+'</button></div>'+
  '<a class="tdh-l" href="/" aria-label="توب ديزاين"><span style="font-weight:800;font-size:18px;color:#2b2118">توب ديزاين</span></a>'+
  '<div class="tdh-g e"></div></div>'+
  '<div class="tdh-s"><input type="search" placeholder="ابحث عن منتج أو قسم" aria-label="بحث"><div class="tdh-res"></div></div>';
  var o=document.querySelector('header.top,header.phead,header');
  if(o&&o.parentNode)o.parentNode.insertBefore(h,o);else document.body.insertBefore(h,document.body.children[1]||null);
 }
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
 st.textContent='.tdact{display:flex;gap:8px;margin-top:10px;direction:rtl;justify-content:flex-end}'+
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
 '.tds-it{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #f1e6d3}.tds-it img{width:64px;height:64px;border-radius:10px;object-fit:cover;background:#f4f0e8;flex:0 0 64px}.tds-it div{flex:1;min-width:0}.tds-it b{display:block;font-size:14px;line-height:1.5}.tds-it span{font-size:13px;color:#f15a24;font-weight:900;line-height:1.5}.tds-it a{color:inherit;text-decoration:none}.tds-it .rm{background:none;border:0;font-size:18px;color:#999;cursor:pointer;padding:6px}'+
 '.tds-e{text-align:center;color:#8a7a62;padding:28px 0;font-size:15px}.tds-sec{font-weight:800;font-size:15px;margin:16px 0 4px;color:#7a5a12}.tds-o{padding:10px 0;border-bottom:1px solid #f1e6d3;font-size:13.5px;line-height:1.8;color:#4f483d}.tds-o em{display:block;font-style:normal;font-weight:700;color:#221c17}'+
 '.tds-c a{display:block;text-align:center;border-radius:12px;padding:13px;margin:8px 0;font-weight:800;text-decoration:none;color:#fff;font-size:15px}'+
 '.tdtoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#221c17;color:#fff;padding:10px 18px;border-radius:99px;font-size:14px;font-weight:700;z-index:100020;opacity:0;transition:opacity .2s;pointer-events:none;direction:rtl}.tdtoast.on{opacity:1}';
 document.head.appendChild(st);
 var tt;function toast(m){var t=document.querySelector('.tdtoast');if(!t){t=document.createElement('div');t.className='tdtoast';document.body.appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1600);}
 var HE='<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.7 7.7 3.7 4.5 7 4.5c2 0 3.7 1.2 5 3 1.3-1.8 3-3 5-3 3.300 0 5.300 3.200 4.200 6.600-1.700 4.800-9.200 9.400-9.200 9.400z"/></svg>';
 function thumb(img){try{var c=document.createElement('canvas');var w=img.naturalWidth||200,h=img.naturalHeight||200,s=120/Math.max(w,h);c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.6);}catch(e){return ''}}
 var IMGREF={};
 function mk(title,price,img){var sr=img?(img.getAttribute('src')||''):'';var cd=sr.split('/').pop().replace(/\.webp$/,'');var k=P+'|'+title+'|'+hs(sr);if(img)IMGREF[k]=img;return {k:k,t:title,p:price,u:location.origin+P,i:'',c:cd};}
 function fillThumb(it){try{if(it&&!it.i&&IMGREF[it.k])it.i=thumb(IMGREF[it.k]);}catch(e){}return it;}
 function fromCard(c){var img=c.querySelector('img');var t=(c.querySelector('.t b')||{}).textContent||(img&&img.alt)||'منتج';var pe=c.querySelector('.pprice'),pl=pe&&pe.querySelector('.pl')?pe.querySelector('.pl').textContent.trim():'',pv=pe&&pe.querySelector('b')?pe.querySelector('b').textContent.trim():'';var p=(pl?pl+' ':'')+(pv||'السعر بيتحدد حسب المقاس');return mk(t.trim(),p.trim(),img);}
 function fromPdp(){var d=document.getElementById('pdp');var img=d.querySelector('.big');var pe2=d.querySelector('.pp'),pl2=pe2&&pe2.querySelector('.pl')?pe2.querySelector('.pl').textContent.trim():'',pv2=pe2&&pe2.querySelector('b')?pe2.querySelector('b').textContent.trim():'';return mk((d.querySelector('h2')||{}).textContent||'منتج',(pl2?pl2+' ':'')+pv2,img);}
 function migrate(){try{var c=ld('td_cart');if(!c.length)return;var f=ld('td_fav');c.forEach(function(x){if(!f.some(function(y){return y.k===x.k}))f.push(x)});sv('td_fav',f);sv('td_cart',[]);}catch(e){}}
 migrate();
 function has(k,key){return ld(k).some(function(x){return x.k===key.k});}
 function tog(k,it){var a=ld(k),i=-1;a.forEach(function(x,n){if(x.k===it.k)i=n});if(i>=0){a.splice(i,1);sv(k,a);return false}fillThumb(it);a.push(it);sv(k,a);return true;}
 function cardKey(c){try{var img=c.querySelector('img');var sr=img?(img.getAttribute('src')||''):'';var t=(c.querySelector('.t b')||{}).textContent||(img&&img.alt)||'منتج';return P+'|'+String(t).trim()+'|'+hs(sr);}catch(e){return '';}}
 function paint(){
  var favs=ld('td_fav');var n=favs.length;[].forEach.call(document.querySelectorAll('.tdh-bd'),function(b){b.textContent=n;b.classList.toggle('on',n>0)});
  var set={};for(var fi=0;fi<favs.length;fi++){set[favs[fi].k]=1;}
  [].forEach.call(document.querySelectorAll('.card,figure.kcard'),function(c){
   var r=c.querySelector('.tdact');if(!r)return;
   var hb=r.querySelector('.hr');if(hb)hb.classList.toggle('on',!!set[cardKey(c)]);
  });
  var d=document.getElementById('pdp');if(d&&d.classList.contains('on')){var bar=d.querySelector('.bar');if(bar){var it2=fromPdp();var pc=bar.querySelector('.tdpc');if(pc){var ic2=has('td_cart',it2);pc.textContent=ic2?'✓ في السلة':'أضف للسلة';pc.classList.toggle('in',ic2);}var hr=bar.querySelector('.tdhr');if(hr)hr.classList.toggle('on',has('td_fav',it2));}}
 }
 function addRow(c){
  if(c.querySelector('.tdact'))return;var pp=c.querySelector('.pprice');if(!pp)return;
  var r=document.createElement('div');r.className='tdact';
  r.innerHTML='<button type="button" class="hr" aria-label="مفضلة">'+HE+'</button>';
  var host=pp.parentNode;
  if(c.matches('figure.kcard'))c.appendChild(r);else host.insertBefore(r,pp.nextSibling);
  r.addEventListener('click',function(e){
   var b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();
   var it=r._it||(r._it=fromCard(c));
   toast(tog('td_fav',it)?'اتضاف للمفضلة':'اتشال من المفضلة');
   paint();
  });
 }
 window.__tdFavCard=function(c){try{var it=fromCard(c);var on=tog('td_fav',it);toast(on?'اتضاف للمفضلة':'اتشال من المفضلة');paint();return on;}catch(e){return false;}};
 function pdpInj(){return;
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
 function close(fh){bg.classList.remove('on');sh.classList.remove('on');if(!fh&&history.state&&history.state.tds){try{history.back()}catch(e){}}}
 bg.onclick=function(){close()};
 window.addEventListener('popstate',function(e){if(sh.classList.contains('on')&&!(e.state&&e.state.tds))close(true);});
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function item(x,rm){var __cur=x.p||'';try{var __M=window.TD_CARD_PRICES||{};var __c=x.c||x.code||'';if(!__c){var __m=String(x.k||'').match(/[A-Z]{2,4}-\d{1,4}/);if(__m)__c=__m[0];}if(__c&&__M[__c]!=null){var __n=Number(__M[__c]);if(!isNaN(__n)&&__n>0)__cur='يبدأ من '+__n.toLocaleString('en-US')+' جنيه';}}catch(e){}
return '<div class="tds-it"><img alt="'+esc(x.t||'')+'" src="'+esc(x.i||'')+'"><div><a href="'+esc(x.u)+'"><b>'+esc(x.t)+'</b></a><span>'+esc(__cur)+'</span></div><button type="button" class="rm" data-k="'+esc(x.k)+'" data-l="'+rm+'" aria-label="حذف">✕</button></div>';}
 function show(title,body,foot){sh.innerHTML='<div class="tds-h"><span>'+title+'</span><button type="button" aria-label="إغلاق">✕</button></div><div class="tds-b">'+body+'</div>'+(foot?'<div class="tds-f">'+foot+'</div>':'');sh.querySelector('.tds-h button').onclick=close;
  [].forEach.call(sh.querySelectorAll('.rm'),function(b){b.onclick=function(){var l=b.getAttribute('data-l'),k=b.getAttribute('data-k');sv(l,ld(l).filter(function(x){return x.k!==k}));paint();if(l==='td_fav')openFav();else openAcc();};});
  bg.classList.add('on');sh.classList.add('on');try{history.pushState({tds:1},'')}catch(e){}}
 function waLink(items){
  var m='أهلاً توب ديزاين، عايز أعرف تفاصيل الحاجات دي من المفضلة:\n'+items.map(function(x,i){return (i+1)+') '+x.t+(x.c?' (كود '+x.c+')':'')+(x.p?' — '+x.p:'')+'\n'+x.u;}).join('\n');
  return 'https://wa.me/201017265996?text='+encodeURIComponent(m);
 }
 function openFav(){
  var a=ld('td_fav');
  if(!a.length){show('المفضلة','<div class="tds-e">المفضلة فاضية. اضغط على القلب في أي تصميم تحبه.</div>','');return;}
  show('المفضلة ('+a.length+')',a.map(function(x){return item(x,'td_fav')}).join(''),'<a class="go" target="_blank" rel="noopener" href="'+waLink(a)+'">ابعت المفضلة على واتساب</a><small>مفيش دفع أونلاين. السعر النهائي بيتحدد بعد المعاينة والمقاسات والخامات.</small>');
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
  g.innerHTML='<button type="button" class="tdh-i" data-fav="1" aria-label="المفضلة">'+HE+'<span class="tdh-bd"></span></button><button type="button" class="tdh-i" data-acc="1" aria-label="حسابي">'+IC.u+'</button>';
  g.querySelector('[data-fav]').onclick=openFav;g.querySelector('[data-acc]').onclick=openAcc;paint();return true;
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
 '.tdh-res .sug a{display:inline-block!important;border:0!important;padding:6px 0 0!important;color:'+DK+'!important;font-weight:800;font-size:13.5px!important}';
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
   var h='<div class="sug">مفيش نتايج لـ«'+q+'».</div>';
   if(best&&LBL[best])h='<div class="sug">مفيش نتايج لـ«'+q+'».<br>يمكن تقصد: <a href="/'+best+'.html">'+LBL[best]+'</a></div>';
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
  function codeHit(cq){
   var mp=window.TD_PICMAP;
   if(!mp)return false;
   var u=mp[cq];if(!u)return false;
   res.innerHTML='<div class="tdg"><div class="tdg-h"><span>كود '+cq+'</span><small>نتيجة واحدة</small></div>'+
    '<a class="tdg-i" href="/pic.html?c='+encodeURIComponent(cq)+'"><div><b>تصميم كود '+cq+'</b><span>افتح صورة التصميم</span></div></a></div>';
   return true;
  }
  function go(){
   var q=inp.value.trim();if(!q){res.innerHTML='';return}
   var cq=q.toUpperCase().replace(/\s+/g,'');
   if(/^[A-Z]{1,3}-?\d{1,4}$/.test(cq)){
    cq=cq.indexOf('-')>0?cq:cq.replace(/^([A-Z]+)(\d)/,'$1-$2');
    if(codeHit(cq))return;
    if(!window.__tdPicMapLoad){
     window.__tdPicMapLoad=1;
     var sc=document.createElement('script');sc.src='/pic-map.js?v=20261225-1';
     sc.onload=function(){ if(inp.value.trim()){ if(!codeHit(cq)) render(q,res); } };
     document.head.appendChild(sc);
     res.innerHTML='<div class="sug">بندوّر على الكود '+cq+'…</div>';
     return;
    }
   }
   render(q,res);
  }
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
  if(n.getAttribute('data-td5')||n.getAttribute('data-td3'))return true;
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
 window.TD_MARK='data:image/webp;base64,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';
 var q='1';
 if(['1','2','3'].indexOf(q)<0)q='1';
 /* Google Fonts link removed: Cairo is self-hosted in fonts.css (no late swap, no external request) */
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

;(function(){
 if(window.__tdFtL)return; window.__tdFtL=1;
 function css(){if(document.getElementById('tdFtCss'))return;var st=document.createElement('style');st.id='tdFtCss';st.textContent='.tdl-ft{display:flex;align-items:center;gap:10px;margin:0 0 12px}.tdl-ft img{width:48px;height:auto;display:block;flex:0 0 auto;filter:brightness(1.06)}.tdl-ft b{font-weight:900;font-size:19px;color:#dd940e;line-height:1.2}';document.head.appendChild(st);}
 function run(){
  var m=window.TD_MARK; if(!m)return false;
  var f=document.getElementById('logoFt'); if(!f)return false;
  if(f.getAttribute('data-lockup'))return true;
  f.setAttribute('data-lockup','1');
  f.removeAttribute('width');f.removeAttribute('height');
  f.src=m; f.alt='توب ديزاين';
  var w=document.createElement('div'); w.className='tdl-ft';
  f.parentNode.insertBefore(w,f); w.appendChild(f);
  var b=document.createElement('b'); b.textContent='توب ديزاين'; w.appendChild(b);
  return true;
 }
 css();
 var n=0,iv=setInterval(function(){ if(run()||++n>80)clearInterval(iv); },300);
})();

;(function(){
 if(window.__tdTidy)return; window.__tdTidy=1;
 var st=document.createElement('style'); st.id='tdTidyCss';
 st.textContent='figure.kcard>.pprice{padding:7px 12px 8px!important}.pprice .pl{font-size:9.5px!important;margin-bottom:1px!important}.pprice b{font-size:13px!important;line-height:1.3!important}.pprice b .pc{font-size:9.5px!important}figure.kcard .tdn{font-size:14px!important;line-height:1.45!important}figure.kcard>.tdact{padding:0 12px 10px!important;gap:6px!important;margin-top:7px!important;flex-wrap:nowrap!important}.tdact .ac{height:30px!important;min-height:30px!important;max-height:30px!important;padding:0 8px!important;font-size:12px!important;border-radius:9px!important;display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important}.tdact .hr{width:30px!important;flex:0 0 30px!important;height:30px!important;min-height:30px!important;border-radius:9px!important}.tdact .hr svg{width:15px!important;height:15px!important}.card{display:flex!important;flex-direction:column!important;overflow:hidden!important}.card .t{display:flex!important;flex-direction:column!important;min-width:0!important}.card .wbtn{position:static!important;margin:7px 0 0!important;width:100%!important;box-sizing:border-box!important;height:30px!important;line-height:30px!important;font-size:12px!important;border-radius:9px!important;padding:0 8px!important;text-align:center!important}.card .tdact{padding:8px 10px 10px!important;gap:6px!important;margin:0!important;flex-wrap:nowrap!important}.card .pprice{padding:2px 0 4px!important}.card .pprice .pl{font-size:9.5px!important}.card .pprice b{font-size:13px!important;line-height:1.3!important;white-space:nowrap!important}.card .pprice b .pc{font-size:9.5px!important}';
 document.head.appendChild(st);
})();

;(function(){
 if(window.__tdOrd)return; window.__tdOrd=1;
 function sec(x){var hs=document.querySelectorAll('h2');for(var i=0;i<hs.length;i++){if((hs[i].textContent||'').trim()===x)return hs[i].closest('section')||hs[i].parentElement}return null}
 function run(){
  var d=sec('شغل منفذ'), g=sec('التصميمات');
  if(!d||!g||!g.parentNode||d===g)return false;
  if(d.compareDocumentPosition(g)&Node.DOCUMENT_POSITION_FOLLOWING)return true;
  g.parentNode.insertBefore(d,g);
  return true;
 }
 var n=0,iv=setInterval(function(){ if(run()||++n>60)clearInterval(iv); },400);
})();

/* __tdWide: single real-work card fills the section width */
(function(){try{
if(document.getElementById('__tdWide'))return;
var s=document.createElement('style');s.id='__tdWide';
s.textContent='#realwork .grid{grid-template-columns:repeat(auto-fill,minmax(255px,1fr)) !important;gap:14px !important}@media(max-width:760px){#realwork .grid{grid-template-columns:1fr !important}}#realwork .card{width:100% !important;max-width:none !important;height:auto !important;max-height:none !important}#realwork .card .ph{height:min(64vw,260px) !important;aspect-ratio:auto !important;display:block !important}#realwork .card .wbtn{margin-top:6px !important;height:34px !important;font-size:12px !important}#realwork .card .wbtn::after{content:"اطلب تفاصيل" !important;font-size:12px !important;font-weight:700 !important}#realwork .card .ph img{width:100% !important;height:100% !important;object-fit:cover !important}#realwork .card .t{padding:14px 14px 12px !important}#realwork .card .t b{font-size:15px !important}#realwork .card .t .c{font-size:11px !important}#realwork .card .tdact{margin-top:8px !important}';
document.head.appendChild(s);
try{var wbs=document.querySelectorAll('#realwork .card .wbtn');for(var wi=0;wi<wbs.length;wi++){if(!wbs[wi].textContent.trim())wbs[wi].textContent='اطلب تفاصيل';}}catch(e){}
}catch(e){}})();

/* __tdAbout: add "من نحن" link to the footer legal row on every page */
(function(){try{
var go=function(){
try{
if(document.querySelector('a[data-aboutlink]'))return;
var links=[].slice.call(document.querySelectorAll('a')),t=null;
for(var i=0;i<links.length;i++){var h=links[i].getAttribute('href')||'';if(h.indexOf('terms')>-1&&links[i].parentNode&&links[i].parentNode.className==='legal'){t=links[i];break}}
if(!t)return;
if(document.querySelector('.foot .copy a[href*="about"]'))return; var c=t.cloneNode(false);c.setAttribute('href','about.html');c.textContent='من نحن';c.setAttribute('data-aboutlink','1');
t.parentNode.insertBefore(c,t);
}catch(e){}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,900);
}catch(e){}})();

/* __tdCrumb: clear arrow separator in page breadcrumbs */
(function(){try{
var go=function(){try{
var cr=document.querySelector('.crumb');
if(!cr)return;
var ns=[].slice.call(cr.childNodes);
for(var i=0;i<ns.length;i++){if(ns[i].nodeType===3){ns[i].nodeValue=ns[i].nodeValue.replace(/[\u203A\/]/g,' \u2190 ');}}
}catch(e){}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,800);
}catch(e){}})();

/* __tdCities: city pages links as a tidy block under the footer legal row (every page with a footer) */
(function(){try{
var C=[["الزقازيق","zakazik.html"],["العاشر من رمضان","ashir-ramadan.html"],["أبو حماد","abu-hammad.html"],["بلبيس","bilbeis.html"]];
var go=function(){
try{
if(document.querySelector('.tdcities'))return;
var host=null,links=[].slice.call(document.querySelectorAll('a'));
for(var i=0;i<links.length;i++){var h=links[i].getAttribute('href')||'';var pc=links[i].parentNode?String(links[i].parentNode.className||''):'';if(h.indexOf('terms')>-1&&pc.indexOf('legal')>-1){host=links[i].parentNode;break}}
if(!host){
  var ft=document.querySelector('footer.pfoot')||document.querySelector('footer');
  if(!ft)return;
  host=document.createElement('span');host.className='legal tdcityline';ft.appendChild(host);
}
var box=document.createElement('span');box.className='tdcities';
var lb=document.createElement('span');lb.className='tdcities-l';lb.setAttribute('data-citylabel','1');lb.textContent='المدن:';
box.appendChild(lb);
for(var k=0;k<C.length;k++){
var a=document.createElement('a');a.setAttribute('href',C[k][1]);a.textContent=C[k][0];a.className='tdcity';a.setAttribute('data-citylink','1');
box.appendChild(a);
}
host.appendChild(box);
}catch(e){}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,900);
}catch(e){}})();

/* __tdGal: append Drive-hosted illustrative design cards to each section gallery */
(function(){try{
var M={'/bath.html':['bath','BH'],'/tv-units.html':['tv','TV'],'/kitchens.html':['kitchen','KT'],'/dressing.html':['dressing','DR'],'/bedrooms.html':['bedroom','BR'],'/living.html':['living','LV'],'/dining.html':['dining','DN']};
var key=M[location.pathname];
if(!key)return;
var w=(key==='bath'||key==='tv')?800:800, h=(key==='bath'||key==='tv')?600:800;
var run=function(){try{
if(document.documentElement.getAttribute('data-tdgal'))return;
if(!window.TD_GAL||!window.TD_GAL[key])return;
var gal=document.getElementById('gal');if(!gal)return;
var base=gal.querySelector('.kcard');if(!base)return;
document.documentElement.setAttribute('data-tdgal','1');
var arr=window.TD_GAL[key],frag=document.createDocumentFragment();
for(var i=0;i<arr.length;i++){
var id=arr[i][0],tt=arr[i][1];
var c=base.cloneNode(true);
c.removeAttribute('data-pp');
var __cd=(arr[i]&&arr[i][2])||'';if(__cd){c.setAttribute('data-code',__cd);c.setAttribute('id',__cd);}else{c.removeAttribute('data-code');c.removeAttribute('id');}
var im=c.querySelector('img');
if(im){var __full=String(id).indexOf('http')===0?window.__tdGalUrl(id):('https://lh3.googleusercontent.com/d/'+id+(innerWidth<760?'=w400':'=w800'));var __th=/\/g\/gal-\d+\.\w+$/.test(__full)?__full.replace('/g/gal-','/thumbs/gal-'):('https://topdesign-eg.github.io/thumbs/'+__full.split('/').pop());im.setAttribute('data-full',__full);im.onerror=function(){this.onerror=null;var f=this.getAttribute('data-full');if(f)this.setAttribute('src',f);};im.setAttribute('src',__th.indexOf('/thumbs/')>-1?__th:__full);if(c.tagName==='A'){c.setAttribute('href',__full);c.setAttribute('target','_blank');c.setAttribute('rel','noopener');}im.setAttribute('alt',tt);im.setAttribute('data-nm',tt);im.setAttribute('width',w);im.setAttribute('height',h);im.setAttribute('loading','lazy');im.setAttribute('decoding','async');im.removeAttribute('srcset');}
var d=c.querySelector('.tdn');if(d)d.textContent=tt;
frag.appendChild(c);
}
gal.appendChild(frag);
}catch(e){}};
var ld=function(){try{var s=document.createElement('script');s.src='gal-data.js?v=20261230-a';s.onload=function(){setTimeout(run,60)};document.head.appendChild(s);}catch(e){}};
if(window.TD_GAL)run();else ld();
var __tdgTries=0,__tdgIv=setInterval(function(){try{run();}catch(e){}if(document.documentElement.getAttribute('data-tdgal')||++__tdgTries>30){clearInterval(__tdgIv);}},400);
window.addEventListener('load',function(){setTimeout(run,150);});
setTimeout(run,1800);
}catch(e){}})();

/* __tdLead: WhatsApp / call click tracking (GA4 + Meta + TikTok when present) */
(function(){try{
document.addEventListener('click',function(e){
try{
var a=e.target&&e.target.closest?e.target.closest('a[href*="wa.me"], a[href^="tel:"]'):null;
if(!a)return;
var type=(a.getAttribute('href')||'').indexOf('tel:')===0?'call':'whatsapp';
if(window.gtag)gtag('event','generate_lead',{method:type,page:location.pathname});
if(window.ttq)ttq.track('Contact',{method:type});
}catch(_){}},true);
}catch(e){}})();

/* __tdGA: Google Analytics 4 (Top Design) — بيتحمّل بعد أول تفاعل أو 2.5 ثانية بعد load */
(function(){try{
var ID='G-6WBESY4BHS';
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
function init(){if(window.__tdGAinit)return;window.__tdGAinit=1;
var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
window.gtag('js',new Date());window.gtag('config',ID);}
var fired=false;function once(){if(fired)return;fired=true;init();}
try{['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){window.addEventListener(ev,once,{once:true,passive:true});});}catch(_){}
function later(){setTimeout(once,2500);}
if(document.readyState==='complete')later();else window.addEventListener('load',later);
}catch(e){}})();

/* __tdStudio: link the 3D kitchen studio page from the section strip and the footer */
(function(){try{
var go=function(){try{
var chips=document.querySelectorAll('.tdd-sub a');
if(chips.length&&!document.querySelector('a[data-studio]')){
var c=chips[chips.length-1].cloneNode(true);
c.setAttribute('href','kitchen-studio.html');
c.setAttribute('data-studio','1');
c.textContent='صمّم مطبخك 3D';
c.removeAttribute('aria-current');
c.classList.remove('on');
chips[chips.length-1].parentNode.appendChild(c);
}
var f=document.querySelector('footer.foot');
if(f&&!f.querySelector('a[data-studiofoot]')){
var ls=[].slice.call(f.querySelectorAll('a')),t=null;
for(var i=0;i<ls.length;i++){if((ls[i].textContent||'').trim()==='مطابخ'){t=ls[i];break}}
if(t){
var a=document.createElement('a');
a.setAttribute('href','kitchen-studio.html');
a.setAttribute('data-studiofoot','1');
a.textContent='صمّم مطبخك 3D';
if(t.parentNode.tagName==='LI'){var li=document.createElement('li');li.appendChild(a);t.parentNode.parentNode.appendChild(li);}
else{t.parentNode.appendChild(a);}
}
}
}catch(e){}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,900);setTimeout(go,2200);
}catch(e){}})();

/* __tdStudioOff: keep the 3D kitchen studio out of the menus (page file stays, unlinked) */
(function(){try{
var go=function(){try{
var els=document.querySelectorAll('a[data-studio],a[data-studiofoot]');
for(var i=0;i<els.length;i++){var e=els[i];var p=e.parentNode;if(p&&p.tagName==='LI'&&p.children.length===1){p.parentNode.removeChild(p);}else{p.removeChild(e);}}
}catch(e){}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,900);setTimeout(go,2200);
}catch(e){}})();

/* __tdCat: catalog page entry point */
(function(){try{
var go=function(){
 var links=[].slice.call(document.querySelectorAll('a[href="/kitchens.html"],a[href="kitchens.html"]'));
 links=links.filter(function(a){return !!(a.closest("nav,header,footer,.menu,.sheet,.drawer")||/catalog\.html/.test(""));});if(links.length&&!document.querySelector('a[href="/catalog.html"],a[href="catalog.html"]')){
  var src=links[0], c=src.cloneNode(true);
  c.setAttribute('href','/catalog.html');
  var ic=src.querySelector('span[aria-hidden="true"]');
  c.textContent='';
  if(ic)c.appendChild(ic.cloneNode(true));
  c.appendChild(document.createTextNode(' الكتالوج'));
  src.parentNode.insertBefore(c,src);
 }
 var f=document.querySelector('footer');
 if(f&&!f.querySelector('a[href*="catalog"]')){
  var a=document.createElement('a');a.setAttribute('href','catalog.html');a.textContent='الكتالوج';
  a.style.cssText='display:inline-block;margin:6px 8px;font-weight:700;color:#bc9754;text-decoration:none';
  f.appendChild(a);
 }
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,1200);
}catch(e){}})();

/* __tdA11y: accessible names for icon controls and dialogs */
(function(){try{
var go=function(){
 document.querySelectorAll('[role="dialog"],[role="alertdialog"]').forEach(function(d){
  if(!d.getAttribute('aria-label')&&!d.getAttribute('aria-labelledby')){
   var t=d.querySelector('h1,h2,h3,h4,[class*="title"]');
   d.setAttribute('aria-label',(t&&t.textContent.trim())||'نافذة');
  }
 });
 var map={cart:'سلة المشتريات',basket:'سلة المشتريات',account:'حسابي',profile:'حسابي',search:'بحث',menu:'القائمة',whats:'واتساب',fav:'المفضلة',heart:'المفضلة',home:'الرئيسية',close:'إغلاق',phone:'اتصال',call:'اتصال'};
 document.querySelectorAll('a,button').forEach(function(el){
  if((el.textContent||'').trim())return;
  if(el.getAttribute('aria-label')||el.getAttribute('title'))return;
  var h=((el.getAttribute('href')||'')+' '+(el.className||'')+' '+(el.id||'')+' '+(el.getAttribute('data-act')||'')+' '+(el.getAttribute('aria-controls')||'')).toLowerCase();
  var k=Object.keys(map).filter(function(k){return h.indexOf(k)>-1;})[0];
  el.setAttribute('aria-label',k?map[k]:'زر');
 });
 document.querySelectorAll('img:not([alt])').forEach(function(i){i.setAttribute('alt','');});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,1500);setTimeout(go,3500);
}catch(e){}})();

// __tdCodes v7: unique codes + direct image link + lead log
(function(){try{
var M={'/bath.html':['bath','BH'],'/tv-units.html':['tv','TV'],'/kitchens.html':['kitchen','KT'],'/dressing.html':['dressing','DR'],'/bedrooms.html':['bedroom','BR'],'/living.html':['living','LV'],'/dining.html':['dining','DN'],'/desks.html':['desk','DK'],'/kids.html':['kids','KD'],'/corners.html':['corners','CN'],'/wardrobes.html':['wardrobe','WR'],'/library.html':['library','LB'],'/entry.html':['entry','EN']};
var m=M[location.pathname];if(!m)return;
var pre=m[1];
var LEAD='https://script.google.com/macros/s/AKfycbyvniZOwuGShdRRHRpqGfKrs_aCgHRbEQ5oJp1RlEMzGlAf2V4R1uBdRyWlhfe6KHZm/exec';
function pad(n){return n<10?('0'+n):String(n);}
function nmOf(c){var t=c.querySelector('.tdn');var v=(t&&t.textContent)||(c.querySelector('img')&&c.querySelector('img').getAttribute('data-nm'))||'';return String(v).replace(/\s+/g,' ').trim();}
function run(){
 try{
  if(!window.TD_PICMAP){if(!window.__tdPmLoad){window.__tdPmLoad=1;var _s=document.createElement('script');_s.src='pic-map.js?v=20261225-1';_s.onload=function(){setTimeout(run,60);};document.head.appendChild(_s);}return;}
  var gal=document.getElementById('gal');if(!gal)return;
  var cards=gal.querySelectorAll('.kcard');if(!cards.length)return;
  var list=[],i,j;
  for(i=0;i<cards.length;i++){if(cards[i].closest&&cards[i].closest('.pincard'))continue;var nm0=nmOf(cards[i])||((cards[i].querySelector('img')||{}).alt||'')||'تصميم';list.push([cards[i],nm0]);}
  var __used={},__n=0;
  var __rev={};(function(){var pm=window.TD_PICMAP||{};for(var k in pm){try{var f=String(pm[k]).split('/').pop();if(f&&!__rev[f])__rev[f]=k;}catch(e){}}})();
  for(j=0;j<list.length;j++){var __cc=list[j][0];if(!__cc.getAttribute('data-code')){var __im=__cc.querySelector('img');var __f='';if(__im){var __s=String(__im.getAttribute('src')||__im.getAttribute('data-full')||'');__f=__s.split('/').pop().split('?')[0];}if(__f&&__rev[__f]){__cc.setAttribute('data-code',__rev[__f]);__cc.setAttribute('id',__rev[__f]);}}}
  for(j=0;j<list.length;j++){var __c0=list[j][0].getAttribute('data-code');if(__c0)__used[__c0]=1;}
  for(j=0;j<list.length;j++){
   var c=list[j][0],nm=list[j][1],code=c.getAttribute('data-code');
   if(!code){do{__n++;code=pre+'-'+pad(__n);}while(__used[code]);__used[code]=1;}
   c.setAttribute('data-code',code);c.setAttribute('id',code);
   var tdn=c.querySelector('.tdn');
   var chip=c.querySelector('.tdcode');
   if(!chip){chip=document.createElement('span');chip.className='tdcode';
    chip.style.cssText='display:inline-block;margin:6px 0 0;padding:3px 9px;border:1px solid #e4ded5;border-radius:999px;background:#fffdf8;color:#8a7b5f;font-size:11px;font-weight:700;letter-spacing:.3px;direction:ltr';
    if(tdn&&tdn.parentNode)tdn.parentNode.insertBefore(chip,tdn.nextSibling);else c.appendChild(chip);}
   var ct='كود '+code;if(chip.textContent!==ct)chip.textContent=ct;
   var url=location.origin+location.pathname+'#'+code;
   var imEl=c.querySelector('img');
   var isrc=imEl?(imEl.getAttribute('data-full')||imEl.getAttribute('src')||''):'';
   var imgUrl='';
   var guess='';
   if(isrc.indexOf('data:')===0){
     var prevA=c.querySelector('a.wa');
     if(prevA&&prevA.getAttribute('data-img-ok')==='0'){imgUrl='';}
     else{guess='https://topdesign-eg.github.io/'+code+'.webp';imgUrl=guess;}
   }
   else if(isrc.indexOf('http')===0&&imEl&&imEl.naturalWidth>0)imgUrl=isrc;
   var msg='عايز تصميم زي: '+nm+'\nكود التصميم: '+code+(imgUrl?'\nصورة التصميم: '+imgUrl:'')+'\nالمقاسات: على المقاس اللي يتحدد بعد المعاينة\nلينك التصميم: '+url;
   var a=c.querySelector('a.wa');
   if(!a){a=document.createElement('a');a.className='wa';a.target='_blank';a.rel='noopener';
    a.style.cssText='display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#25d366;color:#fff;border-radius:10px;padding:8px 12px;font-size:12px;font-weight:700;text-decoration:none;margin:6px 6px 0 0';
    var act=c.querySelector('.tdact');
    if(act)act.insertBefore(a,act.firstChild);else c.appendChild(a);}
   if(a.textContent!=='اطلب زي ده')a.textContent='اطلب زي ده';
   a.setAttribute('data-code',code);a.setAttribute('data-name',nm);a.setAttribute('data-img',imgUrl||'');
   var href='https://wa.me/201017265996?text='+encodeURIComponent(msg);
   if(a.getAttribute('href')!==href)a.setAttribute('href',href);
   if(guess){(function(a2,nm2,code2,url2,g2){
     try{
       fetch(g2,{method:'HEAD'}).then(function(r){
         if(r&&r.ok){a2.setAttribute('data-img-ok','1');return;}
         a2.setAttribute('data-img-ok','0');
         {
           var m2='عايز تصميم زي: '+nm2+'\nكود التصميم: '+code2+'\nالمقاسات: على المقاس اللي يتحدد بعد المعاينة\nلينك التصميم: '+url2;
           var h2='https://wa.me/201017265996?text='+encodeURIComponent(m2);
           if(a2.getAttribute('href')!==h2)a2.setAttribute('href',h2);
           a2.setAttribute('data-img','');
         }
       }).catch(function(){});
     }catch(e3){}
   })(a,nm,code,url,guess);}
  }
  if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t&&t.scrollIntoView){t.scrollIntoView({block:'center'});t.style.outline='3px solid #bc9754';t.style.outlineOffset='3px';setTimeout(function(){t.style.outline='';},2600);}}
 }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
setTimeout(run,1200);setTimeout(run,2500);setTimeout(run,4000);setTimeout(run,7000);
document.addEventListener('click',function(ev){
 var t=ev.target;
 while(t&&t!==document&&!(t.tagName==='A'&&(' '+(t.className||'')+' ').indexOf(' wa ')>-1))t=t.parentNode;
 if(!t||t===document)return;
 try{
  var code=t.getAttribute('data-code')||'',nm=t.getAttribute('data-name')||'';
  var h=t.getAttribute('href')||'',q=h.indexOf('text='),msg='';
  if(q>-1){try{msg=decodeURIComponent(h.slice(q+5))}catch(e2){msg=''}}
  var page=location.pathname+'#'+code;
  var body={name:'',phone:'',service:'طلب تصميم: '+nm+' ('+code+')',size:'',note:'كود: '+code+' | تصميم: '+nm+' | صفحة: '+page+' | رابط التصميم: '+location.origin+page+' | صورة: '+(t.getAttribute('data-img')||'-')+' | رسالة الواتساب: '+msg,page:page,referrer:document.referrer||'direct'};
  fetch(LEAD,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),keepalive:true}).catch(function(){});
 }catch(e){}
},true);
}catch(e){}})();
// __tdWaImg2: every WhatsApp button carries the design code and a direct image link
(function(){try{
function codeOf(card){
 var c=card.getAttribute&&card.getAttribute('data-code');if(c)return c;
 var m=(card.textContent||'').match(/كود\s*([A-Za-z]{2,3}-[0-9]{1,4})/);if(m)return m[1];
 var id=card.getAttribute&&card.getAttribute('data-id');if(id)return 'TD-'+id;
 return '';
}
function imgOf(card){
 var im=card.querySelector&&card.querySelector('img');if(!im)return '';
 var s=im.getAttribute('data-full')||im.getAttribute('src')||'';if(s.indexOf('http')===0)return s;
 return '';
}
document.addEventListener('click',function(e){
 try{
  var t=e.target;
  var a=t&&t.closest?t.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"]'):null;
  if(!a)return;
  var card=null,el=a;
  for(var i=0;i<9&&el;i++){el=el.parentElement;if(el&&el.querySelector&&el.querySelector('img')){card=el;break;}}
  var code=card?codeOf(card):'';
  var img=card?imgOf(card):'';
  if(!code&&!img)return;
  var h=a.getAttribute('href')||'';
  var q=h.indexOf('text=');if(q<0)return;
  var msg='';
  try{msg=decodeURIComponent(h.slice(q+5));}catch(_){return;}
  var ch=false;
  if(code&&msg.indexOf('كود')<0){msg+='\nكود التصميم: '+code;ch=true;}
  if(img&&msg.indexOf('صورة التصميم')<0){msg+='\nصورة التصميم: '+img;ch=true;}
  if(ch)a.setAttribute('href',h.slice(0,q+5)+encodeURIComponent(msg));
 }catch(_){}
},true);
}catch(e){}})();
// __tdSheetPrices3: card prices come from the Google Sheet (محمد يعدلها من الموبايل)
(function(){try{
var SHEET='1-6TDtmNj0neCYbJR28IfsUcj5c_F51z177ZS1wcFN80';
var M={'/bath.html':'BATH','/tv-units.html':'TV','/kitchens.html':'KITCHEN','/dressing.html':'DRESSING','/bedrooms.html':'BEDROOMS','/living.html':'LIVING','/dining.html':'DINING'};
function apply(map){
 var sec=M[location.pathname]||'';
 var cards=document.querySelectorAll('#gal .kcard,#gal .card');
 for(var i=0;i<cards.length;i++){
  var c=cards[i];
  var code=(c.getAttribute('data-code')||'').toUpperCase();
  var row=(code&&map[code])?map[code]:(sec?map[sec]:null);
  if(!row||!row.value)continue;
  var p=c.querySelector('.pprice');if(!p)continue;
  var lab=p.querySelector('.pl');if(lab&&row.label&&lab.textContent!==row.label)lab.textContent=row.label;
  var b=p.querySelector('b');if(!b)continue;
  var sp=b.querySelector('span[dir="ltr"]')||b.querySelector('span');
  if(sp&&sp.textContent!==row.value)sp.textContent=row.value;
 }
}
window.google=window.google||{};
window.google.visualization=window.google.visualization||{};
window.google.visualization.Query={setResponse:function(res){
 try{
  var t=res.table,map={};
  for(var i=0;i<t.rows.length;i++){
   var r=t.rows[i].c;
   var code=(r[0]&&r[0].v||'').toString().trim().toUpperCase();
   if(!code||code==='CODE')continue;
   map[code]={label:(r[3]&&r[3].v)||'',value:(r[2]&&r[2].v)||''};
  }
  apply(map);
  [1200,3000,6000,10000].forEach(function(d){setTimeout(function(){apply(map)},d)});
 }catch(e){}
}};
/* أسعار الشيت (تعديلات اللوحة) بتيجي بعد تحميل الصفحة، مش في المسار الحرج.
   prices.js المحلي فيه كل الأسعار، فالتأخير ده مش بيأثر على اللي بيشوفه الزائر. */
var __tdGo=function(){try{var s=document.createElement('script');
s.src='https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:json&sheet=prices&t='+Date.now();
document.head.appendChild(s);}catch(e){}};
if(document.readyState==='complete'){setTimeout(__tdGo,1200);}
else{window.addEventListener('load',function(){setTimeout(__tdGo,1200);});}
}catch(e){}})();;;;
/* __tdWaShare v5: كل زرار واتساب في أي كارت بياخد العنوان + الكود + لينك صورة يفتح */
;(function(){try{window.__tdWaShareLoaded=5;
var TEL='201017265996';
var ORIGIN=location.origin;
try{if(!window.__tdShareLoaded){window.__tdShareLoaded=1;var sh=document.createElement('script');sh.src=ORIGIN+'/share-files.js?t='+Date.now();document.head.appendChild(sh);}}catch(e){}
var FMT=/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff\u00a0]/g;
function norm(s){return String(s||'').replace(FMT,' ').replace(/\s+/g,' ').trim();}
function cardOf(a){
  var el=a,i,box=null;
  for(i=0;i<10&&el;i++){
    el=el.parentElement;
    if(!el)break;
    if(el.querySelector&&el.querySelector('img')&&norm(el.textContent).length>4){box=el;break;}
  }
  return box;
}
function codeOf(card){
  var c=card.getAttribute&&card.getAttribute('data-code');if(c)return norm(c);
  var m=norm(card.textContent).match(/كود\s*([A-Za-z]{2,4}\s*-\s*\d{1,5})/);
  if(m)return m[1].replace(/\s+/g,'');
  m=norm(card.textContent).match(/([A-Za-z]{2,4}-\d{1,5})/);
  if(m)return m[1];
  var id=card.getAttribute&&(card.getAttribute('data-id')||card.getAttribute('data-idc'));
  if(id)return /^[A-Za-z]{2,4}-/.test(id)?id:('TD-'+id);
  return '';
}
function titleOf(card,code){
  var sels=['.t b','.tdn','h3','b','.nm','.name'];
  for(var i=0;i<sels.length;i++){var e=card.querySelector(sels[i]);if(e){var t=norm(e.textContent);if(t&&t.length>2&&t!=='شغل منفذ'&&t!=='تصميم توضيحي'&&t!==code)return t;}}
  var im=card.querySelector('img');
  if(im){var a=norm(im.getAttribute('alt')||im.getAttribute('data-nm')||'');if(a&&a.length>2&&a!=='تصميم توضيحي')return a;}
  return code;
}
function imgLink(card,code){
  var im=card.querySelector('img');
  var src=im?(im.getAttribute('data-full')||im.getAttribute('src')||im.getAttribute('data-src')||''):'';
  if(/^https?:\/\//.test(src))return src;
  if(src&&src.indexOf('data:')!==0&&src.length>3){
    try{var u=new URL(src,location.href);if(/^https?:/.test(u.protocol))return u.href;}catch(e){}
  }
  if(code&&window.TD_SHARE&&window.TD_SHARE[code]){var _f=String(window.TD_SHARE[code]);if(_f.charAt(0)==='!')_f=_f.slice(1);return ORIGIN+'/'+_f;}
  return '';
}
function one(a){
  try{
    var sig0=a.getAttribute('data-tdwa');
    if(sig0&&sig0===a.getAttribute('href'))return;
    var card=cardOf(a);if(!card)return;
    var isPin=!!(card.closest&&card.closest('.pincard'));
    if(isPin&&!codeOf(card)){var pc=card.querySelector('.pcode');if(pc&&pc.textContent&&pc.textContent.trim()){card.setAttribute('data-code',pc.textContent.trim());}}
    var code=codeOf(card);
    var link=imgLink(card,code);
    if(isPin&&link&&link.indexOf('/pin/c/')>-1)link=link.replace('/pin/c/','/pin/');
    var title=titleOf(card,code||'');
    if(!code){
      if(!link)return;
      var t2='عايز تفاصيل عن: '+title+'\n'+link;
      var h2='https://wa.me/'+TEL+'?text='+encodeURIComponent(t2);
      if(a.getAttribute('href')!==h2)a.setAttribute('href',h2);
      a.setAttribute('data-tdwa',a.getAttribute('href')||'');
      return;
    }
    var txt='عايز تفاصيل عن: '+title+'\nكود '+code+(link?('\n'+link):'');
    if(!link){var a2=card.querySelector('img');if(a2){var s3=a2.getAttribute('data-full')||a2.getAttribute('src')||'';if(/^https?:\/\//.test(s3)){txt='عايز تفاصيل عن: '+title+'\nكود '+code+'\n'+s3;}}}
    var h='https://wa.me/'+TEL+'?text='+encodeURIComponent(txt);
    if(a.getAttribute('href')!==h)a.setAttribute('href',h);
    a.setAttribute('data-tdwa',a.getAttribute('href')||'');
  }catch(e){}
}
function ensureCodes(){
  try{
    var skg=document.getElementById('skGrid');
    if(skg){
      var skc=skg.querySelectorAll('.card');
      for(var zz=0;zz<skc.length;zz++){
        if(!skc[zz].getAttribute('data-code')){skc[zz].setAttribute('data-code','SK-'+(zz+1<10?'0':'')+(zz+1));}
      }
    }
    var MAP={'/bath.html':'BH','/tv-units.html':'TV','/kitchens.html':'KT','/dressing.html':'DR','/bedrooms.html':'BR','/living.html':'LV','/dining.html':'DN','/desks.html':'DK','/kids.html':'KD','/corners.html':'CN','/wardrobes.html':'WR','/library.html':'LB','/entry.html':'EN'};
    var pre=MAP[location.pathname]||MAP['/'+String(location.pathname).split('/').pop()];
    if(!pre){
      var ig=document.getElementById('illusGrid');
      if(ig){
        var cs=ig.querySelectorAll('.card');
        for(var q=0;q<cs.length;q++){
          if(cs[q].getAttribute('data-code'))continue;
          var kk=cs[q].getAttribute('data-k')||'';
          var mm=kk.match(/^il-(\d+)$/);
          if(mm){var num=parseInt(mm[1],10);cs[q].setAttribute('data-code','IL-'+(num<10?'0':'')+num);}
        }
      }
      return;
    }
    var gal=document.getElementById('gal');if(!gal)return;
    if(!window.TD_PICMAP){if(!window.__tdPmLoad2){window.__tdPmLoad2=1;var _s2=document.createElement('script');_s2.src='pic-map.js?v=20261225-1';_s2.onload=function(){setTimeout(ensureCodes,80);};document.head.appendChild(_s2);}return;}
    var cards=gal.querySelectorAll('.kcard');
    var __r={};(function(){var pm=window.TD_PICMAP||{};for(var k in pm){try{var f=String(pm[k]).split('/').pop();if(f&&!__r[f])__r[f]=k;}catch(e){}}})();
    for(var i=0;i<cards.length;i++){
      if(cards[i].closest&&cards[i].closest('.pincard'))continue;
      if(!cards[i].getAttribute('data-code')){var _im=cards[i].querySelector('img');var _f='';if(_im){_f=String(_im.getAttribute('src')||_im.getAttribute('data-full')||'').split('/').pop().split('?')[0];}if(_f&&__r[_f]){cards[i].setAttribute('data-code',__r[_f]);cards[i].setAttribute('id',__r[_f]);continue;}}
      if(!cards[i].getAttribute('data-code')){cards[i].setAttribute('data-code',pre+'-'+(i+1<10?'0':'')+(i+1));}
    }
  }catch(e){}
}
function ensureButtons(){
  try{
    var gal=document.getElementById('gal');if(!gal)return;
    var cards=gal.querySelectorAll('.kcard');
    for(var i=0;i<cards.length;i++){
      var c=cards[i];
      if(c.closest&&c.closest('.pincard'))continue;
      if(c.querySelector('a[href*="wa.me"],a[href*="api.whatsapp.com"]'))continue;
      var a=document.createElement('a');
      a.className='wbtn';a.target='_blank';a.rel='noopener';
      a.setAttribute('href','https://wa.me/'+TEL);
      a.textContent='اطلب تفاصيل';
      a.style.cssText='display:inline-block;margin:8px 6px 0;padding:8px 14px;border-radius:10px;background:#25d366;color:#08331a;font-weight:800;font-size:13px;text-decoration:none';
      c.appendChild(a);
    }
  }catch(e){}
}
function run(){
  try{
    ensureCodes();
    ensureButtons();
    var as=document.querySelectorAll('.card a[href*="wa.me"],.kcard a[href*="wa.me"],.card a[href*="api.whatsapp.com"],.kcard a[href*="api.whatsapp.com"]');
    for(var i=0;i<as.length;i++)one(as[i]);
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[200,600,1200,2000,3000,4500,6000,8000,10000,13000,16000,20000].forEach(function(t){setTimeout(run,t);});
try{
  var __tdq=0;
  var mo=new MutationObserver(function(){if(__tdq)return;__tdq=setTimeout(function(){__tdq=0;run();},350);});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){try{mo.disconnect();}catch(e){}},15000);
}catch(e){}
document.addEventListener('click',function(ev){
  var t=ev.target;while(t&&t!==document&&!(t.tagName==='A'))t=t.parentNode;
  if(!t||t===document)return;
  var h=t.getAttribute('href')||'';
  if(h.indexOf('wa.me')<0&&h.indexOf('api.whatsapp.com')<0)return;
  one(t);
},true);
}catch(e){}})();

/* __tdGalFill v1: يضمن إن كل صور القسم ظاهرة (كروت الصفحة الثابتة + كل صفوف gal-data) */
;(function(){try{
var MAP={'/bath.html':'bath','/tv-units.html':'tv','/kitchens.html':'kitchen','/dressing.html':'dressing','/bedrooms.html':'bedroom','/living.html':'living','/dining.html':'dining','/desks.html':'desk','/kids.html':'kids','/corners.html':'corners','/wardrobes.html':'wardrobe','/library.html':'library','/entry.html':'entry'};
var key=MAP[location.pathname]||MAP['/'+String(location.pathname).split('/').pop()];
if(!key)return;
var tries=0;
function fill(){
 try{
  tries++;
  if(!window.TD_GAL||!window.TD_GAL[key]){
   if(!window.__tdGld){window.__tdGld=1;var s=document.createElement('script');s.src='gal-data.js?v=20261230-a';document.head.appendChild(s);}
   return false;
  }
  var gal=document.getElementById('gal');if(!gal)return false;
  var base=gal.querySelector('.kcard');if(!base)return false;
  var arr=window.TD_GAL[key],added=0;
  /* حقن الكروت على دفعات 50: نفس الكروت ونفس الترتيب، بس الـmain thread مبيتجمّدش */
  var _i=0,_CH=50;
  /* فهرس صور المعرض مرة واحدة — بدل مسح الـDOM لكل كارت (كان O(n²)) */
  var __srcs=[];
  (function(){var ims=gal.querySelectorAll('img');for(var j=0;j<ims.length;j++){__srcs.push((ims[j].getAttribute('src')||'')+' '+(ims[j].getAttribute('data-full')||''));}})();
  function _batch(){
   var _end=Math.min(_i+_CH,arr.length);
   for(;_i<_end;_i++){
    var i=_i;
   var id=String(arr[i][0]),tt=arr[i][1];
   var dup=false;
   /* التكرار بيتقاس بالصورة نفسها مش بالعنوان: صور مختلفة ممكن يكون ليها نفس الوصف */
   if(!dup){var __bid=String(id).split('/').pop();
   for(var j=0;j<__srcs.length;j++){if(__srcs[j].indexOf(__bid)>-1){dup=true;break;}}}
   if(dup)continue;
   var c=base.cloneNode(true);
   c.removeAttribute('data-pp');c.removeAttribute('data-code');c.removeAttribute('id');
   var __cd2=(arr[i]&&arr[i][2])||'';if(__cd2){c.setAttribute('data-code',__cd2);c.setAttribute('id',__cd2);}
   c.setAttribute('data-gal','1');
   var _wl=c.querySelectorAll('a[href*="wa.me"],a[href*="api.whatsapp.com"]');
   for(var _w=0;_w<_wl.length;_w++){var _a=_wl[_w];try{
     var _h=_a.getAttribute('href')||'';var _ix=_h.indexOf('text=');
     if(_ix>-1){var _ln=decodeURIComponent(_h.slice(_ix+5)).split('\n');
       if(_ln.length>2){_ln[2]=id;} if(_ln.length>1){_ln[1]=tt;}
       _a.setAttribute('href',_h.slice(0,_ix+5)+encodeURIComponent(_ln.join('\n')));}
   }catch(e){}}
   var im=c.querySelector('img');
   if(im){im.removeAttribute('data-src');var __full2=id.indexOf('http')===0?window.__tdGalUrl(id):('https://lh3.googleusercontent.com/d/'+id+(innerWidth<760?'=w400':'=w800'));var __th2=/\/g\/gal-\d+\.\w+$/.test(__full2)?__full2.replace('/g/gal-','/thumbs/gal-'):('https://topdesign-eg.github.io/thumbs/'+__full2.split('/').pop());im.setAttribute('data-full',__full2);im.onerror=function(){this.onerror=null;var f=this.getAttribute('data-full');if(f)this.setAttribute('src',f);};im.setAttribute('src',__th2.indexOf('/thumbs/')>-1?__th2:__full2);if(c.tagName==='A'){c.setAttribute('href',__full2);c.setAttribute('target','_blank');c.setAttribute('rel','noopener');}im.setAttribute('alt',tt);im.setAttribute('data-nm',tt);im.setAttribute('loading','lazy');im.removeAttribute('srcset');}
   var d=c.querySelector('.tdn');if(!d){d=document.createElement('div');d.className='tdn';c.appendChild(d);}if(d){d.textContent=tt;d.style.textDecoration='none';d.style.color='#2f2a22';d.style.fontWeight='700';d.style.fontSize='13px';d.style.lineHeight='1.35';d.style.padding='6px 2px 2px';d.style.textAlign='right';d.style.display='block';}c.style.textDecoration='none';if(!c.querySelector('.pprice')){var _pr=document.querySelector('#gal .pprice');if(_pr){var _pc=_pr.cloneNode(true);var _wb=c.querySelector('.wbtn');if(_wb&&_wb.parentNode===c){c.insertBefore(_pc,_wb);}else{c.appendChild(_pc);}}}
   gal.appendChild(c);added++;
   try{var __i2=c.querySelector('img');if(__i2)__srcs.push((__i2.getAttribute('src')||'')+' '+(__i2.getAttribute('data-full')||''));}catch(e){}
   }
   if(_i<arr.length){setTimeout(_batch,document.hidden?0:16);}
   else{try{window.dispatchEvent(new Event('tdgal:ready'));}catch(e){}}
  }
  _batch();
  return true;
 }catch(e){return false;}
}
function tick(){if(tries>60)return;var ok=fill();if(!ok)setTimeout(tick,300);}
tick();
window.addEventListener('tdgal:ready',function(){try{fill();}catch(e){}});
function mirrorPrice(){try{
 var src=null,all=document.querySelectorAll('#gal .kcard');
 for(var i=0;i<all.length;i++){if(!all[i].getAttribute('data-gal')&&all[i].querySelector('.pprice')){src=all[i].querySelector('.pprice');break;}}
 if(!src)return;
 for(var j=0;j<all.length;j++){var c=all[j];if(!c.getAttribute('data-gal')||c.querySelector('.pprice'))continue;
  var pc=src.cloneNode(true);var wb=c.querySelector('.wbtn');if(wb&&wb.parentNode===c){c.insertBefore(pc,wb);}else{c.appendChild(pc);}
  var tt2=c.querySelector('.tdn');if(tt2&&pc.parentNode===c&&pc.previousElementSibling!==tt2){c.insertBefore(tt2,pc);}}
}catch(e){}}
[1200,3000,6000,10000].forEach(function(ms){setTimeout(mirrorPrice,ms);});
window.addEventListener('load',function(){setTimeout(function(){fill();},250);});
setTimeout(function(){fill();},1500);setTimeout(function(){fill();},4000);
}catch(e){}})();

/* __tdImgCodes v5: HD codes for hero + category covers, chips visible only in edit mode */
(function(){try{
 if(window.__tdImgCodes)return; window.__tdImgCodes=1;
 function editOn(){try{var v=localStorage.getItem('td_edit_on');return !!(v&&v!=='0'&&v!=='false');}catch(e){return false;}}
 var H=window.TD_HERO||{},hk=Object.keys(H),C=window.TD_COVERS||{},ck=Object.keys(C);
 if(!hk.length&&!ck.length)return;
 var codeOf={},nameOf={},i;
 for(i=0;i<hk.length;i++){codeOf[H[hk[i]]]='HD-'+('0'+(i+1)).slice(-2);nameOf[H[hk[i]]]=hk[i];}
 for(i=0;i<ck.length;i++){codeOf[C[ck[i]]]='HD-'+('0'+(i+4)).slice(-2);nameOf[C[ck[i]]]=ck[i];}
 var NM={kitchen:'مطابخ',dressing:'دريسنج روم',bedroom:'غرف نوم',living:'ريسبشن',dining:'سفرة',corner:'أركان',tv:'وحدات تلفزيون',wardrobe:'دولاب',desk:'مكاتب',tables:'طرابيزات',kids:'غرف أطفال',library:'مكتبات',entry:'مداخل',bath:'حمامات'};
 function linkFor(c){var f=(window.TD_SHARE||{})[c]||'';return f?('https://topdesign-eg.github.io/'+f):'';}
 function chipFor(code,name,extra){
  var a=document.createElement('a');
  a.className='hdchip'; a.href='https://wa.me/201017265996?text='+encodeURIComponent('عايز تفاصيل عن: '+name+' (كود '+code+')\n'+linkFor(code));
  a.target='_blank'; a.rel='noopener'; a.textContent='كود '+code;
  a.style.cssText='z-index:9;background:rgba(20,16,12,.85);color:#fff;font:700 10px/1.4 system-ui,-apple-system,sans-serif;padding:3px 6px;border-radius:999px;text-decoration:none;white-space:nowrap;'+(extra||'');
  a.addEventListener('click',function(e){e.stopPropagation();});
  return a;
 }
 function clear(){var els=document.querySelectorAll('.hdchip');for(var q=0;q<els.length;q++){if(els[q].parentNode)els[q].parentNode.removeChild(els[q]);}}
 function run(){
  if(!editOn()){clear();return;}
  var img=document.getElementById('heroImg');
  if(img){
   var src=img.getAttribute('src')||'', code=codeOf[src], vis=document.querySelector('.slide-vis');
   if(code&&vis){
    if(!vis.style.position)vis.style.position='relative';
    var b=vis.querySelector('.hdchip');
    if(!b){b=chipFor(code,NM[nameOf[src]]||'تصميم توب ديزاين','position:absolute;bottom:10px;left:10px;');vis.appendChild(b);}
   }
  }
  var row=document.querySelector('.tdcats');
  if(!row)return;
  var tiles=row.querySelectorAll('button');
  for(var j=0;j<tiles.length;j++){
   var t=tiles[j]; if(t.getAttribute('data-hdw'))continue;
   var im=t.querySelector('img'); if(!im)continue;
   var s2=im.getAttribute('src')||'', c2=codeOf[s2]; if(!c2)continue;
   if(!linkFor(c2))continue;
   t.setAttribute('data-hdw',c2);
   var wrap=document.createElement('div');
   wrap.className='tdcw';
   wrap.style.cssText='position:relative;display:inline-flex;flex-direction:column;align-items:center;flex:0 0 auto';
   t.parentNode.insertBefore(wrap,t); wrap.appendChild(t);
   wrap.appendChild(chipFor(c2,NM[nameOf[s2]]||'تصميم توب ديزاين','position:absolute;top:-3px;left:50%;transform:translateX(-50%);font-size:8.5px;padding:2px 5px;'));
  }
 }
 function boot(){run();setTimeout(run,1200);setTimeout(run,3000);window.addEventListener('storage',run);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}})();

/* __tdDedupe v1: remove gallery cards that repeat an image already shown (same file or same data URL) */
(function(){try{
 if(window.__tdDedupe)return; window.__tdDedupe=1;
 function keyOf(card){
  if(card&&card.getAttribute&&card.getAttribute('data-gal'))return '';
  if(card&&card.closest&&card.closest('.pincard'))return ''; /* كروت pin ليها كود وملفها من pin-illus.json — متتشالش بالتكرار */
  var im=card.querySelector('img'); if(!im)return '';
  var src=im.getAttribute('src')||im.getAttribute('data-src')||'';
  if(!src)return '';
  if(src.indexOf('data:')===0)return 'd:'+src.slice(0,160);
  var f=src.split('?')[0].split('#')[0].split('/').pop();
  return f?('f:'+f):('u:'+src);
 }
 function run(){
  var gal=document.getElementById('gal'); if(!gal)return 0;
  var cards=gal.querySelectorAll('.kcard'); var seen={},removed=0;
  for(var i=0;i<cards.length;i++){
   var k=keyOf(cards[i]); if(!k)continue;
   if(seen[k]){ cards[i].parentNode.removeChild(cards[i]); removed++; }
   else seen[k]=1;
  }
  return removed;
 }
 function boot(){run();setTimeout(run,700);setTimeout(run,1800);setTimeout(run,3500);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}})();

/* __tdHostImages v1: when a card's WhatsApp link is a hosted file, show that same file in the card */
(function(){try{
 if(window.__tdHostImages)return; window.__tdHostImages=1;
 var ORIGIN='https://topdesign-eg.github.io';
 function run(){
  var cards=document.querySelectorAll('#gal .kcard');
  for(var i=0;i<cards.length;i++){
   if(cards[i].getAttribute('data-gal'))continue;
   var a=cards[i].querySelector('a[href*="wa.me"]'); if(!a)continue;
   var t=''; try{t=decodeURIComponent(a.getAttribute('href').split('text=')[1]||'');}catch(e){continue;}
   var lines=t.split('\n'); var link=lines[2]||'';
   if(link.indexOf(ORIGIN+'/')!==0)continue;
   var im=cards[i].querySelector('img'); if(!im)continue;
   if(im.getAttribute('src')===link)continue;
   im.setAttribute('src',link);
  }
 }
 function boot(){run();setTimeout(run,1200);setTimeout(run,2500);setTimeout(run,4500);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}})();

/* __tdMoreCodes v1: WF codes on real-work slides, CT codes on catalog thumbnails (edit mode only) */
(function(){try{
 if(window.__tdMoreCodes)return; window.__tdMoreCodes=1;
 function editOn(){try{var v=localStorage.getItem('td_edit_on');return !!(v&&v!=='0'&&v!=='false');}catch(e){return false;}}
 function linkFor(c){var f=(window.TD_SHARE||{})[c]||'';return f?('https://topdesign-eg.github.io/'+f):'';}
 function chipFor(code,name,extra){
  var a=document.createElement('a');
  a.className='hdchip';
  a.href='https://wa.me/201017265996?text='+encodeURIComponent('عايز تفاصيل عن: '+name+' (كود '+code+')\n'+linkFor(code));
  a.target='_blank'; a.rel='noopener'; a.textContent='كود '+code;
  a.style.cssText='z-index:9;background:rgba(20,16,12,.85);color:#fff;font:700 10px/1.4 system-ui,-apple-system,sans-serif;padding:3px 6px;border-radius:999px;text-decoration:none;white-space:nowrap;'+(extra||'');
  a.addEventListener('click',function(e){e.stopPropagation();});
  return a;
 }
 function clearOur(){var els=document.querySelectorAll('.hdchip[data-mc]');for(var i=0;i<els.length;i++){if(els[i].parentNode)els[i].parentNode.removeChild(els[i]);}}
 function run(){
  if(!editOn()){clearOur();return;}
  var i;
  var sl=document.querySelectorAll('.gslide');
  for(i=0;i<sl.length;i++){
   var code='WF-'+('0'+(i+1)).slice(-2); if(!linkFor(code))continue;
   var im=sl[i].querySelector('img'); var nm=(im&&im.getAttribute('alt'))||'شغل منفذ';
   var host=sl[i]; if(!host.style.position)host.style.position='relative';
   if(!host.querySelector('.hdchip[data-mc="wf"]')){var a=chipFor(code,nm,'position:absolute;top:8px;left:8px;');a.setAttribute('data-mc','wf');host.appendChild(a);}
  }
  var ct=document.querySelectorAll('.cthumb');
  for(i=0;i<ct.length;i++){
   var c2='CT-'+('0'+(i+1)).slice(-2); if(!linkFor(c2))continue;
   var im2=ct[i].querySelector('img'); var nm2=(im2&&im2.getAttribute('alt'))||'قسم';
   var h2=ct[i]; if(!h2.style.position)h2.style.position='relative';
   if(!h2.querySelector('.hdchip[data-mc="ct"]')){var b=chipFor(c2,nm2,'position:absolute;top:4px;left:4px;');b.setAttribute('data-mc','ct');h2.appendChild(b);}
  }
 }
 function boot(){run();setTimeout(run,1200);setTimeout(run,2800);setTimeout(run,4500);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}})();

/* v66: keep the category strip right below the hero banner, whatever builds it */
(function(){
 function tdfixCat(){
  var w=document.querySelector('.tdcats');
  var h=document.querySelector('.slider')||document.querySelector('.slides');
  if(!w||!h)return;
  if(h.tagName!=='SECTION'&&h.closest){var s=h.closest('section');if(s)h=s;}
  if(!h.parentNode)return;
  if(w!==h.nextSibling&&(w.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING)){h.parentNode.insertBefore(w,h.nextSibling);}
 }
 var n=0,iv=setInterval(function(){tdfixCat();if(++n>40)clearInterval(iv);},250);
 document.addEventListener('DOMContentLoaded',tdfixCat);
 window.addEventListener('load',tdfixCat);
 window.addEventListener('resize',tdfixCat);
})();

/* v70: mobile hero sizing, injected as its own stylesheet so it always wins */
(function(){try{window.__tdBase=((document.currentScript&&document.currentScript.src)||'').replace(/[^\/]*$/,'');}catch(e){}})();
(function(){try{var s=document.createElement('style');s.id='td-mobile-hero';s.textContent="@media(max-width:430px){.slider{min-height:0!important}.slide.gslide{height:396px!important}.slide .slide-vis{width:148px!important;min-height:0!important}.slide .slide-in{padding:14px 14px 18px!important;gap:10px!important}.tdcats{padding-top:10px!important;padding-bottom:10px!important;border-bottom:0!important;border-top:1px solid #eadfca}}/* compact card body (title/code/price/actions) */:is(.card,.kcard) .t{padding:8px 10px 10px!important}:is(.card,.kcard) .t>b{font-size:12px!important;line-height:1.35!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}:is(.card,.kcard) .t>.c{font-size:10.5px!important;line-height:1.35!important;margin:1px 0 4px!important}:is(.card,.kcard) .tdn{font-size:11px!important;line-height:1.35!important;margin:4px 0 0!important}:is(.card,.kcard) .pprice{padding:0 0 2px!important}:is(.card,.kcard)>.pprice{padding:6px 10px 2px!important}:is(.card,.kcard) .pprice .pl{font-size:9px!important;line-height:1.3!important;margin:0 0 1px!important}:is(.card,.kcard) .pprice b{font-size:12.5px!important;line-height:1.3!important}:is(.card,.kcard) .pprice b .pc{font-size:9px!important}:is(.card,.kcard) .tdact{padding:6px 0 0!important;gap:6px!important;margin:0!important;flex-wrap:nowrap!important;align-items:center!important}:is(.card,.kcard)>.tdact{padding:6px 10px 8px!important}:is(.card,.kcard) .tdact .ac{flex:1 1 auto!important;min-width:0!important;height:30px!important;min-height:30px!important;max-height:30px!important;padding:0 6px!important;font-size:11px!important;line-height:30px!important;border-radius:8px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}:is(.card,.kcard) .tdact .hr{flex:0 0 28px!important;width:28px!important;height:30px!important;min-height:30px!important;border-radius:8px!important}:is(.card,.kcard) .tdact .hr svg{width:14px!important;height:14px!important}/* one tidy action row: heart + add-to-cart + ask-on-whatsapp */:is(.card) .t{display:grid!important;grid-template-columns:1fr auto!important;column-gap:6px!important;align-items:end!important}:is(.card) .t>b,:is(.card) .t>.c,:is(.card) .t>.pprice{grid-column:1/-1!important}:is(.card) .t>.tdact{grid-column:1!important}:is(.card) .t>.wbtn{grid-column:2!important;align-self:end!important;margin-top:6px!important;height:30px!important;min-height:30px!important;line-height:30px!important;font-size:10.5px!important;padding:0 9px!important}:is(.card) .tdact .ac{font-size:10.5px!important}:is(.card) .tdact .hr{flex:0 0 24px!important;width:24px!important}:is(.card,.kcard){position:relative!important}/* keep the badge above the absolutely-positioned photo *//* v104: top bar matched to the reference banner */.tdann{background:#0d0b09!important;color:#f3e3bd!important;padding:7px 8px!important;white-space:normal!important;direction:rtl!important;overflow:visible!important;background-image:none!important;border-bottom:1px solid #e8c97a1a!important}.tdann>div{animation:none!important;display:block!important;width:100%!important;transform:none!important;white-space:normal!important;gap:0!important}.tdann>div>span{display:none!important}.tdann span:after{content:none!important}.tdnb{position:relative;max-width:1180px;margin:0 auto;border-radius:20px;border:1px solid #e8c97a66;background:#221b13;box-shadow:0 0 28px #e8c97a26,0 4px 16px #000000b3,inset 0 0 46px #00000052,inset 0 0 20px #e8c97a14}.tdnb::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-color:#221b13}.tdnb::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1px 0 #ffeec880,inset 0 -2px 0 #ffe8b45c}.tdnb-in{position:relative;z-index:2;display:flex!important;animation:none!important;white-space:normal!important;align-items:center;justify-content:space-between;gap:7px;padding:10px 15px;direction:ltr}.tdnb-badge{position:relative;display:inline-flex!important;animation:none!important;align-items:center;gap:9px;height:52px;padding:0 15px 0 19px;border-radius:999px;background:linear-gradient(180deg,#6d4c15 0%,#bd9039 14%,#f4d893 44%,#d7b165 60%,#976f26 84%,#5e4212 100%);border:1px solid #ffe6b0e6;box-shadow:0 0 28px #e8c97a99,0 3px 10px #00000099,inset 0 1px 0 #ffffffb3,inset 0 -4px 10px #00000073;white-space:nowrap;flex:0 0 auto}.tdnb-badge::after{content:'';position:absolute;inset:3px;border-radius:999px;border:1px solid #fff2c759;pointer-events:none}.tdnb-flame{display:block!important;width:32px;height:36px;flex:0 0 32px;filter:drop-shadow(0 1px 6px #ff962866)}.tdnb-off{font-size:17px;font-weight:900;color:#fff;text-shadow:0 1px 3px #00000080}.tdnb-div{display:block!important;padding:0!important;width:1px;height:36px;align-self:center;flex:0 0 1px;background:linear-gradient(180deg,transparent,#e8c97ab3,transparent);margin:0 4px}.tdnb-ship{display:inline-flex!important;animation:none!important;align-items:center;gap:8px;height:54px;padding:0 10px;border-radius:12px;border:1px solid #f0d696b8;background:linear-gradient(180deg,#54483af5,#221d17f5);box-shadow:inset 0 1px 0 #ffeec83d,0 2px 10px #00000080;white-space:nowrap;flex:0 0 auto}.tdnb-ship svg.ic{width:25px;height:25px;flex:0 0 25px;stroke:#e8c97a;fill:none;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}.tdnb-shiptxt{display:flex!important;flex-direction:column;line-height:1.22;text-align:right;direction:rtl}.tdnb-shiptxt b{font-size:13.5px;font-weight:900;color:#f8eed6}.tdnb-shiptxt i{font-style:normal;font-size:10.5px;font-weight:700;color:#c6b492}.tdnb-3d{display:block!important;width:112px;height:auto;flex:0 0 112px;margin:0 -2px;mix-blend-mode:screen;pointer-events:none;transform:translateY(-4px)}.tdnb-cta{position:relative;display:inline-flex!important;animation:none!important;align-items:center;justify-content:center;width:168px;height:68px;flex:0 0 168px;text-decoration:none;transform:rotate(-11deg);filter:drop-shadow(0 6px 14px #000000b3) drop-shadow(0 0 22px #e8c97a80)}.tdnb-cta svg.tg{position:absolute;inset:0;width:100%;height:100%}.tdnb-tagt{position:relative;z-index:2;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:1px;direction:rtl;padding:0 6px 0 20px}.tdnb-tagt span{font-size:13.5px;font-weight:900;color:#3b2a0e;line-height:1.18;white-space:nowrap;display:inline-flex;align-items:center;gap:5px}.tdnb-icons{display:flex!important;align-items:center;gap:10px;flex:0 0 auto;margin-left:auto}.tdnb-icons svg{width:26px;height:26px;stroke:#f6dc9e;fill:none;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}@media(max-width:1024px){.tdnb-icons{display:none!important}.tdnb-3d{width:88px;flex-basis:88px}.tdnb-off{font-size:15px}.tdnb-flame{width:26px;height:30px;flex-basis:26px}.tdnb-badge{gap:7px;padding:0 13px 0 16px}.tdnb-cta{width:150px;flex-basis:150px;height:62px}.tdnb-tagt span{font-size:12.5px}.tdnb-ship{height:48px;padding:0 9px;gap:7px;flex:1 1 auto;min-width:0;max-width:300px}.tdnb-ship svg.ic{width:21px;height:21px;flex-basis:21px}.tdnb-shiptxt b{font-size:13px}.tdnb-shiptxt i{font-size:10px}.tdnb-div{height:30px}}@media(max-width:820px){.tdnb-3d{display:none!important}.tdnb-div{display:none!important}.tdnb-shiptxt i{display:none!important}.tdnb-ship{max-width:240px}.tdnb-badge{height:46px}}@media(max-width:640px){.tdann{padding:4px 6px!important}.tdnb{border-radius:12px}.tdnb span{padding:0!important}.tdnb-in{flex-wrap:nowrap!important;justify-content:space-between!important;gap:6px;padding:5px 10px 5px 8px;min-height:44px}.tdnb-badge{height:30px;padding:0 8px 0 9px;gap:4px;flex:0 0 auto}.tdnb-off{font-size:11px}.tdnb-flame{width:13px;height:15px;flex:0 0 13px}.tdnb-ship{flex:1 1 auto;min-width:0;max-width:170px;height:30px;padding:0 5px;gap:4px;justify-content:center;border-radius:8px}.tdnb-ship svg.ic{width:14px;height:14px;flex:0 0 14px}.tdnb-shiptxt b{font-size:10.5px}.tdnb-shiptxt i{display:none!important}.tdnb-cta{width:auto;flex:0 0 auto;height:34px;padding:0 14px;margin:0;transform:rotate(-3deg)}.tdnb-tagt span{font-size:10.5px;gap:3px}.tdnb-tagt span svg{width:7px!important;height:9px!important;flex-basis:7px!important}}.tdnb-short{display:none!important}@media(max-width:820px){.tdnb-long{display:none!important}.tdnb-short{display:inline-flex!important}}/* the code line lives in the image viewer only, never on the card */.tdpdp-code{display:inline-block;margin:6px 0 0;padding:3px 10px;border-radius:999px;background:#f4efe4;color:#6b6257;font-size:11.5px;font-weight:700;direction:rtl}#pdp .bar>b{display:none!important}.tdpdp-meta{flex:1 1 auto;min-width:0;font-size:11.5px;font-weight:700;color:#6b6257;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:rtl}#pdp .bar{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important}#pdp .bar>.tdpdp-meta{flex:1 1 100%!important;order:0!important;text-align:right!important}#pdp .bar>.tdhr{flex:0 0 40px!important;order:3!important}#pdp .bar>.tdpc{flex:0 0 auto!important;order:2!important}#pdp .bar>a{flex:0 0 auto!important;order:1!important}#pdp .bar>.tdpdp-meta{order:0!important}#pdp .pi{padding-bottom:126px!important}:is(.card,.kcard) .t>.c,:is(.card,.kcard) .tdcode{display:none!important}/* real-work cards: one label only (the ::after duplicate is switched off) */#realwork .card .wbtn::after{content:none!important;display:none!important}#realwork .card .wbtn{height:30px!important;min-height:30px!important;line-height:30px!important;font-size:11px!important;padding:0 9px!important}#grid .card .wbtn,#illustrative .card .wbtn{height:30px!important;min-height:30px!important;line-height:30px!important;font-size:10.5px!important}.ph .tag,.ph .ktag{position:absolute!important;z-index:3!important}.ph img{z-index:0!important}/* heart sits on the photo, out of the button row */:is(.card,.kcard) .tdact .hr{position:absolute!important;top:8px!important;left:8px!important;flex:none!important;width:32px!important;height:32px!important;min-height:32px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 2px 10px #00000026!important;z-index:4!important}:is(.card,.kcard) .tdact .ac{white-space:nowrap!important}:is(.card) .t>.wbtn{white-space:nowrap!important}:is(.card,.kcard) .wbtn{height:26px!important;min-height:26px!important;line-height:26px!important;font-size:11px!important;padding:0 8px!important;margin-top:5px!important;border-radius:8px!important}/* square card images everywhere */.ph,#realwork .card .ph,.grid .card .ph{height:auto!important;aspect-ratio:1/1!important;overflow:hidden!important}.ph img,#realwork .card .ph img,.grid .card .ph img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}.kcard{aspect-ratio:auto!important}.kcard>img,.kcard img{aspect-ratio:1/1!important;height:auto!important;width:100%!important;object-fit:cover!important}/* smaller floating buttons on phones */@media(max-width:600px){.wafloat{width:40px!important;height:40px!important;left:8px!important;bottom:70px!important}.callfloat{width:46px!important;height:46px!important;left:64px!important;bottom:74px!important}}";document.head.appendChild(s);}catch(e){}})();

/* v77: floating contact buttons fade out whenever they would cover a real button */
(function(){var raf=null;
function fabs(){return [].slice.call(document.querySelectorAll('.wafloat,.callfloat,.tdc-fab'));}
var SEL='.tdact a,.tdact button,.wbtn,.btn,a.btn,button,.svc-sec .fact,.svc-sec b,.svc-sec span,.facts .fact,.tdtrust b';
function nearControls(fs){
 var out=[],pts=[[.5,.5],[.12,.12],[.88,.12],[.12,.88],[.88,.88]];
 for(var i=0;i<fs.length;i++){
  var r=fs[i].getBoundingClientRect(); if(!r.width) continue;
  for(var k=0;k<pts.length;k++){
   var x=r.left+r.width*pts[k][0], y=r.top+r.height*pts[k][1];
   var els=document.elementsFromPoint?document.elementsFromPoint(x,y):[];
   for(var j=0;j<els.length;j++){
    var e=els[j]; if(!e||e.nodeType!==1) continue;
    if(e.closest&&e.closest('.wafloat,.callfloat,.tdc-fab')) continue;
    var host=e.closest?e.closest('.pincard,.kcard,.card,figure'):null;
    if(host){var ctr=host.querySelectorAll(SEL);for(var q=0;q<ctr.length;q++)out.push(ctr[q]);}
    else if(e.closest&&e.closest(SEL)) out.push(e);
   }
  }
 }
 return out;
}
function check(){raf=null;var fs=fabs();if(!fs.length)return;var ts=nearControls(fs);var hide=false;
 for(var i=0;i<fs.length&&!hide;i++){var f=fs[i].getBoundingClientRect();
  for(var j=0;j<ts.length;j++){var t=ts[j].getBoundingClientRect();
   if(t.width<12||t.height<12||t.bottom<0||t.top>innerHeight)continue;
   var ox=Math.min(t.right,f.right)-Math.max(t.left,f.left),oy=Math.min(t.bottom,f.bottom)-Math.max(t.top,f.top);
   if(ox>2&&oy>2){hide=true;break;}}}
 fs.forEach(function(e){e.style.transition='opacity .15s';e.style.opacity=hide?'0':'';e.style.pointerEvents=hide?'none':'';});}
var __ckT=null;
function kick(){if(__ckT)clearTimeout(__ckT);__ckT=setTimeout(function(){if(!raf)raf=requestAnimationFrame(check);},120);}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);
addEventListener('load',check);[800,1600,3000,5000,8000].forEach(function(t){setTimeout(check,t)});
})();

/* v88: على الموبايل الزراير العايمة أصغر وملزوقة في الحرف، ومساحة سفلية في الفوتر
   عشان آخر صف كروت وأسعاره يبقى فوقهم ومفيش كارت أو سعر مغطّى */
(function(){try{
 var s=document.createElement('style');s.id='td-fab-mobile';
 s.textContent='@media(max-width:820px){'+
  'html body a.wafloat{width:44px!important;height:44px!important;left:8px!important;bottom:calc(78px + env(safe-area-inset-bottom,0px))!important;box-shadow:0 4px 12px rgba(31,170,89,.35)!important;opacity:1}'+
  'html body a.wafloat svg{width:22px!important;height:22px!important}'+
  'html body a.tdc-fab{width:44px!important;height:44px!important;left:8px!important;bottom:calc(128px + env(safe-area-inset-bottom,0px))!important;padding:0!important;border-radius:50%!important;justify-content:center!important;gap:0!important}'+
  'html body a.tdc-fab .tdc-lbl{display:none!important}'+
  'html body a.tdc-fab svg{width:22px!important;height:22px!important}'+
  'html body #toTop{left:8px!important;bottom:calc(178px + env(safe-area-inset-bottom,0px))!important;width:40px!important;height:40px!important}'+
  'html body .foot,html body .pfoot{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))!important}'+
  'html body .note{padding-left:64px!important;padding-right:12px!important}'+
  '}';
 document.head.appendChild(s);
}catch(e){}})();

/* v86: show the card's code inside the image viewer */
(function(){
 function codeOf(card){var e=card.querySelector('.tdcode,.c');
  if(e){var t=(e.textContent||'').trim();var k=t.lastIndexOf('كود');if(k>=0)t=t.slice(k+3).trim();return t;}
  return (card.getAttribute('data-code')||'').trim();}
 function paint(){var d=document.getElementById('pdp');if(!d||!d.classList.contains('on'))return;
  var img=d.querySelector('img.big');if(!img)return;var src=img.getAttribute('src')||'';
  var h2=d.querySelector('h2');var title=h2?(h2.textContent||'').trim():'';
  var cards=[].slice.call(document.querySelectorAll('.card,.kcard'));var hit=null,i,im,s;
  for(i=0;i<cards.length&&!hit;i++){im=cards[i].querySelector('img');s=im?im.getAttribute('src'):'';if(s&&src&&s===src)hit=cards[i];}
  if(!hit&&title){for(i=0;i<cards.length&&!hit;i++){var b=cards[i].querySelector('b,.tdn');if(b&&(b.textContent||'').trim()===title)hit=cards[i];}}
  var code=hit?codeOf(hit):'';
  var chip=d.querySelector('.tdpdp-code');
  if(!chip){chip=document.createElement('div');chip.className='tdpdp-code';
   if(h2&&h2.parentNode)h2.parentNode.insertBefore(chip,h2.nextSibling);else{var pi=d.querySelector('.pi');if(pi)pi.appendChild(chip);}}
  var ok=/^[A-Za-z]{1,4}[-\s]?\d{1,4}$/.test(code);
  chip.textContent=ok?('كود '+code):'';chip.style.display=ok?'inline-block':'none';
  var bar=d.querySelector('.bar');
  if(bar){var meta=bar.querySelector('.tdpdp-meta');
   if(!meta){meta=document.createElement('span');meta.className='tdpdp-meta';var pc=bar.querySelector('.tdpc');
    if(pc&&pc.parentNode)bar.insertBefore(meta,pc);else bar.appendChild(meta);}
   var cat='';
   if(hit){var ce=hit.querySelector('.c');if(ce){var ct=(ce.textContent||'').split('·')[0].trim();if(ct&&ct.indexOf('كود')<0)cat=ct;}}
   if(!cat){var ds=d.querySelector('.ds');if(ds){var m=(ds.textContent||'').split('القسم:');if(m[1])cat=m[1].split(' ').slice(0,2).join(' ').replace(/[.،]/g,'').trim();}}
   meta.textContent=cat?cat:'القسم';
   meta.style.display=meta.textContent?'block':'none';}}
 document.addEventListener('click',function(){setTimeout(paint,150);setTimeout(paint,450);},true);
 setInterval(paint,800);setTimeout(paint,1200);
})();

/* v104: الشريط القديم اتشال — الشريط بقى في td-strip.js (اتجاه «ختم فخم») */

/* v105: every image card grid = two per row on mobile (<=760px), compact kcard body, square images, equal 10px gaps */
(function(){try{
 if(document.getElementById('__td2col'))return;
 var css="@media(max-width:760px){#gal.gal,#realGrid.grid,.rvgrid,.wsgrid,.cgrid{grid-template-columns:repeat(2,1fr)!important;gap:10px!important}.rvgrid>*,.gal .kcard,.cgrid>*{min-width:0!important;max-width:100%!important}#realwork .card{width:100%!important;max-width:none!important;height:auto!important}#realwork .card .ph{height:auto!important;aspect-ratio:1/1!important;display:block!important}#realwork .card .ph img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}.gal .kcard{width:100%!important;max-width:none!important}.gal .kcard a.wbtn{height:24px!important;min-height:0!important;line-height:24px!important;font-size:10.5px!important;padding:0 8px!important;margin:6px 8px 0!important;border-radius:8px!important}.gal .kcard .tdn{font-size:12px!important;line-height:1.35!important;padding:4px 8px 0!important}.gal .kcard .pprice{padding:6px 8px!important}.gal .kcard .pprice .pl{font-size:8.5px!important}.gal .kcard .pprice b{font-size:11.5px!important}.gal .kcard .tdact{display:flex!important;flex-wrap:nowrap!important;gap:4px!important;align-items:center!important;padding:6px 8px 8px!important}.gal .kcard .tdact .wa{flex:1 1 50%!important;min-width:0!important;height:28px!important;padding:0 4px!important;font-size:10.5px!important;line-height:28px!important;white-space:nowrap!important;border-radius:8px!important;margin:0!important;justify-content:center!important;gap:3px!important}.gal .kcard .tdact .ac{flex:1 1 50%!important;min-width:0!important;height:28px!important;min-height:28px!important;padding:0 4px!important;font-size:10.5px!important;line-height:28px!important;white-space:nowrap!important;border-radius:8px!important;margin:0!important}.gal .kcard .tdact .hr{flex:0 0 28px!important;width:28px!important;height:28px!important;min-height:28px!important;margin:0!important}}";
 var s=document.createElement('style');s.id='__td2col';s.textContent=css;
 (document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* v106: section-page cards carry one action row only - drop the duplicate 'اطلب تفاصيل' pill that sat on the image edge */
(function(){try{
 if(document.getElementById('__tdNoDupCta'))return;
 var s=document.createElement('style');s.id='__tdNoDupCta';
 s.textContent='figure.kcard .wbtn,#gal .kcard .wbtn,.gal .kcard>a.wbtn{display:none!important}';
 (document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* v107: materials grid = two per row on mobile, compact card so nothing is cut */
(function(){try{
 if(document.getElementById('__tdMat2'))return;
 var s=document.createElement('style');s.id='__tdMat2';
 s.textContent="@media(max-width:760px){ .matgrid{grid-template-columns:repeat(2,1fr)!important;gap:9px!important} .matcard{padding:9px 8px 10px!important;border-radius:12px!important;gap:4px!important;min-width:0!important} .mathead{display:grid!important;grid-template-columns:14px minmax(0,1fr)!important;gap:3px 5px!important;align-items:center!important} .mathead .sw{width:14px!important;height:14px!important;border-radius:4px!important;grid-row:1!important;grid-column:1!important;min-width:0!important} .mathead h3{font-size:12px!important;line-height:1.45!important;grid-row:1!important;grid-column:2!important;flex:none!important;min-width:0!important;word-break:normal!important;overflow-wrap:normal!important;hyphens:none!important} .mathead .lvl{grid-column:1/-1!important;justify-self:start!important;font-size:8px!important;line-height:1.6!important;padding:1px 6px!important;margin-top:1px!important;white-space:nowrap!important} .matdesc{font-size:10px!important;line-height:1.5!important;margin:0!important} .matcard .pros,.matcard .cons{font-size:10px!important;line-height:1.5!important;margin:0!important} .matmeta{font-size:9px!important;line-height:1.4!important;gap:1px!important;padding-top:5px!important;margin-top:1px!important} .matbtn{font-size:10px!important;height:26px!important;min-height:0!important;line-height:26px!important;padding:0 4px!important;border-radius:8px!important;margin-top:auto!important;white-space:nowrap!important} }";
 (document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* v108: comparison table (مقارنة سريعة) fits the phone width - no horizontal scroll, no cut cells */
(function(){try{
 if(document.getElementById('__tdCmpFit'))return;
 var s=document.createElement('style');s.id='__tdCmpFit';
 s.textContent="@media(max-width:760px){ .cmpwrap{overflow-x:visible!important;border-radius:12px!important} .cmptable{min-width:0!important;width:100%!important;table-layout:fixed!important;font-size:9.5px!important;border-collapse:collapse!important} .cmptable th{font-size:9px!important;padding:7px 4px!important;line-height:1.35!important;text-align:center!important;overflow-wrap:anywhere!important;word-break:normal!important} .cmptable td{font-size:9.5px!important;padding:7px 4px!important;line-height:1.4!important;text-align:center!important;overflow-wrap:anywhere!important;word-break:normal!important} .cmptable th:first-child,.cmptable td:first-child{text-align:right!important;font-weight:800!important} .cmptable th:nth-child(1){width:24%!important} .cmptable th:nth-child(2){width:21%!important} .cmptable th:nth-child(3){width:17%!important} .cmptable th:nth-child(4){width:20%!important} .cmptable th:nth-child(5){width:18%!important} }";
 (document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* v114: reserve the mobile hero geometry before it is built, so the page stops jumping while the slider loads (CLS) */
(function(){try{
 if(document.getElementById('__tdHeroReserve'))return;
 var s=document.createElement('style');s.id='__tdHeroReserve';
 s.textContent="@media(max-width:760px){ #top .slide-txt{min-height:203px!important} #top .slide-vis{min-height:255px!important} #slides{min-height:396px!important} #top{min-height:396px!important} }";
 (document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* v116: a home section whose card grid is empty hides itself (title and all) and comes back as soon as cards exist */
(function(){try{
 if(window.__tdEmptySec)return;window.__tdEmptySec=1;
 var G=['#realGrid','#wsGrid','#socialGrid','#baGrid','#skGrid'];
 var st=document.createElement('style');st.id='__tdEmptySec';st.textContent='.td-sec-empty{display:none!important}';
 (document.head||document.documentElement).appendChild(st);
 function sec(g){try{return g.closest('section')||null;}catch(e){return null;}}
 function check(){for(var i=0;i<G.length;i++){var g=document.querySelector(G[i]);if(!g)continue;var s=sec(g);if(!s)continue;
  if(g.children.length===0)s.classList.add('td-sec-empty');else s.classList.remove('td-sec-empty');}}
 var t0=Date.now();
 function loop(){try{check();}catch(e){}if(Date.now()-t0<45000)setTimeout(loop,2000);}
 setTimeout(loop,2500);
 try{window.addEventListener('load',function(){setTimeout(check,800);});}catch(e){}
}catch(e){}})();

/* ==== عارض الصور: صور قريبة بلا نهاية + واتساب/قلب/تعليق/شير/خيارات ==== */
/* عارض صور جديد (معاينة): صفين صور قريبة + سلسلة بلا نهاية + واتساب وسلة */
/* تصغير بادج «تصميم توضيحي» و«شغل منفذ» بنسبة ~40% في كل الصفحات */
(function(){if(window.__tdTagSz)return;window.__tdTagSz=1;
 var s=document.createElement('style');s.id='td-tag-size';
 s.textContent='.tag,.ktag,.tag.gold,.tag.real{font-size:9.5px!important;padding:1px 6px!important;line-height:1.35!important;border-radius:8px!important;font-weight:700!important}'+
 'a.wbtn,a.pwa,.cta a[href^="https://wa.me"],.plinks a[href^="https://wa.me"]{min-width:126px!important;box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;text-align:center!important}'+
 '.btn.wa.big,.matbtn,.fsb.wa,a.wa{width:126px!important;max-width:126px!important;box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;line-height:1.3!important;padding:8px 6px!important;font-size:12.5px!important}';
 document.head.appendChild(s);})();
(function(){
 if(window.__lb2)return; window.__lb2=1;
 var PHONE='201017265996';
 var PAGECAT=(location.pathname.split('/').pop()||'').replace('.html','')||'index';
 var IDX=null, loading=false, trail=[], cur=null;
 var CATN={kitchen:'مطبخ',dressing:'دريسنج روم',bedroom:'غرفة نوم',living:'معيشة',corner:'كورنر',dining:'سفرة',bath:'حمام',desk:'مكتب',entry:'مدخل',kids:'أوضة أطفال',library:'مكتبة',tv:'وحدة تلفزيون',wardrobe:'دولاب',realwork:'شغل منفذ',kitchens:'مطبخ',dressing:'دريسنج روم',bedrooms:'غرفة نوم',living:'معيشة',dining:'سفرة',bath:'حمام',corners:'كورنر',desks:'مكتب',entry:'مدخل',kids:'أوضة أطفال',library:'مكتبة','tv-units':'وحدة تلفزيون',wardrobes:'دولاب',gallery:'معرض'};
 function catName(c){return CATN[c]||'أثاث';}
 function ld(k){try{return JSON.parse(localStorage.getItem(k)||'[]')||[]}catch(e){return[]}}
 function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
 function hs(x){var h=0;x=x||'';for(var i=0;i<x.length;i+=7){h=(h*31+x.charCodeAt(i))|0}return x.length+'.'+(h>>>0)}
 function favKey(it){return location.pathname+'|'+it.title+'|'+hs(it.src);}
 function hasFav(it){var k=favKey(it);return ld('td_fav').some(function(x){return x.k===k});}
 function togFav(it){
  var k=favKey(it),a=ld('td_fav'),i=-1;
  a.forEach(function(x,n){if(x.k===k)i=n});
  if(i>=0){a.splice(i,1);sv('td_fav',a);return false}
  a.push({k:k,t:it.title,p:it.price||'',u:location.origin+location.pathname,i:''});
  sv('td_fav',a);return true;
 }
 var tmr;function toast(m){var t=document.querySelector('.l2toast');if(!t){t=document.createElement('div');t.className='l2toast';document.body.appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(tmr);tmr=setTimeout(function(){t.classList.remove('on')},1700);}
 function abs(src){return /^https?:/.test(src)?src:location.origin+'/'+src.replace(/^\.?\//,'');}
 var IC={
  he:'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 20.3s-7.4-4.5-9.1-9.2C1.8 7.6 3.8 4.4 7 4.4c2 0 3.7 1.2 5 3 1.3-1.8 3-3 5-3 3.2 0 5.2 3.2 4.1 6.7-1.7 4.7-9.1 9.2-9.1 9.2z"/></svg>',
  cm:'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.6 0-3.1-.4-4.4-1.2L3 21l1.7-4.6A8.5 8.5 0 1 1 21 12z"/></svg>',
  sh:'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L8 8m4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>',
  mo:'<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><circle cx="6" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18" cy="12" r="1.9"/></svg>'
 };
 function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
 var CATKEY={kitchen:'kitchen',dressing:'dressing',bedroom:'bedroom',living:'living',corner:'corner',dining:'dining',bath:'bath',desk:'desk',entry:'entry',kids:'kids',library:'library',tv:'tv',wardrobe:'wardrobe',kitchens:'kitchen',dressing:'dressing',bedrooms:'bedroom',living:'living',dining:'dining',bath:'bath',corners:'corner',desks:'desk',entry:'entry',kids:'kids',library:'library','tv-units':'tv',wardrobes:'wardrobe',gallery:'gallery'};
 var ALLKEYS=['kitchen','dressing','bedroom','living','corner','dining','tv','wardrobe','kids','library','desk','entry','bath'];
 var POOL=[],loaded={},allDone=false,renderedFor=null;
 function addShard(n){
  if(loaded[n])return; var D=window.TD_SIM&&window.TD_SIM[n]; if(!D)return;
  loaded[n]=1;
  for(var i=0;i<D.length;i++){var e=D[i];
   if(n==='_base')POOL.push({src:e[0],code:e[1],cat:e[2],h:e[3],c:parseInt(e[4]||'808080',16),d2:parseInt(e[5]||e[4]||'808080',16),chunk:e[6]||'',raw:/^real-\d+$/i.test(e[0]||'')});
   else POOL.push({src:'pin/'+e[0]+'.webp',code:e[0],cat:n,h:e[1],c:parseInt(e[2]||'808080',16),d2:parseInt(e[3]||e[2]||'808080',16)});
  }
 }
 function loadFile(f,cb){var sc=document.createElement('script');sc.src=f;sc.onload=function(){cb(true)};sc.onerror=function(){cb(false)};document.head.appendChild(sc);}
 function ensurePool(cat,firstCb){
  if(loaded._base&&loaded[CATKEY[cat]||'']){firstCb();bg();return;}
  var first=['sim/base.js','sim/sim-base-add.js'];
  var ck=CATKEY[cat]; if(ck)first.push('sim/s-'+ck+'.js');
  var i=0;
  (function step(){
   if(i>=first.length){firstCb();bg();return;}
   var f=first[i++];
   loadFile(f,function(ok){if(ok){var n=f.replace(/^sim\//,'').replace(/\.js$/,'');addShard(n==='base'?'_base':n);}step();});
  })();
  var bgStarted=false;
  function bg(){
   if(bgStarted)return; bgStarted=true;
   var j=0;
   (function nxt(){
    if(j>=ALLKEYS.length){allDone=true;refresh();return;}
    var k=ALLKEYS[j++];
    if(loaded[k]){nxt();return;}
    loadFile('sim/s-'+k+'.js',function(ok){if(ok)addShard(k);refresh();nxt();});
   })();
  }
 }
 function cdist(a,b){
  if(!a||!b)return 1;
  var dr=((a>>16)&255)-((b>>16)&255),dg=((a>>8)&255)-((b>>8)&255),db=(a&255)-(b&255);
  return Math.sqrt(dr*dr+dg*dg+db*db)/441;
 }
 function ham(a,b){var x=parseInt(a,16)^parseInt(b,16);var c=0;while(x){x&=x-1;c++}return c;}
 function catOf(el){return (el&&el.getAttribute('data-cat'))||PAGECAT;}
 function srcOf(el){var i=el&&el.querySelector('img');return i?(i.getAttribute('src')||''):'';}
 function codeOf(el){
  var c=el&&(el.getAttribute('data-code')||el.getAttribute('data-rid'));
  if(c)return c;
  var s=srcOf(el).split('/').pop().replace(/\.webp$/,'');
  return s||'';
 }
 function titleOf(el){
  var b=el&&el.querySelector('.t b, figcaption b, .ttl, h3, h4, .nm');
  var t=b?b.textContent.trim():'';
  if(!t||/بيتحدد|جنيه|سعر المتر|السعر/.test(t)){var i=el&&el.querySelector('img');t=i?(i.getAttribute('alt')||''):t;}
  if(!t||/^شغل منفذ$|^تصميم توضيحي$/.test(t)){t='تصميم '+codeOf(el);}
  t=t.replace(/\s*—\s*تصميم توضيحي\s*$/,'').replace(/\s*—\s*شغل منفذ\s*$/,'').trim();
  return t;
 }
 function isReal(el){
  var c=(codeOf(el)||'').toLowerCase();
  if(/^rw-|^real-/.test(c))return true;
  return !!(el&&el.querySelector('.tag.real'));
 }
 var sh=null,bd=null;
 function build(){
  if(sh)return;
  var css=document.createElement('style');
  css.textContent=[
   '#lb2B{position:fixed;inset:0;background:rgba(20,17,12,.55);z-index:99990;opacity:0;transition:opacity .2s}',
   '#lb2B.on{opacity:1}',
   '#lb2{position:fixed;inset:0;z-index:99991;overscroll-behavior:contain;background:#faf7f2;color:#2b2118;overflow-y:auto;-webkit-overflow-scrolling:touch;transform:translateY(14px);opacity:0;transition:transform .22s,opacity .22s;font-family:"Cairo","Segoe UI",Tahoma,Arial,sans-serif}',
   '#lb2.on{transform:none;opacity:1}',
   /* العارض المقفول ما ياخدش لمس: طبقة شفافة فوق الصفحة بتجمّد التاتش على الموبايل */
   '#lb2:not(.on),#lb2B:not(.on){pointer-events:none!important}',
   '#lb2 .l2h{position:sticky;top:0;background:#faf7f2;border-bottom:1px solid #ece2d2;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;z-index:2}',
   '#lb2 .l2x{border:0;background:#2b2118;color:#fff;width:38px;height:38px;border-radius:50%;font-size:18px;line-height:1;cursor:pointer}',
   '#lb2 .l2c{font-size:12px;font-weight:800;color:#8a6d2f;background:#f4ecdb;border-radius:8px;padding:5px 10px}',
   '#lb2 .l2img{position:relative;background:#f1eade;display:flex;align-items:center;justify-content:center;min-height:180px}',
   '#lb2 .l2img img{display:block;width:100%;height:auto;max-height:62vh;object-fit:contain}',
   '#lb2 .l2tg{position:absolute;top:8px;inset-inline-start:8px;font-size:9.5px;font-weight:800;color:#fff;background:#8a6d2f;border-radius:8px;padding:4px 9px}',
   '#lb2 .l2tg.real{background:#1e9e57}',
   '#lb2 .l2b{padding:12px 14px 0}',
   '#lb2 h2{font-size:17px;margin:0 0 6px;line-height:1.5}',
   '#lb2 .l2p{font-size:13px;color:#6b6257;font-weight:700;margin:0 0 10px}',
   '#lb2 .l2a{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 14px}',
   '#lb2 .l2a>a,#lb2 .l2a>button{border:0;font-family:inherit;cursor:pointer;text-decoration:none}',
   '#lb2 .l2ic{display:flex;gap:6px;flex:0 0 auto;position:relative}',
   '#lb2 .l2mnu{position:absolute;bottom:52px;inset-inline-end:0;background:#fff;border:1px solid #e6dcc9;border-radius:14px;box-shadow:0 10px 28px rgba(40,30,15,.18);padding:6px;display:none;min-width:186px;z-index:5}',
   '#lb2 .l2mnu.on{display:block}',
   '#lb2 .l2mnu button{display:flex;align-items:center;gap:10px;width:100%;white-space:nowrap;background:none;border:0;border-radius:10px;padding:11px 12px;font-family:inherit;font-size:13.5px;font-weight:700;color:#2b2118;text-align:start;cursor:pointer}',
   '#lb2 .l2mnu button:active{background:#f4efe4}',
   '#lb2 .l2mnu svg{width:18px;height:18px;flex:0 0 auto;color:#8a6d2f}',
   '#lb2 .l2ic>button{width:42px;height:42px;border-radius:50%;border:1px solid #e6dcc9;background:#fff;color:#2b2118;display:flex;align-items:center;justify-content:center;padding:0}',
   '#lb2 .l2ic>button.on{background:#fdecf1;border-color:#f0b9c7;color:#d6336c}',
   '#lb2 .l2ic>button.on svg path{fill:currentColor}',
   '#lb2 .l2ic svg{display:block}',
   '#lb2 .l2ic>button.l2mo{background:#f4efe4;border-color:#e2d6bf}',
   '.l2toast{position:fixed;left:50%;bottom:80px;transform:translateX(-50%);background:#221c17;color:#fff;padding:10px 18px;border-radius:99px;font-size:14px;font-weight:700;z-index:100020;opacity:0;transition:opacity .2s;pointer-events:none;direction:rtl;font-family:"Cairo",sans-serif}',
   '.l2toast.on{opacity:1}',
   '#lb2 .l2a>a,#lb2 .l2a>button{display:flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:12px;padding:13px 8px;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;text-decoration:none;color:#fff}',
   '#lb2 .l2wa{flex:0 0 auto;display:flex;align-items:center;justify-content:center;background:#1e9e57;color:#fff;border-radius:11px;padding:11px 18px;font-size:13.5px;font-weight:800;min-width:126px;box-sizing:border-box}',
   
   '#lb2 .l2st{display:flex;align-items:center;justify-content:space-between;margin:6px 0 8px}',
   '#lb2 .l2st b{font-size:15px}',
   '#lb2 .l2st span{font-size:11.5px;color:#8a7d6a;font-weight:700}',
   '#lb2 .l2g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding-bottom:18px}',
   '#lb2 .l2i{position:relative;border-radius:12px;overflow:hidden;background:#f1eade;border:1px solid #e9e0d1;cursor:pointer}',
   '#lb2 .l2i .w{position:relative;aspect-ratio:1/1}',
   '#lb2 .l2i img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
   '#lb2 .l2i i{position:absolute;bottom:6px;inset-inline-start:6px;font-style:normal;font-size:10.5px;font-weight:800;color:#6b6257;background:rgba(255,255,255,.92);border-radius:6px;padding:2px 6px}',
   '#lb2 .l2i b.l2s{position:absolute;top:6px;inset-inline-end:6px;font-style:normal;font-size:9.5px;font-weight:800;color:#fff;background:rgba(43,33,24,.72);border-radius:6px;padding:2px 6px;letter-spacing:.2px}'
  ].join('\n');
  document.head.appendChild(css);
  bd=document.createElement('div');bd.id='lb2B';
  sh=document.createElement('div');sh.id='lb2';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
  document.body.appendChild(bd);document.body.appendChild(sh);
  bd.addEventListener('click',back);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('on'))back();});
 }
 function close(){
  if(!sh)return;
  sh.classList.remove('on');bd.classList.remove('on');
  window.__tdUnlock();
  window.__tdEnsureUnlock();
 }
 function back(){
  if(history.state&&history.state.lb){try{history.back()}catch(e){close();}}
  else close();
 }
 function label(e){var p=e[0].replace(/^p\//,'').replace(/\.webp$/,'');return e[4]||p;}
 var NEAR=[],shown=0,BATCH=16,io=null,shownH=[],NB_DONE=0;
 var CLOSECAT={entry:1,library:1};
 function buildNear(){
  NEAR=[];shown=0;
  if(!cur)return;
  var me=null,i;
  for(i=0;i<POOL.length;i++){var e=POOL[i];if(e.src===cur.src||(cur.code&&e.code===cur.code)){me=e;break;}}
  var pool=[];
  var catNow=(me&&me.cat)||cur.cat||'';
  var pfx=(cur.code||'').split('-')[0];
  if(me||catNow){
   for(i=0;i<POOL.length;i++){
    var x=POOL[i];if(x===me)continue;
    if(trail.indexOf(x.src)>=0)continue;
    if(x.cat==='gallery')continue;
    var tier=2;
    if(catNow&&x.cat===catNow)tier=0;
    else if(CLOSECAT[x.cat])tier=1;
    var dd=me?ham(x.h,me.h):0;
    if(me&&dd===0)continue;
    var cd=me?(0.45*cdist(x.c,me.c)+0.55*cdist(x.d2,me.d2)):0;
    var far=(me&&cd>0.22)?1:0;   /* فرق لون كبير: ميدخلش أول ٦ */
    var sc=0;
    if(me){
     sc=0.52*cd+0.48*(dd/64);
     if(pfx&&x.code&&x.code.indexOf(pfx+'-')===0)sc-=0.08;
    }
    pool.push({e:x,d:dd,sc:sc,same:tier,far:far});
   }
   pool.sort(function(a,b){return a.same-b.same||a.far-b.far||a.sc-b.sc||a.d-b.d;});
   /* كل الصور تحت = نفس نوع الصورة المفتوحة. لو النوع مش معروف: نفس السلسلة بس */
   NEAR=(catNow&&catNow!=='realwork')?pool.filter(function(x){return x.same===0;}).map(function(x){return x.e;}):[];
   if(!NEAR.length&&pfx){
    NEAR=pool.filter(function(x){return x.e.code&&x.e.code.indexOf(pfx+'-')===0;}).map(function(x){return x.e;});
   }
  }
  if(!NEAR.length)NEAR=POOL.slice();
  if(sh){var gg=sh.querySelector('#l2g');if(gg)shown=gg.querySelectorAll('.l2i').length;}
 }
 function makeRow(e){
  var d=document.createElement('div');
  d.className='l2i';d.setAttribute('data-src',e.src);d.setAttribute('data-code',e.code);
  var _s=e.src, _k=(e.code||'').toLowerCase();
  var _isReal=!!(e.raw||/^real-\d+$/i.test(_k));
  function realSrc(){
   var D=window.TD_IMG||{};
   return D[_k]||D[_k.toUpperCase()]||D[(e.src||'').toLowerCase()]||'';
  }
  if(_isReal){
   _s=realSrc()||'';
   if(!_s&&e.chunk&&!window.__tdRChunk){window.__tdRChunk={};}
   if(!_s&&e.chunk&&!window.__tdRChunk[e.chunk]){
    window.__tdRChunk[e.chunk]=1;
    var sc=document.createElement('script');sc.src=e.chunk;
    sc.onload=function(){var v=realSrc();if(v){var im0=d.querySelector('img');if(im0)im0.src=v;}};
    document.head.appendChild(sc);
   }
  }
  var _CA={kitchen:'مطابخ',dressing:'دريسنج روم',bedroom:'غرف نوم',living:'ريسبشن وليفنج',dining:'سفرة',corner:'ركن وكنب',tv:'وحدات تلفزيون',wardrobe:'دواليب',desk:'مكاتب',kids:'غرف أطفال',library:'مكتبات',entry:'مداخل',bath:'حمامات'};
  var _cl=_CA[String(e.cat||'').toLowerCase()]||'تصميم داخلي';
  var _al=(_isReal?'شغل منفذ من توب ديزاين':'تصميم توضيحي')+' — '+_cl+(e.code?' ('+e.code+')':'');
  d.innerHTML='<div class="w"><img loading="lazy" alt="'+esc(_al)+'" src="'+esc(_s)+'"></div>';
  d.addEventListener('click',function(){
   var im=document.querySelector('.card img[src="'+e.src+'"],figure.kcard img[src="'+e.src+'"]');
   var it;
   if(im){it=fromCard(im.closest('.card,figure.kcard'));}
   else{it={src:e.src,title:'تصميم '+catName(e.cat),code:e.code,cat:e.cat,real:/^rw-|^real-/.test(e.src),price:''};}
   render(it);pushSt(it);
  });
  return d;
 }
 function renderBatch(){
  var g=sh.querySelector('#l2g');if(!g||!NEAR.length)return;
  var have={},rows=g.querySelectorAll('.l2i');
  for(var j=0;j<rows.length;j++)have[rows[j].getAttribute('data-src')]=1;
  var added=0,guard=0,lim=Math.min(NEAR.length*2,600);
  while(added<BATCH&&guard++<lim){
   var e=NEAR[shown%NEAR.length];shown++;
   if(!e||have[e.src])continue;
   /* مفيش صورتين متقاربتين (فرق بصمة ٤ أو أقل) في نفس القايمة */
   var dup=false;
   for(var k=0;k<shownH.length;k++){if(ham(e.h,shownH[k])<=2){dup=true;break;}}
   if(dup)continue;
   if(!sameKind(e.code))continue;
   have[e.src]=1;shownH.push(e.h);g.appendChild(makeRow(e));added++;
  }
  if(!added){NB_DONE=1;if(io){try{io.disconnect()}catch(e){}io=null;}}
  updCount();
 }
 function secOfCode(code){
  var c=String(code||'').toUpperCase();
  var PM=window.TD_PINSEC||{}; if(PM[c])return PM[c];
  if(/^GAL-/.test(c)){
   var n=c.slice(4).toLowerCase(),G=window.TD_GAL||{};
   for(var k in G){ if(!Object.prototype.hasOwnProperty.call(G,k))continue; var a=G[k]||[];
    for(var i=0;i<a.length;i++){ if(String(a[i][0]||'').toLowerCase().indexOf('gal-'+n+'.')>=0) return k; } }
   return '';
  }
  for(var q=0;q<POOL.length;q++){ if(String(POOL[q].code||'').toUpperCase()===c) return POOL[q].cat||''; }
  return '';
 }
 function nnIdx(code){var c=(code||'').toUpperCase(),h=0;for(var i=0;i<c.length;i++){h=(h*31+c.charCodeAt(i))%100000;}return h%32;}
 var NNL=null,NNI=0,NNC={},PGEN=0;
 var NNAD={done:0,busy:0,q:[]};
 function nnAdd(cb){
  if(NNAD.done){cb();return;}
  NNAD.q.push(cb);
  if(NNAD.busy)return;
  NNAD.busy=1;
  var fs=['sim/sim-nn-add-0.js','sim/sim-nn-add-1.js','sim/sim-nn-add-2.js','sim/sim-nn-add-3.js'],left=fs.length;
  function fin(){if(--left>0)return;NNAD.done=1;NNAD.busy=0;var q=NNAD.q.slice();NNAD.q=[];for(var i=0;i<q.length;i++){try{q[i]()}catch(e){}}}
  for(var i=0;i<fs.length;i++){var sc=document.createElement('script');sc.src=fs[i]+'?v=20261225-1';sc.onload=fin;sc.onerror=fin;document.head.appendChild(sc);}
 }
 function nnLoad(code,cb){
  var k=(code||'').toUpperCase();
  if(/^GAL-/.test(k)&&!NNAD.done){nnAdd(function(){nnLoad(code,cb);});return;}
  if(window.TD_NN&&window.TD_NN[k]){cb(window.TD_NN[k]);return;}
  if(!k){cb(null);return;}
  var i=nnIdx(k);
  if(NNC[i]===2){cb((window.TD_NN||{})[k]||null);return;}
  if(NNC[i]===1){(NNC[i+'q']=NNC[i+'q']||[]).push(cb);return;}
  NNC[i]=1;NNC[i+'q']=[cb];
  var sc=document.createElement('script');sc.src='sim/nn-'+i+'.js';
  sc.onload=function(){NNC[i]=2;var q=NNC[i+'q']||[];for(var j=0;j<q.length;j++){try{q[j]((window.TD_NN||{})[k]||null)}catch(e){}}};
  sc.onerror=function(){NNC[i]=2;var q=NNC[i+'q']||[];for(var j=0;j<q.length;j++){try{q[j](null)}catch(e){}}};
  document.head.appendChild(sc);
 }
 function catOfCode(code){var c=(code||'').toUpperCase();for(var i=0;i<POOL.length;i++){if((POOL[i].code||'').toUpperCase()===c)return POOL[i].cat;}return '';}
 function realImg(code){return (window.TD_IMG||{})[code.toLowerCase()]||(window.TD_IMG||{})[code]||'';}
 function realChunk(code){var c=code.toUpperCase();for(var i=0;i<POOL.length;i++){if((POOL[i].code||'').toUpperCase()===c)return POOL[i].chunk||'';}return '';}
 function loadReal(code,after){
  var v=realImg(code);if(v){after(v);return;}
  var ch=realChunk(code);
  if(!ch){after('');return;}
  window.__tdRChunk=window.__tdRChunk||{};
  if(window.__tdRChunk[ch]==='done'){after(realImg(code));return;}
  window.__tdRChunk[ch]=1;
  var sc=document.createElement('script');sc.src=ch;
  sc.onload=function(){window.__tdRChunk[ch]='done';after(realImg(code));};
  sc.onerror=function(){window.__tdRChunk[ch]='done';after('');};
  document.head.appendChild(sc);
 }
 function nnRow(it){
  var code=it[0],sim=it[1],src=it[2],isReal=/^real-/i.test(code)||/^real-/i.test(src);
  var d=document.createElement('div');
  d.className='l2i';d.setAttribute('data-src',src);d.setAttribute('data-code',code);
  d.innerHTML='<div class="w"><img loading="lazy" alt="'+esc((isReal?'شغل منفذ من توب ديزاين — ':'تصميم توضيحي — ')+String(sim||'تصميم داخلي'))+'" src="'+esc(isReal?realImg(code):src)+'"></div>';
  if(isReal){loadReal(code,function(v){if(v){var im0=d.querySelector('img');if(im0)im0.src=v;}});}
  d.addEventListener('click',function(){
   var cat=catOfCode(code);
   var go=function(u){
    var it2={src:u||'',title:isReal?'شغل منفذ':('تصميم '+(catName(cat)||'')),code:code,cat:cat,real:isReal,price:''};
    render(it2);pushSt(it2);
   };
   if(isReal){loadReal(code,go);}else{go(src);}
  });
  return d;
 }
 function nbTotal(){
  var g=sh.querySelector('#l2g');var have={},rows=g?g.querySelectorAll('.l2i'):[];
  for(var j=0;j<rows.length;j++)have[rows[j].getAttribute('data-src')]=1;
  var t=0;
  if(NNL){for(var i=0;i<NNL.length;i++){if(!have[NNL[i][2]])t++;}}
  for(var q=0;q<NEAR.length;q++){if(NEAR[q]&&NEAR[q].src&&!have[NEAR[q].src])t++;}
  return g.querySelectorAll('.l2i').length+t;
 }
 function updCount(){
  var g=sh.querySelector('#l2g'),n2=sh.querySelector('#l2n');if(!g||!n2)return;
  var got=g.querySelectorAll('.l2i').length,tot=nbTotal();
  n2.textContent='صور قريبة ('+got+(tot>got?' من '+tot:'')+')';
 }
 function kindOf(code){
  var c=String(code||'').toUpperCase();
  if(/^REAL-/.test(c)||/^RW-/.test(c))return 'real';
  var my=(cur&&cur.code)?String(cur.code).toUpperCase():'';
  var sc=secOfCode(code);
  return sc||'';
 }
 function sameKind(code){
  var my=((cur&&cur.cat)||SEC||'');
  var myCode=String((cur&&cur.code)||'').toUpperCase();
  var myReal=!!(cur&&cur.real)||/^(REAL|RW)-/.test(myCode);
  var c=String(code||'').toUpperCase();
  var candReal=/^REAL-/.test(c)||/^RW-/.test(c);
  if(myReal)return candReal;
  if(candReal)return false;
  if(!my)return true;
  var sc=secOfCode(code);
  if(!sc)return true;
  return sc===my;
 }
 function appendNear(n){
  var g=sh.querySelector('#l2g');if(!g)return 0;
  var have={},rows=g.querySelectorAll('.l2i');
  for(var j=0;j<rows.length;j++)have[rows[j].getAttribute('data-src')]=1;
  var added=0,guard=0,tried=[];
  if(shown>=NEAR.length*3)shown=0;
  var pass;
  for(pass=0;pass<2&&added<n;pass++){
   guard=0;
   while(added<n&&guard++<NEAR.length*4+80){
    var e=NEAR[shown%NEAR.length];shown++;
    if(!e||!e.src||have[e.src])continue;
    var ok=sameKind(e.code);
    if(pass===0&&!ok)continue;
    if(pass===1&&ok)continue;
    have[e.src]=1;g.appendChild(makeRow(e));added++;
   }
   if(shown>=NEAR.length*3)shown=0;
  }
  return added;
 }
 function appendNN(n){
  var g=sh.querySelector('#l2g');if(!g)return;
  if(g.getAttribute('data-gen')!==String(PGEN))return;
  var added=0;
  if(NNL){
   var pass;
   for(pass=0;pass<2&&added<n;pass++){
    var lim=Math.min(NNL.length,NNI+n);
    if(pass===1&&NNI>=NNL.length)break;
    for(var i=NNI;i<lim&&added<n;i++){
     var ok=sameKind(NNL[i][0]);
     if(pass===0&&!ok)continue;
     if(pass===1&&ok)continue;
     try{g.appendChild(nnRow(NNL[i]));added++;}catch(e){}
    }
    if(pass===0)NNI=lim;
   }
   if(NNI<NNL.length&&added>=n)NNI=Math.min(NNL.length,NNI);
  }
  if(added<n&&NEAR.length){try{added+=appendNear(n-added);}catch(e){}}
  if(!added){NB_DONE=1;if(io){try{io.disconnect()}catch(e){}io=null;}}
  updCount();
 }
 function paintRows(){
  if(!cur)return;
  var g=sh.querySelector('#l2g');if(!g)return;
  if(io){try{io.disconnect()}catch(e){}io=null;}
  g.innerHTML='';shownH=[];var gen=++PGEN;g.setAttribute('data-gen',String(gen));
  NNL=null;NNI=0;
  var meH=null;
  for(var q=0;q<POOL.length;q++){if(POOL[q].src===cur.src||(cur.code&&POOL[q].code===cur.code)){meH=POOL[q].h;break;}}
  if(meH)shownH.push(meH);
  function finish(list){
   if(gen!==PGEN)return;
   var mySec=(cur&&cur.cat)||SEC||'';
   if(list&&list.length&&mySec){
    var same=[];
    for(var z=0;z<list.length;z++){ if(secOfCode(list[z][0])===mySec) same.push(list[z]); }
    if(same.length<40){
     try{buildNear();}catch(e){}
     for(var y=0;y<NEAR.length&&same.length<40;y++){
      var e=NEAR[y]; if(!e||!e.code)continue;
      var dup=false; for(var x=0;x<same.length;x++){if(String(same[x][0]).toUpperCase()===String(e.code).toUpperCase()){dup=true;break;}}
      if(!dup) same.push([e.code,80,e.src]);
     }
    }
    list=same;
   }
   NB_DONE=0;
   if(list&&list.length){NNL=list;appendNN(16);}
   else{buildNear();try{renderBatch();}catch(e){window.__tdDbg.err2=String(e&&e.message||e);}}
   var more=sh.querySelector('#l2more');
   if(!more)return;
   if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){if(gen!==PGEN||NB_DONE)return;if(es[0].isIntersecting){if(NNL&&NNI<NNL.length)appendNN(16);else if(NEAR.length)appendNN(16);else renderBatch();}},{root:sh,rootMargin:'600px'});
    io.observe(more);
   }else{
    sh.addEventListener('scroll',function(){
     if(NB_DONE)return;
     if(sh.scrollTop+sh.clientHeight>sh.scrollHeight-700){if(NNL&&NNI<NNL.length)appendNN(16);else if(NEAR.length)appendNN(16);else renderBatch();}
    },{passive:true});
   }
  }
  /* كروت صور الجاليري (g/gal-NNN) كودها على الكارت رقم قسم، وفهرس الجيران بيستخدم كود GAL-NNN */
  var gm=String(cur.src||'').match(/g\/gal-(\d+)\./i);
  if(gm){
   nnLoad('GAL-'+gm[1],function(l2){
    if(gen!==PGEN)return;
    if(l2&&l2.length){finish(l2);return;}
    nnLoad(cur.code,function(list){ if(gen!==PGEN)return; finish(list&&list.length?list:null); });
   });
  }else{
   nnLoad(cur.code,function(list){ if(gen!==PGEN)return; finish(list&&list.length?list:null); });
  }
 }
 window.__tdOpenItem=function(it){try{render(it);pushSt(it);}catch(e){}};
 function refresh(){
  if(!cur||!sh||!sh.classList.contains('on'))return;
  if(sh.scrollTop<60){paintRows();}else{buildNear();}
 }
 function shareUrlFor(code){return location.origin+'/share/'+encodeURIComponent(code)+'.html';}
 function waLinkFor(item){
  var code=String((item&&item.code)||'').trim();
  var src=String((item&&item.src)||'');
  var link='';
  if(/^https?:/i.test(src))link=src;
  else if(src&&src.indexOf('data:')!==0)link=location.origin+'/'+src.replace(/^\.?\//,'');
  if(code)link=shareUrlFor(code); /* صفحة مشاركة بكود فيها og:image عشان السوشيال */
  var txt='عايز تفاصيل عن: '+(item&&item.title?item.title:'التصميم')+(code?(' (كود '+code+')'):'')+(link?('\n'+link):'');
  return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(txt);
 }
 function render(item){
  cur=item;trail.push(item.src);if(trail.length>8)trail.shift();
  try{if(item.code)nnLoad(item.code,function(){})}catch(e){}
  var wa=waLinkFor(item);
  var h='<div class="l2h"><button class="l2x" type="button" aria-label="إغلاق">✕</button><span class="l2c">كود '+esc(item.code)+'</span></div>'+
   '<div class="l2img"><img alt="'+esc(item.title)+'" src="'+esc(item.src)+'"><span class="l2tg'+(item.real?' real':'')+'">'+(item.real?'شغل منفذ':'تصميم توضيحي')+'</span></div>'+
   '<div class="l2b"><h2>'+esc(item.title)+'</h2>'+(item.price?'<p class="l2p">'+esc(item.price)+'</p>':'')+
   '<div class="l2a"><a class="l2wa" target="_blank" rel="noopener" href="'+wa+'">واتساب</a>'+
   '<div class="l2ic"><button class="l2fv'+(hasFav(item)?' on':'')+'" type="button" aria-label="مفضلة" aria-pressed="'+(hasFav(item)?'true':'false')+'">'+IC.he+'</button>'+
   '<button class="l2cm" type="button" aria-label="تعليق">'+IC.cm+'</button>'+
   '<button class="l2sh" type="button" aria-label="مشاركة">'+IC.sh+'</button>'+
   '<button class="l2mo" type="button" aria-label="خيارات" aria-haspopup="true">'+IC.mo+'</button>'+
   '<div class="l2mnu" role="menu"><button type="button" class="l2dl" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19h14"/></svg>تنزيل الصورة</button>'+
   '<button type="button" class="l2sh2" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L8 8m4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>مشاركة الصورة</button>'+
   '<button type="button" class="l2cp" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/></svg>نسخ اللينك</button></div></div></div>'+
   '<div class="l2st"><b>صور قريبة</b><span id="l2n">دوس على أي صورة تفتحها</span></div>'+
   '<div class="l2g" id="l2g"></div><div id="l2more" style="height:1px"></div></div>';
  sh.innerHTML=h;sh.scrollTop=0;
  sh.querySelector('.l2x').addEventListener('click',back);
  var fv=sh.querySelector('.l2fv');
  fv.addEventListener('click',function(){
   var on=togFav(item);
   fv.classList.toggle('on',on); fv.setAttribute('aria-pressed',on?'true':'false');
   toast(on?'اتضاف للمفضلة':'اتشال من المفضلة');
  });
  sh.querySelector('.l2sh').addEventListener('click',doShare);
  sh.querySelector('.l2cm').addEventListener('click',function(){
   var mnu0=sh.querySelector('.l2mnu');if(mnu0)mnu0.classList.remove('on');
   var t='عايز أستشير في التصميم ده: '+item.title+' (كود '+item.code+') '+abs(item.src);
   window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(t),'_blank');
  });
  function doShare(){
   var u=item.code?shareUrlFor(item.code):abs(item.src);
   if(navigator.share){navigator.share({title:item.title+' — كود '+item.code,text:'تصميم من توب ديزاين',url:u}).catch(function(){});return;}
   copy(u);
  }
  function copy(u){
   try{navigator.clipboard.writeText(u);toast('اتنسخ لينك الصورة');}catch(e){toast('لينك الصورة: '+u);}
  }
  function doDownload(){
   var u=abs(item.src);
   toast('بننزّل الصورة…');
   fetch(u,{mode:'cors'}).then(function(r){return r.blob()}).then(function(b){
    var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(item.code||'topdesign')+'.webp';
    document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
    toast('الصورة اتنزلت');
   }).catch(function(){window.open(u,'_blank');toast('لو مش نزلت، اضغط مطوّل على الصورة واحفظها');});
  }
  var mnu=sh.querySelector('.l2mnu'), mo=sh.querySelector('.l2mo');
  mo.addEventListener('click',function(e){e.stopPropagation();mnu.classList.toggle('on');});
  sh.querySelector('.l2sh2').addEventListener('click',function(){mnu.classList.remove('on');doShare();});
  sh.querySelector('.l2cp').addEventListener('click',function(){mnu.classList.remove('on');copy(abs(item.src));});
  sh.querySelector('.l2dl').addEventListener('click',function(){mnu.classList.remove('on');doDownload();});
  sh.addEventListener('click',function(e){if(!e.target.closest('.l2ic'))mnu.classList.remove('on');});
  ensurePool(item.cat,function(){
   paintRows();
   var n=sh.querySelector('#l2n');
   if(n&&!allDone)n.textContent='بنجهّز صور أكتر…';
  });
 }
 function fromCard(el){
  var pr=el.querySelector('.pprice');
  var pl=pr&&pr.querySelector('.pl')?pr.querySelector('.pl').textContent.trim():'';
  var pv=pr&&pr.querySelector('b')?pr.querySelector('b').textContent.trim():'';
  var price=pr?((pl?pl+': ':'')+pv).replace(/\s+/g,' ').trim():'';
  return {src:srcOf(el),title:titleOf(el),code:codeOf(el),cat:catOf(el),real:isReal(el),price:price};
 }
 function stOf(it){return {lb:1,src:it.src,title:it.title,code:it.code,cat:it.cat,real:!!it.real,price:it.price||''};}
 /* كل صورة بتتفتح = خطوة في التاريخ: الرجوع بيرجع صورة لورا،
    وأول رجوع قبل أول صورة بيقفل العارض ويرجّع للصفحة */
 function pushSt(it){try{history.pushState(stOf(it),'')}catch(e){}}
 function showIt(it){
  render(it);
  window.__tdLock();
  bd.classList.add('on');
  requestAnimationFrame(function(){requestAnimationFrame(function(){sh.classList.add('on')})});
 }
 function open(el){
  build();
  trail=[];
  var it=fromCard(el);
  showIt(it);
  pushSt(it);
 }
 window.addEventListener('popstate',function(e){
  if(!sh||!sh.classList.contains('on')){window.__tdEnsureUnlock();return;}
  var st=e.state;
  if(st&&st.lb){
   render({src:st.src,title:st.title,code:st.code,cat:st.cat,real:!!st.real,price:st.price||''});
   window.__tdLock();
  }else{
   close();window.__tdHardUnlock();
  }
 });
 function deepLink(){
  var m=(location.search.match(/[?&]img=([^&]+)/)||[])[1];
  if(!m)return;
  var code=decodeURIComponent(m).toUpperCase();
  ensurePool(PAGECAT,function(){
   var e=null;
   for(var i=0;i<POOL.length;i++){if((POOL[i].code||'').toUpperCase()===code){e=POOL[i];break;}}
   if(!e)return;
   build();
   showIt({src:e.src,title:'تصميم '+catName(e.cat),code:e.code,cat:e.cat,real:/^rw-|^real-/.test(e.src),price:''});
  });
 }
 setTimeout(deepLink,1500);
 window.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest('#lb2'))return;
  var el=t.closest('.card,figure.kcard');
  if(!el||t.closest('a,button'))return;
  if(!el.querySelector('img'))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  open(el);
 },true);
 window.__tdLb2Open=function(it){build();trail=[];showIt(it);pushSt(it);};
})();
/* القائمة الجانبية: الرجوع يقفلها مش يخرج من الموقع */
(function(){
 if(window.__tdDrwH)return;window.__tdDrwH=1;
 function panel(){return document.querySelector('.tdd');}
 function watch(){
  var pn=panel();
  if(!pn||pn.__tdw)return;
  pn.__tdw=1;
  function mark(){if(pn.classList.contains('on')&&!(history.state&&history.state.tdd)){try{history.pushState({tdd:1},'')}catch(e){}}}
  mark();
  new MutationObserver(mark).observe(pn,{attributes:true,attributeFilter:['class']});
 }
 setInterval(watch,700);
 window.addEventListener('popstate',function(e){
  var pn=panel();
  if(!pn||!pn.classList.contains('on'))return;
  if(e.state&&e.state.tdd)return;
  var x=pn.querySelector('.tdw-x');
  if(x){x.click();return;}
  pn.classList.remove('on');
  var bg=document.querySelector('.tdd-bg');if(bg)bg.classList.remove('on');
  document.documentElement.style.overflow='';
 });
})();
/* البحث: الرجوع يقفله */
(function(){
 if(window.__tdSrchH)return;window.__tdSrchH=1;
 function box(){return document.querySelector('.tdh-s');}
 setInterval(function(){
  var b=box();if(!b||b.__tdq)return;b.__tdq=1;
  new MutationObserver(function(){
   if(b.classList.contains('on')){if(!(history.state&&history.state.tdq)){try{history.pushState({tdq:1},'')}catch(e){}}}
  }).observe(b,{attributes:true,attributeFilter:['class']});
 },700);
 window.addEventListener('popstate',function(e){
  var b=box();if(!b||!b.classList.contains('on'))return;
  if(e.state&&e.state.tdq)return;
  b.classList.remove('on');
 });
})();
/* شاشة كاملة للصورة جوه العارض */
(function(){
 if(window.__tdFS)return;window.__tdFS=1;
 var F=null,IM=null,scale=1,tx=0,ty=0,lastTap=0,ptrs={},startDist=0,startScale=1,drag=null,curSrc='',curCode='';
 function css(){
  var st=document.createElement('style');
  st.textContent='#lb2F{position:fixed;inset:0;background:#000;z-index:99995;display:none;align-items:center;justify-content:center;overflow:hidden;touch-action:pan-y pinch-zoom;overscroll-behavior:contain}'+
   '#lb2F:not(.on){pointer-events:none;touch-action:auto}'+
  '#lb2F.on{display:flex}'+
  '#lb2F img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block;transform-origin:center center;will-change:transform;touch-action:none;user-select:none;-webkit-user-drag:none}'+
  '#lb2Fx{position:absolute;top:12px;inset-inline-start:12px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:18px;line-height:1;cursor:pointer;z-index:3}'+
  '#lb2Fb{position:absolute;bottom:16px;inset-inline-end:16px;display:flex;gap:8px;z-index:3}'+
  '#lb2Fb button{border:0;background:rgba(255,255,255,.16);color:#fff;font-family:inherit;font-size:12.5px;font-weight:700;border-radius:10px;padding:9px 13px;cursor:pointer}'+
  '#lb2Fc{position:absolute;top:18px;inset-inline-end:14px;color:rgba(255,255,255,.75);font-size:11.5px;font-weight:700;z-index:3}';
  document.head.appendChild(st);
 }
 function build(){
  if(F)return;
  css();
  F=document.createElement('div');F.id='lb2F';
  F.innerHTML='<img alt="معاينة صورة من أعمال توب ديزاين"><span id="lb2Fc"></span><button id="lb2Fx" type="button" aria-label="إغلاق">✕</button><div id="lb2Fb"><button type="button" id="lb2Fd">تنزيل</button><button type="button" id="lb2Fs">مشاركة</button></div>';
  document.body.appendChild(F);
  IM=F.querySelector('img');
  F.addEventListener('click',function(e){
   if(e.target===F||e.target.id==='lb2Fx'){close();return;}
   if(e.target.id==='lb2Fd'){dl();return;}
   if(e.target.id==='lb2Fs'){sh();return;}
  });
  IM.addEventListener('click',function(){
   if(scale>1.05){reset();return;}
   var now=Date.now();
   if(now-lastTap<300){zoom(2.4);lastTap=0;return;}
   lastTap=now;
   setTimeout(function(){if(Date.now()-lastTap>=290&&scale<=1.05)close();},300);
  });
  IM.addEventListener('dblclick',function(e){e.preventDefault();if(scale>1.05)reset();else zoom(2.4);});
  function dist(){var k=Object.keys(ptrs);if(k.length<2)return 0;var a=ptrs[k[0]],b=ptrs[k[1]];return Math.hypot(a.x-b.x,a.y-b.y);}
  IM.addEventListener('pointerdown',function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
   if(Object.keys(ptrs).length===2){startDist=dist();startScale=scale;drag=null;}
   else{drag={x:e.clientX,y:e.clientY,tx:tx,ty:ty};}});
  IM.addEventListener('pointermove',function(e){
   if(!ptrs[e.pointerId])return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
   if(Object.keys(ptrs).length>=2&&startDist){var d=dist();if(d>0){scale=Math.min(4,Math.max(1,startScale*d/startDist));apply();}return;}
   if(drag&&scale>1.05){tx=drag.tx+(e.clientX-drag.x);ty=drag.ty+(e.clientY-drag.y);apply();}
  });
  IM.addEventListener('pointerup',function(e){delete ptrs[e.pointerId];if(Object.keys(ptrs).length<2)startDist=0;drag=null;if(scale<1.05)reset();});
  IM.addEventListener('pointercancel',function(e){delete ptrs[e.pointerId];startDist=0;drag=null;});
  window.addEventListener('resize',function(){if(scale>1.05)reset();});
  window.addEventListener('popstate',function(e){
   if(!F||!F.classList.contains('on')){if(window.__tdEnsureUnlock)window.__tdEnsureUnlock();return;}
   close(true);
  });
 }
 function apply(){IM.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';}
 function zoom(v){scale=v;tx=0;ty=0;apply();}
 function reset(){scale=1;tx=0;ty=0;apply();}
 function open(src,code){
  build();
  var full=src.replace(/-s(\.[a-z0-9]+)(\?.*)?$/i,'$1');
  curSrc=full||src;curCode=code||'';
  IM.onerror=function(){IM.onerror=null;if(IM.src.indexOf(src)<0){curSrc=src;IM.src=src;}};
  IM.src=curSrc;IM.alt=curCode;
  F.querySelector('#lb2Fc').textContent=curCode?('كود '+curCode):'';
  reset();F.classList.add('on');
  window.__tdLock();
  try{if(history.state&&history.state.lbf){history.replaceState({lbf:1},'')}else{history.pushState({lbf:1},'')}}catch(e){}
 }
 function close(fh){
  if(!F)return;
  F.classList.remove('on');
  if(!fh&&history.state&&history.state.lbf){try{history.back();return}catch(e){}}
  var v=document.querySelector('#lb2');
  window.__tdEnsureUnlock();  /* never touch page scroll */
 }
 function abs(u){return /^(https?:|data:|blob:)/i.test(u)?u:location.origin+'/'+u.replace(/^\.?\//,'');}
 function dl(){
  var u=abs(curSrc);
  fetch(u).then(function(r){return r.blob()}).then(function(b){
   var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(curCode||'topdesign')+'.webp';
   document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
  }).catch(function(){window.open(u,'_blank')});
 }
 function sh(){
  var u=curCode?shareUrlFor(curCode):abs(curSrc);
  if(navigator.share){navigator.share({title:curCode,url:u}).catch(function(){});return;}
  try{navigator.clipboard.writeText(u)}catch(e){}
 }
 document.addEventListener('click',function(e){
  var im=e.target&&e.target.closest&&e.target.closest('#lb2 .l2img img');
  if(!im)return;
  var code=(document.querySelector('#lb2 .l2c')||{}).textContent||'';
  open(im.getAttribute('src'),code.replace('كود ','').trim());
 },true);
})();

/* صور صفحة من نحن: نفس العارض ونفس الشاشة الكاملة */
(function(){
 if(window.__tdAboutV)return;window.__tdAboutV=1;
 var st=document.createElement('style');
 st.textContent='.rwg .rwc .im{cursor:zoom-in}';
 document.head.appendChild(st);
 document.addEventListener('click',function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var im=t.closest('.rwg .rwc .im');
  if(!im)return;
  var art=im.closest('.rwc');if(!art||!window.__tdLb2Open)return;
  var img=art.querySelector('img');if(!img)return;
  e.preventDefault();e.stopPropagation();
  var codeEl=art.querySelector('.code'),cc=art.querySelector('.cc');
  var code=codeEl?codeEl.textContent.trim():'';
  var title=cc?cc.textContent.replace(code,'').replace(/\s+/g,' ').trim():'';
  if(!title)title=img.getAttribute('alt')||code;
  window.__tdLb2Open({src:img.getAttribute('src'),title:title,code:code,cat:art.getAttribute('data-cat')||'index',real:true,price:''});
 },true);
})();

/* ملء أي alt فاضي من نص الزر أو الرابط اللي جواه */
(function(){
 function fillAlts(){
  [].forEach.call(document.querySelectorAll('img'),function(im){
   var a=(im.getAttribute('alt')||'').trim();if(a)return;
   var p=im.closest('button,a'),t=p?p.textContent.trim():'';
   if(!t&&im.parentElement){var s=im.parentElement.querySelector('span');t=s?s.textContent.trim():'';}
   if(t)im.alt=t.replace(/\s+/g,' ')+' — توب ديزاين';
  });
 }
 if(document.readyState!=='loading')fillAlts();else document.addEventListener('DOMContentLoaded',fillAlts);
 setTimeout(fillAlts,1200);setTimeout(fillAlts,3500);
 window.TD_FILLALTS=fillAlts;
})();

/* v108: off-screen cards cost nothing (keeps full markup for SEO) */
(function(){try{
 if(document.getElementById('__tdCv'))return;
 var s=document.createElement('style');s.id='__tdCv';
 s.textContent='#gal .kcard,figure.kcard,#realGrid .card,.pincard{content-visibility:auto;contain-intrinsic-size:auto 320px}';
 (document.head||document.documentElement).appendChild(s);
}catch(e){}})();

/* tdThumbSrcset: صور الكروت ليها نسخة صغيرة في th/ وp/t/ — المتصفح يختارها على الموبايل.
   مهم: بنلمس بس الصور اللي لسه ما بدأتش تحمّل، عشان ما نعملش تحميل مكرر. */
;(function(){try{
function tune(){
 var ims=document.images;
 for(var i=0;i<ims.length;i++){
  var im=ims[i];
  if(im.getAttribute('data-ss'))continue;
  if(im.currentSrc)continue;
  /* الهيرو والعارض الكبير لازم ياخدوا الصورة الأصلية — المصغرة بتطلع مبكسلة */
  if(im.closest&&im.closest('.slider,#top,.slides,.gal'))continue;
  if(im.className&&/gimg|\bbig\b/.test(String(im.className)))continue;
  var s=im.getAttribute('src')||'';
  var small=null,bigw=1200,sw=480;
  if(/^[A-Za-z0-9_-]+\.webp$/.test(s)){small='th/'+s;}
  else if(/^p\/[A-Za-z0-9_-]+\.webp$/.test(s)){small=s.replace(/^p\//,'p/t/');bigw=1400;sw=560;}
  else if(/^https:\/\/lh3\.googleusercontent\.com\//.test(s)){small=s.replace(/=w\d+$/,'=w600');bigw=1600;sw=600;}
  if(!small)continue;
  im.setAttribute('srcset',small+' '+sw+'w, '+s+' '+bigw+'w');
  im.setAttribute('sizes','(max-width:600px) 46vw, 240px');
  im.setAttribute('data-ss','1');
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tune);else tune();
window.addEventListener('load',tune);
setTimeout(tune,900);setTimeout(tune,2500);
try{new MutationObserver(function(){setTimeout(tune,60);}).observe(document.body,{childList:true,subtree:true});}catch(e){}
}catch(e){}})();
