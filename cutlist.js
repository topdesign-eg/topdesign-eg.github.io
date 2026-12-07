/* cutlist.js — مواصفات المواد + ورقة القص المحسّنة — توب ديزاين */
(function(){
"use strict";
var SHEET_W=2440, SHEET_H=1220, KERF=4, TRIM=10;
var T=18, TB=4, TD=16;

function R(n){return Math.round(n);}
function P(list,name,w,h,t,mat){ w=R(w); h=R(h); if(w>0&&h>0) list.push({name:name,w:w,h:h,t:t,mat:mat||"carcass"}); }

/* ---------- kitchen ---------- */
function kitchenPanels(S){
  var out=[], d=S.dims||{}, shape=S.shape||"I";
  var runs=[R((d.a||300)*10)];
  if(shape==="L") runs.push(R((d.b||220)*10));
  if(shape==="U"){ runs.push(R((d.b||220)*10)); runs.push(R((d.c||260)*10)); }
  var DB=560, HB=720, DU=350, HU=720;
  var nShelf=Math.max(0,(S.steps&&S.steps.shelves)||0);
  var drawerLeft=Math.max(0,(S.steps&&S.steps.drawers)||0);
  runs.forEach(function(L,ri){
    var n=Math.max(1,Math.round(L/600)), uw=R(L/n);
    for(var i=0;i<n;i++){
      var inner=uw-2*T;
      P(out,"جوان وحدة",DB,HB,T); P(out,"جوان وحدة",DB,HB,T);
      P(out,"قاعدة وحدة",inner,DB-20,T);
      P(out,"عرق أمامي",inner,100,T); P(out,"عرق خلفي",inner,100,T);
      P(out,"ظهر وحدة",uw,HB,TB,"back");
      for(var s=0;s<nShelf;s++) P(out,"رف",inner,DB-60,T);
      var dr=Math.min(drawerLeft,3); drawerLeft-=dr;
      if(dr>0){
        var fh=R((HB-30)/dr);
        for(var k=0;k<dr;k++){
          P(out,"واجهة درج",inner-6,fh-6,T);
          P(out,"قاعدة درج",inner-40,480,TD);
          P(out,"جوان درج",480,150,TD); P(out,"جوان درج",480,150,TD);
          P(out,"خلف درج",inner-40,150,TD);
        }
      } else {
        var nd=uw>500?2:1, dw=R(uw/nd)-4;
        for(var q=0;q<nd;q++) P(out,"درفة سفلية",dw,HB-6,T);
      }
    }
    P(out,"قاعدة سفلية (بليّنت)",L,100,T);
    P(out,"سطح",L+20,600,40,"counter");
    if(S.checks&&S.checks.uppers){
      var nu=Math.max(1,Math.round(L/550)), uwu=R(L/nu);
      for(var u=0;u<nu;u++){
        var inu=uwu-2*T;
        P(out,"جوان علوي",DU,HU,T); P(out,"جوان علوي",DU,HU,T);
        P(out,"قاعدة علوي",inu,DU-20,T); P(out,"سقف علوي",inu,DU-20,T);
        P(out,"رف علوي",inu,DU-50,T);
        P(out,"ظهر علوي",uwu,HU,TB,"back");
        var ndu=uwu>500?2:1, dwu=R(uwu/ndu)-4;
        for(var q2=0;q2<ndu;q2++) P(out,(S.checks.glass?"درفة زجاج علوي":"درفة علوي"),dwu,HU-6,T);
      }
    }
  });
  if(S.checks&&S.checks.tall){
    P(out,"جوان وحدة عالية",580,2100,T); P(out,"جوان وحدة عالية",580,2100,T);
    P(out,"قاعدة وحدة عالية",564,580,T); P(out,"سقف وحدة عالية",564,580,T);
    P(out,"رف وحدة عالية",564,560,T); P(out,"ظهر وحدة عالية",600,2100,TB,"back");
    P(out,"درفة وحدة عالية",296,2094,T); P(out,"درفة وحدة عالية",296,2094,T);
  }
  if(S.checks&&S.checks.island){
    P(out,"جوان جزيرة",860,900,T); P(out,"جوان جزيرة",860,900,T);
    P(out,"قاعدة جزيرة",1164,860,T); P(out,"سقف جزيرة",1164,860,T);
    P(out,"سطح جزيرة",1260,960,40,"counter");
  }
  return out;
}

/* ---------- dressing ---------- */
function dressingPanels(S){
  var out=[], d=S.dims||{}, bays=(S.bays&&S.bays.length)?S.bays:[{doors:2,shelves:2,drawers:2,rails:2}];
  var H=2400, D=R((d.d||58)*10);
  var runs=[bays];
  if(S.shape==="L"||S.shape==="U") runs.push(bays);
  if(S.shape==="U") runs.push(bays);
  runs.forEach(function(list){
    list.forEach(function(b){
      var uw=R(((b&&b.doors)||2)*500), inner=uw-2*T;
      P(out,"جوان باكيه",D,H,T); P(out,"جوان باكيه",D,H,T);
      P(out,"قاعدة باكيه",inner,D-20,T); P(out,"سقف باكيه",inner,D-20,T);
      P(out,"ظهر باكيه",uw,H,TB,"back");
      P(out,"عرق أمامي",inner,80,T);
      for(var s=0;s<((b&&b.shelves)||0);s++) P(out,"رف",inner,D-60,T);
      for(var dr=0;dr<((b&&b.drawers)||0);dr++){
        P(out,"واجهة درج",inner-6,200,T);
        P(out,"قاعدة درج",inner-40,480,TD);
        P(out,"جوان درج",480,150,TD); P(out,"جوان درج",480,150,TD);
        P(out,"خلف درج",inner-40,150,TD);
      }
      for(var r2=0;r2<((b&&b.rails)||0);r2++) P(out,"عمود تعليق (بلاستيك)",inner-20,40,T);
      var nd=((b&&b.doors)||2);
      if(nd>0){ var dw=R(uw/nd)-4; for(var q=0;q<nd;q++) P(out,"درفة",dw,H-6,T); }
    });
  });
  if(S.checks&&S.checks.island){
    P(out,"جوان جزيرة",860,900,T); P(out,"جوان جزيرة",860,900,T);
    P(out,"قاعدة جزيرة",1164,860,T); P(out,"سقف جزيرة",1164,860,T);
    P(out,"سطح جزيرة",1260,960,40,"counter");
    for(var k=0;k<3;k++) P(out,"واجهة درج جزيرة",1100,280,T);
  }
  return out;
}

/* ---------- group + nest ---------- */
function group(list){
  var map={}, out=[];
  list.forEach(function(p){
    var k=p.mat+"|"+p.t+"|"+p.name+"|"+p.w+"|"+p.h;
    if(!map[k]){ map[k]={name:p.name,w:p.w,h:p.h,t:p.t,mat:p.mat,qty:0}; out.push(map[k]); }
    map[k].qty++;
  });
  return out;
}

function nest(items){
  var W=SHEET_W-2*TRIM, H=SHEET_H-2*TRIM;
  var pieces=[];
  items.forEach(function(it){ for(var i=0;i<it.qty;i++) pieces.push({name:it.name,w:it.w,h:it.h}); });
  pieces.sort(function(a,b){ return (b.w*b.h)-(a.w*a.h) || b.h-a.h; });
  var sheets=[];
  function tryPlace(p){
    for(var si=0;si<sheets.length;si++){
      var sh=sheets[si];
      for(var ri=0;ri<sh.rows.length;ri++){
        var row=sh.rows[ri];
        if(p.h<=row.h && row.x+p.w<=W){ row.items.push({name:p.name,w:p.w,h:p.h,x:row.x,y:row.y}); row.x+=p.w+KERF; return true; }
        if(p.w<=row.h && row.x+p.h<=W){ row.items.push({name:p.name,w:p.h,h:p.w,x:row.x,y:row.y,rot:true}); row.x+=p.h+KERF; return true; }
      }
      if(sh.y+p.h<=H && p.w<=W){ sh.rows.push({y:sh.y,h:p.h,x:p.w+KERF,items:[{name:p.name,w:p.w,h:p.h,x:0,y:sh.y}]}); sh.y+=p.h+KERF; return true; }
      if(sh.y+p.w<=H && p.h<=W){ sh.rows.push({y:sh.y,h:p.w,x:p.h+KERF,items:[{name:p.name,w:p.h,h:p.w,x:0,y:sh.y,rot:true}]}); sh.y+=p.w+KERF; return true; }
    }
    return false;
  }
  pieces.forEach(function(p){
    if(tryPlace(p)) return;
    var sh={rows:[],y:0}; sheets.push(sh);
    if(p.w<=W && p.h<=H){ sh.rows.push({y:0,h:p.h,x:p.w+KERF,items:[{name:p.name,w:p.w,h:p.h,x:0,y:0}]}); sh.y=p.h+KERF; }
    else { sh.rows.push({y:0,h:p.w,x:p.h+KERF,items:[{name:p.name,w:p.h,h:p.w,x:0,y:0,rot:true}]}); sh.y=p.w+KERF; }
  });
  return sheets;
}

function compute(S){
  var panels=(S.product==="dressing")?dressingPanels(S):kitchenPanels(S);
  var grouped=group(panels);
  var byMat={};
  grouped.forEach(function(g){
    var key=g.mat+"-"+g.t;
    if(!byMat[key]) byMat[key]={mat:g.mat,t:g.t,items:[]};
    byMat[key].items.push(g);
  });
  var out={groups:[],linear:[],totals:{pieces:0,sheets:0,area:0,sheetArea:0}};
  var linearKeys={counter:1};
  Object.keys(byMat).forEach(function(key){
    var g=byMat[key];
    if(linearKeys[g.mat]){
      var len=0; g.items.forEach(function(it){ len+=(Math.max(it.w,it.h)*it.qty)/1000; });
      out.linear.push({mat:g.mat,t:g.t,items:g.items,meters:Math.round(len*100)/100});
      return;
    }
    var sheets=nest(g.items);
    var area=0; g.items.forEach(function(it){ area+=it.w*it.h*it.qty; });
    var sheetArea=sheets.length*SHEET_W*SHEET_H;
    out.groups.push({mat:g.mat,t:g.t,items:g.items,sheets:sheets,area:area,sheetArea:sheetArea,
      waste:sheetArea?Math.round((1-area/sheetArea)*1000)/10:0});
    out.totals.pieces+=g.items.reduce(function(a,b){return a+b.qty;},0);
    out.totals.sheets+=sheets.length; out.totals.area+=area; out.totals.sheetArea+=sheetArea;
  });
  out.totals.waste=out.totals.sheetArea?Math.round((1-out.totals.area/out.totals.sheetArea)*1000)/10:0;
  return out;
}


function bandMeters(items){
  var m=0;
  items.forEach(function(it){ if(it.mat==="carcass") m += (2*(it.w+it.h)/1000)*it.qty; });
  return Math.round(m*10)/10;
}



function assistantHTML(){
  var S=(window.TDGetState?window.TDGetState():window.S)||{dims:{},steps:{},checks:{}};
  var opt=function(v,t,cur){return '<option value="'+v+'"'+(String(cur)===String(v)?' selected':'')+'>'+t+'</option>';};
  var shapes=[['I','مستقيم'],['L','L'],['U','U']].map(function(s){return opt(s[0],s[1],S.shape);}).join('');
  var prods=[['kitchen','مطبخ'],['dressing','دريسنج']].map(function(s){return opt(s[0],s[1],S.product);}).join('');
  return '<div style="background:#faf6ee;border:1px solid #eee4d3;border-radius:14px;padding:12px;margin:0 0 14px">'+
   '<b style="display:block;font-size:14px;margin-bottom:8px">المساعد بالأرقام</b>'+
   '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
   '<label style="font-size:12px;color:#8a7b5f">نوع الوحدة<select id="asProd" style="width:100%;padding:8px;border:1px solid #e4ded5;border-radius:10px;font-family:inherit">'+prods+'</select></label>'+
   '<label style="font-size:12px;color:#8a7b5f">الشكل<select id="asShape" style="width:100%;padding:8px;border:1px solid #e4ded5;border-radius:10px;font-family:inherit">'+shapes+'</select></label>'+
   '<label style="font-size:12px;color:#8a7b5f">الحائط أ (سم)<input id="asA" type="number" min="60" max="600" value="'+(S.dims.a||300)+'" style="width:100%;padding:8px;border:1px solid #e4ded5;border-radius:10px;font-family:inherit"></label>'+
   '<label style="font-size:12px;color:#8a7b5f">الحائط ب (سم)<input id="asB" type="number" min="60" max="600" value="'+(S.dims.b||240)+'" style="width:100%;padding:8px;border:1px solid #e4ded5;border-radius:10px;font-family:inherit"></label>'+
   '<label style="font-size:12px;color:#8a7b5f">عدد الأدراج<input id="asDr" type="number" min="0" max="6" value="'+((S.steps&&S.steps.drawers)||0)+'" style="width:100%;padding:8px;border:1px solid #e4ded5;border-radius:10px;font-family:inherit"></label>'+
   '<label style="font-size:12px;color:#8a7b5f">وحدات علوية<select id="asUp" style="width:100%;padding:8px;border:1px solid #e4ded5;border-radius:10px;font-family:inherit">'+opt('1','أيوه',(S.checks&&S.checks.uppers)?1:2)+opt('0','لأ',(S.checks&&S.checks.uppers)?2:0)+'</select></label>'+
   '</div>'+
   '<button type="button" onclick="window.TDAssistGo(this)" style="margin-top:10px;background:#bc9754;color:#fff;border:0;border-radius:12px;padding:11px 18px;font-weight:700;font-size:14px;font-family:inherit">اعمل التصميم بالأرقام</button>'+
   '<p class="cutnote" style="margin:8px 0 0">اكتب المقاسات الحقيقية للوحدة وهيتولد التصميم وورقة القص مع بعض.</p>'+
  '</div>';
}

function shareLink(){
  var S=(typeof window!=="undefined")?(window.TDGetState?window.TDGetState():window.S):null;
  if(!S) return "";
  try{
    var payload=JSON.stringify({S:S,ref:null});
    var b=btoa(unescape(encodeURIComponent(payload))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
    return location.origin+location.pathname+"#d="+b;
  }catch(e){ return ""; }
}

function drillSVG(w,h){
  var maxW=300, sc=Math.min(1, maxW/w), W=Math.round(w*sc), H=Math.round(h*sc);
  var out=[];
  out.push('<svg viewBox="0 0 '+w+' '+h+'" width="'+W+'" height="'+H+'" style="background:#fffdf8;border:1px solid #e4ded5;border-radius:8px;max-width:100%">');
  out.push('<rect x="0" y="0" width="'+w+'" height="'+h+'" fill="none" stroke="#c9bfae" stroke-width="4"/>');
  var xs=[37,w-37];
  for(var xi=0;xi<xs.length;xi++){
    for(var y=100;y<=h-100;y+=32){
      out.push('<circle cx="'+xs[xi]+'" cy="'+(h-y)+'" r="10" fill="#bc9754"/>');
    }
  }
  out.push('<text x="'+(w/2)+'" y="'+(h/2)+'" font-size="'+Math.round(w/14)+'" fill="#8a7b5f" text-anchor="middle">'+w+' × '+h+' مم</text>');
  out.push('</svg>');
  return out.join('');
}

function esc(x){ return String(x).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c];}); }
function render(el){
  var S=(typeof window!=="undefined")?(window.TDGetState?window.TDGetState():window.S):null;
  if(!el) return;
  if(!S){ el.innerHTML='<p class="cutnote">مفيش تصميم محدد.</p>'; return; }
  var r=compute(S), band=0;
  r.groups.forEach(function(g){ band+=bandMeters(g.items); });
  band=Math.round(band*10)/10;
  var h=[];
  h.push(assistantHTML());
  h.push('<div class="cutsum">');
  var ref=(window.TDGetRef?window.TDGetRef():"");
  if(ref){ h.push('<div class="cutchip"><b style="direction:ltr;font-size:15px">'+esc(ref)+'</b><span>كود التصميم</span></div>'); }
  h.push('<div class="cutchip"><b>'+r.totals.pieces+'</b><span>قطعة</span></div>');
  r.groups.forEach(function(g){
    h.push('<div class="cutchip"><b>'+g.sheets.length+'</b><span>'+(g.mat==="back"?"لوح ظهر 4مم":"لوح "+(g.t===16?"16":"18")+"مم")+'</span></div>');
  });
  h.push('<div class="cutchip"><b>'+r.totals.waste+'%</b><span>هدر</span></div>');
  h.push('<div class="cutchip"><b>'+band+'</b><span>متر شريط</span></div>');
  h.push('</div>');
  r.linear.forEach(function(l){ h.push('<p class="cutline">سطح العمل: <b>'+l.meters+' متر طول</b> × 60 سم — يتقص عند مورد السطح مش من لوح خشب.</p>'); });
  r.groups.forEach(function(g){
    h.push('<h4 class="cuth">'+(g.mat==="back"?"ألواح الظهر 4مم":"ألواح "+(g.t===16?"16":"18")+"مم")+' — '+g.sheets.length+' لوح · هدر '+g.waste+'%</h4>');
    h.push('<table class="cuttab"><thead><tr><th>القطعة</th><th>العرض</th><th>الطول</th><th>العدد</th></tr></thead><tbody>');
    g.items.forEach(function(it){ h.push('<tr><td>'+esc(it.name)+'</td><td>'+it.w+'</td><td>'+it.h+'</td><td>'+it.qty+'</td></tr>'); });
    h.push('</tbody></table>');
  });
  var side=null;
  r.groups.forEach(function(g){ g.items.forEach(function(it){ if(!side&&/جوان/.test(it.name)) side=it; }); });
  if(side){
    h.push('<h4 class="cuth">مخطط الثقوب — نظام ٣٢مم (جوان '+side.w+'×'+side.h+')</h4>');
    h.push('<div style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap">'+drillSVG(side.w,side.h)+
      '<p class="cutnote" style="flex:1 1 180px;margin:0">فتحات ٥مم على مسافة ٣٢مم، وعلى ٣٧مم من الحرف الأمامي، وأول فتحة ١٠٠مم من أسفل وأعلى القطعة. الجدولة دي بتخلي الأرفف تتحرك كل ٣٢مم.</p></div>');
  }
  h.push('<button type="button" onclick="window.TDCutShare(this)" style="margin-top:14px;margin-left:8px;background:#25d366;color:#fff;border:0;border-radius:12px;padding:11px 18px;font-weight:700;font-size:14px;font-family:inherit">انسخ لينك التصميم</button>');
  h.push('<button type="button" onclick="window.TDSavePNG&&window.TDSavePNG()" style="margin-top:14px;margin-left:8px;background:#24211e;color:#fff;border:0;border-radius:12px;padding:11px 18px;font-weight:700;font-size:14px;font-family:inherit">حمّل صورة التصميم (PNG)</button>');
  h.push('<button type="button" class="cutprintbtn" onclick="window.print()" style="margin-top:14px;background:#24211e;color:#fff;border:0;border-radius:12px;padding:11px 18px;font-weight:700;font-size:14px;font-family:inherit">اطبع ورقة القص / احفظها PDF</button>');
  h.push('<p class="cutnote">المقاسات بالمليمتر على ألواح 244×122 سم، الشق 4مم، والهدر محسوب على مساحة الألواح المستخدمة. الحساب تقديري للتصميم الحالي وليس رسومات تنفيذ — الورشة تراجع المقاسات قبل القص.</p>');
  el.innerHTML=h.join("");
}
(function(){
 if(typeof window==="undefined") return;
 function ready(){
  var el=document.getElementById("cutBody");
  if(!el||!window.TDCut) return;
  var t=null;
  function upd(){ try{ window.TDCut.render(el); }catch(e){} }
  upd();
  var btn=document.getElementById("cutBtn");
  if(btn) btn.addEventListener("click",upd);
  var host=document.getElementById("viewerBox")||document.body;
  host.addEventListener("change",function(){ clearTimeout(t); t=setTimeout(upd,350); },true);
  host.addEventListener("click",function(){ clearTimeout(t); t=setTimeout(upd,600); },true);
 }
 setTimeout(ready,0); window.addEventListener("load",ready); document.addEventListener("DOMContentLoaded",ready);
})();


