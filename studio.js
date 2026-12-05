/* استوديو توب ديزاين - configurator logic + 3D (phase 1) */
(function(){
"use strict";
var WA_NUM="201017265996";
var TD_API="https://script.google.com/macros/s/AKfycbxwvn09ITaUcgNhoJpWYBmQaceQ_M82UDmHiUrhjr1QVQV8tiLwRsL-mr_eNkUD2LU8/exec"; /* Apps Script exec URL */
var TD_WORKER="https://td-proxy.muhammadalsadiqibrahim.workers.dev/"; /* بروكسي كلاودفلير - مسار أساسي لأن شبكات كتير في مصر بتحجب script.google.com */
var TD_TOKEN="TD-ADMIN-9F3K7";
function postTD(payload){
 if(!TD_API)return;
 payload.token=TD_TOKEN;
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
document.getElementById("logoSm").src=LOGO;

/* ---------- data ---------- */
var PRODUCTS={
 kitchen:{name:"مطبخ",shapes:{I:"مستقيم (حائط واحد)",L:"زاوية L",U:"حرف U"}},
 wardrobe:{name:"دولاب",shapes:{sliding:"سلايد (أبواب جرارة)",hinged:"مفصلي (أبواب عادية)"}},
 dressing:{name:"دريسنج روم",shapes:{I:"حائط واحد",L:"حائطين L",U:"3 حوائط U"}},
 tv:{name:"وحدة تلفزيون",shapes:{wall:"وحدة حائط كاملة",low:"وحدة سفلية فقط"}}
};
var DIMS={
 kitchen:{I:[["a","طول الحائط",150,450,300]],
   L:[["a","حائط أ",120,450,300],["b","حائط ب",120,450,220]],
   U:[["a","حائط أ",120,450,260],["b","الحائط الخلفي",180,450,280],["c","حائط ج",120,450,220]]},
 wardrobe:{sliding:[["w","العرض",120,400,240],["h","الارتفاع",200,280,260],["d","العمق",55,70,60]],
   hinged:[["w","العرض",100,400,240],["h","الارتفاع",200,280,260],["d","العمق",45,70,60]]},
 dressing:{I:[["a","طول الحائط",120,400,300],["d","العمق",45,65,58]],
   L:[["a","حائط أ",120,400,300],["b","حائط ب",120,400,240],["d","العمق",45,65,58]],
   U:[["a","حائط أ",120,400,280],["b","حائط ب",120,400,280],["c","حائط ج",120,400,280],["d","العمق",45,65,58]]},
 tv:{wall:[["w","عرض الحائط",120,400,300],["h","ارتفاع الخلفية",200,280,260]],
   low:[["w","عرض الوحدة",120,400,200]]}
};
var MATS=[["melamine","ميلامين MDF","اقتصادية وعملية",.55],["hpl","HPL","مقاومة عالية للخدش والرطوبة",.45],
 ["acrylic","أكليريك","لامعة وفخمة",.12],["duco","دوكو لاكيه","دهان ناعم بلون موحد",.3],
 ["pvc","PVC","عملية وسهلة التنضيف",.4],["wood","خشب طبيعي زان","الأصل والفخامة",.65]];
var COLORS=[["white","أبيض","#f4f1ea"],["offwhite","أوف وايت","#e9e2d2"],["cream","كريمي","#e0d2b4"],
 ["beige","بيج","#cbb79a"],["grey","رمادي فاتح","#b3afa8"],["darkgrey","رمادي غامق","#6e6a64"],
 ["oak","خشبي فاتح","#b98d5e"],["walnut","جوزي","#6b4a2f"],["olive","زيتوني","#4c5541"],
 ["navy","كحلي","#2e3a4d"],["black","أسود","#26221e"]];
var COUNTERS=[["granite","جرانيت أسود","#1f1d1b"],["quartz","كوارتز فاتح","#e8e4dc"],["corian","كوريان رمادي","#9a968e"]];
var HANDLES=[["bar","مقبض بار معدني"],["knob","مقبض زرار"],["gola","جورجيا (بدون مقبض)"],["push","Push (ضغطة، بدون مقبض)"]];
var STEPS={
 wardrobe:[["shelves","أرفف",0,6,3],["drawers","أدراج",0,4,2],["rails","علاقات",1,3,2]],
 kitchen:[["drawers","أدراج",1,4,3]],
 dressing:[["shelves","أرفف",0,6,3],["drawers","أدراج",0,4,2],["rails","علاقات",1,3,2]],
 tv:[["drawers","أدراج",1,4,3],["shelves","أرفف جانبية",0,6,4]]
};
var CHECKS={
 wardrobe:[["shoes","أرفف جزمة مائلة"],["mirror","مراية داخلية"]],
 kitchen:[["uppers","وحدات علوية"],["tall","وحدة عالية (تلاجة/فرن)"],["island","جزيرة وسط المطبخ"],["glass","وحدات علوية بواجهة زجاج"]],
 dressing:[["island","جزيرة أدراج وسط الأوضة"],["mirror","مراية طولية"]],
 tv:[["backdrop","خلفية خشب مضلّع"],["ledtv","إضاءة خلف الشاشة"]]
};
var EXTRAS=[["led","إضاءة LED مخفية"],["softclose","مفصلات وسكك سوفت كلوز"],["glassEx","أرفف زجاج"]];

/* ---------- state ---------- */
function defState(){return {product:"kitchen",shape:"L",dims:{a:300,b:220,c:260,w:240,h:260,d:60},
 material:"hpl",color:"offwhite",counter:"granite",
 steps:{shelves:3,drawers:3,rails:2},
 checks:{uppers:true,tall:false,island:false,glass:false,shoes:false,mirror:false,backdrop:true,ledtv:true},
 handles:"bar",doors:"none",extras:{led:true,softclose:true,glassEx:false}};}
var S=defState(),REF=null;
try{var sv=JSON.parse(localStorage.getItem("td3d")||"null");if(sv&&sv.S){S=sv.S;REF=sv.ref;}}catch(e){}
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
  o.onclick=function(){S.product=p;S.shape=Object.keys(PRODUCTS[p].shapes)[0];
   if(p==="kitchen"){S.shape="L";} if(p==="dressing"){S.shape="U";}
   var V={kitchen:[-0.75,0.42],wardrobe:[-0.4,0.3],dressing:[-1.15,0.55],tv:[0.12,0.28]};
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
  inp.oninput=function(){S.dims[id]=+inp.value;val.textContent=inp.value+" سم";save();rebuild3D();buildWarn();buildSummary();};
  rng.appendChild(inp);rng.appendChild(val);box.appendChild(rng);w.appendChild(box);
 });
}
function buildMatUI(){
 var w=document.getElementById("oMat");w.innerHTML="";
 MATS.forEach(function(m){
  var o=el("div","opt"+(S.material===m[0]?" on":""),"<b>"+m[1]+"</b><span>"+m[2]+"</span>");
  o.onclick=function(){S.material=m[0];save();rebuildAll();};
  w.appendChild(o);
 });
 var c=document.getElementById("oColor");c.innerHTML="";
 COLORS.forEach(function(col){
  var s=el("div","sw"+(S.color===col[0]?" on":""),"<i style='background:"+col[2]+"'></i><span>"+col[1]+"</span>");
  s.onclick=function(){S.color=col[0];save();rebuildAll();};
  c.appendChild(s);
 });
 var cw=document.getElementById("counterWrap");
 cw.style.display=S.product==="kitchen"?"block":"none";
 var oc=document.getElementById("oCounter");oc.innerHTML="";
 COUNTERS.forEach(function(col){
  var o=el("div","opt"+(S.counter===col[0]?" on":""),"<b>"+col[1]+"</b>");
  o.onclick=function(){S.counter=col[0];save();rebuildAll();};
  oc.appendChild(o);
 });
}
function buildStepsUI(){
 var w=document.getElementById("oSteps");w.innerHTML="";
 STEPS[S.product].forEach(function(st){
  var id=st[0],label=st[1],min=st[2],max=st[3];
  if(S.steps[id]===undefined)S.steps[id]=st[4];
  S.steps[id]=Math.max(min,Math.min(max,S.steps[id]));
  var row=el("div","stp","<b>"+label+"</b>");
  var pm=el("div","pm");
  var minus=el("button","","−"),v=el("span","v",S.steps[id]),plus=el("button","","+");
  minus.onclick=function(){if(S.steps[id]>min){S.steps[id]--;v.textContent=S.steps[id];save();rebuild3D();buildSummary();}};
  plus.onclick=function(){if(S.steps[id]<max){S.steps[id]++;v.textContent=S.steps[id];save();rebuild3D();buildSummary();}};
  pm.appendChild(minus);pm.appendChild(v);pm.appendChild(plus);
  row.appendChild(pm);w.appendChild(row);
 });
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
 if(S.product==="dressing"){
  if(S.doors===undefined)S.doors="none";
  var dw=el("div");dw.style.gridColumn="1/-1";dw.style.marginTop="12px";
  dw.appendChild(el("b","","الأبواب"));
  var row=el("div","opts");row.style.marginTop="8px";
  [["none","من غير باب","مفتوح بالكامل"],["glass","باب زجاج","شفاف والرفوف باينة"],["wood","باب خشب","مقفول بنفس اللون"]].forEach(function(d){
   var o=el("div","opt"+(S.doors===d[0]?" on":""),"<b>"+d[1]+"</b><span>"+d[2]+"</span>");
   o.onclick=function(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();if(ev&&ev.preventDefault)ev.preventDefault();S.doors=d[0];save();[].forEach.call(row.children,function(x){x.classList.toggle('on',x===o);});rebuild3D();buildSummary();};
   row.appendChild(o);
  });
  dw.appendChild(row);c.appendChild(dw);
 }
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
 if(S.product==="wardrobe"){
  if(S.shape==="sliding"&&d.w<140)w.push("الدولاب السلايد الأفضل عرضه 140 سم أو أكتر عشان الأبواب الجرارة تشتغل براحة.");
  if(S.shape==="hinged"&&d.w/Math.max(2,Math.round(d.w/55))>60)w.push("اتقسم على وحدات أبواب أصغر تلقائيًا عشان مفصلات الباب متبقاش مثقلة.");
  if(d.w/(d.w>200?3:2)>100)w.push("اتضاف قوائم تقسيم وسطية تلقائيًا عشان الأرفف الطويلة متهلهلش.");
  if(d.d<55&&S.steps.rails>0)w.push("العمق أقل من 55 سم — علاقات الهدوم محتاجة 55 سم على الأقل، والهندس هيقترح حلول في المعاينة.");
 }
 if(S.product==="kitchen"){
  if(S.shape==="U"&&d.b<200)w.push("الحائط الخلفي أقل من 2 متر — فراغ الحركة جوه الـ U هيبقى ضيق (الأفضل 90 سم ممر على الأقل).");
  if(S.checks.island&&S.shape==="I")w.push("الجزيرة متاحة في أشكال L و U بس — شيلناها من المستقيم.");
  if(S.checks.island&&S.shape!=="I"&&Math.min(d.a,d.b)<240)w.push("الجزيرة محتاجة مساحة أكبر (الأفضل حائط 240 سم على الأقل) — راجع المقاس مع الهندس.");
  if(S.checks.tall&&d.a<180)w.push("الوحدة العالية بتاخد 60 سم من الحائط — الحائط قصير، راجع التوزيع مع الهندس.");
 }
 if(S.product==="dressing"){
  if(S.checks.island&&Math.min(d.a,d.b||999,d.c||999)<240)w.push("جزيرة الأدراج محتاجة ممر حواليها 80 سم على الأقل — ممكن مش تليق في المقاس ده.");
  if(d.d<50)w.push("العمق أقل من 50 سم — مناسب للأرفف بس، مش لعلاقات الهدوم.");
 }
 if(S.product==="tv"&&d.w<160)w.push("عرض أقل من 160 سم — الخلفية المضلعة هتبقى ضيقة حوالين الشاشة.");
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
 var p=[];
 STEPS[S.product].forEach(function(st){if(S.steps[st[0]]>0)p.push(S.steps[st[0]]+" "+st[1]);});
 CHECKS[S.product].forEach(function(ch){if(S.checks[ch[0]])p.push(ch[1]);});
 return p.join("، ")||"تقسيم قياسي";
}
function extrasText(){
 var p=EXTRAS.filter(function(x){return S.extras[x[0]]}).map(function(x){return x[1]});
 return p.join("، ")||"بدون إضافات";
}
function summaryLines(){
 var L=["المنتج: "+PRODUCTS[S.product].name+" — "+PRODUCTS[S.product].shapes[S.shape],
  "المقاسات: "+dimText(),
  "خامة الواجهات: "+nameOf(MATS,S.material)+" — اللون: "+nameOf(COLORS,S.color)];
 if(S.product==="kitchen")L.push("سطح العمل: "+nameOf(COUNTERS,S.counter));
 L.push("التقسيمات: "+partsText());
 if((S.product==="dressing"||S.product==="wardrobe")&&S.doors)L.push("الأبواب: "+(S.doors==="glass"?"زجاج شفاف":S.doors==="wood"?"خشب مقفول":"من غير أبواب"));
 L.push("المقابض: "+nameOf(HANDLES,S.handles));
 L.push("الإضافات: "+extrasText());
 return L;
}
function msgText(){
 return "تصميم جديد من استوديو توب ديزاين\nرقم مرجعي: "+REF+"\n"+summaryLines().join("\n")+
  "\n\nملحوظة: تصميم مبدئي من الموقع يحتاج اعتماد مهندس توب ديزاين، والمقاسات النهائية بتتأكد بالمعاينة.";
}
function buildSummary(){
 document.getElementById("refCode").textContent="رقم مرجعي: "+REF;
 document.getElementById("sumList").innerHTML=summaryLines().map(function(l){return "<li>"+l+"</li>"}).join("");
 document.getElementById("sendWa").href="https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(msgText()+"\nصور المكان هرفقها هنا في الشات.");
}

/* ---------- 3D ---------- */
var renderer,scene,camera,model=null;
var yaw=-0.75,pitch=0.42,dist=4.5,fitDist=4.5,target=new THREE.Vector3(0,0.9,0),spin=false;
var canvas=document.getElementById("cv");
renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
scene=new THREE.Scene();
scene.background=new THREE.Color(0xf7f1e4);
camera=new THREE.PerspectiveCamera(42,1,0.05,100);
var hemi=new THREE.HemisphereLight(0xfff6e6,0x8a7a63,0.75);scene.add(hemi);
var dir=new THREE.DirectionalLight(0xfff2dd,0.95);dir.position.set(3,6,4);dir.castShadow=true;
dir.shadow.mapSize.set(1024,1024);dir.shadow.camera.left=-5;dir.shadow.camera.right=5;dir.shadow.camera.top=5;dir.shadow.camera.bottom=-5;
scene.add(dir);
var dir2=new THREE.DirectionalLight(0xdde6ff,0.3);dir2.position.set(-4,3,-3);scene.add(dir2);
var ground=new THREE.Mesh(new THREE.CircleGeometry(9,48),new THREE.MeshStandardMaterial({color:0xe9e0cd,roughness:.95}));
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

function M(){ /* material set from state */
 var hex=parseInt(nameOfColorHex(S.color).slice(1),16);
 var rough=.45;for(var i=0;i<MATS.length;i++)if(MATS[i][0]===S.material)rough=MATS[i][3];
 var front=new THREE.MeshStandardMaterial({color:hex,roughness:rough,metalness:S.material==="acrylic"?.08:0});
 var c2=new THREE.Color(hex).multiplyScalar(.72);
 var carc=new THREE.MeshStandardMaterial({color:c2,roughness:.6});
 var cHex="1f1d1b";for(var ci=0;ci<COUNTERS.length;ci++)if(COUNTERS[ci][0]===S.counter)cHex=COUNTERS[ci][2].slice(1);
 cHex=parseInt(cHex,16);
 return {front:front,carc:carc,
  counter:new THREE.MeshStandardMaterial({color:cHex,roughness:.25}),
  metal:new THREE.MeshStandardMaterial({color:0xb9b2a6,roughness:.35,metalness:.8}),
  black:new THREE.MeshStandardMaterial({color:0x14120f,roughness:.3}),
  glass:new THREE.MeshStandardMaterial({color:0x39424a,roughness:.05,metalness:.35,transparent:true,opacity:.38}),
  frame:new THREE.MeshStandardMaterial({color:0x14120f,roughness:.45,metalness:.35}),
  led:new THREE.MeshBasicMaterial({color:0xffe6ad}),
  refl:new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.14}),
  glassEdge:new THREE.MeshBasicMaterial({color:0xdfeef2,transparent:true,opacity:.5}),
  dark:new THREE.MeshStandardMaterial({color:new THREE.Color(hex).multiplyScalar(.5),roughness:.6})};
}
function nameOfColorHex(id){for(var i=0;i<COLORS.length;i++)if(COLORS[i][0]===id)return COLORS[i][2];return "#e9e2d2";}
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

