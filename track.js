/* توب ديزاين — تتبع الزوار الدقيق
   بيبعت لكل زيارة: معرف ثابت للجهاز، جلسة، نوع الجهاز، مصدر الحملة، الصفحة، والمصدر.
   البيانات بتتخزن في نفس شيت الزيارات، واللوحة بتقراها وتفكها. */
(function(){
  var W='https://td-proxy.muhammadalsadiqibrahim.workers.dev/';
  var T='TD-ADMIN-9F3K7';
  function mk(){return Date.now().toString(36)+Math.random().toString(36).slice(2,9)}
  function store(k,v,ss){
    try{(ss?sessionStorage:localStorage).setItem(k,v)}catch(e){}
  }
  function read(k,ss){
    try{return (ss?sessionStorage:localStorage).getItem(k)}catch(e){return null}
  }
  var vid=read('td_v')||mk(); store('td_v',vid);
  var now=Date.now(), sid=read('td_sid',1), last=parseInt(read('td_sl',1)||'0',10);
  if(!sid||(now-last)>1800000){sid=mk();store('td_sid',sid,1)}
  store('td_sl',String(now),1);
  var dev=(/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent))?'m':'d';
  var q=new URLSearchParams(location.search);
  var utm=[q.get('utm_source')||'',q.get('utm_medium')||'',q.get('utm_campaign')||''].join(',');
  function pageName(){
    var p=location.pathname.replace(/^\/+|\/+$/g,'');
    if(!p||p==='index.html')return 'home';
    return p.replace(/\.html$/,'');
  }
  function pack(ev){
    var s='v='+vid+'|s='+sid+'|d='+dev+'|e='+ev;
    if(utm&&utm!==',,')s+='|u='+utm;
    return s;
  }
  function send(ev){
    try{
      fetch(W,{method:'POST',headers:{'Content-Type':'text/plain'},keepalive:true,
        body:JSON.stringify({token:T,action:'hit',page:pageName(),ref2:pack(ev)})}).catch(function(){});
    }catch(e){}
  }
  send('view');
  // ضغطات واتساب = أهم مقياس للتحويل
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href*="wa.me"],a[data-wa]'):null;
    if(a)send('wa');
  },true);
})();
