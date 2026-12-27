/* استوديو توب ديزاين - configurator logic + 3D (phase 1) */
(function(){
"use strict";
var WA_NUM="201017265996";
window.__TDV="matcol-4";
var TD_API="https://script.google.com/macros/s/AKfycbxwvn09ITaUcgNhoJpWYBmQaceQ_M82UDmHiUrhjr1QVQV8tiLwRsL-mr_eNkUD2LU8/exec"; /* Apps Script exec URL */
var TD_WORKER="https://td-proxy.muhammadalsadiqibrahim.workers.dev/"; /* بروكسي كلاودفلير - مسار أساسي لأن شبكات كتير في مصر بتحجب script.google.com */
function postTD(payload){
 if(!TD_API)return;

 var body=JSON.stringify(payload);
 try{
  var ctl=new AbortController(),tmo=setTimeout(function(){ctl.abort();},20000);
  fetch(TD_WORKER,{method:"POST",headers:{"Content-Type":"text/plain"},body:body,signal:ctl.signal})
   .then(function(r){clearTimeout(tmo);if(!r.ok)throw 0;return r.json();})
   .catch(function(){
    clearTimeout(tmo);
    try{fetch(TD_API,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:body});}catch(e){}
    try{fetch("https://api.codetabs.com/v1/proxy?quest="+encodeURIComponent(TD_API),{method:"POST",headers:{"Content-Type":"text/plain"},body:body});}catch(e){}
   });
 }catch(e){}
}
var LOGO="https://github.com/user-attachments/assets/f8313acf-79b1-4f54-88a6-8f6a1acc9121";
try{var _ls=document.getElementById("logoSm");if(_ls)_ls.src=LOGO;}catch(e){}

/* ---------- data ---------- */
var PRODUCTS={
 kitchen:{name:"مطبخ",shapes:{I:"مستقيم (حائط واحد)",L:"زاوية L",U:"حرف U"}},
 dressing:{name:"دريسنج روم",shapes:{I:"حائط واحد",L:"حائطين L",U:"3 حوائط U"}},
 wardrobe:{name:"دولاب",shapes:{I:"حائط واحد",L:"زاوية L"}},
 corner:{name:"ركنة",shapes:{I:"مستقيمة",L:"زاوية L"}}
};
var DIMS={
 kitchen:{I:[["a","طول الحائط",150,450,300]],
   L:[["a","حائط أ",120,450,300],["b","حائط ب",120,450,220]],
   U:[["a","حائط أ",120,450,260],["b","الحائط الخلفي",180,450,280],["c","حائط ج",120,450,220]]},
 dressing:{I:[["a","طول الحائط",120,400,300],["d","العمق",45,65,58]],
   L:[["a","حائط أ",120,400,300],["b","حائط ب",120,400,240],["d","العمق",45,65,58]],
   U:[["a","حائط أ",120,400,280],["b","حائط ب",120,400,280],["c","حائط ج",120,400,280],["d","العمق",45,65,58]]},
 wardrobe:{I:[["a","طول الحائط",120,400,240],["d","العمق",55,70,60]],
   L:[["a","حائط أ",120,400,240],["b","حائط ب",120,400,200],["d","العمق",55,70,60]]},
 corner:{I:[["a","طول الركنة",150,400,240],["d","العمق",70,100,85]],
   L:[["a","الضلع الأول",150,400,280],["b","الضلع التاني",150,400,220],["d","العمق",70,100,85]]}
};
var MATS=[["melamine","ميلامين MDF","اقتصادية وعملية",.55],["hpl","HPL","مقاومة عالية للخدش والرطوبة",.45],
 ["acrylic","أكريليك","لامعة وفخمة",.12],["duco","دوكو لاكيه","دهان ناعم بلون موحد",.3],
 ["pvc","PVC","عملية وسهلة التنضيف",.4],["wood","خشب طبيعي زان","الأصل والفخامة",.65]];
var COLORS=[["oak","بلوط فاتح","#c9a678","#8d6a3f"],
 ["beech","زان","#c08a52","#8a5c30"],
 ["ash","سنط","#d9c3a0","#b0966f"],
 ["walnut","جوز","#6f4a2e","#3f2716"],
 ["teak","تيك","#9a6b3f","#5f3d22"],
 ["wenge","ونجة","#4a3323","#241610"],
 ["white","أبيض مطفي","#efe9dd","#cfc5b2"],
 ["grey","رمادي مطفي","#a09d96","#78756f"]];
var COUNTERS=[["granite","جرانيت أسود","#1f1d1b"],["quartz","كوارتز فاتح","#e8e4dc"],["corian","كوريان رمادي","#9a968e"]];
var HANDLES=[["bar","مقبض بار معدني"],["knob","مقبض زرار"],["gola","جورجيا (بدون مقبض)"],["push","Push (ضغطة، بدون مقبض)"]];
var STEPS={
 kitchen:[["drawers","أدراج",1,4,3]],
 dressing:[["shelves","أرفف",0,6,3],["drawers","أدراج",0,4,2],["rails","علاقات",1,3,2]],
 wardrobe:[["shelves","أرفف",0,6,3],["drawers","أدراج",0,4,2],["rails","علاقات",1,3,2]],
 corner:[["seats","مقاعد",2,6,3],["drawers","أدراج تخزين",0,3,1]]
};
var CHECKS={
 kitchen:[["uppers","وحدات علوية"],["tall","وحدة عالية (تلاجة/فرن)"],["island","جزيرة وسط المطبخ"],["glass","وحدات علوية بواجهة زجاج"]],
 dressing:[["island","جزيرة أدراج وسط الأوضة"],["mirror","مراية طولية"]],
 wardrobe:[["mirror","مراية داخلية"]],
 corner:[["storage","تخزين تحت المقاعد"],["armrests","مساند جانبية"]]
};
var EXTRAS=[["led","إضاءة LED مخفية"],["softclose","مفصلات وسكك سوفت كلوز"],["glassEx","أرفف زجاج"]];

/* ---------- dressing bays ---------- */
var DOORW=0.50; /* عرض الدرفة الواحدة بالمتر */
function defBay(){return {doors:2,shelves:2,drawers:2,rails:2};}
function bayW(b){return ((b&&b.doors)||2)*DOORW;}
function baysTotal(list){var t=0,i;for(i=0;i<(list||[]).length;i++)t+=bayW(list[i]);return t;}

/* ---------- state ---------- */
function defState(){return {product:"kitchen",shape:"L",dims:{a:300,b:220,c:260,w:240,h:260,d:60},
 material:"hpl",color:"walnut",counter:"granite",
 steps:{shelves:3,drawers:3,rails:2},
 checks:{uppers:true,tall:false,island:false,glass:false,shoes:false,mirror:false,backdrop:true,ledtv:true},
 handles:"bar",doors:"none",doorType:"hinged",extras:{led:true,softclose:true,glassEx:false},bays:[defBay(),defBay(),defBay()],selBay:0};}
var S=defState(),REF=null;
try{var sv=JSON.parse(localStorage.getItem("td3d")||"null");if(sv&&sv.S){S=sv.S;REF=sv.ref;}}catch(e){}

/* ---------- فتح تصميم من لينك مشاركة (#d=) — شغل كله في المتصفح، مفيش أي قايمة أو تخمين ---------- */
var TD_RESTORED=false;
(function(){
 try{
  var m=(location.hash||"").match(/[#&]d=([A-Za-z0-9_-]+)/);
  if(!m)return;
  var b=m[1].replace(/-/g,"+").replace(/_/g,"/");
  while(b.length%4)b+="=";
  var o=JSON.parse(decodeURIComponent(escape(atob(b))));
  if(!o||o.v!==1||!o.S)return;
  var d=defState();
  function nm(v,lo,hi,df){v=parseFloat(v);if(!isFinite(v))return df;return Math.max(lo,Math.min(hi,Math.round(v)));}
  function pick(list,v,df){for(var i=0;i<list.length;i++)if(list[i][0]===v)return v;return df;}
  var s=o.S;
  var p=PRODUCTS[s.product]?s.product:d.product;
  var sh=(PRODUCTS[p].shapes&&PRODUCTS[p].shapes[s.shape])?s.shape:Object.keys(PRODUCTS[p].shapes)[0];
  var dims=s.dims||{},st=s.steps||{},ch=s.checks||{},ex=s.extras||{};
  var out={product:p,shape:sh,
   dims:{a:nm(dims.a,50,1200,d.dims.a),b:nm(dims.b,50,1200,d.dims.b),c:nm(dims.c,50,1200,d.dims.c),w:nm(dims.w,50,1200,d.dims.w),h:nm(dims.h,100,400,d.dims.h),d:nm(dims.d,30,120,d.dims.d)},
   material:pick(MATS,s.material,d.material),color:pick(COLORS,s.color,d.color),counter:pick(COUNTERS,s.counter,d.counter),
   steps:{shelves:nm(st.shelves,0,8,d.steps.shelves),drawers:nm(st.drawers,0,8,d.steps.drawers),rails:nm(st.rails,0,8,d.steps.rails)},
   checks:{},handles:pick(HANDLES,s.handles,d.handles),
   doors:["none","glass","wood"].indexOf(s.doors)>-1?s.doors:"none",
   doorType:["hinged","sliding"].indexOf(s.doorType)>-1?s.doorType:"hinged",
   extras:{},bays:[],selBay:0};
  Object.keys(d.checks).forEach(function(k){out.checks[k]=!!ch[k];});
  Object.keys(d.extras).forEach(function(k){out.extras[k]=!!ex[k];});
  var bays=Array.isArray(s.bays)?s.bays.slice(0,8):[];
  bays.forEach(function(x){if(!x)return;out.bays.push({doors:nm(x.doors,1,4,2),shelves:nm(x.shelves,0,6,2),drawers:nm(x.drawers,0,6,2),rails:nm(x.rails,0,6,2)});});
  if(!out.bays.length)out.bays=[defBay(),defBay(),defBay()];
  S=out;
  if(typeof o.ref==="string"&&/^TD-[A-Z0-9]{4,8}$/.test(o.ref))REF=o.ref;
  TD_RESTORED=true;
 }catch(e){}
})();

if(!PRODUCTS[S.product]||!PRODUCTS[S.product].shapes[S.shape]){var _d=defState();S.product=_d.product;S.shape=_d.shape;S.dims=_d.dims;}
if(!COLORS.filter(function(c){return c[0]===S.color;}).length)S.color="walnut";
if(!S.bays||!S.bays.length)S.bays=[defBay(),defBay(),defBay()];
if(S.selBay==null||S.selBay<0||S.selBay>=S.bays.length)S.selBay=0;
if(!REF)REF="TD-"+Date.now().toString(36).toUpperCase().slice(-5);
var saveT=null;
function save(){clearTimeout(saveT);saveT=setTimeout(function(){try{localStorage.setItem("td3d",JSON.stringify({S:S,ref:REF}));document.getElementById("savedNote").style.display="block";}catch(e){}},400);}

/* ---------- UI builders ---------- */
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;}
function nameOf(list,id){for(var i=0;i<list.length;i++)if(list[i][0]===id)return list[i][1];return id;}

function buildProductUI(){
 var w=document.getElementById("oProduct");w.innerHTML="";
 Object.keys(PRODUCTS).forEach(function(p){
  var o=el("div","opt"+(S.product===p?" on":""),"<b>"+PRODUCTS[p].name+"</b>");
  o.onclick=function(){
   if(p!==S.product){
    var df=defaultsFor(p);
    S.steps=JSON.parse(JSON.stringify(df.steps));S.checks=JSON.parse(JSON.stringify(df.checks));
    S.extras=JSON.parse(JSON.stringify(df.extras));S.handles=df.handles;S.doors=df.doors;S.doorType=df.doorType;
    S.bays=[defBay(),defBay(),defBay()];S.selBay=0;
   }
   S.product=p;S.shape=Object.keys(PRODUCTS[p].shapes)[0];
   if(p==="kitchen"){S.shape="L";} if(p==="dressing"||p==="wardrobe"||p==="corner"){S.shape="L";}
   var V={kitchen:[-0.75,0.38],dressing:[-1.15,0.40],wardrobe:[-1.15,0.40],corner:[-0.95,0.34]};
   yaw=V[p][0];pitch=V[p][1];
   save();rebuildAll();};
  w.appendChild(o);
 });
}
function buildShapeUI(){
 var w=document.getElementById("oShape");w.innerHTML="";
 var sh=PRODUCTS[S.product].shapes;
 Object.keys(sh).forEach(function(k){
  var o=el("div","opt"+(S.shape===k?" on":""),"<b>"+sh[k]+"</b>");
  o.onclick=function(){S.shape=k;save();rebuildAll();};
  w.appendChild(o);
 });
}
function buildDimsUI(){
 var w=document.getElementById("oDims");w.innerHTML="";
 DIMS[S.product][S.shape].forEach(function(d){
  var id=d[0],label=d[1],min=d[2],max=d[3],def=d[4];
  if(S.dims[id]===undefined||S.dims[id]<min||S.dims[id]>max)S.dims[id]=def;
  var box=el("div","dim");
  box.appendChild(el("label","",label+" <small style='display:inline;color:var(--ink2)'>("+min+" - "+max+" سم)</small>"));
  var rng=el("div","rng");
  var inp=el("input");inp.type="range";inp.min=min;inp.max=max;inp.value=S.dims[id];
  var val=el("div","val",S.dims[id]+" سم");
  inp.oninput=function(){S.dims[id]=+inp.value;val.textContent=inp.value+" سم";save();safe3D();buildWarn();buildSummary();};
  rng.appendChild(inp);rng.appendChild(val);box.appendChild(rng);w.appendChild(box);
 });
}
function renumberSecs(){
 var n=0;
 [].forEach.call(document.querySelectorAll(".sec"),function(sec){
  if(sec.style.display==="none")return;
  n++;var b=sec.querySelector("h2 .n");if(b)b.textContent=n;
 });
}
function buildMatUI(){
 var isFab=(S.product==="corner");
 var matSec=document.getElementById("matSec");
 if(matSec){var h2=matSec.querySelector("h2");if(h2)h2.innerHTML='<span class="n">4</span> '+(isFab?"لون القماش":"الخامة واللون");}
 var omBox=document.getElementById("oMat");if(omBox)omBox.style.display=isFab?"none":"grid";
 /* الخامة واللون: كل اختيار ليه أثر حقيقي في الـ3D (شكل المادة + لمعة + حبيبة الخشب) */
 var om=document.getElementById("oMat");
 if(om&&!isFab){om.innerHTML="";
  MATS.forEach(function(m){
   var o=el("div","opt"+(S.material===m[0]?" on":""),"<b>"+m[1]+"</b><span>"+m[2]+"</span>");
   o.onclick=function(){S.material=m[0];save();safe3D();buildMatUI();buildSummary();};
   om.appendChild(o);
  });
 }
 var oc2=document.getElementById("oColor");
 if(oc2){oc2.innerHTML="";
  COLORS.forEach(function(c){
   var o=el("div","sw"+(S.color===c[0]?" on":""),"<i style=\"background:linear-gradient(135deg,"+c[2]+","+c[3]+")\"></i><span>"+c[1]+"</span>");
   o.onclick=function(){S.color=c[0];save();safe3D();buildMatUI();buildSummary();};
   oc2.appendChild(o);
  });
 }
 var cs=document.getElementById("counterSec");
 if(cs)cs.style.display=(S.product==="kitchen")?"block":"none";
 var oc=document.getElementById("oCounter");if(oc){oc.innerHTML="";
  COUNTERS.forEach(function(col){
   var o=el("div","opt"+(S.counter===col[0]?" on":""),"<b>"+col[1]+"</b>");
   o.onclick=function(){S.counter=col[0];save();rebuildAll();};
   oc.appendChild(o);
  });
 }
 renumberSecs();
}
function buildStepsUI(){
 var w=document.getElementById("oSteps");w.innerHTML="";
 if(S.product==="dressing"||S.product==="wardrobe"){buildBayUI(w);}else{
 STEPS[S.product].forEach(function(st){
  var id=st[0],label=st[1],min=st[2],max=st[3];
  if(S.steps[id]===undefined)S.steps[id]=st[4];
  S.steps[id]=Math.max(min,Math.min(max,S.steps[id]));
  var row=el("div","stp","<b>"+label+"</b>");
  var pm=el("div","pm");
  var minus=el("button","","−"),v=el("span","v",S.steps[id]),plus=el("button","","+");
  minus.onclick=function(){if(S.steps[id]>min){S.steps[id]--;v.textContent=S.steps[id];save();safe3D();buildSummary();}};
  plus.onclick=function(){if(S.steps[id]<max){S.steps[id]++;v.textContent=S.steps[id];save();safe3D();buildSummary();}};
  pm.appendChild(minus);pm.appendChild(v);pm.appendChild(plus);
  row.appendChild(pm);w.appendChild(row);
 });
 }
 var c=document.getElementById("oChecks");c.innerHTML="";
 CHECKS[S.product].forEach(function(ch){
  var id=ch[0];
  if(S.checks[id]===undefined)S.checks[id]=(id==="uppers"||id==="backdrop");
  var l=el("label","chk"+(S.checks[id]?" on":""));
  var inp=el("input");inp.type="checkbox";inp.checked=!!S.checks[id];
  l.appendChild(inp);l.appendChild(el("b","",ch[1]));
  l.onclick=function(ev){ev.preventDefault();S.checks[id]=!S.checks[id];save();rebuildAll();};
  c.appendChild(l);
 });
 if(S.product==="dressing"||S.product==="wardrobe"){
  if(S.doors===undefined)S.doors="none";
  if(S.doorType===undefined)S.doorType="hinged";
  var dw=el("div");dw.style.gridColumn="1/-1";dw.style.marginTop="12px";
  dw.appendChild(el("b","","الأبواب"));
  var row=el("div","opts");row.style.marginTop="8px";
  [["none","من غير باب","مفتوح بالكامل"],["glass","باب زجاج","شفاف والرفوف باينة"],["wood","باب خشب","مقفول بنفس اللون"]].forEach(function(d){
   var o=el("div","opt"+(S.doors===d[0]?" on":""),"<b>"+d[1]+"</b><span>"+d[2]+"</span>");
   o.onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();if(ev&&ev.preventDefault)ev.preventDefault();S.doors=d[0];save();[].forEach.call(row.children,function(x){x.classList.toggle('on',x===o);});safe3D();buildSummary();};
   row.appendChild(o);
  });
  dw.appendChild(row);
  var rowT=el("div","opts");rowT.style.marginTop="8px";
  [["hinged","أبواب مفصلي","تفتح بالدرفة"],["sliding","أبواب سحاب","بتتزحلق على بعضها"]].forEach(function(d){
   var o=el("div","opt"+(S.doorType===d[0]?" on":""),"<b>"+d[1]+"</b><span>"+d[2]+"</span>");
   o.onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();if(ev&&ev.preventDefault)ev.preventDefault();S.doorType=d[0];save();[].forEach.call(rowT.children,function(x){x.classList.toggle('on',x===o);});safe3D();buildSummary();};
   rowT.appendChild(o);
  });
  dw.appendChild(rowT);c.appendChild(dw);
 }
}
function buildBayUI(w){
 var bays=S.bays||(S.bays=[defBay(),defBay(),defBay()]);
 if(S.selBay==null||S.selBay<0||S.selBay>=bays.length)S.selBay=0;
 var row=el("div","stp","<b>عدد الباكيات</b>");
 var pm=el("div","pm");
 var mn=el("button","","−"),vn=el("span","v",bays.length),pl=el("button","","+");
 mn.onclick=function(){if(bays.length>1){bays.pop();if(S.selBay>=bays.length)S.selBay=bays.length-1;save();buildStepsUI();safe3D();buildSummary();buildWarn();}};
 pl.onclick=function(){if(bays.length<6){bays.push(defBay());save();buildStepsUI();safe3D();buildSummary();buildWarn();}};
 pm.appendChild(mn);pm.appendChild(vn);pm.appendChild(pl);row.appendChild(pm);w.appendChild(row);
 var chips=el("div");chips.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 2px";
 bays.forEach(function(b,i){
  var c=el("button","",("باكيه "+(i+1))+"<small style=\"display:block;font-size:11px;opacity:.75\">"+(b.doors==1?"درفة":"درفتین")+"</small>");
  c.style.cssText="flex:0 0 auto;padding:7px 13px;border-radius:12px;border:1px solid "+(i===S.selBay?"#c9a227":"#e6ddc9")+";background:"+(i===S.selBay?"#fff6df":"#fff")+";font-family:inherit;font-size:14px;color:#4a3a1c;cursor:pointer";
  c.onclick=function(ev){if(ev&&ev.preventDefault)ev.preventDefault();S.selBay=i;save();buildStepsUI();safe3D();};
  chips.appendChild(c);
 });
 w.appendChild(chips);
 var b=bays[S.selBay];
 var ttl=el("div","","<b>بتعدّل باكيه "+(S.selBay+1)+"</b> — عرضه "+Math.round(bayW(b)*100)+" سم");
 ttl.style.cssText="margin:12px 0 2px;font-size:15px;color:#3a2f1b";
 w.appendChild(ttl);
 [["shelves","أرفف",0,6],["drawers","أدراج",0,4],["rails","علاقات",0,2]].forEach(function(st){
  var id=st[0],label=st[1],mi2=st[2],mx=st[3];
  if(b[id]==null)b[id]=0;
  var r=el("div","stp","<b>"+label+"</b>");
  var p2=el("div","pm");
  var a=el("button","","−"),vv=el("span","v",b[id]),z=el("button","","+");
  a.onclick=function(){if(b[id]>mi2){b[id]--;vv.textContent=b[id];save();safe3D();buildSummary();}};
  z.onclick=function(){if(b[id]<mx){b[id]++;vv.textContent=b[id];save();safe3D();buildSummary();}};
  p2.appendChild(a);p2.appendChild(vv);p2.appendChild(z);r.appendChild(p2);w.appendChild(r);
 });
 var dr=el("div");dr.style.cssText="margin:12px 0 2px";
 dr.appendChild(el("b","","عدد درفات الباكيه"));
 var orow=el("div","opts");orow.style.marginTop="8px";
 [[2,"درفتین (باكيه كبيرة)"],[1,"درفة واحدة (باكيه صغيرة)"]].forEach(function(d){
  var o=el("div","opt"+(b.doors===d[0]?" on":""),"<b>"+d[1]+"</b><span>"+Math.round(d[0]*DOORW*100)+" سم</span>");
  o.onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();if(ev&&ev.preventDefault)ev.preventDefault();b.doors=d[0];save();buildStepsUI();safe3D();buildSummary();buildWarn();};
  orow.appendChild(o);
 });
 dr.appendChild(orow);w.appendChild(dr);
}
function buildHandlesUI(){
 var w=document.getElementById("oHandles");w.innerHTML="";
 HANDLES.forEach(function(h){
  var o=el("div","opt"+(S.handles===h[0]?" on":""),"<b>"+h[1]+"</b>");
  o.onclick=function(){S.handles=h[0];save();rebuildAll();};
  w.appendChild(o);
 });
 var c=document.getElementById("oExtras");c.innerHTML="";
 EXTRAS.forEach(function(x){
  var id=x[0];
  var l=el("label","chk"+(S.extras[id]?" on":""));
  var inp=el("input");inp.type="checkbox";inp.checked=!!S.extras[id];
  l.appendChild(inp);l.appendChild(el("b","",x[1]));
  l.onclick=function(ev){ev.preventDefault();S.extras[id]=!S.extras[id];save();rebuildAll();};
  c.appendChild(l);
 });
}

