/* الشريط السفلي (موبايل فقط) — ٣ أيقونات: الأقسام / الرئيسية / شغل منفذ
   ملف واحد بيملك الشكل والماركب والحالة النشطة، وبيشتغل على أي صفحة حتى لو مش محمّلة style.css */
(function(){
  if(window.__tdBnav)return;window.__tdBnav=1;

  var CSS='.bnav{display:none}'+
  '@media(max-width:760px){'+
   'html body{padding-bottom:78px}'+
   'html body .bnav{display:grid!important;grid-template-columns:repeat(3,1fr)!important;position:fixed!important;bottom:12px!important;left:22px!important;right:22px!important;top:auto!important;z-index:9000!important;height:auto!important;box-sizing:border-box!important;align-items:center!important;background:linear-gradient(180deg,#fdf9ef,#f8efdb)!important;border:1px solid #e6c88f!important;border-radius:16px!important;padding:5px 8px calc(6px + env(safe-area-inset-bottom))!important;box-shadow:0 10px 24px rgba(122,90,16,.15)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}'+
   'html body .bnav a{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;padding:4px 0!important;margin:0!important;text-decoration:none!important;color:#4a4033!important;font-family:inherit!important;font-size:9.5px!important;font-weight:800!important;line-height:1.1!important;background:none!important;border:0!important;white-space:nowrap!important;position:static!important;flex:0 0 auto!important;width:auto!important}'+
   'html body .bnav a>span:first-child{display:flex!important;align-items:center!important;justify-content:center!important;width:26px!important;height:26px!important;border-radius:50%!important;line-height:0!important;background:none!important}'+
   'html body .bnav a>span:last-child{display:inline-block!important;width:auto!important;height:auto!important;line-height:1.1!important}'+
   'html body .bnav a svg{width:17px!important;height:17px!important;display:block!important;fill:none!important;stroke:currentColor!important;stroke-width:2.1!important;stroke-linecap:round!important;stroke-linejoin:round!important;color:#4a4033!important;filter:none!important;background:none!important;margin:0!important}'+
   'html body .bnav a.on{color:#8a5a00!important}'+
   'html body .bnav a.on>span:first-child{background:#dd940e!important;box-shadow:0 2px 7px rgba(221,148,14,.35)!important}'+
   'html body .bnav a.on svg{color:#2b2008!important;stroke-width:2.2!important}'+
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
    w:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="4.8" width="17.6" height="14.4" rx="2.8"/><circle cx="8.5" cy="9.7" r="1.7"/><path d="m3.7 16.9 4.7-4.7 3.6 3.6 3-3 4.5 4.5"/></svg>'
  };

  function build(){
    if(!document.body)return;
    var n=document.querySelector('.bnav');
    if(!n){n=document.createElement('nav');n.className='bnav';n.setAttribute('aria-label','قائمة سفلية');document.body.appendChild(n);}
    n.setAttribute('data-td3','1');n.setAttribute('data-td4','1');n.setAttribute('data-td5','1');
    var p=location.pathname||'/';
    var home=(p==='/'||/index\.html$/.test(p));
    var work=/realwork/.test(p);
    var sec=!home&&!work;
    n.innerHTML=
      '<a href="/#products" data-menu="1" class="'+(sec?'on':'')+'">'+I.g+'<span>الأقسام</span></a>'+
      '<a href="/" class="'+(home?'on':'')+'">'+I.h+'<span>الرئيسية</span></a>'+
      '<a href="/#realwork" class="'+(work?'on':'')+'">'+I.w+'<span>شغل منفذ</span></a>';
    var m=n.querySelector('[data-menu]');
    if(m)m.addEventListener('click',function(e){
      var b=document.querySelector('.tdw-btn');
      if(b){e.preventDefault();b.click();}
    });
  }

  css();build();
  document.addEventListener('DOMContentLoaded',function(){css();build();});
  window.addEventListener('load',function(){css();build();});
  setTimeout(build,700);setTimeout(build,1800);setTimeout(build,4000);
})();
