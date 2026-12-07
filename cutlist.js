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
  pieces.sort(function(a,b){ return b.h-a.h || b.w-a.w; });
  var sheets=[];
  pieces.forEach(function(p){
    var w=p.w, h=p.h, placed=false;
    var alt=(w>h);
    for(var si=0;si<sheets.length&&!placed;si++){
      var sh=sheets[si];
      for(var ri=0;ri<sh.rows.length&&!placed;ri++){
        var row=sh.rows[ri];
        if(h<=row.h && row.x+w<=W){ row.items.push({name:p.name,w:w,h:h,x:row.x,y:row.y}); row.x+=w+KERF; placed=true; }
      }
      if(!placed && sh.y+h<=H){
        var row2={y:sh.y,h:h,x:w+KERF,items:[{name:p.name,w:w,h:h,x:0,y:sh.y}]};
        sh.rows.push(row2); sh.y+=h+KERF; placed=true;
      }
    }
    if(!placed) sheets.push({rows:[{y:0,h:h,x:w+KERF,items:[{name:p.name,w:w,h:h,x:0,y:0}]}],y:h+KERF});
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
  var out={groups:[],totals:{pieces:0,sheets:0,area:0,sheetArea:0}};
  Object.keys(byMat).forEach(function(key){
    var g=byMat[key], sheets=nest(g.items);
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

if(typeof window!=="undefined"){ window.TDCut={compute:compute,kitchenPanels:kitchenPanels,dressingPanels:dressingPanels,nest:nest,group:group}; }
if(typeof module!=="undefined"&&module.exports){ module.exports={compute:compute}; }

/* ---------- auto init ---------- */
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
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
})();
