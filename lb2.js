/* عارض صور جديد (معاينة): صفين صور قريبة + سلسلة بلا نهاية + واتساب وسلة */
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
   '<div class="l2ic"><button class="l2fv'+(hasFav(item)?' on':'')+'" type="button" aria-label="مفضلة" aria-pressed="'+(hasFav(item)?'true':'false')+'">'+IC.he+'</button>'+
   '<button class="l2mo" type="button" aria-label="خيارات" aria-haspopup="true">'+IC.mo+'</button>'+
   '<div class="l2mnu" role="menu"><button type="button" class="l2cm" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.6 0-3.1-.4-4.4-1.2L3 21l1.7-4.6A8.5 8.5 0 1 1 21 12z"/></svg>تعليق</button>'+
   '<button type="button" class="l2dl" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19h14"/></svg>تنزيل الصورة</button>'+
   '<button type="button" class="l2sh2" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0L8 8m4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>مشاركة الصورة</button>'+
   '<button type="button" class="l2cp" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/></svg>نسخ اللينك</button></div></div></div>'+
   '<div class="l2st"><b>صور قريبة</b><span id="l2n">دوس على أي صورة تفتحها</span></div>'+
   '<div class="l2g" id="l2g"></div></div>';
  sh.innerHTML=h;sh.scrollTop=0;
  sh.querySelector('.l2x').addEventListener('click',close);
  var fv=sh.querySelector('.l2fv');
  fv.addEventListener('click',function(){
   var on=togFav(item);
   fv.classList.toggle('on',on); fv.setAttribute('aria-pressed',on?'true':'false');
   toast(on?'اتضاف للمفضلة':'اتشال من المفضلة');
  });
  sh.querySelector('.l2cm').addEventListener('click',function(){
   var mnu0=sh.querySelector('.l2mnu');if(mnu0)mnu0.classList.remove('on');
   var t='عايز أستشير في التصميم ده: '+item.title+' (كود '+item.code+') '+abs(item.src);
   window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(t),'_blank');
  });
  function doShare(){
   var u=abs(item.src);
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
