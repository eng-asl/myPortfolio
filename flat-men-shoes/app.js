const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY='flat-carton',D=$('#d')?JSON.parse($('#d').textContent):null,MAX=5;
let mem=[];const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v.slice(0,MAX):[]}catch{return mem}};
const save=v=>{mem=v;try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}badge()};
const badge=()=>{const n=read().length;$$('[data-count]').forEach(b=>{b.hidden=!n;b.textContent=n})};badge();
const waLink=t=>`https://wa.me/${D.shop.wa}?text=${encodeURIComponent(t)}`,model=s=>D.models.find(m=>m.slug===s),val=n=>$(`input[name=${n}]:checked`)?.value;
// catalogue filter
$$('.filter button').forEach(b=>b.onclick=()=>{$$('.filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.cat .card').forEach(c=>c.hidden=!!b.dataset.f&&c.dataset.fam!==b.dataset.f);$$('.cat').forEach(c=>c.classList.toggle('off',!!b.dataset.f&&c.dataset.shelf!==b.dataset.f))});
// close the phone menu on outside tap
document.addEventListener('click',e=>{const m=$('.menu[open]');if(m&&!m.contains(e.target))m.open=false});
// product page
const pr=$('.product');if(pr){const m=model(pr.dataset.model),ph=$('.photo img'),said=$('.said');
 const upd=()=>{const c=val('colour'),n=m.pics[c];ph.srcset='';ph.src=`img/${n}.webp`;ph.alt=m.name+' '+D.colours[c][0];$('[data-ask]').href=waLink(`السلام عليكم، بكام كرتونة ${m.name}، لون ${D.colours[c][0]}؟`)};
 $$('input[name=colour]').forEach(i=>i.onchange=upd);
 $('[data-add]').onclick=()=>{const l=read();if(l.length>=MAX){said.innerHTML='الكرتونة كملت 5 أجواز. <a href="carton.html">راجعها وابعتها</a>';return}l.push({m:m.slug,c:val('colour'),s:val('size')});save(l);said.innerHTML=`اتحط في الكرتونة. ${D.left[l.length]}. <a href="carton.html">شوف الكرتونة</a>`}}
// carton builder
if($('[name=gov]')){const ord=['الأول','التاني','التالت','الرابع','الخامس'],gov=$('[name=gov]');
 const cols=()=>{const m=model(val('model'));$('[data-cols]').innerHTML=Object.keys(m.pics).map((c,i)=>`<label><input type="radio" name="colour" value="${c}"${i?'':' checked'}><span><i style="background:${D.colours[c][1]}"></i>${D.colours[c][0]}</span></label>`).join('')};
 const draw=()=>{const l=read().filter(p=>model(p.m)?.pics[p.c]),n=l.length;$$('.stage img').forEach(i=>i.classList.toggle('on',+i.dataset.n===n));$('[data-n-now]').textContent=n;$('[data-left]').textContent=D.left[n];
  $('.slots').innerHTML=[0,1,2,3,4].map(i=>{const p=l[i];if(!p)return '<span class="slot"></span>';const m=model(p.m),t=`${m.name}، ${D.colours[p.c][0]}، مقاس ${p.s}`;return `<button type="button" class="slot full" data-rm="${i}" aria-label="شيل ${t}" title="${t}"><img src="img/${m.pics[p.c]}-s.webp" alt=""><b>×</b></button>`}).join('');
  const txt=n?'السلام عليكم، عايز كرتونة فلات:\n'+l.map((p,i)=>`${i+1}. ${model(p.m).name}، ${D.colours[p.c][0]}، مقاس ${p.s}`).join('\n')+`\nالمحافظة: ${gov.value.trim()||'....'}`:'أول ما تحط جوز، الرسالة هتتكتب هنا لوحدها.';
  $('[data-msg]').textContent=txt;const s=$('[data-send]'),ok=n===MAX;s.setAttribute('aria-disabled',!ok);ok?s.href=waLink(txt):s.removeAttribute('href');$('span',s).textContent=ok?'ابعت الكرتونة على واتساب':n?D.left[n]+' وتتبعت':'اختار أول جوز';
  $('[data-next]').textContent=ok?'الكرتونة كملت':'الجوز '+ord[n];$('.picker button[type=submit]').disabled=$('[data-mix]').disabled=ok;$('[data-clear]').hidden=!n;$('[data-go]').hidden=ok;$('[data-done]').hidden=!ok};
 $$('input[name=model]').forEach(i=>i.onchange=cols);gov.oninput=draw;
 $('.picker').onsubmit=e=>{e.preventDefault();const l=read();if(l.length<MAX){l.push({m:val('model'),c:val('colour'),s:val('size')});save(l);draw()}};
 $('.slots').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){const l=read();l.splice(+b.dataset.rm,1);save(l);draw()}};
 // fill what is left with different models, colours and sizes
 $('[data-mix]').onclick=()=>{const l=read(),any=a=>a[Math.floor(Math.random()*a.length)];while(l.length<MAX){const free=D.models.filter(m=>!l.some(p=>p.m===m.slug)),m=any(free);l.push({m:m.slug,c:any(Object.keys(m.pics)),s:any(D.shop.sizes)})}save(l);draw()};
 $('[data-clear]').onclick=()=>{save([]);draw()};cols();draw()}
