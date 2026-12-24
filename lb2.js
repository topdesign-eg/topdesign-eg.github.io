/* عارض صور جديد (معاينة): صفين صور قريبة + سلسلة بلا نهاية + واتساب وسلة */
(function(){
 if(window.__lb2)return; window.__lb2=1;
 var PHONE='201017265996';
 var PAGECAT=(location.pathname.split('/').pop()||'').replace('.html','')||'index';
 var IDX=null, loading=false, trail=[], cur=null;
 var CATN={kitchen:'مطبخ',dressing:'دريسنج روم',bedroom:'غرفة نوم',living:'معيشة',corner:'كورنر',dining:'سفرة',bath:'حمام',desk:'مكتب',entry:'مدخل',kids:'أوضة أطفال',library:'مكتبة',tv:'وحدة تلفزيون',wardrobe:'دولاب',realwork:'شغل منفذ',kitchens:'مطبخ',dressing:'دريسنج روم',bedrooms:'غرفة نوم',living:'معيشة',dining:'سفرة',bath:'حمام',corners:'كورنر',desks:'مكتب',entry:'مدخل',kids:'أوضة أطفال',library:'مكتبة','tv-units':'وحدة تلفزيون',wardrobes:'دولاب',gallery:'معرض'};
 function catName(c){return CATN[c]||'أثاث';}
 function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
 var CATKEY={kitchen:'kitchen',dressing:'dressing',bedroom:'bedroom',living:'living',corner:'corner',dining:'dining',bath:'bath',desk:'desk',entry:'entry',kids:'kids',library:'library',tv:'tv',wardrobe:'wardrobe',kitchens:'kitchen',dressing:'dressing',bedrooms:'bedroom',living:'living',dining:'dining',bath:'bath',corners:'corner',desks:'desk',entry:'entry',kids:'kids',library:'library','tv-units':'tv',wardrobes:'wardrobe',gallery:'gallery'};
 var ALLKEYS=['kitchen','dressing','bedroom','living','corner','dining','tv','wardrobe','kids','library','desk','entry','bath'];
 var POOL=[],loaded={},allDone=false,renderedFor=null;
 function addShard(n){
  if(loaded[n])return; var D=window.TD_SIM&&window.TD_SIM[n]; if(!D)return;
  loaded[n]=1;
  for(var i=0;i<D.length;i++){var e=D[i];
   if(n==='_base')POOL.push({src:e[0],code:e[1],cat:e[2],h:e[3]});
   else POOL.push({src:'pin/'+e[0]+'.webp',code:e[0],cat:n,h:e[1]});
  }
 }
 function loadFile(f,cb){var sc=document.createElement('script');sc.src=f;sc.onload=function(){cb(true)};sc.onerror=function(){cb(false)};document.head.appendChild(sc);}
 function ensurePool(cat,firstCb){
  if(loaded._base&&loaded[CATKEY[cat]||'']){firstCb();bg();return;}
  var first=['sim/base.js'];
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
  var b=el&&el.querySelector('.t b, figcaption b, b');
  var t=b?b.textContent.trim():'';
  if(!t){var i=el&&el.querySelector('img');t=i?(i.getAttribute('alt')||''):'';}
  return t||('تصميم '+codeOf(el));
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
   '#lb2{position:fixed;inset:0;z-index:99991;background:#faf7f2;color:#2b2118;overflow-y:auto;-webkit-overflow-scrolling:touch;transform:translateY(14px);opacity:0;transition:transform .22s,opacity .22s;font-family:"Cairo","Segoe UI",Tahoma,Arial,sans-serif}',
   '#lb2.on{transform:none;opacity:1}',
   '#lb2 .l2h{position:sticky;top:0;background:#faf7f2;border-bottom:1px solid #ece2d2;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;z-index:2}',
   '#lb2 .l2x{border:0;background:#2b2118;color:#fff;width:38px;height:38px;border-radius:50%;font-size:18px;line-height:1;cursor:pointer}',
   '#lb2 .l2c{font-size:12px;font-weight:800;color:#8a6d2f;background:#f4ecdb;border-radius:8px;padding:5px 10px}',
   '#lb2 .l2img{position:relative;background:#f1eade;display:flex;align-items:center;justify-content:center;min-height:180px}',
   '#lb2 .l2img img{display:block;width:100%;height:auto;max-height:62vh;object-fit:contain}',
   '#lb2 .l2tg{position:absolute;top:10px;inset-inline-start:10px;font-size:11.5px;font-weight:800;color:#fff;background:#8a6d2f;border-radius:8px;padding:4px 9px}',
   '#lb2 .l2tg.real{background:#1e9e57}',
   '#lb2 .l2b{padding:12px 14px 0}',
   '#lb2 h2{font-size:17px;margin:0 0 6px;line-height:1.5}',
   '#lb2 .l2p{font-size:13px;color:#6b6257;font-weight:700;margin:0 0 10px}',
   '#lb2 .l2a{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 14px}',
   '#lb2 .l2a a,#lb2 .l2a button{display:flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:12px;padding:13px 8px;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;text-decoration:none;color:#fff}',
   '#lb2 .l2wa{background:#1e9e57}',
   '#lb2 .l2ct{background:#b8912f}',
   '#lb2 .l2st{display:flex;align-items:center;justify-content:space-between;margin:6px 0 8px}',
   '#lb2 .l2st b{font-size:15px}',
   '#lb2 .l2st span{font-size:11.5px;color:#8a7d6a;font-weight:700}',
   '#lb2 .l2g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding-bottom:18px}',
   '#lb2 .l2i{position:relative;border-radius:12px;overflow:hidden;background:#f1eade;border:1px solid #e9e0d1;cursor:pointer}',
   '#lb2 .l2i .w{position:relative;aspect-ratio:1/1}',
   '#lb2 .l2i img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
   '#lb2 .l2i i{position:absolute;bottom:6px;inset-inline-start:6px;font-style:normal;font-size:10.5px;font-weight:800;color:#6b6257;background:rgba(255,255,255,.92);border-radius:6px;padding:2px 6px}'
  ].join('\n');
  document.head.appendChild(css);
  bd=document.createElement('div');bd.id='lb2B';
  sh=document.createElement('div');sh.id='lb2';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
  document.body.appendChild(bd);document.body.appendChild(sh);
  bd.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('on'))close();});
  window.addEventListener('popstate',function(){if(sh.classList.contains('on'))close();});
 }
 function close(){
  if(!sh)return;
  sh.classList.remove('on');bd.classList.remove('on');
  document.body.style.overflow='';
 }
 function label(e){var p=e[0].replace(/^p\//,'').replace(/\.webp$/,'');return e[4]||p;}
 function nearest(cat,src,code){
  var me=null;
  for(var i=0;i<POOL.length;i++){var e=POOL[i];if(e.src===src||(code&&e.code===code)){me=e;break;}}
  var out=[];
  if(me){
   var pool=[];
   for(var j=0;j<POOL.length;j++){
    var x=POOL[j];if(x===me)continue;
    if(trail.indexOf(x.src)>=0)continue;
    pool.push({e:x,d:ham(x.h,me.h),same:(cat&&x.cat===cat)?0:1});
   }
   pool.sort(function(a,b){return a.same-b.same||a.d-b.d;});
   out=pool.slice(0,4).map(function(x){return [x.e.src,x.e.cat,null,x.e.code];});
  }
  if(out.length<4){
   var cards=[].slice.call(document.querySelectorAll('.card,figure.kcard'));
   for(var k=0;k<cards.length&&out.length<4;k++){
    var sv=srcOf(cards[k]);if(!sv||sv===src||trail.indexOf(sv)>=0)continue;
    out.push([sv,catOf(cards[k])||cat,null,codeOf(cards[k])]);
   }
  }
  return out;
 }
 function paintRows(){
  if(!cur)return;
  var g=sh.querySelector('#l2g'); if(!g)return;
  var rows=nearest(cur.cat,cur.src,cur.code);
  g.innerHTML=rows.map(function(e){
   return '<div class="l2i" data-src="'+esc(e[0])+'" data-code="'+esc(e[3])+'"><div class="w"><img loading="lazy" alt="'+esc(e[3])+'" src="'+esc(e[0])+'"></div><i>'+esc(e[3])+'</i></div>';
  }).join('');
  [].slice.call(g.children).forEach(function(el){
   el.addEventListener('click',function(){
    var sv=el.getAttribute('data-src'),cd=el.getAttribute('data-code');
    var im=document.querySelector('.card img[src="'+sv+'"],figure.kcard img[src="'+sv+'"]');
    if(im){render(fromCard(im.closest('.card,figure.kcard')));return;}
    var e2=null;for(var i=0;i<POOL.length;i++){if(POOL[i].src===sv){e2=POOL[i];break;}}
    var cat=e2?e2.cat:cur.cat;
    render({src:sv,title:'تصميم '+catName(cat),code:cd||label([sv]),cat:cat,real:/^rw-|^real-/.test(sv),price:''});
   });
  });
 }
 function refresh(){ if(cur&&sh&&sh.classList.contains('on')) paintRows(); }
 function render(item){
  cur=item;trail.push(item.src);if(trail.length>8)trail.shift();
  var wa='https://wa.me/'+PHONE+'?text='+encodeURIComponent('عايز تفاصيل عن: '+item.title+' (كود '+item.code+')');
  var h='<div class="l2h"><button class="l2x" type="button" aria-label="إغلاق">✕</button><span class="l2c">كود '+esc(item.code)+'</span></div>'+
   '<div class="l2img"><img alt="'+esc(item.title)+'" src="'+esc(item.src)+'"><span class="l2tg'+(item.real?' real':'')+'">'+(item.real?'شغل منفذ':'تصميم توضيحي')+'</span></div>'+
   '<div class="l2b"><h2>'+esc(item.title)+'</h2>'+(item.price?'<p class="l2p">'+esc(item.price)+'</p>':'')+
   '<div class="l2a"><a class="l2wa" target="_blank" rel="noopener" href="'+wa+'">واتساب</a>'+
   '<button class="l2ct" type="button">أضف للسلة</button></div>'+
   '<div class="l2st"><b>صور قريبة</b><span id="l2n">دوس على أي صورة تفتحها</span></div>'+
   '<div class="l2g" id="l2g"></div></div>';
  sh.innerHTML=h;sh.scrollTop=0;
  sh.querySelector('.l2x').addEventListener('click',close);
  var cartBtn=sh.querySelector('.l2ct');
  cartBtn.addEventListener('click',function(){
   var host=document.querySelector('.card[data-code="'+item.code+'"]');
   var btn=host?host.querySelector('.add,[data-add],.cart'):null;
   if(btn)btn.click();
   cartBtn.textContent='اتضافت للسلة ✓';
  });
  ensurePool(item.cat,function(){
   paintRows();
   var n=sh.querySelector('#l2n');
   if(n&&!allDone)n.textContent='بنجهّز صور أكتر…';
  });
 }
 function fromCard(el){
  var pr=el.querySelector('.pprice');
  return {src:srcOf(el),title:titleOf(el),code:codeOf(el),cat:catOf(el),real:isReal(el),
   price:pr?pr.textContent.replace(/\s+/g,' ').trim():''};
 }
 function open(el){
  build();
  trail=[];
  render(fromCard(el));
  document.body.style.overflow='hidden';
  bd.classList.add('on');
  requestAnimationFrame(function(){requestAnimationFrame(function(){sh.classList.add('on')})});
 }
 window.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest('#lb2'))return;
  var el=t.closest('.card,figure.kcard');
  if(!el||t.closest('a,button'))return;
  if(!el.querySelector('img'))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  open(el);
 },true);
})();
