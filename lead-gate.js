/* lead-gate: الاسم والموبايل قبل فتح واتساب، وتسجيل كل طلب في شيت leads. للمعاينة فقط. */
(function(){
if(window.__tdGate)return;window.__tdGate=1;
var LEAD='https://script.google.com/macros/s/AKfycbyvniZOwuGShdRRHRpqGfKrs_aCgHRbEQ5oJp1RlEMzGlAf2V4R1uBdRyWlhfe6KHZm/exec';
var PHONE='201017265996';
var PREVIEW=location.pathname.indexOf('/preview/')===0;
var SERVICES=['مطبخ','دريسنج روم','غرفة نوم','دولاب','معاينة','تاني'];
var PAGE={kitchen:'مطبخ',alumetal:'مطبخ',dressing:'دريسنج روم',bedrooms:'غرفة نوم',wardrobes:'دولاب','sliding-wardrobe':'دولاب',visit:'معاينة'};
var CODE={KT:'مطبخ',DR:'دريسنج روم',BR:'غرفة نوم',WR:'دولاب'};
function norm(v){var t=String(v||'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-1776});var d=t.replace(/\D/g,'');if(d.indexOf('00')===0)d=d.slice(2);if(d.indexOf('20')===0&&d.length===12)d='0'+d.slice(2);if(d.length===10&&d[0]==='1')d='0'+d;return d}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}}
function source(){var u=new URLSearchParams(location.search).get('utm_source');if(u){try{sessionStorage.setItem('td_src',u)}catch(e){}}try{u=sessionStorage.getItem('td_src')}catch(e){}if(u)return u;var r=document.referrer;if(/google\./.test(r))return 'بحث جوجل';if(/facebook|fb\./.test(r))return 'فيسبوك';if(/instagram/.test(r))return 'إنستجرام';if(/tiktok/.test(r))return 'تيك توك';if(/youtu/.test(r))return 'يوتيوب';if(!r||r.indexOf(location.host)>-1)return 'مباشر';return r.split('/')[2]||'مباشر'}
source();
function ctx(a){
  var code=a.getAttribute('data-code')||'',name=a.getAttribute('data-name')||'',img=a.getAttribute('data-img')||'';
  if(!code){var card=a.closest('.kcard,.card,.pincard,[data-code]');if(card){code=card.getAttribute('data-code')||((card.textContent.match(/كود\s*([A-Z]{2,4}-\d+)/)||[])[1]||'');var im=card.querySelector('img');if(!name&&im)name=im.alt||''}}
  if(!code){var m=decodeURIComponent((a.href.split('text=')[1]||'').replace(/\+/g,' ')).match(/\b([A-Z]{2,4}-\d{1,4})\b/);if(m)code=m[1]}
  var file=location.pathname.split('/').pop().replace('.html','');
  var svc=CODE[code.split('-')[0]]||'';
  if(!svc)for(var k in PAGE)if(file.indexOf(k)===0){svc=PAGE[k];break}
  return {code:code,name:name,img:img,service:svc};
}
var css='.tdg{position:fixed;inset:0;z-index:2147483600;background:rgba(20,14,8,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:Cairo,system-ui,sans-serif}.tdg *{box-sizing:border-box;font-family:inherit}.tdg-b{width:100%;max-width:460px;background:#fffdf8;border-radius:22px 22px 0 0;padding:16px 18px 20px;max-height:94vh;overflow:auto}.tdg h3{margin:0;font-size:18px;color:#201a12;display:flex;justify-content:space-between;align-items:center}.tdg-x{border:0;background:#f1ebe0;border-radius:50%;width:32px;height:32px;font-size:16px}.tdg-item{margin:8px 0 0;font-size:12.5px;color:#7a5a12;background:#fbf1d9;border-radius:10px;padding:7px 10px}.tdg label{display:block;font-size:12.5px;font-weight:700;margin:11px 0 4px;color:#3a3024}.tdg input{width:100%;border:1.5px solid #e2d8c6;border-radius:12px;padding:11px 12px;font-size:16px;background:#fff}.tdg input.bad{border-color:#c0392b}.tdg-c{display:flex;flex-wrap:wrap;gap:6px}.tdg-c button{border:1.5px solid #e2d8c6;background:#fff;border-radius:999px;padding:6px 13px;font-size:13px;color:#201a12}.tdg-c button.on{background:#201a12;color:#fff;border-color:#201a12}.tdg-go{width:100%;margin-top:16px;border:0;border-radius:14px;background:#1faf54;color:#fff;font-size:16px;font-weight:800;padding:13px}.tdg-n{font-size:11px;color:#8a7b5f;text-align:center;margin:8px 0 0}.tdg-err{color:#c0392b;font-size:12px;min-height:0;margin:6px 0 0}';
function open(c){
  if(!document.getElementById('tdg-css')){var st=document.createElement('style');st.id='tdg-css';st.textContent=css;document.head.appendChild(st)}
  var w=document.createElement('div');w.className='tdg';
  w.innerHTML='<form class="tdg-b" novalidate><h3>ابعت طلبك على واتساب<button type="button" class="tdg-x" aria-label="إغلاق">✕</button></h3>'+(c.code?'<p class="tdg-item"></p>':'')+'<label>نوع الخدمة</label><div class="tdg-c">'+SERVICES.map(function(s){return '<button type="button" data-s="'+s+'"'+(s===c.service?' class="on"':'')+'>'+s+'</button>'}).join('')+'</div><label for="tdg-nm">الاسم</label><input id="tdg-nm" autocomplete="name"><label for="tdg-ph">رقم الموبايل</label><input id="tdg-ph" type="tel" inputmode="numeric" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx"><p class="tdg-err"></p><button class="tdg-go">افتح واتساب</button><p class="tdg-n">بنسجل الاسم والرقم عشان نقدر نتابع طلبك.</p></form>';
  document.body.appendChild(w);
  var f=w.firstChild,nm=f.querySelector('#tdg-nm'),ph=f.querySelector('#tdg-ph'),err=f.querySelector('.tdg-err'),svc=c.service;
  if(c.code)f.querySelector('.tdg-item').textContent='التصميم: '+c.code+(c.name?' · '+c.name:'');
  nm.value=store('td_name');ph.value=store('td_phone');
  f.querySelector('.tdg-c').onclick=function(e){var b=e.target.closest('[data-s]');if(!b)return;svc=b.dataset.s;[].forEach.call(this.children,function(x){x.className=x===b?'on':''});err.textContent=''};
  function close(){w.remove()}
  f.oninput=function(e){e.target.className='';err.textContent=''};
  f.querySelector('.tdg-x').onclick=close;w.onclick=function(e){if(e.target===w)close()};
  f.onsubmit=function(e){
    e.preventDefault();var n=nm.value.trim(),p=norm(ph.value);
    nm.className=n.length<2?'bad':'';ph.className=/^01[0125]\d{8}$/.test(p)?'':'bad';
    if(!svc){err.textContent='اختار نوع الخدمة';return}
    if(nm.className){err.textContent='اكتب اسمك';return}
    if(ph.className){err.textContent='رقم الموبايل 11 رقم ويبدأ بـ 01';return}
    store('td_name',n);store('td_phone',p);
    window.tdSendLead({name:n,phone:p,service:svc,code:c.code,title:c.name,img:c.img,kind:c.code?'طلب تصميم':(svc==='معاينة'?'طلب معاينة':'استفسار')});
    close();
  };
}
window.tdSendLead=function(d){
  var src=source(),page=location.pathname+(d.code?'#'+d.code:'');
  var body={name:d.name,phone:d.phone.slice(0,3)+' '+d.phone.slice(3,7)+' '+d.phone.slice(7),service:(PREVIEW?'[تجربة] ':'')+d.kind+': '+d.service+(d.code?' ('+d.code+')':''),size:d.area||'',note:'المصدر: '+src+' | الحالة: جديد'+(d.code?' | كود: '+d.code:'')+(d.notes?' | ملاحظات: '+d.notes:''),page:page,referrer:document.referrer||'direct',ua:navigator.userAgent};
  try{fetch(LEAD,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),keepalive:true}).catch(function(){})}catch(e){}
  try{if(window.gtag)gtag('event','generate_lead',{method:'whatsapp',service:d.service,page:location.pathname})}catch(e){}
  var m='أهلاً توب ديزاين، '+d.kind+'\nالخدمة: '+d.service+(d.code?'\nالكود: '+d.code+(d.title?' ('+d.title+')':''):'')+'\nالاسم: '+d.name+'\nالموبايل: '+d.phone+(d.area?'\nالمنطقة: '+d.area:'')+(d.notes?'\nملاحظات: '+d.notes:'')+(d.code?'\nاللينك: '+location.origin+page:'')+(d.img&&d.img.indexOf('http')===0?'\nالصورة: '+d.img:'');
  var url='https://wa.me/'+PHONE+'?text='+encodeURIComponent(m);
  if(!window.open(url,'_blank'))location.href=url;
};
/* على window في مرحلة capture عشان يسبق المسجل القديم اللي بيسجل ضغطة من غير اسم */
window.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href*="wa.me/201017265996"]');
  if(!a)return;e.preventDefault();e.stopImmediatePropagation();open(ctx(a));
},true);
})();
