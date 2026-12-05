(function(){
var CATS=[["kitchen", "مطابخ"], ["dressing", "دريسنج روم"], ["wardrobe", "دواليب"], ["bedroom", "غرف نوم"], ["living", "ريسبشن وليفنج"], ["corner", "ركن وكنب"], ["tv", "وحدات تليفزيون"], ["dining", "سفرة"], ["desk", "مكاتب"], ["tables", "ترابيزات"], ["kids", "غرف أطفال"], ["library", "مكتبات ورفوف"], ["entry", "مداخل وأحذية"], ["bath", "وحدات حمام"]];
var CHUNKS={"kitchen": ["illus-kitchen-1.js", "illus-kitchen-2.js"], "dressing": ["illus-dressing-1.js", "illus-dressing-2.js"], "wardrobe": ["illus-wardrobe-1.js"], "bedroom": ["illus-bedroom-1.js", "illus-bedroom-2.js", "illus-bedroom-3.js"], "living": ["illus-living-1.js", "illus-living-2.js", "illus-living-3.js"], "corner": ["illus-corner-1.js", "illus-corner-2.js"], "tv": ["illus-tv-1.js"], "dining": ["illus-dining-1.js", "illus-dining-2.js"], "desk": ["illus-desk-1.js"], "tables": ["illus-tables-1.js", "illus-tables-2.js"], "kids": ["illus-kids-1.js", "illus-kids-2.js"], "library": ["illus-library-1.js"], "entry": ["illus-entry-1.js"], "bath": ["illus-bath-1.js"]};
var ITEMS=[
{code:"IL-01",c:"living",t:"غرفة معيشة بكنب أحمر وكريمي",k:"il-01"},
{code:"IL-02",c:"living",t:"غرفة معيشة بكنبة منحنية كريمي",k:"il-02"},
{code:"IL-03",c:"living",t:"كنبة بوكليه منفردة",k:"il-03"},
{code:"IL-04",c:"bedroom",t:"غرفة نوم بدولاب بمرايا",k:"il-04"},
{code:"IL-05",c:"bedroom",t:"غرفة نوم بإضاءة دافئة",k:"il-05"},
{code:"IL-06",c:"bedroom",t:"غرفة نوم بإضاءة دافئة ٢",k:"il-06"},
{code:"IL-07",c:"kitchen",t:"مطبخ خشب جوز بجزيرة",k:"il-07"},
{code:"IL-08",c:"kitchen",t:"مطبخ أبيض صغير في شقة",k:"il-08"},
{code:"IL-09",c:"kitchen",t:"مطبخ رمادي مطفي على شكل U",k:"il-09"},
{code:"IL-10",c:"kitchen",t:"مطبخ أسود وأخشاب",k:"il-10"},
{code:"IL-11",c:"kitchen",t:"مطبخ زيتي بأرضية تيرازو",k:"il-11"},
{code:"IL-12",c:"kitchen",t:"مطبخ بجزيرة رخام وأرفف مفتوحة",k:"il-12"},
{code:"IL-13",c:"kitchen",t:"مطبخ مفتوح على الريسبشن",k:"il-13"},
{code:"IL-14",c:"kitchen",t:"مطبخ بعلوي زجاج وإضاءة داخلية",k:"il-14"},
{code:"IL-15",c:"kitchen",t:"مطبخ بعمود فرن وخزانة مخفية",k:"il-15"},
{code:"IL-16",c:"kitchen",t:"مطبخ خشب فاتح في فيلا",k:"il-16"},
{code:"IL-17",c:"dressing",t:"دريسنج روم أرفف وأدراج",k:"il-17"},
{code:"IL-18",c:"dressing",t:"دريسنج روم بمرايا وإضاءة",k:"il-18"},
{code:"IL-19",c:"dressing",t:"دولاب جرار كامل الحائط",k:"il-19"},
{code:"IL-20",c:"dressing",t:"دريسنج روم خشب جوز داكن",k:"il-20"},
{code:"IL-21",c:"dressing",t:"دريسنج روم صغير بزاوية",k:"il-21"},
{code:"IL-22",c:"dressing",t:"دريسنج روم بجزيرة أدراج",k:"il-22"},
{code:"IL-23",c:"dressing",t:"دولاب بضلف زجاج أسود بروفايل",k:"il-23"},
{code:"IL-24",c:"dressing",t:"دريسنج روم بمرآة كبيرة",k:"il-24"},
{code:"IL-25",c:"wardrobe",t:"دولاب غرفة نوم خشب فاتح",k:"il-25"},
{code:"IL-26",c:"wardrobe",t:"دولاب بضلف مرايا",k:"il-26"},
{code:"IL-27",c:"wardrobe",t:"دولاب بأدراج داخلية",k:"il-27"},
{code:"IL-28",c:"wardrobe",t:"دولاب مدخل صغير",k:"il-28"},
{code:"IL-29",c:"wardrobe",t:"دولاب بضلف خشب مطبوع",k:"il-29"},
{code:"IL-30",c:"bedroom",t:"غرفة نوم رئيسية بسرير منجد",k:"il-30"},
{code:"IL-31",c:"bedroom",t:"غرفة نوم صغيرة بسرير تخزين",k:"il-31"},
{code:"IL-32",c:"bedroom",t:"غرفة نوم بسرير خشب",k:"il-32"},
{code:"IL-33",c:"bedroom",t:"غرفة نوم بستائر كتان",k:"il-33"},
{code:"IL-34",c:"bedroom",t:"غرفة نوم بكومودينو ودولاب مدمج",k:"il-34"},
{code:"IL-35",c:"bedroom",t:"غرفة نوم بألوان ترابية",k:"il-35"},
{code:"IL-36",c:"bedroom",t:"غرفة نوم برأس سرير رمادي",k:"il-36"},
{code:"IL-37",c:"living",t:"ريسبشن بكنبة كحلي",k:"il-37"},
{code:"IL-38",c:"living",t:"ريسبشن صغير بشوفون ومرآة",k:"il-38"},
{code:"IL-39",c:"living",t:"ريسبشن بكنبة بيج ووحدة شاشة",k:"il-39"},
{code:"IL-40",c:"living",t:"ريسبشن مفتوح على السفرة",k:"il-40"},
{code:"IL-41",c:"living",t:"ركنة L رمادية",k:"il-41"},
{code:"IL-42",c:"living",t:"ريسبشن بكنبة جلد بني",k:"il-42"},
{code:"IL-43",c:"living",t:"ريسبشن بإضاءة دافئة",k:"il-43"},
{code:"IL-44",c:"corner",t:"ركنة كنب زاوية بيج",k:"il-44"},
{code:"IL-45",c:"corner",t:"ركنة خشبية بترابيزة",k:"il-45"},
{code:"IL-46",c:"corner",t:"ركنة رمادي بوسائد ملونة",k:"il-46"},
{code:"IL-47",c:"corner",t:"ركنة صغيرة لشقة",k:"il-47"},
{code:"IL-48",c:"corner",t:"ركنة بظهر خشب وتنجيد كتان",k:"il-48"},
{code:"IL-49",c:"tv",t:"وحدة شاشة خشب معلقة",k:"il-49"},
{code:"IL-50",c:"tv",t:"وحدة شاشة كاملة الحائط",k:"il-50"},
{code:"IL-51",c:"tv",t:"وحدة شاشة رمادية بفتحات",k:"il-51"},
{code:"IL-52",c:"tv",t:"وحدة شاشة بإضاءة خلفية",k:"il-52"},
{code:"IL-53",c:"tv",t:"وحدة شاشة خشب أسود ومرآة",k:"il-53"},
{code:"IL-54",c:"dining",t:"سفرة خشب ٦ كراسي",k:"il-54"},
{code:"IL-55",c:"dining",t:"سفرة بيضاء برخام",k:"il-55"},
{code:"IL-56",c:"dining",t:"سفرة صغيرة لشقة",k:"il-56"},
{code:"IL-57",c:"dining",t:"سفرة بكراسي منجدة",k:"il-57"},
{code:"IL-58",c:"dining",t:"سفرة ركنة على الحيطة",k:"il-58"},
{code:"IL-59",c:"dining",t:"سفرة خشب داكن بإضاءة تعليق",k:"il-59"},
{code:"IL-60",c:"desk",t:"مكتب خشب في غرفة نوم",k:"il-60"},
{code:"IL-61",c:"desk",t:"مكتب بأرفف فوقه",k:"il-61"},
{code:"IL-62",c:"desk",t:"مكتب عمل في زاوية الغرفة",k:"il-62"},
{code:"IL-63",c:"desk",t:"مكتب أطفال للدراسة",k:"il-63"},
{code:"IL-64",c:"tables",t:"ترابيزة قهوة خشب",k:"il-64"},
{code:"IL-65",c:"tables",t:"ترابيزة قابلة للفرد",k:"il-65"},
{code:"IL-66",c:"tables",t:"ترابيزة جانبية بدرج",k:"il-66"},
{code:"IL-67",c:"tables",t:"ترابيزة وسط خشب وحديد",k:"il-67"},
{code:"IL-68",c:"kids",t:"غرفة أطفال بنات بيج وروز",k:"il-68"},
{code:"IL-69",c:"kids",t:"غرفة أولاد سرير تخت",k:"il-69"},
{code:"IL-70",c:"kids",t:"غرفة أطفال مشتركة سريرين",k:"il-70"},
{code:"IL-71",c:"kids",t:"غرفة أطفال بمكتب وأرفف",k:"il-71"},
{code:"IL-72",c:"kids",t:"غرفة بيبي بسرير ودولاب",k:"il-72"},
{code:"IL-73",c:"library",t:"مكتبة أرفف كاملة الحائط",k:"il-73"},
{code:"IL-74",c:"library",t:"مكتبة في الريسبشن",k:"il-74"},
{code:"IL-75",c:"library",t:"مكتبة بدرج وأرفف مفتوحة",k:"il-75"},
{code:"IL-76",c:"entry",t:"مدخل شقة بجزامة ومرآة",k:"il-76"},
{code:"IL-77",c:"entry",t:"مدخل بوحدة تعليق",k:"il-77"},
{code:"IL-78",c:"entry",t:"مدخل خشب فاتح بأدراج",k:"il-78"},
{code:"IL-79",c:"bath",t:"وحدة حمام خشب مقاوم",k:"il-79"},
{code:"IL-80",c:"bath",t:"وحدة حمام أبيض بمرمر",k:"il-80"}
];
var PAGE=24,cur="all",shown=PAGE,loading={};
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function list(){return cur==="all"?ITEMS:ITEMS.filter(function(x){return x.c===cur});}
function ensure(c){
  if(loading[c]) return; loading[c]=1;
  (CHUNKS[c]||[]).forEach(function(f,i){
    var s=document.createElement("script"); s.src=f+"?v=1"; s.async=true;
    if(i===(CHUNKS[c].length-1)) s.onload=fill;
    document.head.appendChild(s);
  });
}
function fill(){
  var imgs=document.querySelectorAll("#illusGrid img[data-k]");
  for(var i=0;i<imgs.length;i++){
    var k=imgs[i].getAttribute("data-k");
    if(!imgs[i].getAttribute("src") && window.TD_IMG && window.TD_IMG[k]) imgs[i].src=window.TD_IMG[k];
  }
}
function card(it){
  var href="https://wa.me/201017265996?text="+encodeURIComponent("عايز تصميم زي: "+it.t+" (كود "+it.code+")");
  var src=(window.TD_IMG&&window.TD_IMG[it.k])||"";
  return '<article class="card" data-k="'+it.k+'"><div class="ph"><span class="tag gold">تصميم توضيحي</span><img loading="lazy" decoding="async" alt="'+esc(it.t)+' — تصميم توضيحي من توب ديزاين" data-k="'+it.k+'"'+(src?' src="'+src+'"':'')+'></div><div class="t"><b>'+esc(it.t)+'</b><span class="c">تصميم توضيحي · كود '+it.code+'</span><a class="wbtn" target="_blank" rel="noopener" href="'+href+'">اطلب تصميمه</a></div></article>';
}
function chips(){
  var c=$("ilchips"); if(!c) return;
  c.innerHTML='<button type="button" data-c="all"'+(cur==="all"?' class="on"':'')+'>كل الأقسام</button>'+CATS.map(function(k){return '<button type="button" data-c="'+k[0]+'"'+(k[0]===cur?' class="on"':'')+'>'+k[1]+'</button>'}).join("");
}
function render(){
  var g=$("illusGrid"); if(!g) return;
  var L=list(), part=L.slice(0,shown);
  g.innerHTML=part.map(card).join("");
  var m=$("ilmore"); if(m) m.hidden=L.length<=shown;
  chips(); fill();
  var need={}; part.forEach(function(it){ if(!(window.TD_IMG&&window.TD_IMG[it.k])) need[it.c]=1; });
  Object.keys(need).forEach(ensure);
}
function pick(k){cur=k;shown=PAGE;render();}
function wire(){
  var c=$("ilchips");
  if(c) c.addEventListener("click",function(e){var b=e.target.closest("[data-c]");if(b)pick(b.dataset.c)});
  var m=$("ilmore");
  if(m) m.addEventListener("click",function(){shown+=PAGE;render()});
  var g=$("illusGrid");
  if(g) g.addEventListener("click",function(e){
    if(e.target.closest("a")) return;
    var card=e.target.closest(".card"); if(!card) return;
    var k=card.getAttribute("data-k"), src=(window.TD_IMG&&window.TD_IMG[k])||"";
    var iv=$("iv"), im=$("ivimg");
    if(iv&&im&&src){ im.src=src; im.alt=""; if(iv.showModal) iv.showModal(); else iv.setAttribute("open",""); }
  });
}
function boot(){
  var p=document.querySelector("#illustrative .sec-h p");
  if(p&&p.dataset.n!=="1"){p.textContent=p.textContent+" · "+ITEMS.length+" تصميم لكل الأقسام";p.dataset.n="1";}
  wire();
  var sec=$("illustrative");
  if(sec&&"IntersectionObserver" in window){
    var io=new IntersectionObserver(function(en){ if(en[0].isIntersecting){ render(); io.disconnect(); } },{rootMargin:"500px"});
    io.observe(sec);
  } else render();
}
if(document.readyState!=="loading") boot(); else document.addEventListener("DOMContentLoaded",boot);
})();