/* ---------- feasibility ---------- */
function validate(){
 var w=[],d=S.dims;
 if(S.product==="kitchen"){
  if(S.shape==="U"&&d.b<200)w.push("الحائط الخلفي أقل من 2 متر — فراغ الحركة جوه الـ U هيبقى ضيق (الأفضل 90 سم ممر على الأقل).");
  if(S.checks.island&&S.shape==="I")w.push("الجزيرة متاحة في أشكال L و U بس — شيلناها من المستقيم.");
  if(S.checks.island&&S.shape!=="I"&&Math.min(d.a,d.b)<240)w.push("الجزيرة محتاجة مساحة أكبر (الأفضل حائط 240 سم على الأقل) — راجع المقاس مع الهندس.");
  if(S.checks.tall&&d.a<180)w.push("الوحدة العالية بتاخد 60 سم من الحائط — الحائط قصير، راجع التوزيع مع الهندس.");
 }
 if(S.product==="corner"){
  if(d.d<70)w.push("عمق الركنة أقل من 70 سم — مش هيكفي للقعدة (الأنسب 85 سم).");
  if(S.shape==="L"&&(d.a<200||d.b<200))w.push("الركنة الزاوية محتاجة ضلعين 200 سم على الأقل عشان تبقى مريحة.");
 }
 if(S.product==="wardrobe"){
  if(d.d<55)w.push("عمق الدولاب أقل من 55 سم — مش هيكفي علاقات الهدوم (الأنسب 60 سم).");
  var ww=baysTotal(S.bays)*100;
  if(ww>d.a+1)w.push("عرض الباكيات "+Math.round(ww)+" سم أكبر من طول الحائط "+d.a+" سم — قلل باكيه أو خلي بعضها درفة واحدة.");
 }
 if(S.product==="dressing"){
  if(S.checks.island&&Math.min(d.a,d.b||999,d.c||999)<240)w.push("جزيرة الأدراج محتاجة ممر حواليها 80 سم على الأقل — ممكن مش تليق في المقاس ده.");
  if(d.d<50)w.push("العمق أقل من 50 سم — مناسب للأرفف بس، مش لعلاقات الهدوم.");
  var tw=baysTotal(S.bays)*100;
  if(tw>d.a+1)w.push("عرض الباكيات "+Math.round(tw)+" سم أكبر من طول الحائط "+d.a+" سم — قلل باكيه أو خلي بعضها درفة واحدة.");
 }
 return w;
}
function buildWarn(){
 var w=validate(),box=document.getElementById("warnBox"),list=document.getElementById("warnList");
 if(w.length){box.style.display="block";list.innerHTML=w.map(function(x){return "<li>"+x+"</li>"}).join("");}
 else box.style.display="none";
}

