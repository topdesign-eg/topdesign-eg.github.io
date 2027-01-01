/* الشريط السفلي (موبايل فقط) — ٣ أيقونات: الأقسام / الرئيسية / كتالوج
   ملف واحد بيملك الشكل والماركب والحالة النشطة، وبيشتغل على أي صفحة حتى لو مش محمّلة style.css */
(function(){
  if(window.__tdBnav)return;window.__tdBnav=1;

  var CSS='.bnav{display:none}'+
  '@media(max-width:760px){'+
   'html body{padding-bottom:calc(120px + env(safe-area-inset-bottom,0px))!important}'+
   'html body .bnav{display:grid!important;grid-template-columns:repeat(3,1fr)!important;position:fixed!important;bottom:12px!important;left:34px!important;right:34px!important;top:auto!important;z-index:2147482500!important;height:auto!important;box-sizing:border-box!important;align-items:center!important;background:linear-gradient(180deg,#fdf9ef,#f8efdb)!important;border:1px solid #e6c88f!important;border-radius:14px!important;padding:2px 6px calc(3px + env(safe-area-inset-bottom))!important;box-shadow:0 10px 24px rgba(122,90,16,.15)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}'+
   'html body .bnav{transition:transform .22s ease,opacity .22s ease}'+
   'html body .bnav.tdhid{transform:translateY(calc(100% + 26px))!important;opacity:0!important;pointer-events:none!important}'+
   'html body #lb2{padding-bottom:76px!important}'+
   'html body .tds{padding-bottom:64px!important}'+
   'html body .tdd{padding-bottom:64px!important}'+
   'html body .bnav a{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:0!important;padding:0!important;margin:0!important;text-decoration:none!important;font-family:inherit!important;font-size:9px!important;font-weight:800!important;line-height:1.05!important;background:none!important;border:0!important;white-space:nowrap!important;position:static!important;flex:0 0 auto!important;width:auto!important}'+
   'html body .bnav a .ic{display:flex!important;align-items:center!important;justify-content:center!important;width:27px!important;height:27px!important;border-radius:50%!important;line-height:0!important}'+
   'html body .bnav a .lb{display:inline-block!important;line-height:1.1!important}'+
   'html body .bnav a svg{width:20px!important;height:20px!important;display:block!important;fill:none!important;stroke:currentColor!important;stroke-linecap:round!important;stroke-linejoin:round!important;filter:none!important;margin:0!important}'+
  '}'+
  '@media(min-width:761px){html body .bnav{display:none!important}html body{padding-bottom:0}}';

  function css(){
    if(document.getElementById('td-bnav-css'))return;
    var s=document.createElement('style');s.id='td-bnav-css';s.textContent=CSS;
    (document.head||document.documentElement).appendChild(s);
  }

  var I={
    g:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.4" y="3.4" width="7.2" height="7.2" rx="1.9"/><rect x="13.4" y="3.4" width="7.2" height="7.2" rx="1.9"/><rect x="3.4" y="13.4" width="7.2" height="7.2" rx="1.9"/><rect x="13.4" y="13.4" width="7.2" height="7.2" rx="1.9"/></svg>',
    h:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 10.6 12 3.6l8.4 7"/><path d="M5.6 9.8V20h12.8V9.8"/><path d="M10 20v-4.6h4V20"/></svg>',
    c:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.2" y="3.4" width="13.6" height="17.2" rx="2.2"/><path d="M8.6 7.6h6.8"/><path d="M8.6 11.2h6.8"/><path d="M8.6 14.8h4.2"/></svg>'
  };
  var INK='#4a4033',GOLD_DK='#8a5a00',GOLD='#dd940e',ONINK='#2b2008';

  function paint(){
    var n=document.querySelector('.bnav');if(!n)return;
    [].forEach.call(n.querySelectorAll('a'),function(a){
      var on=a.classList.contains('on');
      a.style.setProperty('color',on?GOLD_DK:INK,'important');
      a.style.setProperty('background','none','important');
      a.style.setProperty('box-shadow','none','important');
      var ic=a.querySelector('.ic'),lb=a.querySelector('.lb'),sv=a.querySelector('svg');
      if(ic){
        ic.style.setProperty('background',on?GOLD:'transparent','important');
        ic.style.setProperty('box-shadow',on?'0 2px 7px rgba(221,148,14,.35)':'none','important');
        ic.style.setProperty('border-radius','50%','important');
      }
      if(lb){
        lb.style.setProperty('color',on?GOLD_DK:INK,'important');
        lb.style.setProperty('font-weight','800','important');
      }
      if(sv){
        sv.style.setProperty('color',on?ONINK:INK,'important');
        sv.style.setProperty('fill','none','important');
        sv.style.setProperty('stroke','currentColor','important');
        sv.style.setProperty('stroke-width',on?'2.2':'2.1','important');
        sv.style.setProperty('background','none','important');
        sv.style.setProperty('filter','none','important');
      }
    });
  }

  function build(){
    if(!document.body)return;
    var n=document.querySelector('.bnav');
    if(!n){n=document.createElement('nav');n.className='bnav';n.setAttribute('aria-label','قائمة سفلية');document.body.appendChild(n);}
    n.setAttribute('data-td3','1');n.setAttribute('data-td4','1');n.setAttribute('data-td5','1');
    var p=location.pathname||'/';
    var home=(p==='/'||/index\.html$/.test(p));
    var cat=/catalog/i.test(p);
    var skip=/visit\.html|planner\.html/i.test(p);
    var sec=!home&&!cat&&!skip;
    if(hid)n.classList.add('tdhid');
    n.innerHTML=
      '<a href="/#products" data-menu="1" class="'+(sec?'on':'')+'"><span class="ic">'+I.g+'</span><span class="lb">الأقسام</span></a>'+
      '<a href="/" class="'+(home?'on':'')+'"><span class="ic">'+I.h+'</span><span class="lb">الرئيسية</span></a>'+
      '<a href="/catalog.html" class="'+(cat?'on':'')+'"><span class="ic">'+I.c+'</span><span class="lb">كتالوج</span></a>';
    paint();
    if(!curEl){curEl=document.scrollingElement||document.documentElement;lastY=curEl.scrollTop||0;}
    var m=n.querySelector('[data-menu]');
    if(m)m.addEventListener('click',function(e){
      var b=document.querySelector('.tdw-btn');
      if(b){e.preventDefault();b.click();}
    });
  }

  var curEl=null,lastY=0,hid=false,idleT=null;
  function barEl(){return document.querySelector('.bnav');}
  function showBar(){var n=barEl();if(n&&hid){n.classList.remove('tdhid');hid=false;}}
  function hideBar(){var n=barEl();if(n&&!hid){n.classList.add('tdhid');hid=true;}}
  function onScroll(e){
    var t=e&&e.target;
    var el=(t&&t.nodeType===1&&t!==document.body&&t!==document.documentElement&&typeof t.scrollTop==='number')?t:(document.scrollingElement||document.documentElement);
    if(el!==curEl){curEl=el;lastY=el.scrollTop||0;return;}
    var y=el.scrollTop||0,d=y-lastY;
    if(y<=30){showBar();}
    else if(d>4){hideBar();}
    else if(d<-4){showBar();}
    lastY=y;
    if(idleT)clearTimeout(idleT);
    idleT=setTimeout(showBar,650);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  document.addEventListener('scroll',onScroll,{capture:true,passive:true});

  css();build();
  document.addEventListener('DOMContentLoaded',function(){css();build();});
  window.addEventListener('load',function(){css();build();});
  setTimeout(function(){build();},700);
  setTimeout(function(){build();},1800);
  setTimeout(function(){build();},4000);
  setInterval(paint,2500);
})();

/* إخفاء الزراير العايمة أثناء السكرول */
(function(){
  var last=window.scrollY||0, hidden=false;
  function setHidden(h){
    if(h===hidden)return; hidden=h;
    var wa=document.querySelector('a.wafloat'); if(wa) wa.classList.toggle('tdhid',h);
    var fab=document.querySelector('.tdc-fab'); if(fab) fab.classList.toggle('tdc-hide',h);
  }
  window.addEventListener('scroll',function(){
    var y=window.scrollY||document.documentElement.scrollTop||0;
    if(y<=140){setHidden(false);}
    else if(Math.abs(y-last)>8){setHidden(y>last);}
    last=y;
  },{passive:true});
})();


;(function(){if(window.__tdNoir)return;window.__tdNoir=1;
var l=document.createElement('link');l.rel='stylesheet';l.href='theme-noir-gold.css?v=5';
document.head.appendChild(l);
var s=document.createElement('script');s.src='theme-noir-gold.js?v=1';s.defer=true;document.head.appendChild(s);})();
