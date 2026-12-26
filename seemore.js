/* صفحة القسم تعرض كل صور القسم — مفيش «شوف المزيد» ولا إخفاء */
(function(){try{
var STEP=1e9;
var shown=STEP;
function grid(){return document.getElementById('gal');}
function all(){var g=grid();return g?[].slice.call(g.children):[];}
function apply(){
  var c=all();
  for(var i=0;i<c.length;i++){
    if(c[i].style.display==='none')c[i].style.display='';
  }
  var oldBtn=document.getElementById('tdMoreBtn');
  if(oldBtn&&oldBtn.parentNode)oldBtn.parentNode.removeChild(oldBtn);
  return;
  var b=null;
  var b=document.getElementById('tdMoreBtn');
  if(!b){
    b=document.createElement('button');b.id='tdMoreBtn';b.type='button';b.className='tdmore';
    b.style.cssText='display:block;margin:18px auto 6px;padding:12px 22px;border-radius:12px;border:1px solid var(--line);background:#17140f;color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer';
    b.addEventListener('click',function(){shown+=STEP;apply();});
    var g=grid();
    if(g&&g.parentNode)g.parentNode.insertBefore(b,g.nextSibling);
  }
  var total=c.length;
  b.textContent='شوف المزيد ('+Math.max(0,total-shown)+' فاضل)';
  b.style.display=(shown>=total)?'none':'block';
}
function start(){
  var g=grid();if(!g)return;
  apply();
  var n=0;
  var t=setInterval(function(){apply();if(++n>12)clearInterval(t);},700);
  try{var mo=new MutationObserver(function(){apply();});mo.observe(g,{childList:true});}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
setTimeout(start,1500);
}catch(e){}})();