/* ---------- summary + whatsapp ---------- */
function dimText(){
 return DIMS[S.product][S.shape].map(function(d){return d[1]+": "+S.dims[d[0]]+" سم"}).join("، ");
}
function partsText(){
 if(S.product==="dressing"||S.product==="wardrobe"){
  var bs=S.bays||[],out=[];
  bs.forEach(function(b,i){
   var q=[];if(b.shelves)q.push(b.shelves+" أرفف");if(b.drawers)q.push(b.drawers+" أدراج");if(b.rails)q.push(b.rails+" علاقات");
   out.push("باكيه "+(i+1)+" ("+(b.doors==1?"درفة":"درفتین")+"): "+(q.join("، ")||"فاضية"));
  });
  return out.join(" | ");
 }
 var p=[];
 STEPS[S.product].forEach(function(st){
  var n=S.steps[st[0]]||0;if(n<=0)return;
  var label=st[1];
  if(S.product==="corner"&&st[0]==="drawers")label=(n===1?"درج تخزين":n===2?"درجين تخزين":"أدراج تخزين");
  else if(S.product==="corner"&&st[0]==="seats")label=(n===1?"مقعد":n===2?"مقعدين":"مقاعد");
  p.push(n+" "+label);
 });
 CHECKS[S.product].forEach(function(ch){if(S.checks[ch[0]])p.push(ch[1]);});
 return p.join("، ")||"تقسيم قياسي";
}
function extrasText(){
 var p=EXTRAS.filter(function(x){return S.extras[x[0]]}).map(function(x){return x[1]});
 return p.join("، ")||"بدون إضافات";
}
function summaryLines(){
 var L=["المنتج: "+PRODUCTS[S.product].name+" — "+PRODUCTS[S.product].shapes[S.shape],
  "المقاسات: "+dimText()];
 if(S.product==="corner")L.push("القماش: "+nameOf(COLORS,S.color)+" — مفصلات ومساند قابلة للفك للتنضيف");
 else L.push("خامة الواجهات: "+nameOf(MATS,S.material)+" — اللون: "+nameOf(COLORS,S.color));
 if(S.product==="kitchen")L.push("سطح العمل: "+nameOf(COUNTERS,S.counter));
 if(S.product==="dressing"||S.product==="wardrobe")L.push("عدد الباكيات: "+((S.bays||[]).length)+" — إجمالي العرض: "+Math.round((S.dims.a||300))+" سم");
 L.push("التقسيمات: "+partsText());
 if((S.product==="dressing"||S.product==="wardrobe")&&S.doors)L.push("الأبواب: "+(S.doors==="glass"?"زجاج شفاف":S.doors==="wood"?"خشب مقفول":"من غير أبواب")+(S.doors!=="none"?(S.doorType==="sliding"?" — سحاب":" — مفصلي"):""));
 if(S.product!=="corner")L.push("المقابض: "+nameOf(HANDLES,S.handles));
 if(S.product!=="corner")L.push("الإضافات: "+extrasText());
 return L;
}
function TD_LINK(){try{var p=JSON.stringify({S:S,ref:REF});return location.origin+location.pathname+"#d="+btoa(unescape(encodeURIComponent(p))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}catch(e){return location.href;}}
function msgText(){
 var lines=summaryLines().map(function(l){return "• "+l;});
 return "تصميم جديد من استوديو توب ديزاين\n"+lines.join("\n")+"\nكود التصميم: "+REF;
}
function buildSummary(){
 document.getElementById("refCode").textContent="كود التصميم: "+REF;
 document.getElementById("sumList").innerHTML=summaryLines().map(function(l){return "<li>"+l+"</li>"}).join("");
 document.getElementById("sendWa").href="https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(msgText());
}

/* ---------- 3D ---------- */
var renderer,scene,camera,model=null;
var yaw=-0.75,pitch=0.38,dist=4.5,fitDist=4.5,target=null,spin=false;
var canvas=document.getElementById("cv");
var tdPoster=null;
function tdShowPoster(){
 if(tdPoster)return;
 var im=document.createElement("img");im.alt="";im.src="data:image/jpeg;base64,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";
 im.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none";
 var p=canvas.parentNode;if(!p)return;
 if(getComputedStyle(p).position==="static")p.style.position="relative";
 p.insertBefore(im,canvas);tdPoster=im;
}
var hemi,dir,dir2,fillL,ledA,ledB,ground,contact;
var tdVisible=true,tdStartIO=null,tdLast="",tdUntil=0;
function tdInit3D(){
 target=new THREE.Vector3(0,0.9,0);
 rayP=new THREE.Raycaster();rayV=new THREE.Vector2();
 renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,preserveDrawingBuffer:true,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 if(THREE.sRGBEncoding)renderer.outputEncoding=THREE.sRGBEncoding;
 if(THREE.ACESFilmicToneMapping){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.9;}
 renderer.shadowMap.enabled=false;
 scene=new THREE.Scene();
 scene.background=new THREE.Color(0xf7f1e4);
 camera=new THREE.PerspectiveCamera(42,1,0.05,100);
 scene.environment=makeEnv();
 hemi=new THREE.HemisphereLight(0xfff3df,0x8d7d66,0.22);scene.add(hemi);
 scene.add(new THREE.AmbientLight(0xffffff,0.14));
 dir=new THREE.DirectionalLight(0xffeed6,1.15);dir.position.set(3,6,4);scene.add(dir);
 dir2=new THREE.DirectionalLight(0xd6e2ff,0.18);dir2.position.set(-4,3,-3);scene.add(dir2);
 fillL=new THREE.PointLight(0xfff3e0,0,9);fillL.position.set(0,2.1,0.8);scene.add(fillL);
 ledA=new THREE.PointLight(0xffcf8f,0,3);scene.add(ledA);
 ledB=new THREE.PointLight(0xffcf8f,0,3);scene.add(ledB);
 ground=new THREE.Mesh(new THREE.PlaneGeometry(26,26),new THREE.MeshStandardMaterial({color:0xd8cbb2,roughness:.96,transparent:true,alphaMap:radialTex("rgba(255,255,255,1)","rgba(255,255,255,.82)"),depthWrite:false}));
 ground.rotation.x=-Math.PI/2;ground.position.y=-0.002;scene.add(ground);
 contact=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.10,alphaMap:radialTex("rgba(255,255,255,.9)","rgba(255,255,255,.16)"),depthWrite:false}));
 contact.rotation.x=-Math.PI/2;contact.position.y=0.002;scene.add(contact);
}

function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shadeHex(hex,f){
 var h=String(hex||"#c9a678").replace("#","");
 if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
 var r=Math.round(parseInt(h.slice(0,2),16)*f),g=Math.round(parseInt(h.slice(2,4),16)*f),b=Math.round(parseInt(h.slice(4,6),16)*f);
 return "#"+("0"+r.toString(16)).slice(-2)+("0"+g.toString(16)).slice(-2)+("0"+b.toString(16)).slice(-2);
}
var DEEPF={walnut:.40,teak:.48,wenge:.34,oak:.56,beech:.52,ash:.62};
var GRAINB={walnut:1.6,teak:1.35,wenge:1.45,oak:1.2,beech:1.2,ash:1.1};
var FRONTT={walnut:0xe4d5c2,wenge:0xf0e8de,teak:0xf0e4d6};
function woodOf(id){
 var w=null;
 for(var i=0;i<COLORS.length;i++)if(COLORS[i][0]===id){w=COLORS[i];break;}
 if(!w)w=COLORS[0];
 if(!w[3])w=[w[0],w[1],w[2],shadeHex(w[2],DEEPF[w[0]]||0.58)];
 return w;
}
function grainCanvas(base,dark,seed,size,bo){
 var N=size||256,c=document.createElement("canvas");c.width=c.height=N;
 var bo=bo||1.15;
 var g=c.getContext("2d"),rnd=mulberry(seed||7);
 g.fillStyle=base;g.fillRect(0,0,N,N);
 for(var b=0;b<12;b++){
  var x0=rnd()*N,w=N*(0.05+rnd()*0.18);
  var gr=g.createLinearGradient(x0,0,x0+w,0);
  gr.addColorStop(0,"rgba(0,0,0,0)");
  gr.addColorStop(.5,(rnd()>.5?"rgba(0,0,0,":"rgba(255,255,255,")+(0.03+rnd()*0.05).toFixed(3)+")");
  gr.addColorStop(1,"rgba(0,0,0,0)");
  g.fillStyle=gr;g.fillRect(x0,0,w,N);
 }
 for(var i=0;i<95;i++){
  var x=rnd()*N,y=0,xx=x;
  g.beginPath();g.moveTo(xx,0);
  while(y<N){y+=9+rnd()*26;xx+=(rnd()-.5)*4.5;g.lineTo(xx,y);}
  g.strokeStyle=dark;g.globalAlpha=(0.05+rnd()*0.15)*bo;g.lineWidth=0.5+rnd()*1.9;g.stroke();
 }
 g.globalAlpha=1;
 for(var k=0;k<1400;k++){
  g.fillStyle=rnd()>.5?dark:"#ffffff";
  g.globalAlpha=(0.02+rnd()*0.05)*bo;
  g.fillRect(rnd()*N,rnd()*N,1+rnd()*1.6,2+rnd()*6);
 }
 g.globalAlpha=1;
 return c;
}
var TEXC={},SWC={};
function woodTex(id){
 if(TEXC[id])return TEXC[id];
 var w=woodOf(id);
 var cv=grainCanvas(w[2],w[3],w[0].length*97+13,256,GRAINB[w[0]]);
 var t=new THREE.CanvasTexture(cv);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4.4,4.4);
 if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;
 TEXC[id]=t;return t;
}
function woodSwatch(id){
 if(SWC[id])return SWC[id];
 var w=woodOf(id);
 SWC[id]=grainCanvas(w[2],w[3],w[0].length*97+13,96,GRAINB[w[0]]).toDataURL("image/jpeg",0.82);
 return SWC[id];
}

