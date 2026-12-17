(function(){
  var PHONE="201017265996",D=window.TD_DATA,PAGE=12,$=function(i){return document.getElementById(i)};
  var STATIC_N=6,STATIC_HTML=($("grid")&&$("grid").innerHTML)||"";
  var wa=function(t){return "https://wa.me/"+PHONE+"?text="+encodeURIComponent(t)};
  var L=window.TD_LOGO;
  $("logoSm").src=L.sm;$("logoLg").src=L.lg;$("logoFt").src=L.sm;
  var ic=document.createElement("link");ic.rel="icon";ic.href=L.ico;document.head.appendChild(ic);
  document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
  var H=window.TD_HERO;if(H){$("heroImg").src=H.main}

  // load only the chunk files that hold the images we actually show
  var loadedFiles={};
  function loadFiles(files){
    var need=[];
    files.forEach(function(f){if(f&&!loadedFiles[f]){loadedFiles[f]=1;need.push(f)}});
    if(!need.length)return Promise.resolve();
    return Promise.all(need.map(function(f){return new Promise(function(res){var s=document.createElement("script");s.src=f;s.onload=res;s.onerror=res;document.head.appendChild(s)})}));
  }
  // start loading a section's images only when the visitor gets near it
  function lazy(id,fn){
    var el=$(id);if(!el){fn();return}
    if(!("IntersectionObserver" in window)){fn();return}
    var fired=false;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!fired){fired=true;io.disconnect();fn()}})},{rootMargin:"900px 0px"});
    io.observe(el);
  }
  // workshop photos (من ورشتنا): heavy chunk, loads on approach
  var wsDone=false;
  function renderWs(){
    if(wsDone||!window.TD_WS)return;wsDone=true;
    $("wsGrid").innerHTML=window.TD_WS.map(function(s,i){return '<figure><img loading="lazy" decoding="async" width="600" height="585" alt="من ورشة توب ديزاين" src="'+s+'"><figcaption>من داخل الورشة</figcaption></figure>'}).join("");
  }

  // gallery slides: a random mix of all site images on every visit (real work + designs + ads)
  var POOL=D.pool||[];
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  var GS=shuf(shuf(POOL.filter(function(p){return p.k==="real"})).slice(0,7).concat(
        shuf(POOL.filter(function(p){return p.k==="render"})).slice(0,4),
        shuf(POOL.filter(function(p){return p.k==="social"})).slice(0,1)));
  var slidesEl=$("slides");
  GS.forEach(function(p){
    var d=document.createElement("div");d.className="slide gslide";
    var tag=p.k==="real"?"شغل منفذ":p.k==="social"?"تصميم إعلان":"تصميم توضيحي";
    var cls=p.k==="real"?"real":p.k==="social"?"gold":"";
    d.innerHTML='<img class="gimg" alt="'+p.t+'"><div class="gmeta"><span class="tag '+cls+'">'+tag+'</span><b>'+p.t+(p.c?' · '+p.c:'')+'</b><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تفاصيل عن: "+p.t)+'">اطلب تفاصيل</a></div>';
    slidesEl.appendChild(d);
    p.el=d.querySelector(".gimg");
  });
  function ensureSlide(i){
    var p=GS[i-1];
    if(!p||p.done)return;p.done=1;
    loadFiles([p.f]).then(function(){p.el.src=(window.TD_IMG||{})[p.i]||""}).catch(function(){p.done=0});
  }

  // promo slider
  var slides=$("slides"),sd=$("sdots"),nslide=slides.children.length,cur_s=0,paused=false;
  for(var i=0;i<nslide;i++){(function(i){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","شريحة "+(i+1));b.addEventListener("click",function(){go(i)});sd.appendChild(b)})(i)}
  function go(i){cur_s=i;slides.scrollTo({left:-i*slides.clientWidth,behavior:"smooth"});dots();ensureSlide(i);ensureSlide((i+1)%nslide)}
  function dots(){var bs=sd.children;for(var j=0;j<bs.length;j++)bs[j].className=j===cur_s?"on":""}
  slides.addEventListener("scroll",function(){var i=Math.round(-slides.scrollLeft/slides.clientWidth);if(i>=0&&i<nslide&&i!==cur_s){cur_s=i;dots();ensureSlide(i);ensureSlide((i+1)%nslide)}},{passive:true});
  ["pointerdown","touchstart"].forEach(function(e){slides.addEventListener(e,function(){paused=true},{passive:true})});
  ["pointerup","touchend"].forEach(function(e){slides.addEventListener(e,function(){setTimeout(function(){paused=false},6000)},{passive:true})});
  var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!RM)setInterval(function(){if(!paused&&document.visibilityState==="visible")go((cur_s+1)%nslide)},5500);
  window.addEventListener("resize",function(){slides.scrollTo({left:-cur_s*slides.clientWidth})});
  dots();
  ensureSlide(1);ensureSlide(2);

  var govs=["القاهرة","الجيزة","الإسكندرية","الشرقية","الدقهلية","القليوبية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","شمال سيناء","جنوب سيناء","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح"];
  $("gov").innerHTML=govs.map(function(g){return "<option>"+g+"</option>"}).join("");
  $("type").innerHTML=D.cats.map(function(c){return "<option>"+c.name+"</option>"}).join("")+"<option>حاجة تانية</option>";
  var name={};D.cats.forEach(function(c){name[c.key]=c.name});
  $("nProd").textContent="+"+D.items.length;$("nReal").textContent="+"+((D.real&&D.real.items.length)||0);
  var catCount={};D.items.forEach(function(i){catCount[i.cat]=(catCount[i.cat]||0)+1});
  $("catRow").innerHTML=D.cats.map(function(c){return '<button class="catc" type="button" data-k="'+c.key+'"><img loading="lazy" decoding="async" width="600" height="585" alt="'+c.name+'" src="'+window.TD_COVERS[c.key]+'"><span>'+c.name+'<em class="cc">'+(catCount[c.key]||0)+' موديل</em></span></button>'}).join("");
  $("footCats").innerHTML=D.cats.map(function(c){return '<a href="#products" data-k="'+c.key+'">'+c.name+'</a>'}).join("");
  var cur="all",kind="all",shown=PAGE,q="";
  function list(){return D.items.filter(function(i){return (cur==="all"||i.cat===cur)&&(kind==="all"||i.kind===kind)&&(!q||(i.title+" "+name[i.cat]).indexOf(q)>-1)})}
  function filters(){
    $("filters").innerHTML=[{key:"all",name:"الكل"}].concat(D.cats).map(function(c){return '<button type="button" class="'+(c.key===cur?"on":"")+'" data-k="'+c.key+'">'+c.name+"</button>"}).join("");
    var ks=[["all","الكل"],["real","شغل منفذ"],["render","تصميمات توضيحية"]];
    $("kinds").innerHTML=ks.map(function(k){return '<button type="button" class="'+(k[0]==="real"?"kreal ":"")+(k[0]===kind?"on":"")+'" data-kind="'+k[0]+'">'+k[1]+"</button>"}).join("");
  }
  function pad(n){return ("00"+n).slice(-3)}
  function render(){
    var l=list(),vis=l.slice(0,shown);
    var isDef=(cur==="all"&&kind==="all"&&!q);
    var skip=isDef?Math.min(STATIC_N,vis.length):0;
    var rest=vis.slice(skip);
    loadFiles(rest.map(function(i){return i.f})).then(function(){
      $("grid").innerHTML=(isDef?STATIC_HTML:"")+rest.map(function(i){var src=(window.TD_IMG||{})[i.img]||"";
        return '<article class="card" data-id="'+i.id+'"><div class="ph"><span class="tag'+(i.kind==="real"?" real":"")+'">'+(i.kind==="real"?"شغل منفذ":"تصميم توضيحي")+'</span><img loading="lazy" decoding="async" width="600" height="585" alt="'+i.title+'" src="'+src+'"></div><div class="t"><b>'+i.title+'</b><span class="c">'+name[i.cat]+' · كود TD-'+pad(i.id)+'</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تفاصيل عن: "+i.title+" (كود TD-"+pad(i.id)+")")+'">اطلب تفاصيل</a></div></article>'}).join("");
      $("empty").hidden=l.length>0;
    });
    $("more").style.display=l.length>shown?"":"none";
    $("pTitle").textContent=cur==="all"?"التصميمات":name[cur];
    filters();
  }
  function pick(k){cur=k;shown=PAGE;render()}
  $("catRow").addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(b){pick(b.dataset.k);$("products").scrollIntoView()}});
  $("footCats").addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(b)pick(b.dataset.k)});
  $("filters").addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(b)pick(b.dataset.k)});
  $("kinds").addEventListener("click",function(e){var b=e.target.closest("[data-kind]");if(b){kind=b.dataset.kind;shown=PAGE;render()}});
  $("more").addEventListener("click",function(){shown+=PAGE;render()});
  $("q").addEventListener("input",function(e){q=e.target.value.trim();shown=PAGE;if(q)$("products").scrollIntoView();render()});
  var dlg=$("dlg");
  var SITE="https://topdesign-eg.github.io/";
  function setShare(u,t){var full=SITE+u;
    $("shwa").href="https://wa.me/?text="+encodeURIComponent("شوف ده من توب ديزاين: "+t+"\n"+full);
    $("shfb").href="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(full)}
  function showDlg(){if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")}
  var navList=[],navIdx=-1,applyNav=null;
  function setNav(list,it,fn){navList=list;navIdx=list.indexOf(it);applyNav=fn}
  function navTo(ix){
    if(!navList.length||!applyNav)return;
    navIdx=((ix%navList.length)+navList.length)%navList.length;
    var it=navList[navIdx];
    loadFiles([it.f]).then(function(){applyNav(it)});
  }
  function navStepUI(d){if(navIdx<0)return;navTo(navIdx+d)}
  function openDesign(it){
    setNav(D.items,it,openDesign);
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt=it.title;$("dt").textContent=it.title;$("dtag").textContent=name[it.cat];
    $("dc").textContent=it.kind==="real"?"شغل منفذ من توب ديزاين.":"بنفصّله على مقاس مكانك بالخامات والألوان اللي تختارها.";
    $("dwa").href=wa("عايز تفاصيل عن: "+it.title+" (كود TD-"+pad(it.id)+")");
    setShare("?p="+it.id,it.title);showDlg()}
  $("grid").addEventListener("click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=D.items.filter(function(i){return i.id==c.dataset.id})[0];if(it)loadFiles([it.f]).then(function(){openDesign(it)})});
  $("dx").addEventListener("click",function(){dlg.close()});dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
  $("dprev").addEventListener("click",function(e){e.stopPropagation();navStepUI(-1)});
  $("dnext").addEventListener("click",function(e){e.stopPropagation();navStepUI(1)});
  document.addEventListener("keydown",function(e){if(!dlg.open||$("iv").open)return;if(e.key==="ArrowLeft")navStepUI(1);if(e.key==="ArrowRight")navStepUI(-1)});
  var tsx=0,tsy=0,swiped=false;
  $("dimg").addEventListener("touchstart",function(e){tsx=e.touches[0].clientX;tsy=e.touches[0].clientY},{passive:true});
  $("dimg").addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tsx,dy=e.changedTouches[0].clientY-tsy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=true;navStepUI(dx<0?1:-1)}},{passive:true});
  var iv=$("iv");
  $("dimg").addEventListener("click",function(){if(swiped){swiped=false;return}$("ivimg").src=$("dimg").src;$("ivimg").alt=$("dimg").alt;if(iv.showModal)iv.showModal();else iv.setAttribute("open","")});
  iv.addEventListener("click",function(){iv.close()});
    var LEAD_URL="https://script.google.com/macros/s/AKfycbyvniZOwuGShdRRHRpqGfKrs_aCgHRbEQ5oJp1RlEMzGlAf2V4R1uBdRyWlhfe6KHZm/exec";
  function egPhone(v){v=String(v||"").replace(/[^0-9+]/g,"");if(v.indexOf("+20")===0)v="0"+v.slice(3);else if(v.indexOf("0020")===0)v="0"+v.slice(4);else if(v.indexOf("20")===0&&v.length===12)v="0"+v.slice(2);return /^01[0125][0-9]{8}$/.test(v)?v:""}
  $("form").addEventListener("submit",function(e){e.preventDefault();var f=e.target,d=new FormData(f);
    var err=$("phoneErr"),pin=$("phone"),ph=egPhone(d.get("phone"));
    if(!ph){if(err)err.style.display="block";if(pin){pin.setAttribute("aria-invalid","true");pin.focus()}return}
    if(err)err.style.display="none";if(pin)pin.removeAttribute("aria-invalid");
    var m="أهلاً توب ديزاين\nالاسم: "+d.get("name")+"\nرقم الموبايل: "+ph+"\nالمحافظة: "+d.get("gov")+"\nمحتاج: "+d.get("type")+"\nالوضع: "+d.get("stage")+"\nملاحظات: "+(d.get("note")||"-");
    var url=wa(m),done=false;
    function go(){if(done)return;done=true;location.href=url}
    try{
      fetch(LEAD_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({name:d.get("name")||"",phone:"'"+ph,service:d.get("type")||"",size:d.get("stage")||"",note:d.get("note")||"",page:location.pathname+location.hash,referrer:document.referrer||"direct"}),keepalive:true}).then(go,go);
      setTimeout(go,1800);
    }catch(_){go()}
  });
