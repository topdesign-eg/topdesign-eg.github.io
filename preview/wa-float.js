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

  /* ===== زر اتصال بتوب ديزاين — دايرة جنب الواتساب (معاينة) ===== */
  var TEL='+201017265996';
  var SVGPH='<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1 2 2.6 3.6 4.6 4.6l1.6-1.6c.2-.2.5-.3.8-.2 1 .3 2 .5 3.1.5.4 0 .7.3.7.7V18c0 .4-.3.7-.7.7C9.6 18.7 5.3 14.4 5.3 7.3c0-.4.3-.7.7-.7h3.2c.4 0 .7.3.7.7 0 1.1.2 2.1.5 3.1.1.3 0 .6-.2.8l-1.6 1.6z"/></svg>';
  function callCss(){ if(document.getElementById('tdcall-css'))return;
    var s=document.createElement('style'); s.id='tdcall-css';
    s.textContent='.tdcall{position:fixed;z-index:2147483000;display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:#111827;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.28);text-decoration:none;-webkit-tap-highlight-color:transparent} .tdcall:active{transform:scale(.95)} .tdcall-tip{position:fixed;z-index:2147483000;background:#111827;color:#fff;font:600 12px/1.2 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;padding:7px 10px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.25);white-space:nowrap;direction:rtl;opacity:1;transition:opacity .5s}';
    document.head.appendChild(s);
  }
  function tip(a){
    try{ if(localStorage.getItem('tdcall-tip')) return; localStorage.setItem('tdcall-tip','1'); }catch(e){}
    var t=document.createElement('div'); t.className='tdcall-tip'; t.textContent='اتصل بتوب ديزاين';
    document.body.appendChild(t);
    var ar=a.getBoundingClientRect();
    t.style.left=Math.max(8,Math.round(ar.left))+'px';
    t.style.bottom=Math.round(window.innerHeight-ar.top+8)+'px';
    setTimeout(function(){ t.style.opacity='0'; },4000);
    setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); },4700);
  }
  function call(){
    callCss();
    var a=document.querySelector('a.tdcall');
    if(!a){ a=document.createElement('a'); a.className='tdcall'; document.body.appendChild(a); a.innerHTML=SVGPH; }
    a.setAttribute('href','tel:'+TEL);
    a.setAttribute('aria-label','اتصل بتوب ديزاين');
    a.setAttribute('title','اتصل بتوب ديزاين');
    if(!a.querySelector('svg')) a.innerHTML=SVGPH;
    var wa=document.querySelector('a.wafloat'); if(!wa) return;
    var r=wa.getBoundingClientRect();
    var size=Math.round(Math.min(56,Math.max(48, r.height||48)));
    a.style.width=size+'px'; a.style.height=size+'px';
    var gap=10, leftSide=(r.left+r.width/2) < window.innerWidth/2;
    if(leftSide){ a.style.left=Math.round(r.right+gap)+'px'; a.style.right='auto'; }
    else { a.style.right=Math.round(window.innerWidth-r.left+gap)+'px'; a.style.left='auto'; }
    a.style.bottom=Math.round(window.innerHeight-r.bottom)+'px';
    var fab=document.querySelector('.tdc-fab');
    if(fab){ var fr=fab.getBoundingClientRect(), ar=a.getBoundingClientRect();
      if(!(ar.right<fr.left||ar.left>fr.right||ar.bottom<fr.top||ar.top>fr.bottom)){ a.style.bottom=Math.round(window.innerHeight-fr.top+10)+'px'; } }
  }
  function callGo(){ try{ call(); }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',callGo); else callGo();
  window.addEventListener('load',callGo); setTimeout(callGo,1200); setTimeout(callGo,3000); setTimeout(callGo,6000);
  window.addEventListener('resize',callGo);
  var _lastY=-1;
  window.addEventListener('scroll',function(){ var y=window.pageYOffset; if(Math.abs(y-_lastY)>40){_lastY=y;callGo();} },{passive:true});
  var _mt=0;
  document.addEventListener('mousemove',function(){ var n=Date.now(); if(n-_mt>350){_mt=n; callGo();} },{passive:true});
  setTimeout(function(){ try{ var a=document.querySelector('a.tdcall'); if(a) tip(a); }catch(e){} },2500);
})();
