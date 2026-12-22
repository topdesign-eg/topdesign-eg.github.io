(function(){
  var PHONE="201017265996",D=window.TD_DATA,PAGE=12,$=function(i){return document.getElementById(i)};
  function on(id,ev,fn){var e=$(id);if(e)e.addEventListener(ev,fn)}
  function withImg(a){var T=window.TD_IMG||{};return a.slice().sort(function(x,y){var p=T[x.img]?0:1,q=T[y.img]?0:1;return p-q;});}
  var wa=function(t){return "https://wa.me/"+PHONE+"?text="+encodeURIComponent(t)};
  var L=window.TD_LOGO;
  $("logoSm").src=L.sm;$("logoLg").src=L.lg;$("logoFt").src=L.sm;
  var ic=document.createElement("link");ic.rel="icon";ic.href=L.ico;document.head.appendChild(ic);
  document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
  var H=window.TD_HERO;if(H){$("heroImg").src=H.main}
  var ws=$("wsGrid");
  if(window.TD_WS){ws.innerHTML=window.TD_WS.map(function(s,i){return '<figure><img loading="lazy" alt="من ورشة توب ديزاين" src="'+s+'"><figcaption>من داخل الورشة</figcaption></figure>'}).join("")}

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
    var s=document.createElement("script");s.src=p.f;s.onload=function(){p.el.src=(window.TD_IMG||{})[p.i]||""};s.onerror=function(){p.done=0};document.head.appendChild(s);
  }

  // promo slider
  var slides=$("slides"),sd=$("sdots"),nslide=slides.children.length,cur_s=0,paused=false;
  for(var i=0;i<nslide;i++){(function(i){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","شريحة "+(i+1));b.addEventListener("click",function(){go(i)});sd.appendChild(b)})(i)}
  function go(i){cur_s=i;slides.scrollTo({left:-i*slides.clientWidth,behavior:"smooth"});dots();ensureSlide(i);ensureSlide((i+1)%nslide)}
  function dots(){var bs=sd.children;for(var j=0;j<bs.length;j++)bs[j].className=j===cur_s?"on":""}
  slides.addEventListener("scroll",function(){var i=Math.round(-slides.scrollLeft/slides.clientWidth);if(i>=0&&i<nslide&&i!==cur_s){cur_s=i;dots();ensureSlide(i);ensureSlide((i+1)%nslide)}},{passive:true});
  ["pointerdown","touchstart"].forEach(function(e){slides.addEventListener(e,function(){paused=true},{passive:true})});
  ["pointerup","touchend"].forEach(function(e){slides.addEventListener(e,function(){setTimeout(function(){paused=false},6000)},{passive:true})});
  setInterval(function(){if(!paused&&document.visibilityState==="visible")go((cur_s+1)%nslide)},5500);
  window.addEventListener("resize",function(){slides.scrollTo({left:-cur_s*slides.clientWidth})});
  dots();
  ensureSlide(1);ensureSlide(2);

  var govs=["القاهرة","الجيزة","الإسكندرية","الشرقية","الدقهلية","القليوبية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","شمال سيناء","جنوب سيناء","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح"];
  $("gov").innerHTML=govs.map(function(g){return "<option>"+g+"</option>"}).join("");
  $("type").innerHTML=D.cats.map(function(c){return "<option>"+c.name+"</option>"}).join("")+"<option>حاجة تانية</option>";
  var name={};D.cats.forEach(function(c){name[c.key]=c.name});
  var count={},realc=0;D.items.forEach(function(i){count[i.cat]=(count[i.cat]||0)+1;if(i.kind==="real")realc++});
  $("nProd").textContent="+"+D.items.length;$("nReal").textContent="+"+((D.real&&D.real.items.length)||realc);
  $("catRow").innerHTML=D.cats.map(function(c){return '<button class="catc" type="button" data-k="'+c.key+'"><img loading="lazy" alt="'+c.name+'" src="'+window.TD_COVERS[c.key]+'"><span>'+c.name+'</span></button>'}).join("");
  $("footCats").innerHTML=D.cats.map(function(c){return '<a href="#products" data-k="'+c.key+'">'+c.name+'</a>'}).join("");
  var cur="all",kind="all",shown=PAGE,q="",loaded={},loading={};
  function load(key){
    if(loaded[key])return Promise.resolve();
    if(loading[key])return loading[key];
    var files=(D.chunks[key]||[]).slice(0,1);
    var p=Promise.resolve();
    files.forEach(function(f){
      p=p.then(function(){return new Promise(function(res){var s=document.createElement("script");s.src=f;s.onload=res;s.onerror=res;document.head.appendChild(s)})})
         .then(function(){try{if(window.__tdRepaint)window.__tdRepaint();}catch(e){}});
    });
    loading[key]=p.then(function(){loaded[key]=1});
    return loading[key];
  }
  function list(){return D.items.filter(function(i){return (cur==="all"||i.cat===cur)&&(kind==="all"||i.kind===kind)&&(!q||(i.title+" "+name[i.cat]).indexOf(q)>-1)})}
  function filters(){
    $("filters").innerHTML=[{key:"all",name:"الكل"}].concat(D.cats).map(function(c){return '<button type="button" class="'+(c.key===cur?"on":"")+'" data-k="'+c.key+'">'+c.name+"</button>"}).join("");
    var ks=[["all","الكل"],["real","شغل منفذ"],["render","تصميمات توضيحية"]];
    $("kinds").innerHTML=ks.map(function(k){return '<button type="button" class="'+(k[0]==="real"?"kreal ":"")+(k[0]===kind?"on":"")+'" data-kind="'+k[0]+'">'+k[1]+"</button>"}).join("");
  }
  function pad(n){return ("00"+n).slice(-3)}
  function render(){
    var l0=list(),vis0=l0.slice(0,shown);
    var need=[];vis0.forEach(function(i){if(need.indexOf(i.cat)<0)need.push(i.cat)});
    function skel(n){
      var one='<article class="card td-skel"><div class="ph"></div><div class="t"><b style="display:block;height:12px;width:70%;background:#eee7d8;border-radius:6px"></b><span class="c" style="display:block;height:10px;width:45%;background:#f2ecdf;border-radius:6px;margin-top:6px"></span></div></article>';
      var o='';for(var i=0;i<n;i++)o+=one;return o;
    }
    function paint(){
      var T=window.TD_IMG||{},pool=list();
      var ok=pool.filter(function(i){return T[i.img];});
      if(!ok.length){$("grid").innerHTML=skel(Math.min(shown,8));$("empty").hidden=true;var mb0=$("more");if(mb0)mb0.style.display="none";return;}
      var use=ok.slice(0,shown);
      $("grid").innerHTML=use.map(function(i){var src=T[i.img]||"";
        return '<article class="card" data-id="'+i.id+'"><div class="ph"><span class="tag'+(i.kind==="real"?" real":"")+'">'+(i.kind==="real"?"شغل منفذ":"تصميم توضيحي")+'</span><img loading="lazy" decoding="async" alt="'+i.title+'" src="'+src+'"></div><div class="t"><b>'+i.title+'</b><span class="c">'+name[i.cat]+' · كود TD-'+pad(i.id)+'</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تفاصيل عن: "+i.title+" (كود TD-"+pad(i.id)+")")+'">اطلب تفاصيل</a></div></article>'}).join("");
      $("empty").hidden=pool.length>0;
      var mb=$("more");if(mb)mb.style.display=(use.length>=shown&&pool.length>shown)?"":"none";
    }
    window.__tdRepaint=paint;
    paint();
    Promise.all(need.map(load)).then(paint);
    $("more").style.display=l0.length>shown?"":"none";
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
  $("grid").addEventListener("click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=D.items.filter(function(i){return i.id==c.dataset.id})[0];
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt=it.title;$("dt").textContent=it.title;$("dtag").textContent=name[it.cat];
    $("dc").textContent=it.kind==="real"?"شغل منفذ من توب ديزاين.":"بنفصّله على مقاس مكانك بالخامات والألوان اللي تختارها.";
    $("dwa").href=wa("عايز تفاصيل عن: "+it.title+" (كود TD-"+pad(it.id)+")");
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")});
  $("dx").addEventListener("click",function(){dlg.close()});dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
  $("form").addEventListener("submit",function(e){e.preventDefault();var d=new FormData(e.target);
    var m="أهلاً توب ديزاين\nالاسم: "+d.get("name")+"\nالمحافظة: "+d.get("gov")+"\nمحتاج: "+d.get("type")+"\nالوضع: "+d.get("stage")+"\nملاحظات: "+(d.get("note")||"-");window.open(wa(m),"_blank")});
  // social media designs (تصاميم السوشيال): always designs, never شغل منفذ
  var SOC=D.social||{items:[],chunks:[]},sshown=PAGE,socP=null;
  if(!SOC.items.length){var ssec=$("social");if(ssec)ssec.style.display="none"}
  function loadSocial(){
    if(socP)return socP;
    socP=Promise.all((SOC.chunks||[]).slice(0,3).map(function(f){return new Promise(function(res){var s=document.createElement("script");s.src=f;s.onload=res;s.onerror=res;document.head.appendChild(s)})}));
    return socP;
  }
  function renderSocial(){
    if(!SOC.items.length)return;
    loadSocial().then(function(){
      var vis=SOC.items.slice(0,sshown);
      var sg=$("socialGrid");if(!sg)return;
      sg.innerHTML=vis.map(function(it,i){var src=(window.TD_IMG||{})[it.img]||"";
        return '<article class="card" data-sid="'+i+'"><div class="ph"><span class="tag gold">تصميم إعلان</span><img loading="lazy" alt="'+it.title+'" src="'+src+'"></div><div class="t"><b>'+it.title+'</b><span class="c">تصاميم السوشيال</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تصميم إعلان زي ده: "+it.title)+'">اطلب تصميم زيه</a></div></article>'}).join("");
      var sm=$("smore");if(sm)sm.hidden=SOC.items.length<=sshown;
    });
  }
  on("smore","click",function(){sshown+=PAGE;renderSocial()});
  on("socialGrid","click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=SOC.items[+c.dataset.sid];
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt=it.title;$("dt").textContent=it.title;$("dtag").textContent="تصاميم السوشيال";
    $("dc").textContent="تصميم إعلان من تصاميم توب ديزاين اليومية.";
    $("dwa").href=wa("عايز تصميم إعلان زي ده: "+it.title);
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")});
  // real executed work photos (شغل منفذ)
  var RW=D.real||{items:[],chunks:[]},rshown=PAGE,realP=null;
  if(!RW.items.length){var rsec=$("realwork");if(rsec)rsec.style.display="none"}
  function loadReal(){
    if(realP)return realP;
    realP=Promise.all((RW.chunks||[]).slice(0,2).map(function(f){return new Promise(function(res){var s=document.createElement("script");s.src=f;s.onload=res;s.onerror=res;document.head.appendChild(s)})})).then(function(){try{if(window.__tdRepaint)window.__tdRepaint();}catch(e){}});
    return realP;
  }
  function renderReal(){
    if(!RW.items.length)return;
    loadReal().then(function(){
      var pool=RW.items.filter(function(i){return (window.TD_IMG||{})[i.img];});
      var vis=pool.slice(0,rshown);
      var rg=$("realGrid");if(!rg)return;
      rg.innerHTML=vis.map(function(it,i){var src=(window.TD_IMG||{})[it.img]||"";
        return '<article class="card" data-rid="'+i+'"><div class="ph"><span class="tag real">شغل منفذ</span><img loading="lazy" alt="شغل منفذ من توب ديزاين" src="'+src+'"></div><div class="t"><b>شغل منفذ</b><span class="c">من ورشة توب ديزاين</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز أطلب شغل زي ده")+'">اطلب زيه</a></div></article>'}).join("");
      var rm=$("rmore");if(rm)rm.hidden=pool.length<=rshown;
    });
  }
  on("rmore","click",function(){rshown+=PAGE;renderReal()});
  on("realGrid","click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=RW.items[+c.dataset.rid];
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt="شغل منفذ من توب ديزاين";$("dt").textContent="شغل منفذ";$("dtag").textContent="شغل منفذ";
    $("dc").textContent="صورة حقيقية من شغل نفذناه في ورشة توب ديزاين.";
    $("dwa").href=wa("عايز أطلب شغل زي اللي في الصورة");
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")});
  // before/after execution series (من الاسكتش للتنفيذ)
  var BA=D.series||{items:[],chunks:[]},baP=null;
  if(!BA.items.length){var bsec=$("beforeafter");if(bsec)bsec.style.display="none"}
  function loadBA(){
    if(baP)return baP;
    baP=Promise.all((BA.chunks||[]).slice(0,3).map(function(f){return new Promise(function(res){var s=document.createElement("script");s.src=f;s.onload=res;s.onerror=res;document.head.appendChild(s)})}));
    return baP;
  }
  function renderBA(){
    if(!BA.items.length)return;
    loadBA().then(function(){
      var bg=$("baGrid");if(!bg)return;
      bg.innerHTML=BA.items.map(function(sr,si){
        return '<div class="ba-card"><h3>'+sr.title+'</h3><div class="ba-steps">'+sr.steps.map(function(st,ti){var src=(window.TD_IMG||{})[st.img]||"";
          return '<figure class="ba-step" data-si="'+si+'" data-ti="'+ti+'"><img loading="lazy" alt="'+sr.title+' - '+st.label+'" src="'+src+'"><figcaption><i>'+(ti+1)+'</i>'+st.label+'</figcaption></figure>'}).join("")+'</div></div>'}).join("");
    });
  }
  on("baGrid","click",function(e){var c=e.target.closest(".ba-step");if(!c)return;var sr=BA.items[+c.dataset.si],st=sr.steps[+c.dataset.ti];
    $("dimg").src=(window.TD_IMG||{})[st.img];$("dimg").alt=sr.title+" - "+st.label;$("dt").textContent=sr.title;$("dtag").textContent=st.label;
    $("dc").textContent="مرحلة من مراحل تنفيذ شغل حقيقي في ورشة توب ديزاين، من الاسكتش لحد التسليم.";
    $("dwa").href=wa("عايز أطلب شغل زي: "+sr.title);
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")});
  // sketches section (اسكتشات)
  var SK=D.sketches||{items:[],chunks:[]},skP=null;
  if(!SK.items.length){var ksec=$("sketches");if(ksec)ksec.style.display="none"}
  function loadSK(){
    if(skP)return skP;
    skP=Promise.all((SK.chunks||[]).slice(0,3).map(function(f){return new Promise(function(res){var s=document.createElement("script");s.src=f;s.onload=res;s.onerror=res;document.head.appendChild(s)})}));
    return skP;
  }
  function renderSK(){
    if(!SK.items.length)return;
    loadSK().then(function(){
      var kg=$("skGrid");if(!kg)return;
      kg.innerHTML=SK.items.map(function(it,i){var src=(window.TD_IMG||{})[it.img]||"";
        return '<article class="card" data-kid="'+i+'"><div class="ph"><span class="tag'+(it.design?"":" real")+'">'+(it.design?"تصميم توضيحي":"اسكتش")+'</span><img loading="lazy" alt="اسكتش من توب ديزاين" src="'+src+'"></div><div class="t"><b>'+(it.design?"تصميم توضيحي":"اسكتش")+'</b><span class="c">من تخطيطات توب ديزاين</span><a class="wbtn" target="_blank" rel="noopener" href="'+wa("عايز تنفيذ تصميم زي ده")+'">اطلب تنفيذه</a></div></article>'}).join("");
    });
  }
  on("skGrid","click",function(e){if(e.target.closest("a"))return;var c=e.target.closest(".card");if(!c)return;var it=SK.items[+c.dataset.kid];
    $("dimg").src=(window.TD_IMG||{})[it.img];$("dimg").alt="اسكتش من توب ديزاين";$("dt").textContent=it.design?"تصميم توضيحي":"اسكتش";$("dtag").textContent="اسكتشات";
    $("dc").textContent=it.design?"تصميم توضيحي من توب ديزاين، مش شغل منفذ.":"اسكتش تخطيطي بيبدأ منه الشغل قبل التصنيع في ورشتنا.";
    $("dwa").href=wa("عايز تنفيذ تصميم زي اللي في الصورة");
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")});
  renderReal();
  renderSocial();
  renderBA();
  renderSK();
  render();
})();
