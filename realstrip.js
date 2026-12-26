/* شريط شغل منفذ من القسم ده — صور حقيقية */
(function(){try{
var D=[["RW-01", "سفرة بيضاوية قشرة جوز", "p/rw-01-s.webp", "سفرة"], ["RW-02", "دولاب كريمي بفتحة قوس نبيتي", "p/rw-02-s.webp", "دولاب"], ["RW-03", "تسريحة كريمي برف قوس", "p/rw-03-s.webp", "تسريحة"], ["RW-04", "دولاب جوز بأرفف داخلية", "p/rw-04-s.webp", "دولاب"], ["RW-05", "سريرين أطفال بهيدبورد منحني", "p/rw-05-s.webp", "غرفة نوم"], ["RW-06", "سرير بهيدبورد منحني", "p/rw-06-s.webp", "غرفة نوم"], ["RWF-13", "مطبخ أبيض لامع وخطوط خشب", "rw/rwf-13.webp", "مطابخ"], ["RWF-14", "ثلاجة مدمجة في تجويف خشب", "rw/rwf-14.webp", "مطابخ"], ["RWF-15", "تجويف مقوّس بين فاترينتين", "rw/rwf-15.webp", "مطابخ"], ["RWF-16", "ثلاجة وميكروويف مدمجين", "rw/rwf-16.webp", "مطابخ"], ["RWF-17", "حوض استانلس على جرانيت", "rw/rwf-17.webp", "مطابخ"], ["RWF-18", "أرفف زجاج أسود بإضاءة", "rw/rwf-18.webp", "مطابخ"], ["RWF-19", "باب كريمي بزجاج وسط خشب", "rw/rwf-19.webp", "مطابخ"], ["RWF-20", "دولاب زجاج كريمي ببابين وتسريحة ومرآة دائرية", "rw/rwf-20.webp", "غرف نوم"], ["RWF-21", "فترينة زجاج كريمي جوه غرفة نوم", "rw/rwf-21.webp", "غرف نوم"], ["RWF-22", "غرفة نوم بدولاب مفتوح بإضاءة LED", "rw/rwf-22.webp", "غرف نوم"], ["RWF-23", "غرفة نوم كاملة: فترينة وتسريحة ومرآة دائرية", "rw/rwf-23.webp", "غرف نوم"], ["RWF-24", "غرفة نوم بسرير مبطن ودولاب بإضاءة", "rw/rwf-24.webp", "غرف نوم"], ["RWF-25", "دولاب غرفة نوم بإضاءة LED", "rw/rwf-25.webp", "غرف نوم"], ["RWF-26", "غرفة نوم: فترينة زجاج وتسريحة ومرآة", "rw/rwf-26.webp", "غرف نوم"], ["RWF-27", "دولاب فاتح بفتحات مفتوحة وإضاءة", "rw/rwf-27.webp", "غرف نوم"], ["RWF-28", "غرفة نوم بدولاب مضاء ونجفة دائرية", "rw/rwf-28.webp", "غرف نوم"], ["RWF-29", "سريرين أطفال مبطنين بجدار سحابة", "rw/rwf-29.webp", "غرف نوم"], ["RWF-30", "سريرين أطفال بكومود وجدار سحابة", "rw/rwf-30.webp", "غرف نوم"], ["RWF-31", "سريرين أطفال من زاوية أوسع", "rw/rwf-31.webp", "غرف نوم"], ["RWF-32", "دولاب أبيض بزخرفة خشب بني وفتحة مضاءة", "rw/rwf-32.webp", "غرف نوم"], ["RWF-33", "دولاب بزخرفة U من زاوية تانية", "rw/rwf-33.webp", "غرف نوم"], ["RWF-34", "كونسول حائط خشب بسطح مدور", "rw/rwf-34.webp", "غرف نوم"], ["RWF-35", "كومود أبيض بسطح خشب بني", "rw/rwf-35.webp", "غرف نوم"], ["RWF-36", "كونسول حائط فاتح بسطح مدور", "rw/rwf-36.webp", "غرف نوم"], ["RWF-37", "كونسول حائط خشب بني بسطح مدور", "rw/rwf-37.webp", "غرف نوم"], ["RWF-38", "كومود بين سريرين مبطنين", "rw/rwf-38.webp", "غرف نوم"], ["RW-07", "تركيب دولاب كريمي بفتحة مخفية", "p/del-01.webp", "غرف نوم"], ["RW-08", "دولاب كريمي جوه غرفة نوم", "p/del-02.webp", "غرف نوم"], ["RW-09", "غرفة نوم: دولاب وتسريحة", "p/del-03.webp", "غرف نوم"], ["RW-10", "تركيب وحدة دولاب", "p/del-04.webp", "غرف نوم"], ["RW-11", "دولاب فاتح بفتحة مضيئة", "p/del-05.webp", "غرف نوم"]];

var M={'/bath.html':[],'/tv-units.html':[],'/kitchens.html':['مطابخ'],'/dressing.html':['دولاب','تسريحة'],'/bedrooms.html':['غرف نوم','غرفة نوم'],'/living.html':[],'/dining.html':['سفرة'],'/corners.html':[],'/desks.html':[],'/kids.html':[],'/wardrobes.html':['دولاب'],'/library.html':[],'/entry.html':[]};
var path=location.pathname; if(!(path in M)) return;
var pref=M[path]||[];
function pick(){
  var out=[],used={};
  function add(x){if(!x||used[x[0]]||out.length>=6)return;used[x[0]]=1;out.push(x);}
  for(var p=0;p<pref.length;p++){for(var i=0;i<D.length;i++){if(D[i][3]===pref[p])add(D[i]);}}
  for(var j=0;j<D.length;j++)add(D[j]);
  return out;
}
var list=pick(); if(list.length<4) return;
function wa(it){return 'https://wa.me/201017265996?text='+encodeURIComponent('عايز شغل زي ده: '+it[1]+'\nكود الشغل: '+it[0]+'\nلينك: https://topdesign-eg.github.io/'+it[2]);}
function build(){
  if(document.querySelector('.tdrs'))return;
  var host=document.querySelector('main.wrap')||document.querySelector('main');
  var sec=document.createElement('section');sec.className='tdrs';
  var h=document.createElement('h2');h.textContent='شغل منفذ من القسم ده';sec.appendChild(h);
  var sub=document.createElement('p');sub.className='tdrs-s';sub.textContent='صور حقيقية من شغلنا — مش تصميم توضيحي.';sec.appendChild(sub);
  var g=document.createElement('div');g.className='tdrs-g';
  for(var i=0;i<list.length;i++){var it=list[i];
    var a=document.createElement('a');a.className='tdrs-c';a.href=it[2];a.target='_blank';a.rel='noopener';
    var im=document.createElement('img');im.loading='lazy';im.decoding='async';im.src=it[2];im.alt=it[1]+' — شغل منفذ من توب ديزاين';im.width=300;im.height=225;
    var b=document.createElement('b');b.textContent=it[1];
    var c=document.createElement('span');c.className='tdrs-k';c.textContent='كود '+it[0];
    a.appendChild(im);a.appendChild(b);a.appendChild(c);
    g.appendChild(a);
  }
  sec.appendChild(g);
  var more=document.createElement('a');more.className='tdrs-more';more.href='realwork.html';more.textContent='شوف كل الشغل المنفذ';
  sec.appendChild(more);
  var st=document.createElement('style');st.textContent='.tdrs{margin:28px 0 8px;padding:16px;background:#fffdf8;border:1px solid var(--line);border-radius:16px}.tdrs h2{font-size:19px;margin:0 0 4px;color:var(--ink)}.tdrs-s{margin:0 0 12px;font-size:13px;color:#8a7b5f}.tdrs-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media(min-width:760px){.tdrs-g{grid-template-columns:repeat(3,minmax(0,1fr))}}.tdrs-c{display:flex;flex-direction:column;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}.tdrs-c img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;display:block}.tdrs-c b{font-size:12px;line-height:1.45;color:var(--ink);padding:7px 9px 0;font-weight:700}.tdrs-k{font-size:11px;color:#8a7b5f;padding:2px 9px 8px;font-weight:700}.tdrs-more{display:inline-block;margin-top:12px;background:#17140f;color:#fff;font-weight:800;font-size:13px;padding:10px 16px;border-radius:10px;text-decoration:none}';
  sec.appendChild(st);
  if(host){host.appendChild(sec);}else{document.body.appendChild(sec);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
setTimeout(build,1500);
}catch(e){}})();