function normalFromCanvas(src,strength,size){
 var N=size||128,srcC=document.createElement("canvas");srcC.width=srcC.height=N;
 srcC.getContext("2d").drawImage(src,0,0,N,N);
 var s=srcC.getContext("2d").getImageData(0,0,N,N).data;
 var out=document.createElement("canvas");out.width=out.height=N;
 var o=out.getContext("2d"),img=o.createImageData(N,N),d=img.data;
 function h(x,y){x=(x+N)%N;y=(y+N)%N;var i=(y*N+x)*4;return (s[i]*0.299+s[i+1]*0.587+s[i+2]*0.114)/255;}
 for(var y=0;y<N;y++)for(var x=0;x<N;x++){
  var dx=(h(x+1,y)-h(x-1,y))*strength,dy=(h(x,y+1)-h(x,y-1))*strength;
  var nx=-dx,ny=-dy,l=Math.sqrt(nx*nx+ny*ny+1),i=(y*N+x)*4;
  d[i]=(nx/l*0.5+0.5)*255;d[i+1]=(ny/l*0.5+0.5)*255;d[i+2]=(1/l*0.5+0.5)*255;d[i+3]=255;
 }
 o.putImageData(img,0,0);return out;
}
function roughFromCanvas(src,lo,hi,size){
 var N=size||128,c=document.createElement("canvas");c.width=c.height=N;
 var g=c.getContext("2d");g.drawImage(src,0,0,N,N);
 var d=g.getImageData(0,0,N,N),p=d.data;
 for(var i=0;i<p.length;i+=4){
  var l=(p[i]*0.299+p[i+1]*0.587+p[i+2]*0.114)/255;
  var v=Math.round((lo+(hi-lo)*(1-l))*255);
  p[i]=p[i+1]=p[i+2]=v;p[i+3]=255;
 }
 g.putImageData(d,0,0);return c;
}
var MAPC={};
function woodMaps(id){
 if(MAPC[id])return MAPC[id];
 var w=woodOf(id),seed=w[0].length*97+13;
 var base=grainCanvas(w[2],w[3],seed,256,GRAINB[w[0]]);
 var nm=normalFromCanvas(base,2.2,128);
 var rg=roughFromCanvas(base,0.32,0.62,128);
 var o={};
 o.map=new THREE.CanvasTexture(base);
 o.normal=new THREE.CanvasTexture(nm);
 o.rough=new THREE.CanvasTexture(rg);
 ["map","normal","rough"].forEach(function(k){
  var t=o[k];t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4.4,4.4);
  if(k==="map"&&THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;
 });
 o.base=base;
 MAPC[id]=o;return o;
}
function makeEnv(){
 var c=document.createElement("canvas");c.width=256;c.height=128;var g=c.getContext("2d");
 var gr=g.createLinearGradient(0,0,0,128);
 gr.addColorStop(0,"#fffaf0");gr.addColorStop(.42,"#f6eddc");gr.addColorStop(.56,"#e9dfcc");gr.addColorStop(1,"#cec3ad");
 g.fillStyle=gr;g.fillRect(0,0,256,128);
 var wg=g.createRadialGradient(78,40,3,78,40,46);
 wg.addColorStop(0,"rgba(255,255,255,.98)");wg.addColorStop(1,"rgba(255,255,255,0)");
 g.fillStyle=wg;g.fillRect(0,0,256,128);
 var t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;
 try{
  var pm=new THREE.PMREMGenerator(renderer);pm.compileEquirectangularShader();
  var env=pm.fromEquirectangular(t).texture;t.dispose();pm.dispose();return env;
 }catch(e){return null;}
}
function radialTex(inner,outer){
 var c=document.createElement("canvas");c.width=c.height=128;var g=c.getContext("2d");
 var rg=g.createRadialGradient(64,64,6,64,64,64);
 rg.addColorStop(0,inner);rg.addColorStop(.6,outer);rg.addColorStop(1,"rgba(255,255,255,0)");
 g.fillStyle=rg;g.fillRect(0,0,128,128);
 var t=new THREE.CanvasTexture(c);t.needsUpdate=true;return t;
}
var MATC={};
var GLOWT=null;
function glowTex(){
 if(GLOWT)return GLOWT;
 var c=document.createElement("canvas");c.width=c.height=64;
 var g=c.getContext("2d"),rg=g.createRadialGradient(32,32,2,32,32,31);
 rg.addColorStop(0,"rgba(255,232,182,.95)");rg.addColorStop(.4,"rgba(255,212,146,.42)");rg.addColorStop(1,"rgba(255,196,120,0)");
 g.fillStyle=rg;g.fillRect(0,0,64,64);
 GLOWT=new THREE.CanvasTexture(c);return GLOWT;
}
function ledBar(g,len,x,y,z,ry,mt){
 var m=bx(g,len,0.034,0.034,0,0,0,mt.led);m.position.set(x,y,z);if(ry)m.rotation.y=ry;
 if(!ry){
  var q=new THREE.Mesh(new THREE.PlaneGeometry(len+0.06,0.42),
   new THREE.MeshBasicMaterial({map:glowTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.8,toneMapped:false}));
  q.rotation.x=-Math.PI/2;q.position.set(x,y-0.075,z+0.01);g.add(q);
 }
 return m;
}
function M(){ /* material set from state */
 var _mk=S.color+"|"+S.material+"|"+S.counter;
 if(MATC[_mk])return MATC[_mk];
 var w=woodOf(S.color),mp=woodMaps(S.color);
 var rough=.45;for(var i=0;i<MATS.length;i++)if(MATS[i][0]===S.material)rough=MATS[i][3];
 function woodMat(mul,off,roughK){
  var t2=mp.map.clone(),n2=mp.normal.clone(),r2=mp.rough.clone();
  [t2,n2,r2].forEach(function(t){t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4.4,4.4);t.offset.set(off,off*0.6);});
  if(THREE.sRGBEncoding)t2.encoding=THREE.sRGBEncoding;
  return new THREE.MeshStandardMaterial({map:t2,normalMap:n2,roughnessMap:r2,normalScale:new THREE.Vector2(.5,.5),
   color:mul,roughness:roughK||rough,metalness:S.material==="acrylic"?.1:.03,envMapIntensity:.45});
 }
 var wt=FRONTT[w[0]]||0xffffff;
 var front=woodMat(wt,0),front2=woodMat(wt,.37),carc=woodMat(wt,.19,.96),innerW=woodMat(wt,.62,.97);
 if(S.material==="duco"){ /* دوكو: دهان ناعم بلون موحد من غير حبيبة خشب */
  var base=new THREE.Color(parseInt(w[2].slice(1),16));
  front=new THREE.MeshStandardMaterial({color:base.clone().multiplyScalar(.98),roughness:.26,metalness:.02,envMapIntensity:.55});
  front2=new THREE.MeshStandardMaterial({color:base.clone().multiplyScalar(.9),roughness:.26,metalness:.02,envMapIntensity:.55});
 }else if(S.material==="acrylic"){ /* أكريليك: لامع جدًا وعاكس */
  front.roughness=.07;front2.roughness=.07;front.metalness=.16;front2.metalness=.16;
  front.envMapIntensity=1.15;front2.envMapIntensity=1.15;
  front.normalScale=new THREE.Vector2(.12,.12);front2.normalScale=new THREE.Vector2(.12,.12);
 }else if(S.material==="pvc"){ /* PVC: مطفي شوية وأنضف */
  front.roughness=.33;front2.roughness=.33;front.normalScale=new THREE.Vector2(.3,.3);front2.normalScale=new THREE.Vector2(.3,.3);
 }else if(S.material==="wood"){ /* خشب طبيعي: حبيبة واضحة ولمعة خفيفة */
  front.roughness=.42;front2.roughness=.42;front.normalScale=new THREE.Vector2(1.1,1.1);front2.normalScale=new THREE.Vector2(1.1,1.1);
  front.envMapIntensity=.3;front2.envMapIntensity=.3;
 }
 var cHex="1f1d1b";for(var ci=0;ci<COUNTERS.length;ci++)if(COUNTERS[ci][0]===S.counter)cHex=COUNTERS[ci][2].slice(1);
 cHex=parseInt(cHex,16);
 var out={front:front,front2:front2,carc:carc,
  counter:new THREE.MeshStandardMaterial({color:cHex,roughness:.22,metalness:.05}),
  metal:new THREE.MeshStandardMaterial({color:0x9d968a,roughness:.26,metalness:.9}),
  black:new THREE.MeshStandardMaterial({color:0x14120f,roughness:.3}),
  glass:new THREE.MeshStandardMaterial({color:0xcfe9f0,roughness:.02,metalness:0,transparent:true,opacity:.17,depthWrite:false}),
  frame:new THREE.MeshStandardMaterial({color:0x14120f,roughness:.45,metalness:.35}),
  led:new THREE.MeshBasicMaterial({color:0xfff0c4,toneMapped:false}),
  refl:new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.42,depthWrite:false}),
  glassEdge:new THREE.MeshBasicMaterial({color:0xdfeef2,transparent:true,opacity:.5}),
  dark:new THREE.MeshStandardMaterial({color:new THREE.Color(parseInt(w[2].slice(1),16)).multiplyScalar(.5),roughness:.6}),
  cloth1:new THREE.MeshStandardMaterial({color:0x8d8375,roughness:.95}),
  cloth2:new THREE.MeshStandardMaterial({color:0x6b6157,roughness:.95}),
  cloth3:new THREE.MeshStandardMaterial({color:0x4f555c,roughness:.95}),
  leather:new THREE.MeshStandardMaterial({color:0x5a3a26,roughness:.7}),
  shoe:new THREE.MeshStandardMaterial({color:0x2b2723,roughness:.6}),
  sel:new THREE.MeshBasicMaterial({color:0xd9a441,toneMapped:false}),
  inner:innerW};
 var fabHex=parseInt(w[2].slice(1),16);
 out.fabric=new THREE.MeshStandardMaterial({color:new THREE.Color(fabHex),roughness:.94,metalness:0});
 out.fabric2=new THREE.MeshStandardMaterial({color:new THREE.Color(fabHex).multiplyScalar(.82),roughness:.95,metalness:0});
 out.pipe=new THREE.MeshStandardMaterial({color:new THREE.Color(fabHex).multiplyScalar(.68),roughness:.9,metalness:0});
 out.carc.envMapIntensity=0;out.carc.roughness=Math.max(.94,out.carc.roughness||0);out.carc.metalness=0;
 out.inner.envMapIntensity=0;out.inner.roughness=Math.max(.95,out.inner.roughness||0);out.inner.metalness=0;
 out.dark.envMapIntensity=0;out.dark.roughness=.94;out.dark.metalness=0;
 out.front.envMapIntensity=.18;
 MATC[_mk]=out;return out;
}
function nameOfColorHex(id){return woodOf(id)[2];}
function bx(g,w,h,d,x,y,z,mat){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function cyl(g,r,h,x,y,z,mat,rotZ){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),mat);m.position.set(x,y,z);if(rotZ)m.rotation.z=rotZ;m.castShadow=true;g.add(m);return m;}

function handlesFor(g,x0,width,y,z,count,mt){
 if(S.handles==="gola"||S.handles==="push")return;
 for(var i=0;i<count;i++){
  var x=x0+(i+1)*(width/count)-0.07;
  if(S.handles==="bar")cyl(g,0.011,0.14,x,y,z,mt.metal,0);
  else if(S.handles==="knob"){var s=new THREE.Mesh(new THREE.SphereGeometry(0.018,14,12),mt.metal);s.position.set(x,y,z);g.add(s);}
 }
}

