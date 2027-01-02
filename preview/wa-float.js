/* توب ديزاين — زر واتساب مباشر على كل صفحة
   بيفتح واتساب على 01017265996 برسالة فيها اسم الصفحة (أو اسم التصميم وكوده) والرابط.
   لو الصفحة فيها زر واتساب أصلًا، بيكمّل النص بتاعه بدل ما يكرر الزر. */
(function () {
  'use strict';
  var PHONE = '201017265996';
  var SVG = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5 13.9c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.3z"/></svg>';

  function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function pageName() {
    /* لو في تصميم مفتوح (كود على الشاشة) نستخدمه، وإلا عنوان الصفحة */
    try {
      var q = new URLSearchParams(location.search);
      var code = q.get('c') || q.get('code') || '';
      var pdp = document.querySelector('#pdp [data-code], #pdp .tdpdp-code, .tdpdp-code');
      if (!code && pdp) code = (pdp.getAttribute('data-code') || pdp.textContent || '').trim();
      var name = '';
      var h1 = document.querySelector('#pdp h1, #pdp .pi h3, h1');
      if (h1) name = clean(h1.innerText || h1.textContent);
      var home = (location.pathname === '/' || /\/index\.html$/.test(location.pathname));
      if (!name || home || name.length > 70) {
        var t = clean(document.title || '');
        var first = t.split(/\s*[|—–]\s*/)[0] || t;
        if (first) name = first;
      }
      if (code && name.indexOf(code) === -1) name = name + ' (كود ' + code + ')';
      return name.slice(0, 90);
    } catch (e) { return clean(document.title || '').slice(0, 90); }
  }

  function url() {
    try { var l = document.querySelector('link[rel="canonical"]'); if (l && l.href) return l.href; } catch (e) {}
    return location.href.split('#')[0];
  }

  function message() {
    var n = pageName();
    return 'أهلاً توب ديزاين، كنت ببص على: ' + n + '\n' + url();
  }

  function href() { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message()); }

  function ensure() {
    var a = document.querySelector('a.wafloat');
    if (!a) {
      a = document.createElement('a');
      a.className = 'wafloat';
      a.setAttribute('aria-label', 'واتساب');
      a.innerHTML = SVG;
      document.body.appendChild(a);
    }
    if (!a.querySelector('svg')) a.innerHTML = SVG;
    /* الزر يفضل ظاهر على الموبايل حتى لو صفحة تانية بتخفيه مع السكرول */
    if (a.classList.contains('tdhid')) a.classList.remove('tdhid');
    if (!a.__tdWaObs) {
      a.__tdWaObs = 1;
      try {
        new MutationObserver(function () {
          if (a.classList.contains('tdhid')) a.classList.remove('tdhid');
        }).observe(a, { attributes: true, attributeFilter: ['class'] });
      } catch (e) {}
    }
    a.setAttribute('href', href());
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
    a.setAttribute('data-wa', message());
    return a;
  }

  function go() { try { ensure(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('load', go);
  /* بعض السكربتات بتغيّر محتوى الصفحة بعد التحميل (كروت/تصميم مفتوح) — نحدّث الرسالة */
  setTimeout(go, 1500);
  setTimeout(go, 4000);

  /* ===== زر اتصال بتوب ديزاين (معاينة) ===== */
  var TEL = '+201017265996';
  var SVGPH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1 2 2.6 3.6 4.6 4.6l1.6-1.6c.2-.2.5-.3.8-.2 1 .3 2 .5 3.1.5.4 0 .7.3.7.7V18c0 .4-.3.7-.7.7C9.6 18.7 5.3 14.4 5.3 7.3c0-.4.3-.7.7-.7h3.2c.4 0 .7.3.7.7 0 1.1.2 2.1.5 3.1.1.3 0 .6-.2.8l-1.6 1.6z"/></svg>';
  function callCss(){
    if(document.getElementById('tdcall-css'))return;
    var s=document.createElement('style'); s.id='tdcall-css';
    s.textContent='.tdcall{position:fixed;z-index:2147483000;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px;border-radius:999px;background:#111827;color:#fff;font:600 12px/1 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.28);white-space:nowrap;direction:rtl} .tdcall:active{transform:scale(.97)}';
    document.head.appendChild(s);
  }
  function call(){
    callCss();
    var vh=window.innerHeight, vw=window.innerWidth;
    var a=document.querySelector('a.tdcall');
    if(!a){a=document.createElement('a');a.className='tdcall';document.body.appendChild(a);}
    a.setAttribute('href','tel:'+TEL);
    a.setAttribute('aria-label','اتصل بتوب ديزاين');
    a.setAttribute('title','اتصل بتوب ديزاين');
    if(!a.querySelector('svg')) a.innerHTML=SVGPH+'<span>اتصل بتوب ديزاين</span>';
    var wa=document.querySelector('a.wafloat'), fab=document.querySelector('.tdc-fab');
    var wr=wa?wa.getBoundingClientRect():null, fr=fab?fab.getBoundingClientRect():null;
    var anchor=wr||fr;
    if(!anchor){ a.style.left='18px'; a.style.bottom='120px'; return; }
    var topMost=Math.min(wr?wr.top:1e9, fr?fr.top:1e9);
    var all=document.body.getElementsByTagName('*');
    for(var i=0;i<all.length;i++){
      var e=all[i];
      if(e.classList && e.classList.contains('tdcall')) continue;
      var st=window.getComputedStyle(e);
      if(st.position!=='fixed' && st.position!=='sticky') continue;
      var b=e.getBoundingClientRect();
      if(b.height<18||b.height>120||b.width<30) continue;
      if(b.bottom < vh*0.55) continue;
      if(b.right < anchor.left || b.left > anchor.right+140) continue;
      if(b.top<topMost) topMost=b.top;
    }
    if(topMost < vh*0.45) topMost=Math.min(wr?wr.top:vh*0.55, fr?fr.top:vh*0.55);
    var leftSide=(anchor.left+anchor.width/2) < vw/2;
    if(leftSide){ a.style.left=Math.max(10,Math.round(anchor.left))+'px'; a.style.right='auto'; }
    else { a.style.right=Math.max(10,Math.round(vw-anchor.right))+'px'; a.style.left='auto'; }
    a.style.bottom=Math.round(vh-topMost+14)+'px';
  }
  function callGo(){try{call();}catch(e){}}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',callGo); else callGo();
  window.addEventListener('load',callGo); setTimeout(callGo,1200); setTimeout(callGo,3000); setTimeout(callGo,6000);
  window.addEventListener('resize',callGo); var _n=0; var _iv=setInterval(function(){callGo(); if(++_n>14) clearInterval(_iv);},700);
  (function(){ var _t=0; document.addEventListener('mousemove',function(){ var n=Date.now(); if(n-_t>350){_t=n; callGo();} },{passive:true}); })();
  (function(){ var fb=document.querySelector('.tdc-fab'); if(fb && !fb.__tdCallHover){ fb.__tdCallHover=1; fb.addEventListener('mouseenter',function(){ setTimeout(callGo,120); setTimeout(callGo,320); setTimeout(callGo,600); }); fb.addEventListener('mouseleave',function(){ setTimeout(callGo,150); }); } })();
  var lastY=-1;
  window.addEventListener('scroll',function(){ var y=window.pageYOffset; if(Math.abs(y-lastY)>40){lastY=y;callGo();} },{passive:true});
})();