if(typeof window!=="undefined"){
 window.TDCutShare=function(btn){
  var link=shareLink();
  if(!link){ if(btn) btn.textContent="مش متاح"; return; }
  var done=function(){ if(btn){ var t=btn.textContent; btn.textContent="اتنسخ ✓"; setTimeout(function(){ btn.textContent="انسخ لينك التصميم"; },1800); } };
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(done,function(){ window.prompt("لينك التصميم:",link); }); }
  else window.prompt("لينك التصميم:",link);
 };
}

if(typeof window!=="undefined"){
 window.TDAssistGo=function(btn){
  try{
   var v=function(id){var e=document.getElementById(id);return e?e.value:"";};
   var patch={product:v("asProd"),shape:v("asShape"),
     dims:{a:Number(v("asA"))||300,b:Number(v("asB"))||240},
     steps:{drawers:Number(v("asDr"))||0},
     checks:{uppers:v("asUp")==="1"}};
   if(patch.product==="dressing"){ patch.dims.d=58; }
   if(window.TDApply) window.TDApply(patch);
   var el=document.getElementById("cutBody");
   if(el&&window.TDCut) window.TDCut.render(el);
   if(btn){ btn.textContent="اتعمل ✓"; setTimeout(function(){ btn.textContent="اعمل التصميم بالأرقام"; },1600); }
  }catch(e){}
 };
}
if(typeof window!=="undefined"){ window.TDCut={compute:compute,render:render,bandMeters:bandMeters,kitchenPanels:kitchenPanels,dressingPanels:dressingPanels,nest:nest,group:group}; }
if(typeof module!=="undefined"&&module.exports){ module.exports={compute:compute}; }
})();