function runBase(len,mt,withUp){
 var g=new THREE.Group();
 bx(g,len,0.1,0.5,len/2,0.05,-0.05,mt.dark);
 bx(g,len,0.76,0.58,len/2,0.48,0,mt.carc);
 bx(g,len+0.02,0.04,0.62,len/2,0.9,0,mt.counter);
 var nf=Math.max(1,Math.round(len/0.5));
 for(var i=0;i<nf;i++)bx(g,len/nf-0.012,0.7,0.018,(i+.5)*(len/nf),0.48,0.295,i%2?mt.front2:mt.front);
 handlesFor(g,0,len,0.78,0.315,nf,mt);
 if(S.steps.drawers>0){
  var nd=S.steps.drawers;
  for(var dr=0;dr<nd;dr++)bx(g,0.56,0.16,0.02,0.31,0.2+dr*0.19,0.30,mt.front);
 }
 if(withUp){
  bx(g,len,0.72,0.35,len/2,1.76,-0.125,mt.carc);
  var nu=Math.max(1,Math.round(len/0.55));
  for(var u=0;u<nu;u++)bx(g,len/nu-0.012,0.68,0.018,(u+.5)*(len/nu),1.76,0.058,S.checks.glass?mt.glass:(u%2?mt.front2:mt.front));
  handlesFor(g,0,len,1.5,0.075,nu,mt);
 }
 return g;
}
function buildKitchen(g,mt){
 var a=S.dims.a/100,b=(S.dims.b||220)/100,c=(S.dims.c||220)/100;
 var up=S.checks.uppers!==false;
 function run(len){return runBase(len,mt,up);}
 var ox=S.checks.tall?0.62:0;
 var rA=run(Math.max(0.6,a-ox));rA.position.x=ox;g.add(rA);
 if(S.checks.tall){bx(g,0.6,2.1,0.6,0.31,1.05,0,mt.carc);bx(g,0.56,1.15,0.02,0.31,1.42,0.30,mt.front);bx(g,0.56,0.7,0.02,0.31,0.5,0.30,mt.front);handlesFor(g,0.03,0.56,1.0,0.32,1,mt);}
 /* sink + cooktop on run a */
 var snkx=ox+Math.min(a-ox-0.4,Math.max(0.7,(a-ox)*0.35));
 bx(g,0.5,0.12,0.42,snkx,0.86,-0.02,mt.metal);
 bx(g,0.46,0.03,0.38,snkx,0.915,-0.02,mt.black);
 var ckx=ox+Math.min(a-ox-0.4,Math.max(1.3,(a-ox)*0.65));
 bx(g,0.58,0.012,0.5,ckx,0.923,0,mt.black);
 [[-.14,-.12],[.14,-.12],[-.14,.12],[.14,.12]].forEach(function(p){cyl(g,0.07,0.008,ckx+p[0],0.93,p[1],mt.dark,0);});
 cyl(g,0.015,0.25,snkx,1.02,-0.22,mt.metal,0);
 /* أدوات على الرخامة */
 bx(g,0.34,0.015,0.24,ox+0.45,0.945,0.06,mt.dark);
 cyl(g,0.055,0.14,ox+0.45,1.02,0.06,mt.metal,0);
 for(var jr=0;jr<3;jr++)cyl(g,0.038,0.11+jr*0.02,ox+Math.min(a-ox-0.3,1.9)+jr*0.11,0.98+jr*0.01,-0.1,mt.front,0);
 if(S.shape==="L"||S.shape==="U"){
  var rB=run(b);rB.rotation.y=-Math.PI/2;rB.position.set(a-0.6,0,0.001);g.add(rB);
 }
 if(S.shape==="U"){
 var rC=run(c);rC.rotation.y=Math.PI/2;rC.position.set(0.001,0,c+0.001);g.add(rC);
 }
 if(S.checks.island&&S.shape!=="I"){
  var ix=Math.max(1.4,(a-1.0)/2),iz=S.shape==="L"?Math.max(1.3,b*0.45):Math.max(1.3,b/2);
  bx(g,1.4,0.86,0.7,ix,0.43,iz,mt.carc);
  bx(g,1.5,0.05,0.8,ix,0.9,iz,mt.counter);
  bx(g,1.34,0.14,0.02,ix,0.66,iz+0.36,mt.front);
  bx(g,1.34,0.14,0.02,ix,0.48,iz+0.36,mt.front);
 }
 if(S.extras.led){
  ledBar(g,a,a/2,1.38,-0.1,0,mt);
  if(S.shape==="L"||S.shape==="U")ledBar(g,b,a-0.6+0.1,1.38,b/2,-Math.PI/2,mt);
 }
}
function openUnit(len,H,D,mt,rails){
 var g=new THREE.Group(),t=0.018;
 bx(g,len,t,D,len/2,H-t/2,0,mt.carc);
 bx(g,len,t,D,len/2,t/2,0,mt.carc);
 bx(g,len-0.05,0.09,D-0.05,len/2,-0.045,-0.02,mt.dark);
 bx(g,len,H,0.006,len/2,H/2,-D/2+0.003,mt.dark);
 var nDiv=Math.max(1,Math.round(len/0.9)),secW=len/nDiv;
 for(var s=0;s<=nDiv;s++)bx(g,t,H-2*t,D-0.02,secW*s,H/2,0,mt.carc);
 for(var s=0;s<nDiv;s++){
  var sx=secW*s+secW/2;
  if(s===0){
   var nd=S.steps.drawers;
   for(var dr=0;dr<nd;dr++){bx(g,secW-0.05,0.17,0.015,sx,0.15+dr*0.2,D/2-0.02,dr%2?mt.front2:mt.front);handlesFor(g,sx-(secW-0.05)/2,secW-0.05,0.15+dr*0.2,D/2-0.005,1,mt);}
   var baseY=0.15+nd*0.2+0.05,ns=S.steps.shelves;
   for(var sh=0;sh<ns;sh++)bx(g,secW-0.02,0.016,D-0.04,sx,baseY+(H-0.1-baseY)*(sh+1)/(ns+1),0,mt.carc);
  }else{
   var ry=rails>1&&s%2===0?[1.7,0.95]:[1.7];
   ry.forEach(function(y){
    cyl(g,0.012,secW-0.05,sx,y,0,mt.metal,Math.PI/2);
    var nCl=5,cw=(secW-0.16)/nCl,cl=[mt.cloth1,mt.cloth2,mt.cloth3];
    for(var ci=0;ci<nCl;ci++){
     var cxp=sx-secW/2+0.08+cw*(ci+0.5),ch=0.74+((ci*37)%21)/100;
     bx(g,cw*0.9,0.02,0.03,cxp,y-0.05,0.02,mt.metal);
     }
    if(S.extras.led)ledBar(g,secW-0.08,sx,y-0.03,D/2-0.1,0,mt);
   });
   var ns2=S.steps.shelves;
   for(var sh2=0;sh2<Math.min(2,ns2);sh2++){
    var sy2=H-0.35-sh2*0.3;
    bx(g,secW-0.02,0.016,D-0.04,sx,sy2,0,mt.carc);
    bx(g,Math.min(0.34,secW-0.12),0.05,0.26,sx,sy2+0.035,0.03,mt.cloth2);
    bx(g,Math.min(0.29,secW-0.12),0.05,0.23,sx,sy2+0.086,0.03,mt.cloth1);
    if(sh2===0)bx(g,0.24,0.19,0.1,sx+Math.min(0.3,secW/3),sy2+0.1,0.02,mt.leather);
    if(S.extras.led)ledBar(g,secW-0.08,sx,sy2+0.22,D/2-0.1,0,mt);
   }
   for(var sh3=0;sh3<4;sh3++){
    bx(g,0.22,0.07,0.11,sx-secW/2+0.18+sh3*0.26,0.09,0.05,mt.shoe);
   }
  }
 }
 if(S.extras.led)ledBar(g,len-0.08,len/2,H-0.07,D/2-0.08,0,mt);
 return g;
}
function slideLeaves(g,x0,len,H,D,mt,kind){
 var mat=(kind==="glass")?mt.glass:mt.front;
 var n=len>2.6?4:2, lw=len/2+0.03;
 bx(g,len,0.045,0.07,x0+len/2,H-0.02,D/2+0.025,mt.carc);
 bx(g,len,0.03,0.05,x0+len/2,0.02,D/2+0.025,mt.carc);
 for(var i=0;i<n;i++){
  var cx=x0+(i%2? len-lw/2-0.005 : lw/2+0.005);
  var z=D/2+(i%2?0.052:0.016);
  bx(g,lw-0.012,H-0.1,0.02,cx,H/2,z,mat);
  bx(g,0.02,0.22,0.032,(i%2? cx-lw/2+0.055 : cx+lw/2-0.055),H/2,z+0.022,mt.metal);
  if(kind==="glass"){
   bx(g,0.03,H-0.1,0.03,cx-lw/2+0.02,H/2,z+0.005,mt.frame);
   bx(g,0.03,H-0.1,0.03,cx+lw/2-0.02,H/2,z+0.005,mt.frame);
   bx(g,lw-0.02,0.03,0.03,cx,H-0.06,z+0.005,mt.frame);
   bx(g,lw-0.02,0.03,0.03,cx,0.06,z+0.005,mt.frame);
  }
 }
}
function addDoors(g,len,H,D,mt,kind){
 if(kind!=="glass"&&kind!=="wood")return;
 if(S.doorType==="sliding"){slideLeaves(g,0,len,H,D,mt,kind);return;}
 var t=0.018,nDiv=Math.max(1,Math.round(len/0.9)),secW=len/nDiv;
 var mat=(kind==="glass")?mt.glass:mt.front;
 for(var s=0;s<nDiv;s++){
  var sx=secW*s+secW/2;
  bx(g,secW-0.012,H-2*t-0.01,0.02,sx,H/2,D/2+0.012,mat);
  bx(g,0.02,0.16,0.03,sx+secW/2-0.09,H/2,D/2+0.03,mt.metal);
  if(kind==="glass"){
   bx(g,0.032,H-2*t-0.01,0.032,sx-secW/2+0.018,H/2,D/2+0.017,mt.frame);
   bx(g,0.032,H-2*t-0.01,0.032,sx+secW/2-0.018,H/2,D/2+0.017,mt.frame);
   bx(g,secW-0.008,0.032,0.032,sx,H-t-0.022,D/2+0.017,mt.frame);
   bx(g,secW-0.008,0.032,0.032,sx,t+0.022,D/2+0.017,mt.frame);
   bx(g,secW-0.008,0.028,0.03,sx,H/2,D/2+0.017,mt.frame);
   bx(g,0.006,H-2*t-0.07,0.005,sx-secW/2+0.036,H/2,D/2+0.032,mt.glassEdge);
   bx(g,0.006,H-2*t-0.07,0.005,sx+secW/2-0.036,H/2,D/2+0.032,mt.glassEdge);
   bx(g,secW-0.1,0.006,0.005,sx,H-t-0.045,D/2+0.032,mt.glassEdge);
   var rf=bx(g,Math.min(secW*0.5,0.45),0.026,0.004,sx,H*0.66,D/2+0.034,mt.refl);
   rf.rotation.z=0.6;
   var rf2=bx(g,Math.min(secW*0.3,0.28),0.014,0.004,sx+0.06,H*0.58,D/2+0.034,mt.refl);rf2.rotation.z=0.6;
   bx(g,secW-0.012,0.04,0.03,sx,H-0.04,D/2+0.014,mt.carc);
   bx(g,secW-0.012,0.04,0.03,sx,0.04,D/2+0.014,mt.carc);
  }
 }
 if(kind==="glass"){
  bx(g,0.018,H-0.34,0.018,-len/2+0.075,H/2,D/2-0.055,mt.led);
  bx(g,0.018,H-0.34,0.018,len/2-0.075,H/2,D/2-0.055,mt.led);
  bx(g,len-0.18,0.016,0.016,0,H-0.09,D/2-0.055,mt.led);
  for(var k=1;k<S.steps.shelves;k++){
   var sy=(H-0.2)*k/(S.steps.shelves+1)+0.1;
   bx(g,len-0.2,0.012,0.012,0,sy+0.03,D/2-0.06,mt.led);
  }
 }
}
function doorPanels(g,x0,len,H,D,mt,kind,n){
 if(S.doorType==="sliding"){slideLeaves(g,x0,len,H,D,mt,kind);return;}
 var t=0.018,mat=(kind==="glass")?mt.glass:mt.front,pw=len/n,i;
 for(i=0;i<n;i++){
  var px=x0+pw*(i+0.5);
  bx(g,pw-0.012,H-2*t-0.01,0.02,px,H/2,D/2+0.012,mat);
  bx(g,0.02,0.16,0.03,px+pw/2-0.09,H/2,D/2+0.03,mt.metal);
  if(kind==="glass"){
   bx(g,0.032,H-2*t-0.01,0.032,px-pw/2+0.018,H/2,D/2+0.017,mt.frame);
   bx(g,0.032,H-2*t-0.01,0.032,px+pw/2-0.018,H/2,D/2+0.017,mt.frame);
   bx(g,pw-0.008,0.032,0.032,px,H-t-0.022,D/2+0.017,mt.frame);
   bx(g,pw-0.008,0.032,0.032,px,t+0.022,D/2+0.017,mt.frame);
   bx(g,pw-0.008,0.028,0.03,px,H/2,D/2+0.017,mt.frame);
  }
 }
}
function buildBay(g,x0,len,H,D,mt,bay,idx,selected){
 var t=0.018,c=x0+len/2,iw=len-2*t,i;
 bx(g,t,H,D,x0+t/2,H/2,0,mt.carc);
 bx(g,t,H,D,x0+len-t/2,H/2,0,mt.carc);
 bx(g,len,t,D,c,H-t/2,0,mt.carc);
 bx(g,len,t,D,c,t/2,0,mt.carc);
 bx(g,len-0.02,0.09,D-0.05,c,-0.045,-0.02,mt.carc);
 bx(g,len-0.012,H,0.006,c,H/2,-D/2+0.003,mt.inner);
 var nd=Math.max(0,bay.drawers|0),ns=Math.max(0,bay.shelves|0),nr=Math.max(0,bay.rails|0);
 var lastY=0;
 for(i=0;i<nd;i++){
  var dy=0.15+i*0.2;
  if(dy+0.09>H-0.45)break;
  bx(g,iw-0.02,0.17,0.015,c,dy,D/2-0.02,i%2?mt.front2:mt.front);
  handlesFor(g,c-(iw-0.02)/2,iw-0.02,dy,D/2-0.005,1,mt);
  lastY=dy;
 }
 var railYs=(nr>=2)?[H-0.6,H-1.2]:[H-0.6];
 var baseY=nd?Math.min(lastY+0.18,H-0.55):0.10;
 var shelfTop=nr>0?Math.max(baseY+0.35,railYs[railYs.length-1]-0.30):(H-0.14);
 for(i=0;i<ns;i++){
  var sy=baseY+(shelfTop-baseY)*(i+1)/(ns+1);
  if(S.extras&&S.extras.glassEx){
   bx(g,iw-0.01,0.012,D-0.04,c,sy,0,mt.glass);
   bx(g,iw-0.01,0.016,0.012,c,sy,D/2-0.03,mt.metal);
  }else{
   bx(g,iw-0.01,0.016,D-0.04,c,sy,0,mt.carc);
  }
  if(i%2===0&&nr===0){
  }
 }
 if(nr>0){
  var ys=railYs;
  ys.forEach(function(y){
   cyl(g,0.012,iw-0.02,c,y,0,mt.metal,Math.PI/2);
   var nCl=Math.max(2,Math.round(iw/0.12)),cw=(iw-0.1)/nCl,cl=[mt.cloth1,mt.cloth2,mt.cloth3];
   for(var ci=0;ci<nCl;ci++){
    var cxp=c-iw/2+0.05+cw*(ci+0.5),ch=0.74+((ci*37+idx*11)%21)/100;
    bx(g,cw*0.9,0.02,0.03,cxp,y-0.05,0.02,mt.metal);
    
   }
   if(S.extras.led)ledBar(g,iw-0.06,c,y-0.03,D/2-0.1,0,mt);
  });
  if(nd===0){
   var nSh=Math.max(1,Math.min(4,Math.floor(iw/0.28)));
   for(i=0;i<nSh;i++)bx(g,0.2,0.07,0.11,c-iw/2+0.15+i*0.26,0.09,0.05,mt.shoe);
  }
 }
 if(S.extras.led)ledBar(g,len-0.09,c,H-0.08,D/2-0.09,0,mt);
 if(S.doors==="glass"||S.doors==="wood")doorPanels(g,x0,len,H,D,mt,S.doors,Math.max(1,bay.doors|0));
 if(selected){
  var tw=0.035,zf=D/2+0.03;
  bx(g,len,tw,tw,c,H-t,zf,mt.sel);
  bx(g,len,tw,tw,c,t+0.02,zf,mt.sel);
  bx(g,tw,H-2*t,tw,x0+t/2+0.006,H/2,zf,mt.sel);
  bx(g,tw,H-2*t,tw,x0+len-t/2-0.006,H/2,zf,mt.sel);
  var fl=new THREE.Mesh(new THREE.PlaneGeometry(len-0.04,0.26),new THREE.MeshBasicMaterial({color:0xd9a441,transparent:true,opacity:.42,toneMapped:false,depthWrite:false}));
  fl.rotation.x=-Math.PI/2;fl.position.set(c,0.004,D/2+0.15);g.add(fl);
 }
}
function buildRun(g,bays,H,D,mt,limit,selIdx,tag){
 var x=0,i;
 for(i=0;i<bays.length;i++){
  var w=bayW(bays[i]);
  if(limit&&x+w>limit+0.02)break;
  var bg=new THREE.Group();
  buildBay(bg,0,w,H,D,mt,bays[i],i,i===selIdx);
  bg.position.set(x,0,0);
  if(tag)bg.userData.bayIndex=i;
  g.add(bg);x+=w;
 }
 if(limit&&limit-x>0.38){
  var fg=new THREE.Group();
  buildBay(fg,0,limit-x,H,D,mt,{doors:1,shelves:2,drawers:0,rails:1},98,false);
  fg.position.set(x,0,0);g.add(fg);x=limit;
 }
 return x;
}
function buildDressing(g,mt){
 var H=2.4,D=S.dims.d/100;
 var bays=(S.bays&&S.bays.length)?S.bays:[defBay(),defBay(),defBay()];
 var a=(S.dims.a||300)/100;
 var b=(S.dims.b||240)/100,c=(S.dims.c||240)/100;
 var uA=new THREE.Group();
 buildRun(uA,bays,H,D,mt,a,S.selBay,true);
 uA.position.set(-a/2,0,-D/2);g.add(uA);
 if(S.shape==="L"||S.shape==="U"){
  var uB=new THREE.Group();
  buildRun(uB,bays,H,D,mt,b,-1,true);
  uB.rotation.y=-Math.PI/2;uB.position.set(a/2-D/2,0,0.001);g.add(uB);
 }
 if(S.shape==="U"){
  var uC=new THREE.Group();
  buildRun(uC,bays,H,D,mt,c,-1,true);
  uC.rotation.y=Math.PI;uC.position.set(a/2-D,0,b+0.001);g.add(uC);
 }
 if(S.checks.island&&Math.min(a,S.shape==="U"?b:(b||999))>=2.4){
  bx(g,1.0,0.85,0.5,0,0.425,Math.max(0.6,b*0.3),mt.carc);
  bx(g,1.05,0.03,0.55,0,0.875,Math.max(0.6,b*0.3),mt.counter);
  for(var dr=0;dr<3;dr++)bx(g,0.94,0.15,0.015,0,0.2+dr*0.22,Math.max(0.6,b*0.3)+0.26,mt.front);
 }
 if(S.checks.mirror)bx(g,0.5,1.6,0.02,-a/2+0.3,1.1,(S.shape==="I"?D/2+0.1:b*0.4),mt.glass);
}
function buildCorner(g,mt){
 var d=(S.dims.d||85)/100, a=(S.dims.a||240)/100, b=(S.shape==="L"?(S.dims.b||220):(S.dims.d||85))/100;
 var seatH=0.42, backH=0.86, backT=0.13, legH=0.10;
 /* قاعدة المقاعد */
 bx(g,a,seatH-legH,d,a/2,legH+(seatH-legH)/2,d/2,mt.fabric2);
 if(S.shape==="L")bx(g,d,seatH-legH,b,a-d/2,legH+(seatH-legH)/2,b/2,mt.fabric2);
 /* أرجل */
 [[0.10,0.10],[a-0.10,0.10],[0.10,d-0.10],[a-0.10,d-0.10]].forEach(function(p){bx(g,0.07,legH,0.07,p[0],legH/2,p[1],mt.frame);});
 if(S.shape==="L")[[a-d+0.10,b-0.10],[a-0.10,b-0.10]].forEach(function(p){bx(g,0.07,legH,0.07,p[0],legH/2,p[1],mt.frame);});
 /* ظهر */
 bx(g,a,backH-seatH+0.04,backT,a/2,seatH+(backH-seatH)/2,backT/2,mt.fabric);
 if(S.shape==="L")bx(g,backT,backH-seatH+0.04,b,a-backT/2,seatH+(backH-seatH)/2,b/2,mt.fabric);
 /* مساند جانبية */
 if(S.checks.armrests){
  bx(g,0.14,backH-seatH+0.10,d,0.07,seatH+(backH-seatH)/2,d/2,mt.fabric);
  if(S.shape==="L")bx(g,d,backH-seatH+0.10,0.14,a-d/2,seatH+(backH-seatH)/2,b-0.07,mt.fabric);
  else bx(g,0.14,backH-seatH+0.10,d,a-0.07,seatH+(backH-seatH)/2,d/2,mt.fabric);
 }
 /* كوشنات المقاعد */
 var nA=Math.max(2,Math.round(a/0.75)),i;
 for(i=0;i<nA;i++)bx(g,a/nA-0.03,0.13,d-0.10,(i+.5)*a/nA,seatH+0.065,d/2+0.03,mt.fabric);
 if(S.shape==="L"){
  var nB=Math.max(1,Math.round(b/0.75));
  for(i=0;i<nB;i++)bx(g,d-0.10,0.13,b/nB-0.03,a-d/2,seatH+0.065,(i+.5)*b/nB,mt.fabric);
 }
 /* كوشنات الظهر */
 var nC=S.steps.seats||3;
 for(i=0;i<nC;i++)bx(g,(a-0.10)/nC-0.04,0.34,0.10,0.05+(i+.5)*(a-0.10)/nC,seatH+0.29,backT+0.05,mt.fabric2);
 if(S.shape==="L"){
  var nD2=Math.max(2,Math.round(b/0.8));
  for(i=0;i<nD2;i++)bx(g,0.10,0.34,(b-0.10)/nD2-0.04,a-backT-0.05,seatH+0.29,0.05+(i+.5)*(b-0.10)/nD2,mt.fabric2);
 }
 /* تخزين أو أدراج تحت المقاعد */
 if(S.checks.storage||S.steps.drawers>0){
  var nd=Math.max(1,S.steps.drawers||1),wA=(a-0.2)/nd;
  for(i=0;i<nd;i++){
   bx(g,wA-0.04,0.20,0.02,0.1+(i+.5)*wA,0.22,d-0.02,mt.fabric2);
   bx(g,0.16,0.02,0.03,0.1+(i+.5)*wA,0.30,d+0.005,mt.metal);
  }
 }
}
function defaultsFor(p){
 var d={handles:"bar",doors:"none",doorType:"hinged",steps:{},checks:{},extras:{led:false,softclose:true,glassEx:false}};
 if(p==="kitchen"){d.steps={drawers:3};d.checks={uppers:true,tall:false,island:false,glass:false};}
 else if(p==="dressing"||p==="wardrobe"){d.steps={shelves:3,drawers:2,rails:2};d.checks={island:false,mirror:false};}
 else if(p==="corner"){d.steps={seats:3,drawers:1};d.checks={storage:true,armrests:true};d.extras={led:false,softclose:false,glassEx:false};}
 return d;
}
function rebuild3D(){
 if(!window.THREE){tdStart3D();return;}
 if(!scene){tdStart3D();return;}
 try{resize();}catch(e){}
 if(model){scene.remove(model);model.traverse(function(o){if(o.geometry)o.geometry.dispose();});}
 model=new THREE.Group();
 var mt=M();
 if(S.product==="kitchen")buildKitchen(model,mt);
 else if(S.product==="corner")buildCorner(model,mt);
 else buildDressing(model,mt);
 scene.add(model);
 var dress=S.product!=="kitchen";
 fillL.intensity=dress?0.5:0;
 hemi.intensity=dress?0.4:0.22;
 if(dress){
  var da=S.dims.a/100;
  ledA.position.set(-da/4,1.5,0.28);ledA.distance=3.6;ledA.intensity=S.extras.led?0.65:0;
  ledB.position.set(da/4,1.5,0.28);ledB.distance=3.6;ledB.intensity=S.extras.led?0.65:0;
 }else{
  var ka=S.dims.a/100,kb=(S.dims.b||220)/100;
  ledA.position.set(ka/2,1.34,0.02);ledA.distance=2.7;ledA.intensity=S.extras.led?0.3:0;
  ledB.position.set(ka-0.45,1.34,kb/2);ledB.distance=2.7;ledB.intensity=(S.extras.led&&S.shape!=="I")?0.3:0;
 }
 try{var bb0=new THREE.Box3().setFromObject(model),sz=bb0.getSize(new THREE.Vector3()),ct=bb0.getCenter(new THREE.Vector3());
  contact.position.set(ct.x,0.002,ct.z);contact.scale.set(Math.max(sz.x,1.3)*0.80,Math.max(sz.z,1.3)*0.80,1);}catch(e){}
 fitCamera();
}
function fitCamera(){
 var bb=new THREE.Box3().setFromObject(model);
 var c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3());
 target.copy(c);
 /* fit the whole unit inside the frame at any width (390px phones included) */
 var asp=(camera&&camera.aspect)||1;
 var vf=(camera?camera.fov:42)*Math.PI/180;
 var hf=Math.atan(Math.tan(vf/2)*asp);
 var wid=Math.max(s.x,s.z), hei=s.y, dep=s.z;
 var dw=(wid/2)/Math.tan(hf), dh=(hei/2)/Math.tan(vf/2);
 dist=Math.max(1.2, Math.max(dw,dh)*0.74 + dep*0.15);
 fitDist=dist;
 /* guarantee nothing is cropped: pull the camera back until every corner of the
    unit projects inside the canvas with a small margin (L/U kitchens are wide) */
 try{
  var W=(canvas&&canvas.clientWidth)||0, H=(canvas&&canvas.clientHeight)||0;
  if(W>0&&H>0){
   for(var guard=0;guard<24;guard++){
    placeCam();camera.updateMatrixWorld(true);
    if(bboxFits(bb,W,H,2))break;
    dist*=1.05;
   }
  }
 }catch(e){}
}
function bboxFits(bb,W,H,m){
 var v=new THREE.Vector3(),mx=m/W*2,my=m/H*2;
 for(var i=0;i<8;i++){
  v.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z);
  v.project(camera);
  if(v.x<-1+mx||v.x>1-mx||v.y<-1+my||v.y>1-my)return false;
 }
 return true;
}
function placeCam(){
 var cp=Math.cos(pitch),sp=Math.sin(pitch);
 camera.position.set(target.x+dist*cp*Math.sin(yaw),target.y+dist*sp,target.z+dist*cp*Math.cos(yaw));
 camera.lookAt(target);
}
function resize(){
 if(!renderer)return;
 tdUntil=performance.now()+400;
 var w=canvas.clientWidth,h=canvas.clientHeight;
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
window.addEventListener("resize",resize);
/* orbit */
var pts={};
var tapS={};
canvas.addEventListener("pointerdown",function(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};tapS[e.pointerId]={x:e.clientX,y:e.clientY,t:Date.now()};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener("pointermove",function(e){
 if(!pts[e.pointerId])return;
 var keys=Object.keys(pts);
 if(keys.length===1){
  yaw+=(e.clientX-pts[e.pointerId].x)*0.008;
  pitch=Math.max(-0.05,Math.min(1.35,pitch+(e.clientY-pts[e.pointerId].y)*0.006));
 }else if(keys.length===2){
  var p1=pts[keys[0]],p2=pts[keys[1]];
  var oldD=Math.hypot(p1.x-p2.x,p1.y-p2.y);
  pts[e.pointerId]={x:e.clientX,y:e.clientY};
  p1=pts[keys[0]];p2=pts[keys[1]];
  var newD=Math.hypot(p1.x-p2.x,p1.y-p2.y);
  if(oldD>0)dist=Math.max(fitDist*0.55,Math.min(14,dist*oldD/newD));
  return;
 }
 pts[e.pointerId]={x:e.clientX,y:e.clientY};
});
canvas.addEventListener("pointerup",function(e){
 delete pts[e.pointerId];
 var st=tapS[e.pointerId];delete tapS[e.pointerId];
 if(st&&S.product==="dressing"){
  var mv=Math.hypot(e.clientX-st.x,e.clientY-st.y);
  if(mv<9&&Date.now()-st.t<800){
   var bi=pickBay(e.clientX,e.clientY);
   if(bi!=null&&bi!==98){if(bi!==S.selBay){S.selBay=bi;save();}buildStepsUI();safe3D();buildSummary();}
  }
 }
});
canvas.addEventListener("pointercancel",function(e){delete pts[e.pointerId];});
canvas.addEventListener("wheel",function(e){e.preventDefault();dist=Math.max(fitDist*0.55,Math.min(14,dist*(1+e.deltaY*0.001)));},{passive:false});
var rayP,rayV;
function pickBay(cx,cy){
 if(!model)return null;
 var r=canvas.getBoundingClientRect();
 rayV.x=((cx-r.left)/r.width)*2-1;rayV.y=-((cy-r.top)/r.height)*2+1;
 rayP.setFromCamera(rayV,camera);
 var hits=rayP.intersectObjects(model.children,true);
 for(var i=0;i<hits.length;i++){
  var o=hits[i].object;
  while(o){if(o.userData&&o.userData.bayIndex!==undefined)return o.userData.bayIndex;o=o.parent;}
 }
 return null;
}
function loop(){
 requestAnimationFrame(loop);
 if(!renderer||document.hidden)return;
 if(spin){yaw+=0.006;tdUntil=performance.now()+120;}
 var now=performance.now();
 var sig=yaw.toFixed(4)+"|"+pitch.toFixed(4)+"|"+dist.toFixed(4)+"|"+canvas.clientWidth+"|"+(model?model.children.length:0);
 if(now>tdUntil&&sig===tdLast)return;
 tdLast=sig;
 placeCam();renderer.render(scene,camera);
 if(tdPoster){tdPoster.style.display="none";tdPoster=null;}
}
/* render to blob */
function renderBlob(y,p,cb){
 var oy=yaw,op=pitch;yaw=y;pitch=p;placeCam();renderer.render(scene,camera);
 canvas.toBlob(function(b){yaw=oy;pitch=op;placeCam();cb(b);},"image/png");
}
/* room photos from the phone */
var roomFiles=[];
function downscale(f,max,cb){
 var img=new Image();
 img.onload=function(){
  var k=Math.min(1,max/Math.max(img.width,img.height));
  var c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  c.toBlob(function(b){cb(new File([b],"room-"+(roomFiles.length+1)+".jpg",{type:"image/jpeg"}));},"image/jpeg",0.85);
  URL.revokeObjectURL(img.src);
 };
 img.src=URL.createObjectURL(f);
}
function renderThumbs(){
 var t=document.getElementById("photoThumbs");t.innerHTML="";
 roomFiles.forEach(function(f,i){
  var d=el("div","th");d.style.backgroundImage="url("+URL.createObjectURL(f)+")";
  var x=el("b","","×");x.onclick=function(){roomFiles.splice(i,1);renderThumbs();};
  d.appendChild(x);t.appendChild(d);
 });
 document.getElementById("photoCount").textContent=roomFiles.length?(" — "+roomFiles.length+" صورة جاهزة"):"";
}
document.getElementById("roomPhotos").addEventListener("change",function(ev){
 var fl=Array.prototype.slice.call(ev.target.files||[]);
 fl.forEach(function(f){
  if(roomFiles.length>=7)return;
  if(!/^image\//.test(f.type))return;
  downscale(f,1600,function(file){roomFiles.push(file);renderThumbs();if(!roomImg){var im=new Image();im.onload=function(){roomImg=im;showRoomPanel(true);};im.src=URL.createObjectURL(file);}});
 });
 ev.target.value="";
});
/* send: log order to the admin sheet, then native share with files on mobile, wa.me fallback elsewhere */
document.getElementById("sendWa").addEventListener("click",function(){
 postTD({action:"order",order:{ref:REF,product:PRODUCTS[S.product].name,shape:PRODUCTS[S.product].shapes[S.shape],
  dims:dimText(),material:nameOf(MATS,S.material),color:nameOf(COLORS,S.color),
  counter:S.product==="kitchen"?nameOf(COUNTERS,S.counter):"",parts:partsText(),
  handles:nameOf(HANDLES,S.handles),extras:extrasText(),photos:roomFiles.length,summary:msgText()}});
});
document.getElementById("sendWa").addEventListener("click",function(ev){
 if(!navigator.canShare)return; /* fallback: anchor opens wa.me with the text summary */
 ev.preventDefault();
 var msg=msgText();
 renderBlob(0,0.25,function(b1){
  renderBlob(Math.PI/2,0.25,function(b2){
   renderBlob(0.6,1.25,function(b3){
    var renders=[new File([b1],REF+"-wageha.png",{type:"image/png"}),new File([b2],REF+"-ganbi.png",{type:"image/png"}),new File([b3],REF+"-fo2.png",{type:"image/png"})];
    var all=renders.concat(roomFiles).slice(0,10);
    var fallback=function(){window.open("https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(msg+"\n(صور التصميم محملة من الزرار اللي فوق)"),"_blank");};
    if(navigator.canShare({files:all})){
     navigator.share({files:all,text:msg,title:"تصميم "+REF}).catch(function(){fallback();});
    }else if(navigator.canShare({files:renders})){
     navigator.share({files:renders,text:msg,title:"تصميم "+REF}).catch(function(){fallback();});
    }else fallback();
   });
  });
 });
});
/* ---------- room composite + 3-view export ---------- */
var roomImg=null, roomWallCm=400, roomPosX=0.5, roomPosY=0.82, roomLive=false;
var rAlpha=null;
function ensureAlpha(){
 if(!rAlpha){
  rAlpha=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  rAlpha.setPixelRatio(1);
  rAlpha.shadowMap.enabled=true;rAlpha.shadowMap.type=THREE.PCFSoftShadowMap;
 }
 return rAlpha;
}
function screenBox(W,H){
 var bb=new THREE.Box3().setFromObject(model);var v=new THREE.Vector3(),xs=[],ys=[];
 for(var i=0;i<8;i++){
  v.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z);v.project(camera);
  xs.push((v.x*0.5+0.5)*W);ys.push((-v.y*0.5+0.5)*H);
 }
 return {x0:Math.min.apply(null,xs),x1:Math.max.apply(null,xs),y0:Math.min.apply(null,ys),y1:Math.max.apply(null,ys)};
}
function frameFit(W,H,zoom){
 var bb=new THREE.Box3().setFromObject(model);
 var s=bb.getSize(new THREE.Vector3());
 var vf=camera.fov*Math.PI/180,asp=W/H,hf=Math.atan(Math.tan(vf/2)*asp);
 var wid=Math.max(s.x,s.z),hei=s.y;
 var dw=(wid/2)/Math.tan(hf),dh=(hei/2)/Math.tan(vf/2);
 return Math.max(2.2,(Math.max(dw,dh)*1.3+wid*0.25))/(zoom||1);
}
function renderView(v,W,H){
 var r=ensureAlpha();r.setSize(W,H,false);
 var oAsp=camera.aspect,oDist=dist,oYaw=yaw,oPitch=pitch,oBg=scene.background,gb=ground.visible;
 ground.visible=false;scene.background=null;
 var hid=[];
 scene.children.forEach(function(o){if(o!==model&&!o.isLight&&o!==ground){hid.push([o,o.visible]);o.visible=false;}});
 camera.aspect=W/H;camera.updateProjectionMatrix();
 yaw=v.y;pitch=v.p;dist=frameFit(W,H,v.z);placeCam();
 r.render(scene,camera);
 var box=screenBox(W,H);
 hid.forEach(function(h){h[0].visible=h[1];});
 ground.visible=gb;scene.background=oBg;
 camera.aspect=oAsp;camera.updateProjectionMatrix();yaw=oYaw;pitch=oPitch;dist=oDist;placeCam();
 return {canvas:r.domElement,box:box};
}
function cropTo(cv,box,W,H,outW){
 var bw=Math.max(1,box.x1-box.x0),bh=Math.max(1,box.y1-box.y0),pad=Math.round(bw*0.02);
 var sx=Math.max(0,Math.floor(box.x0-pad)),sy=Math.max(0,Math.floor(box.y0-pad));
 var sw=Math.min(W-sx,Math.ceil(bw+pad*2)),sh=Math.min(H-sy,Math.ceil(bh+pad*2));
 var k=outW/sw,c=document.createElement("canvas");
 c.width=Math.round(sw*k);c.height=Math.round(sh*k);
 c.getContext("2d").drawImage(cv,sx,sy,sw,sh,0,0,c.width,c.height);
 return c;
}
function unitWidthCm(){
 var bb=new THREE.Box3().setFromObject(model),s=bb.getSize(new THREE.Vector3());
 return Math.max(60,Math.round(Math.max(s.x,s.z)*100));
}
function composeOnRoom(cut,W,H){
 var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
 var s=Math.max(W/roomImg.width,H/roomImg.height),dw=roomImg.width*s,dh=roomImg.height*s;
 g.drawImage(roomImg,(W-dw)/2,(H-dh)/2,dw,dh);
 var pxPerCm=W/Math.max(120,roomWallCm);
 var targetW=Math.min(W*0.95,Math.max(W*0.18,unitWidthCm()*pxPerCm));
 var targetH=targetW*cut.height/cut.width;
 var x=W*roomPosX-targetW/2,y=H*roomPosY-targetH;
 g.save();g.globalAlpha=0.16;g.fillStyle="#000";g.beginPath();
 g.ellipse(W*roomPosX,y+targetH,targetW*0.45,Math.max(4,targetH*0.045),0,0,Math.PI*2);g.fill();g.restore();
 g.drawImage(cut,x,y,targetW,targetH);
 return c;
}
var VIEWS=[{k:"wageha",y:0,p:0.25,z:1},{k:"ganbi",y:Math.PI/2,p:0.25,z:1},{k:"wide",y:0.62,p:0.3,z:0.8}];
function drawRoomPreview(){
 var cv=document.getElementById("roomCv");if(!cv||!roomImg)return;
 var W=720,H=Math.round(720*roomImg.height/roomImg.width);
 var v=VIEWS[0];
 var rv=renderView(v,1080,1350);
 var cut=cropTo(rv.canvas,rv.box,1080,1350,720);
 var out=composeOnRoom(cut,W,H);
 cv.width=W;cv.height=H;cv.getContext("2d").drawImage(out,0,0);
}
function showRoomPanel(on){
 var p=document.getElementById("roomPrev");if(p)p.style.display=on?"block":"none";
 if(on)drawRoomPreview();
}
function exportSet(withRoom){
 var out=document.getElementById("dlOut"),strip=document.getElementById("dlStrip");
 if(out)out.style.display="block";
 if(strip)strip.innerHTML="";
 VIEWS.forEach(function(v,i){
  setTimeout(function(){
   var rv=renderView(v,1080,1350);
   var cut=cropTo(rv.canvas,rv.box,1080,1350,900);
   var img;
   if(withRoom&&roomImg){
    img=composeOnRoom(cut,1400,Math.round(1400*roomImg.height/roomImg.width));
   }else{
    img=document.createElement("canvas");img.width=1080;img.height=1350;
    var g=img.getContext("2d");g.fillStyle="#f7f1e4";g.fillRect(0,0,1080,1350);
    var k=Math.min(980/cut.width,1160/cut.height),w=cut.width*k,h=cut.height*k;
    g.drawImage(cut,(1080-w)/2,(1350-h)/2,w,h);
   }
   var url=img.toDataURL("image/png");
   var a=document.createElement("a");a.href=url;a.download=REF+"-"+v.k+".png";document.body.appendChild(a);a.click();a.remove();
   if(strip){var d=document.createElement("div");d.className="shot";d.innerHTML='<img src="'+url+'" alt="'+v.k+'"><span>'+({wageha:"واجهة",ganbi:"جانب",wide:"زاوية واسعة"})[v.k]+'</span>';strip.appendChild(d);}
  },i*700);
 });
}
window.__TD={pick:function(x,y){return pickBay(x,y);},bay:function(){return S.selBay;},bays:function(){return S.bays;}};
window.TDROOM={set:function(url,cb){var im=new Image();im.onload=function(){roomImg=im;showRoomPanel(true);if(cb)cb();};im.src=url;},
 compose:drawRoomPreview,export:exportSet,views:function(){return VIEWS.length}};

/* screenshots */
function snap(y,p,name){
 var oy=yaw,op=pitch;
 yaw=y;pitch=p;placeCam();renderer.render(scene,camera);
 var url=canvas.toDataURL("image/png");
 yaw=oy;pitch=op;
 var a=document.createElement("a");a.href=url;a.download=name;a.click();
}
document.getElementById("dlImgs").onclick=function(){
 var sh=document.getElementById("dlSheet");
 if(sh){sh.style.display="flex";var rb=document.getElementById("dlRoom");if(rb)rb.disabled=!roomImg;var rn=document.getElementById("dlRoomNote");if(rn)rn.textContent=roomImg?"":"ارفع صورة المكان الأول من الزرار اللي فوق";}
};
/* reset */
document.getElementById("resetBtn").onclick=function(){
 if(!confirm("تبدأ تصميم جديد من الأول؟"))return;
 S=defState();REF="TD-"+Date.now().toString(36).toUpperCase().slice(-5);
 try{localStorage.removeItem("td3d");}catch(e){}
 document.getElementById("savedNote").style.display="none";
 rebuildAll();
};
/* wa links */
var waDef="https://wa.me/"+WA_NUM+"?text="+encodeURIComponent("أهلاً توب ديزاين، عايز أعرف تفاصيل");
var _wt=document.getElementById("waTop");if(_wt)_wt.href=waDef;var _wf=document.getElementById("waFloat");if(_wf)_wf.href=waDef;


/* ---------- لينك التصميم: الكود + التصميم نفسه في اللينك، ويفتح من أي جهاز ---------- */
function tdRand(n){var a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",o="";for(var i=0;i<n;i++)o+=a.charAt(Math.floor(Math.random()*a.length));return o;}
window.TDShareLink=function(){return shareLink();};
function shareLink(){
 var payload={v:1,ref:REF,S:S,n:tdRand(8)};
 var b=btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 return location.origin+location.pathname+"#d="+b;
}
function safe3D(){try{rebuild3D();}catch(e){td3dNote("متصفحك مش قادر يشغّل الـ3D — الخيارات والملخص شغالين عادي.");}}
function rebuildAll(){
 buildProductUI();buildShapeUI();buildDimsUI();buildMatUI();buildStepsUI();buildHandlesUI();
 buildWarn();buildSummary();safe3D();
}
/* ---------- deferred 3D boot (perf) ---------- */
var tdStarted=false;
function tdLoad3D(cb){
 if(window.THREE){cb();return;}
 function cdn(){
  var s2=document.createElement("script");
  s2.src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js";
  s2.onload=cb;s2.onerror=function(){cb();};
  document.head.appendChild(s2);
 }
 var s=document.createElement("script");
 s.src="three.r128.min.js?v=1";
 s.onload=cb;
 s.onerror=function(){ if(window.THREE){cb();return;} cdn(); };
 document.head.appendChild(s);
}
function td3dNote(msg){
 try{
  var box=document.getElementById("viewerBox");if(!box)return;
  var n=document.getElementById("td3dnote");
  if(!n){n=document.createElement("div");n.id="td3dnote";n.style.cssText="margin:8px 10px 10px;background:#fff7e6;border:1px solid #eed9a4;color:#7a5a12;border-radius:12px;padding:9px 12px;font-size:12.5px;font-weight:700;text-align:center";box.appendChild(n);}
  n.textContent=msg;
 }catch(e){}
}
function tdStart3D(){
 if(tdStarted)return;tdStarted=true;
 tdLoad3D(function(){
  if(!window.THREE){td3dNote("مفيش 3D على المتصفح ده — كل الخيارات شغالة والتصميم بيتحفظ ويتابعه الملخص، وابعتلنا التصميم وهنرسمه لك.");return;}
  try{
   tdInit3D();
   resize();rebuild3D();
   if(tdStartIO){try{tdStartIO.disconnect();}catch(e){}}
   loop();
  }catch(e){
   td3dNote("متصفحك مش قادر يشغّل الـ3D — كل الخيارات شغالة والملخص بيتحدّث عادي.");
  }
 });
}
function tdBoot(){
 buildProductUI();buildShapeUI();buildDimsUI();buildMatUI();buildStepsUI();buildHandlesUI();
 buildWarn();buildSummary();
 var box=document.getElementById("viewerBox")||canvas;
 tdShowPoster();
 function go(){if(window.requestIdleCallback){requestIdleCallback(function(){tdStart3D();},{timeout:2500});}else{setTimeout(tdStart3D,300);}}
 if("IntersectionObserver" in window){
  tdStartIO=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting){go();return;}}},{rootMargin:"200px"});
  tdStartIO.observe(box);
  var vo=new IntersectionObserver(function(es){tdVisible=!!es[0].isIntersecting;},{});
  vo.observe(canvas);
 }else{tdVisible=true;go();}
 ["pointerdown","touchstart","wheel","keydown"].forEach(function(ev){
  window.addEventListener(ev,function h(){go();window.removeEventListener(ev,h);},{passive:true});
 });
}
tdBoot();
/* dynamic library + visit ping (active once TD_API is set) */
if(TD_API){
 var cbn="tdlib"+Date.now();
 window[cbn]=function(d){
  delete window[cbn];
  if(d&&d.ok&&d.rows){
   var lib={material:[],color:[],counter:[],handle:[]};
   d.rows.slice(1).forEach(function(r){if(String(r[5])==="1"&&lib[r[0]])lib[r[0]].push(r);});
   if(lib.material.length){MATS.length=0;lib.material.forEach(function(r){MATS.push([r[1],r[2],r[3],parseFloat(r[4])||.45]);});}
   if(lib.color.length){COLORS.length=0;lib.color.forEach(function(r){COLORS.push([r[1],r[2],r[4]]);});}
   if(lib.counter.length){COUNTERS.length=0;lib.counter.forEach(function(r){COUNTERS.push([r[1],r[2],r[4]]);});}
   if(lib.handle.length){HANDLES.length=0;lib.handle.forEach(function(r){HANDLES.push([r[1],r[2]]);});}
   rebuildAll();
  }
 };
 fetch(TD_WORKER+"?what=materials").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){if(window[cbn])window[cbn](d);}).catch(function(){
  var sc=document.createElement("script");
  sc.src=TD_API+"?what=materials&callback="+cbn;
  document.body.appendChild(sc);
 });
 postTD({action:"hit",page:"studio",ref2:String(document.referrer||"").slice(0,200)});
}
window.TDConfig={PRODUCTS:PRODUCTS,DIMS:DIMS,MATS:MATS,COLORS:COLORS,COUNTERS:COUNTERS,HANDLES:HANDLES};
window.TDGetState=function(){return S;};
window.TDApply=function(patch){try{if(!patch)return;
  if(patch.product&&patch.product!==S.product&&PRODUCTS[patch.product]){
   var df=defaultsFor(patch.product);
   S.steps=df.steps;S.checks=df.checks;S.extras=df.extras;S.handles=df.handles;S.doors=df.doors;S.doorType=df.doorType;
   if(S.product!==patch.product&&(patch.product==="dressing"||patch.product==="wardrobe")&&(!patch.dims||patch.dims.a===undefined)){
    S.dims.a=Math.max(120,Math.min(400,Math.round((S.dims.a||300)/50)*50));
   }
  }
  Object.keys(patch).forEach(function(k){if(k==="dims"||k==="steps"||k==="checks"||k==="extras"){if(!S[k])S[k]={};Object.keys(patch[k]).forEach(function(dk){S[k][dk]=patch[k][dk];});}else{S[k]=patch[k];}});save();rebuildAll();}catch(e){}};
