(function(){
  const PHONE="201017265996", D=window.TD_ITEMS, PAGE=12;
  const wa=t=>"https://wa.me/"+PHONE+"?text="+encodeURIComponent(t);
  document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
  const govs=["القاهرة","الجيزة","الإسكندرية","الشرقية","الدقهلية","القليوبية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","شمال سيناء","جنوب سيناء","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح"];
  document.getElementById("gov").innerHTML=govs.map(g=>"<option>"+g+"</option>").join("");
  document.getElementById("type").innerHTML=Object.values(D.cats).map(c=>"<option>"+c+"</option>").join("");
  let cur="all", shown=PAGE;
  const f=document.getElementById("filters"), grid=document.getElementById("grid"), more=document.getElementById("more");
  function render(){
    f.innerHTML=[["all","الكل"]].concat(Object.entries(D.cats)).map(([k,v])=>'<button type="button" class="'+(k===cur?"on":"")+'" data-k="'+k+'">'+v+"</button>").join("");
    const list=D.items.filter(i=>cur==="all"||i.cat===cur);
    grid.innerHTML=list.slice(0,shown).map(i=>'<article class="card"><div class="ph">'+(i.kind==="render"?'<span class="tag">تصميم توضيحي</span>':'<span class="tag real">شغل منفذ</span>')+(i.img?'<img loading="lazy" src="'+(window.TD_IMG||{})[i.img]+'" alt="'+i.title+'">':i.title)+'</div><div class="t"><b>'+i.title+'</b><a target="_blank" rel="noopener" href="'+wa("عايز تفاصيل عن: "+i.title+" (رقم "+i.id+")")+'">اطلب تفاصيل</a></div></article>').join("");
    more.style.display=list.length>shown?"":"none";
  }
  f.addEventListener("click",e=>{const k=e.target.dataset.k;if(k){cur=k;shown=PAGE;render()}});
  more.addEventListener("click",()=>{shown+=PAGE;render()});
  document.getElementById("form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);
    const m="أهلاً توب ديزاين\nالاسم: "+d.get("name")+"\nالمحافظة: "+d.get("gov")+"\nمحتاج: "+d.get("type")+"\nالوضع: "+d.get("stage")+"\nملاحظات: "+(d.get("note")||"-");
    window.open(wa(m),"_blank")});
  render();
})();