// social media designs (تصاميم السوشيال): always designs, never شغل منفذ
  var SOC=D.social||{items:[],chunks:[]},sshown=PAGE;
  if(!SOC.items.length){var ssec=$("social");if(ssec)ssec.style.display="none"}
  var SOCV=SOC.items.slice().reverse();
  function renderSocial(){
    if(!SOC.items.length||!$("socialGrid"))return;
    var vis=SOCV.slice(0,sshown);
    loadFiles(vis.map(function(it){return it.f})).then(function(){
      if(!$("socialGrid"))return;
      $("socialGrid").innerHTML=vis.map(function(it,i){var src=(window.TD_IMG||{})[it.img]||"";
        return '<article class="card" data-sid="'+i+'"><div class="ph"><span class="tag gold">تصميم إعلان</span><img loading="lazy" decoding="async" width="600" height="585" alt="'+it.title+'" src="'+src+'"></div><div class="t"><b>'+it.title+'</b><span class="c">تصاميم السوشيال</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تصميم إعلان زي ده: "+it.title)+'">اطلب تصميم زيه</a></div></article>'}).join("");
      var _sm=$("smore");if(_sm)_sm.hidden=SOC.items.length<=sshown;
    });
  }
  var _sm2=$("smore");if(_sm2)_sm2.addEventListener("click",function(){sshown+=PAGE;renderSocial()});
  function openSocial(it){
    setNav(SOCV,it,openSocial);
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt=it.title;$("dt").textContent=it.title;$("dtag").textContent="تصاميم السوشيال";
    $("dc").textContent="تصميم إعلان من تصاميم توب ديزاين اليومية.";
    $("dwa").href=wa("عايز تصميم إعلان زي ده: "+it.title);
    setShare("?s="+it.img,it.title);showDlg()}
  var _sg=$("socialGrid");if(_sg)_sg.addEventListener("click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=SOCV[+c.dataset.sid];if(it)openSocial(it)});
  // real executed work photos (شغل منفذ)
  var RW=D.real||{items:[],chunks:[]},rshown=PAGE,rcat="all";
  if(!RW.items.length){var rsec=$("realwork");if(rsec)rsec.style.display="none"}
  var rcounts={};RW.items.forEach(function(it){if(it.cat)rcounts[it.cat]=(rcounts[it.cat]||0)+1});
  var rseq={};RW.items.forEach(function(it,ix){var k=it.cat||"";rseq[k]=(rseq[k]||0)+1;it._ix=ix;it._name=it.title||((it.cat||"شغل منفذ")+" "+rseq[k]);it._code="RW-"+it.img.replace(/^real-/,"")});
  var rcats=Object.keys(rcounts).sort(function(a,b){return rcounts[b]-rcounts[a]});
  function rlist(){return rcat==="all"?RW.items:RW.items.filter(function(it){return it.cat===rcat})}
  function renderRChips(){
    var el=$("rchips");if(!el)return;
    el.innerHTML=[["all","الكل ("+RW.items.length+")"]].concat(rcats.map(function(c){return [c,c+" ("+rcounts[c]+")"]})).map(function(x){return '<button type="button" class="'+(x[0]===rcat?"on":"")+'" data-rc="'+x[0]+'">'+x[1]+"</button>"}).join("");
  }
  if($("rchips"))$("rchips").addEventListener("click",function(e){var b=e.target.closest("[data-rc]");if(b){rcat=b.dataset.rc;rshown=PAGE;renderRChips();renderReal()}});
  var rsub=$("realSub");
  if(rsub&&RW.items.length)rsub.textContent="صور حقيقية من مشاريع نفذناها في ورشة توب ديزاين ("+RW.items.length+" صورة)";
  function renderReal(){
    if(!RW.items.length)return;
    var l=rlist(),vis=l.slice(0,rshown);
    loadFiles(vis.map(function(it){return it.f})).then(function(){
      $("realGrid").innerHTML=vis.map(function(it,i){var src=(window.TD_IMG||{})[it.img]||"";
        var lab="من ورشة توب ديزاين · كود "+it._code;
        var alt=it._name+" — شغل منفذ من توب ديزاين";
        return '<article class="card" data-rid="'+it._ix+'"><div class="ph"><span class="tag real">شغل منفذ</span><img loading="lazy" decoding="async" width="600" height="585" alt="'+alt+'" src="'+src+'"></div><div class="t"><b>'+it._name+'</b><span class="c">'+lab+'</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تفاصيل عن: "+it._name+" (كود "+it._code+")")+'">اطلب زيه</a></div></article>'}).join("");
      $("rmore").hidden=l.length<=rshown;
    });
  }
  $("rmore").addEventListener("click",function(){rshown+=PAGE;renderReal()});
  function openReal(it){
    setNav(RW.items,it,openReal);
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt=it._name+" — شغل منفذ من توب ديزاين";$("dt").textContent=it._name;$("dtag").textContent=(it.cat||"شغل منفذ")+" · كود "+it._code;
    $("dc").textContent="صورة حقيقية من شغل نفذناه في ورشة توب ديزاين.";
    $("dwa").href=wa("عايز تفاصيل عن: "+it._name+" (كود "+it._code+")");
    setShare("?r="+it.img,it._name+" — شغل منفذ من توب ديزاين");showDlg()}
  $("realGrid").addEventListener("click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=RW.items[+c.dataset.rid];if(it)openReal(it)});
  // before/after execution series (من الاسكتش للتنفيذ)
  var BA=D.series||{items:[],chunks:[]};
  if(!BA.items.length){var bsec=$("beforeafter");if(bsec)bsec.style.display="none"}
  function renderBACompare(){
    var wrap=$("baCompareWrap");if(!wrap||!BA.items.length)return;
    var sr=BA.items[0];if(sr.steps.length<2)return;
    var first=sr.steps[0],last=sr.steps[sr.steps.length-1];
    wrap.innerHTML='<div class="ba-compare" role="group" aria-label="قارن الاسكتش بالتنفيذ">'
      +'<img alt="'+sr.title+' - '+first.label+'" src="'+(window.TD_IMG||{})[first.img]+'">'
      +'<img class="bc-after" alt="'+sr.title+' - '+last.label+'" src="'+(window.TD_IMG||{})[last.img]+'">'
      +'<div class="bc-line"></div><div class="bc-handle">⇄</div>'
      +'<span class="bc-label l">'+first.label+'</span><span class="bc-label r">'+last.label+'</span>'
      +'<input type="range" min="0" max="100" value="50" aria-label="اسحب للمقارنة بين الاسكتش والتنفيذ"></div>';
    var cmp=wrap.querySelector(".ba-compare"),after=wrap.querySelector(".bc-after"),
        line=wrap.querySelector(".bc-line"),handle=wrap.querySelector(".bc-handle");
    wrap.querySelector("input").addEventListener("input",function(e){
      var v=+e.target.value;
      after.style.clipPath="inset(0 0 0 "+v+"%)";
      line.style.left=v+"%";handle.style.left=v+"%";
    });
  }
  function renderBA(){
    if(!BA.items.length)return;
    var files=[];
    BA.items.forEach(function(sr){sr.steps.forEach(function(st){files.push(st.f)})});
    loadFiles(files).then(function(){
      $("baGrid").innerHTML=BA.items.map(function(sr,si){
        return '<div class="ba-card"><h3>'+sr.title+'</h3><div class="ba-steps">'+sr.steps.map(function(st,ti){var src=(window.TD_IMG||{})[st.img]||"";
          return '<figure class="ba-step" data-si="'+si+'" data-ti="'+ti+'"><img loading="lazy" decoding="async" width="600" height="585" alt="'+sr.title+' - '+st.label+'" src="'+src+'"><figcaption><i>'+(ti+1)+'</i>'+st.label+'</figcaption></figure>'}).join("")+'</div></div>'}).join("");
      renderBACompare();
    });
  }
  function openBA(sr,st){
    var flat=BA._flat;
    if(!flat){flat=BA._flat=[];BA.items.forEach(function(s){s.steps.forEach(function(x){flat.push({sr:s,st:x,f:x.f})})})}
    var pr=null;for(var fi=0;fi<flat.length;fi++){if(flat[fi].sr===sr&&flat[fi].st===st){pr=flat[fi];break}}
    if(pr)setNav(flat,pr,function(p){openBA(p.sr,p.st)});
    $("dimg").src=(window.TD_IMG||{})[st.img];$("dimg").alt=sr.title+" - "+st.label;$("dt").textContent=sr.title;$("dtag").textContent=st.label;
    $("dc").textContent="مرحلة من مراحل تنفيذ شغل حقيقي في ورشة توب ديزاين، من الاسكتش لحد التسليم.";
    $("dwa").href=wa("عايز أطلب شغل زي: "+sr.title);
    setShare("#beforeafter",sr.title);showDlg()}
  $("baGrid").addEventListener("click",function(e){var c=e.target.closest(".ba-step");if(!c)return;var sr=BA.items[+c.dataset.si],st=sr.steps[+c.dataset.ti];if(sr&&st)openBA(sr,st)});
  // sketches section (اسكتشات)
  var SK=D.sketches||{items:[],chunks:[]};
  if(!SK.items.length){var ksec=$("sketches");if(ksec)ksec.style.display="none"}
  function renderSK(){
    if(!SK.items.length)return;
    loadFiles(SK.items.map(function(it){return it.f})).then(function(){
      $("skGrid").innerHTML=SK.items.map(function(it,i){var src=(window.TD_IMG||{})[it.img]||"";
        var tag=it.aisk?"تصميم اسكتش":it.design?"تصميم توضيحي":"اسكتش";
        var ttl=it.title||tag;
        var sub=it.aisk?"تصميم بالكمبيوتر · المقاسات استرشادية مش تنفيذية":"من تخطيطات توب ديزاين";
        return '<article class="card" data-kid="'+i+'"><div class="ph"><span class="tag'+(it.design?"":" real")+'">'+tag+'</span><img loading="lazy" decoding="async" width="600" height="585" alt="'+ttl+' - تصميم اسكتش من توب ديزاين" src="'+src+'"></div><div class="t"><b>'+ttl+'</b><span class="c">'+sub+'</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تنفيذ تصميم زي: "+ttl)+'">اطلب تنفيذه</a></div></article>'}).join("");
    });
  }
  function openSketch(it){
    setNav(SK.items,it,openSketch);
    var ttl=it.title||(it.aisk?"تصميم اسكتش":it.design?"تصميم توضيحي":"اسكتش");
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt=ttl;$("dt").textContent=ttl;$("dtag").textContent="اسكتشات";
    $("dc").textContent=it.aisk?"تصميم اسكتش توضيحي من توب ديزاين، مش شغل منفذ. المقاسات اللي عليه استرشادية، والتنفيذ بيبقى على مقاس مكانك بالظبط.":it.design?"تصميم توضيحي من توب ديزاين، مش شغل منفذ.":"اسكتش تخطيطي بيبدأ منه الشغل قبل التصنيع في ورشتنا.";
    $("dwa").href=wa("عايز تنفيذ تصميم زي: "+ttl);
    setShare("?k="+it.img,ttl);showDlg()}
  $("skGrid").addEventListener("click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=SK.items[+c.dataset.kid];if(it)openSketch(it)});
  var toTop=$("toTop");
  if(toTop){
    window.addEventListener("scroll",function(){toTop.className=window.scrollY>1400?"show":""},{passive:true});
    toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
  }
  // deep links from share buttons: ?p=design id, ?r=real img, ?s=social img, ?k=sketch img
  (function(){
    var prm;try{prm=new URLSearchParams(location.search)}catch(e){return}
    function go(sec){var el=$(sec);if(el)el.scrollIntoView()}
    var p=prm.get("p");if(p){var it=D.items.filter(function(i){return i.id==+p})[0];if(it)loadFiles([it.f]).then(function(){go("products");openDesign(it)});return}
    var r=prm.get("r");if(r){var ri=RW.items.filter(function(i){return i.img===r})[0];if(ri)loadFiles([ri.f]).then(function(){go("realwork");openReal(ri)});return}
    var so=prm.get("s");if(so){var si=SOC.items.filter(function(i){return i.img===so})[0];if(si)loadFiles([si.f]).then(function(){go("social");openSocial(si)});return}
    var k=prm.get("k");if(k){var ki=SK.items.filter(function(i){return i.img===k})[0];if(ki)loadFiles([ki.f]).then(function(){go("sketches");openSketch(ki)})}
  })();
  function lazyNear(id,fn,margin){
    var el=$(id);if(!el){fn();return}
    if(!("IntersectionObserver" in window)){fn();return}
    var fired=false;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!fired){fired=true;io.disconnect();fn()}})},{rootMargin:(margin||"200px")+" 0px"});
    io.observe(el);
  }
  lazyNear("products",render,"200px");
  renderRChips();
  lazy("social",renderSocial);
  lazy("realwork",renderReal);
  lazy("beforeafter",renderBA);
  lazy("sketches",renderSK);
  lazy("workshop",function(){loadFiles(["workshop.js"]).then(renderWs)});
})();