window.TDGetRef=function(){return REF;};window.TDSave=function(){try{save();}catch(e){}};window.TDRestored=function(){return !!TD_RESTORED;};})();

/* room panel + download sheet wiring */
function wireRoomUI(){
 var t=null;
 function redraw(){clearTimeout(t);t=setTimeout(drawRoomPreview,120);}
 var wc=document.getElementById("wallCm");if(wc)wc.oninput=function(){roomWallCm=+this.value||400;redraw();};
 var px=document.getElementById("posX");if(px)px.oninput=function(){roomPosX=(+this.value||50)/100;redraw();};
 var py=document.getElementById("posY");if(py)py.oninput=function(){roomPosY=(+this.value||88)/100;redraw();};
 var d=document.getElementById("dlRoom");
 if(d)d.onclick=function(){document.getElementById("dlSheet").style.display="none";window.TDROOM.export(true);};
 var p=document.getElementById("dlPlain");
 if(p)p.onclick=function(){document.getElementById("dlSheet").style.display="none";window.TDROOM.export(false);};
 var c=document.getElementById("dlCancel");
 if(c)c.onclick=function(){document.getElementById("dlSheet").style.display="none";};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wireRoomUI);else wireRoomUI();

/* ---------- لينك التصميم: زرار النسخ/المشاركة + ملاحظة الفتح من لينك ---------- */
(function(){
 function wire(){
  var b=document.getElementById("copyLink");
  if(b&&!b.getAttribute("data-w")){
   b.setAttribute("data-w","1");
   b.onclick=function(){
    var u=window.TDShareLink?window.TDShareLink():'';
    var out=document.getElementById("linkOut");
    if(out){out.style.display="block";out.textContent=u;}
    try{navigator.clipboard.writeText(u);}catch(e){}
    if(navigator.share&&u){try{navigator.share({title:"تصميم "+(window.TDGetRef?window.TDGetRef():""),url:u}).catch(function(){});}catch(e){}}
    b.textContent="اتنسخ ✓ — ابعته لنفسك أو لأي حد";
   };
  }
  if(window.TDRestored&&window.TDRestored()){
   var on=document.getElementById("openNote");
   var rf=window.TDGetRef?window.TDGetRef():"";
   if(on){on.style.display="block";on.textContent="اتفتح تصميم محفوظ بكود "+rf+" — تقدر تكمله، وهيحفظ نفسه على الجهاز ده.";}
   if(window.TDSave)try{window.TDSave();}catch(e){}
  }
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wire);else wire();
 setTimeout(wire,1200);
})();
