/* شريط «شغل منفذ من القسم ده» — ٦ صور حقيقية من نفس القسم */
(function(){try{
var SEC={'/wardrobes.html':'wardrobes','/bedrooms.html':'bedrooms','/dressing.html':'dressing','/living.html':'living','/kitchens.html':'kitchens','/dining.html':'dining','/tv-units.html':'tv-units','/desks.html':'desks','/entry.html':'entry','/corners.html':'wardrobes','/kids.html':'bedrooms','/library.html':'living','/bath.html':'kitchens'};
var path=location.pathname; if(!(path in SEC)) return;
var want=SEC[path];
function build(rows){
  var mine=rows.filter(function(r){return r[2]===want;});
  var others=rows.filter(function(r){return r[2]!==want;});
  var list=mine.concat(others).slice(0,6);
  if(list.length<4)return;
  var host=document.querySelector('main.wrap')||document.querySelector('main')||document.body;
  if(document.querySelector('.tdrs'))return;
  var sec=document.createElement('section');sec.className='tdrs';
  var h=document.createElement('h2');h.textContent='شغل منفذ من القسم ده';sec.appendChild(h);
  var sub=document.createElement('p');sub.className='tdrs-s';sub.textContent='صور حقيقية من شغلنا — مش تصميم توضيحي.';sec.appendChild(sub);
  var g=document.createElement('div');g.className='tdrs-g';
  list.forEach(function(r){
    var code=r[1],img='p/'+r[0]+'.webp';
    var a=document.createElement('a');a.className='tdrs-c';a.href=img;a.target='_blank';a.rel='noopener';
    var im=document.createElement('img');im.loading='lazy';im.decoding='async';im.src='p/t/'+r[0]+'.webp';im.onerror=function(){this.onerror=null;this.src=img;};im.alt=code+' — شغل منفذ من توب ديزاين';im.width=300;im.height=225;
    var c=document.createElement('span');c.className='tdrs-k';c.textContent='كود '+code;
    a.appendChild(im);a.appendChild(c);g.appendChild(a);
  });
  sec.appendChild(g);
  var more=document.createElement('a');more.className='tdrs-more';more.href='realwork.html';more.textContent='شوف كل الشغل المنفذ';
  sec.appendChild(more);
  var st=document.createElement('style');st.textContent='.tdrs{margin:28px 0 8px;padding:16px;background:#fffdf8;border:1px solid var(--line);border-radius:16px}.tdrs h2{font-size:19px;margin:0 0 4px;color:var(--ink)}.tdrs-s{margin:0 0 12px;font-size:13px;color:#8a7b5f}.tdrs-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media(min-width:760px){.tdrs-g{grid-template-columns:repeat(3,minmax(0,1fr))}}.tdrs-c{display:block;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}.tdrs-c img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;display:block}.tdrs-k{display:block;font-size:11px;color:#8a7b5f;padding:6px 9px 8px;font-weight:700}.tdrs-more{display:inline-block;margin-top:12px;background:#17140f;color:#fff;font-weight:800;font-size:13px;padding:10px 16px;border-radius:10px;text-decoration:none}';
  sec.appendChild(st);host.appendChild(sec);
}
function go(){
  if(document.querySelector('.tdrs'))return;
  fetch('pin/real-index.json',{cache:'force-cache'}).then(function(r){return r.json();}).then(function(rows){build(rows);}).catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
setTimeout(go,1800);
}catch(e){}})();