function buildWardrobe(g,mt){
 var W=S.dims.w/100,H=S.dims.h/100,D=S.dims.d/100,t=0.018,pl=0.08;
 /* قاعدة غاطسة (بلينث) */
 bx(g,W-0.09,pl,D-0.07,0,pl/2,-0.02,mt.dark);
 var b=new THREE.Group();b.position.y=pl;g.add(b);
 bx(b,t,H,D,-W/2+t/2,H/2,0,mt.carc);bx(b,t,H,D,W/2-t/2,H/2,0,mt.carc);
 bx(b,W,t,D,0,H-t/2,0,mt.carc);bx(b,W,t,D,0,t/2,0,mt.carc);
 bx(b,W,H,0.006,0,H/2,-D/2+0.003,mt.dark);
 var nSec=W>2.0?3:(W>1.2?2:1),secW=(W-2*t)/nSec;
 for(var s=0;s<nSec;s++){
  var sx=-W/2+t+secW*s+secW/2;
  if(s>0)bx(b,t,H-2*t,D-0.02,-W/2+t+secW*s,H/2,0,mt.carc);
  if(s===0){
   var nd=S.steps.drawers,dh=0.19;
   for(var dr=0;dr<nd;dr++){
    bx(b,secW-0.05,dh,0.015,sx,0.14+dr*(dh+0.02),D/2-0.02,mt.front);
    handlesFor(b,sx-(secW-0.05)/2,secW-0.05,0.14+dr*(dh+0.02),D/2-0.005,1,mt);
   }
   var baseY=0.14+nd*(dh+0.02)+0.06;
   var ns=S.steps.shelves;
   for(var sh=0;sh<ns;sh++){
    var yy=baseY+(H-0.1-baseY)*(sh+1)/(ns+1);
    bx(b,secW-0.02,0.016,D-0.06,sx,yy,0,mt.carc);
   }
  }else{
   var nr=S.steps.rails,railYs=nr===1?[1.68]:(s===1&&nr>=2?[1.72,0.95]:[1.68]);
   if(nr===3&&s===2)railYs=[1.68];
   railYs.forEach(function(ry){
    if(ry<H-0.15)cyl(b,0.012,secW-0.05,sx,ry,0,mt.metal,Math.PI/2);
    for(var hgr=0;hgr<3;hgr++)bx(b,0.02,0.24,0.02,sx-secW/4+hgr*secW/4,ry-0.14,0,mt.glass);
   });
   if(S.checks.shoes&&s===nSec-1){
    for(var q=0;q<2;q++){var sl=bx(b,secW-0.04,0.014,D-0.15,sx,0.25+q*0.22,0.02,mt.carc);sl.rotation.x=-0.35;}
   }
  }
 }
 if(S.extras.led)bx(b,W-0.08,0.015,0.02,0,H-0.05,D/2-0.08,mt.led);
 if(S.checks.mirror)bx(b,0.5,1.4,0.01,-W/2+t+0.26,1.1,-D/2+0.015,mt.glass);
 /* وش الباب: إطار غاطس + بروفيل معدني على الحرف + مقبض */
 function panel(cx,cz,w,h,lead){
  var th=0.022,m=0.07,gw=0.011;
  bx(b,w,h,th,cx,H/2,cz,mt.front);
  bx(b,gw,h-2*m,th+0.008,cx-(w/2-m),H/2,cz+0.002,mt.carc);
  bx(b,gw,h-2*m,th+0.008,cx+(w/2-m),H/2,cz+0.002,mt.carc);
  bx(b,w-2*m,gw,th+0.008,cx,H-m,cz+0.002,mt.carc);
  bx(b,w-2*m,gw,th+0.008,cx,m,cz+0.002,mt.carc);
  bx(b,0.015,h-0.012,th+0.010,cx+lead*(w/2-0.0075),H/2,cz+0.001,mt.metal);
  if(S.handles==="bar")cyl(b,0.011,Math.min(0.55,h*0.34),cx+lead*(w/2-0.055),H*0.52,cz+0.03,mt.metal,0);
  else if(S.handles==="knob"){var sp=new THREE.Mesh(new THREE.SphereGeometry(0.019,14,12),mt.metal);sp.position.set(cx+lead*(w/2-0.055),H*0.55,cz+0.032);b.add(sp);}
 }
 if(S.shape==="sliding"){
  var np=W>2.9?3:2,pw=W/np+0.022;
  for(var i=0;i<np;i++){
   panel(-W/2+(i+0.5)*(W/np),D/2+0.014+(i%2?0.028:0),pw,H-0.02,(i%2?-1:1));
  }
 }else{
  var ndr=Math.max(2,Math.round(W/0.55)),dw=W/ndr;
  for(var j=0;j<ndr;j++)panel(-W/2+(j+0.5)*dw,D/2+0.014,dw-0.008,H-0.02,(j%2?-1:1));
 }
}
function runBase(len,mt,withUp){
 var g=new THREE.Group();
 bx(g,len,0.1,0.5,len/2,0.05,-0.05,mt.dark);
 bx(g,len,0.76,0.58,len/2,0.48,0,mt.carc);
 bx(g,len+0.02,0.04,0.62,len/2,0.9,0,mt.counter);
 var nf=Math.max(1,Math.round(len/0.5));
 for(var i=0;i<nf;i++)bx(g,len/nf-0.012,0.7,0.018,(i+.5)*(len/nf),0.48,0.295,mt.front);
 handlesFor(g,0,len,0.78,0.315,nf,mt);
 if(S.steps.drawers>0){
  var nd=S.steps.drawers;
  for(var dr=0;dr<nd;dr++)bx(g,0.56,0.16,0.02,0.31,0.2+dr*0.19,0.30,mt.front);
 }
 if(withUp){
  bx(g,len,0.72,0.35,len/2,1.76,-0.125,mt.carc);
  var nu=Math.max(1,Math.round(len/0.55));
  for(var u=0;u<nu;u++)bx(g,len/nu-0.012,0.68,0.018,(u+.5)*(len/nu),1.76,0.058,S.checks.glass?mt.glass:mt.front);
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
 if(S.shape==="L"||S.shape==="U"){
  var rB=run(b);rB.rotation.y=-Math.PI/2;rB.position.set(a-0.6,0,0.001);g.add(rB);
 }
 if(S.shape==="U"){
  var rC=run(c);rC.rotation.y=Math.PI;rC.position.set(a,0,b+0.001);g.add(rC);
 }
 if(S.checks.island&&S.shape!=="I"){
  var ix=Math.max(1.4,(a-1.0)/2),iz=S.shape==="L"?Math.max(1.3,b*0.45):Math.max(1.3,b/2);
  bx(g,1.4,0.86,0.7,ix,0.43,iz,mt.carc);
  bx(g,1.5,0.05,0.8,ix,0.9,iz,mt.counter);
  bx(g,1.34,0.14,0.02,ix,0.66,iz+0.36,mt.front);
  bx(g,1.34,0.14,0.02,ix,0.48,iz+0.36,mt.front);
 }
 if(S.extras.led){
  var strip=function(len,px,py,pz,ry){var m=bx(g,len,0.02,0.02,0,0,0,mt.led);m.position.set(px,py,pz);if(ry)m.rotation.y=ry;};
  strip(a,a/2,1.38,-0.1,0);
  if(S.shape==="L"||S.shape==="U")strip(b,a-0.6+0.1,1.38,b/2,-Math.PI/2);
 }
}
function openUnit(len,H,D,mt,rails){
 var g=new THREE.Group(),t=0.018;
 bx(g,len,t,D,len/2,H-t/2,0,mt.carc);
 bx(g,len,t,D,len/2,t/2,0,mt.carc);
 bx(g,len,H,0.006,len/2,H/2,-D/2+0.003,mt.dark);
 var nDiv=Math.max(1,Math.round(len/0.9)),secW=len/nDiv;
 for(var s=0;s<=nDiv;s++)bx(g,t,H-2*t,D-0.02,secW*s,H/2,0,mt.carc);
 for(var s=0;s<nDiv;s++){
  var sx=secW*s+secW/2;
  if(s===0){
   var nd=S.steps.drawers;
   for(var dr=0;dr<nd;dr++){bx(g,secW-0.05,0.17,0.015,sx,0.15+dr*0.2,D/2-0.02,mt.front);handlesFor(g,sx-(secW-0.05)/2,secW-0.05,0.15+dr*0.2,D/2-0.005,1,mt);}
   var baseY=0.15+nd*0.2+0.05,ns=S.steps.shelves;
   for(var sh=0;sh<ns;sh++)bx(g,secW-0.02,0.016,D-0.04,sx,baseY+(H-0.1-baseY)*(sh+1)/(ns+1),0,mt.carc);
  }else{
   var ry=rails>1&&s%2===0?[1.7,0.95]:[1.7];
   ry.forEach(function(y){cyl(g,0.012,secW-0.05,sx,y,0,mt.metal,Math.PI/2);
    for(var hgr=0;hgr<3;hgr++)bx(g,0.02,0.24,0.02,sx-secW/4+hgr*secW/4,y-0.14,0,mt.glass);});
   var ns2=S.steps.shelves;
   for(var sh2=0;sh2<Math.min(2,ns2);sh2++)bx(g,secW-0.02,0.016,D-0.04,sx,H-0.35-sh2*0.3,0,mt.carc);
  }
 }
 if(S.extras.led)bx(g,len-0.06,0.015,0.02,len/2,H-0.06,D/2-0.08,mt.led);
 return g;
}
function addDoors(g,len,H,D,mt,kind){
 if(kind!=="glass"&&kind!=="wood")return;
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
function buildDressing(g,mt){
 var H=2.4,D=S.dims.d/100;
 var a=S.dims.a/100,b=(S.dims.b||240)/100,c=(S.dims.c||240)/100,rails=S.steps.rails;
 var uA=openUnit(a,H,D,mt,rails);addDoors(uA,a,H,D,mt,S.doors);uA.position.set(-a/2,0,-D/2);g.add(uA);
 if(S.shape==="L"||S.shape==="U"){
  var uB=openUnit(b,H,D,mt,rails);addDoors(uB,b,H,D,mt,S.doors);uB.rotation.y=-Math.PI/2;uB.position.set(a/2-D/2,0,0.001);g.add(uB);
 }
 if(S.shape==="U"){
  var uC=openUnit(c,H,D,mt,rails);addDoors(uC,c,H,D,mt,S.doors);uC.rotation.y=Math.PI;uC.position.set(a/2-D,0,b+0.001);g.add(uC);
 }
 if(S.checks.island&&Math.min(a,S.shape==="U"?b:(b||999))>=2.4){
  bx(g,1.0,0.85,0.5,0,0.425,Math.max(0.6,b*0.3),mt.carc);
  bx(g,1.05,0.03,0.55,0,0.875,Math.max(0.6,b*0.3),mt.counter);
  for(var dr=0;dr<3;dr++)bx(g,0.94,0.15,0.015,0,0.2+dr*0.22,Math.max(0.6,b*0.3)+0.26,mt.front);
 }
 if(S.checks.mirror)bx(g,0.5,1.6,0.02,-a/2+0.3,1.1,(S.shape==="I"?D/2+0.1:b*0.4),mt.glass);
}
function buildTV(g,mt){
 var W=S.dims.w/100,H=(S.dims.h||260)/100;
 if(S.shape==="wall"&&S.checks.backdrop!==false){
  var slatW=0.09,gap=0.015,n=Math.floor(W/(slatW+gap)),tot=n*(slatW+gap)-gap;
  for(var i=0;i<n;i++)bx(g,slatW,H,0.025,-tot/2+slatW/2+i*(slatW+gap),H/2,-0.03,mt.carc);
 }
 var cw=Math.min(W*0.6,2.2);
 bx(g,cw,0.35,0.32,0,0.42,0.16,mt.carc);
 var nd=S.steps.drawers;
 for(var dr=0;dr<nd;dr++){bx(g,cw/nd-0.01,0.29,0.015,-cw/2+cw/nd*(dr+.5),0.42,0.325,mt.front);}
 if(S.extras.led)bx(g,cw,0.015,0.015,0,0.23,0.16,mt.led);
 if(S.shape==="wall"){
  bx(g,1.25,0.72,0.05,0,1.45,0.06,mt.black);
  if(S.checks.ledtv)bx(g,1.31,0.78,0.01,0,1.45,0.02,mt.led);
  var ns=S.steps.shelves;
  for(var sh=0;sh<ns;sh++){
   bx(g,0.5,0.025,0.22,W/2-0.35,0.8+sh*0.32,0.11,mt.front);
  }
 }
}
function rebuild3D(){
 try{resize();}catch(e){}
 if(model){scene.remove(model);model.traverse(function(o){if(o.geometry)o.geometry.dispose();});}
 model=new THREE.Group();
 var mt=M();
 if(S.product==="wardrobe")buildWardrobe(model,mt);
 else if(S.product==="kitchen")buildKitchen(model,mt);
 else if(S.product==="dressing")buildDressing(model,mt);
 else buildTV(model,mt);
 scene.add(model);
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
 dist=Math.max(2.2, Math.max(dw,dh)*1.45 + dep*0.45);
 fitDist=dist;
 /* guarantee nothing is cropped: pull the camera back until every corner of the
    unit projects inside the canvas with a small margin (L/U kitchens are wide) */
 try{
  var W=(canvas&&canvas.clientWidth)||0, H=(canvas&&canvas.clientHeight)||0;
  if(W>0&&H>0){
   for(var guard=0;guard<14;guard++){
    placeCam();camera.updateMatrixWorld(true);
    if(bboxFits(bb,W,H,8))break;
    dist*=1.07;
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
 var w=canvas.clientWidth,h=canvas.clientHeight;
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
window.addEventListener("resize",resize);
/* orbit */
var pts={};
canvas.addEventListener("pointerdown",function(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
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
canvas.addEventListener("pointerup",function(e){delete pts[e.pointerId];});
canvas.addEventListener("pointercancel",function(e){delete pts[e.pointerId];});
canvas.addEventListener("wheel",function(e){e.preventDefault();dist=Math.max(fitDist*0.55,Math.min(14,dist*(1+e.deltaY*0.001)));},{passive:false});
document.getElementById("angF").onclick=function(){yaw=0;pitch=0.25;};
document.getElementById("angS").onclick=function(){yaw=Math.PI/2;pitch=0.25;};
document.getElementById("angT").onclick=function(){pitch=1.3;};
document.getElementById("spinBtn").onclick=function(){spin=!spin;document.getElementById("spinBtn").textContent=spin?"إيقاف التدوير":"تدوير تلقائي";};
function loop(){
 requestAnimationFrame(loop);
 if(spin)yaw+=0.006;
 placeCam();renderer.render(scene,camera);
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

function rebuildAll(){
 buildProductUI();buildShapeUI();buildDimsUI();buildMatUI();buildStepsUI();buildHandlesUI();
 buildWarn();buildSummary();rebuild3D();
}
resize();rebuildAll();loop();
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
})();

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
