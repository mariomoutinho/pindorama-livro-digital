'use strict';
(()=>{
 const nav=document.querySelector('.warrior-nav'),links=[...nav.querySelectorAll('a')],sections=links.map(a=>document.querySelector(a.hash));
 function update(){let active=0,edge=nav.getBoundingClientRect().bottom+100;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<edge)active=i});links.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));}
 addEventListener('scroll',update,{passive:true});update();
 document.querySelectorAll('[data-range]').forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.range);document.querySelectorAll('[data-range]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.levels>li').forEach(x=>x.hidden=!!n&&(+x.dataset.level<n||+x.dataset.level>n+4));}));
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 document.querySelectorAll('.warrior-filters').forEach(box=>{const list=document.querySelector('#lista-'+box.dataset.filter),cards=[...list.children],query=box.querySelector('[data-query]'),level=box.querySelector('[data-level-filter]'),prereq=box.querySelector('[data-prereq]'),cost=box.querySelector('[data-cost]'),sort=box.querySelector('[data-sort]'),count=box.querySelector('[data-count]');
  function refresh(){let n=0;const filtered=[...cards].sort((a,b)=>sort.value==='alpha'?a.dataset.name.localeCompare(b.dataset.name,'pt-BR'):+a.dataset.order-+b.dataset.order);for(const card of filtered){const l=+card.dataset.level,c=+card.dataset.cost,ok=normalize(card.dataset.name+' '+card.textContent).includes(normalize(query.value.trim()))&&(!level.value||(level.value==='none'?!l:l===+level.value))&&(!prereq.value||card.dataset.prereq===prereq.value)&&(!cost?.value||(cost.value==='none'?!c:c===+cost.value));card.hidden=!ok;if(ok)n++;list.append(card);}count.textContent=n?`${n} ${n===1?'resultado encontrado':'resultados encontrados'}.`:'Nenhum resultado encontrado.';}
  box.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',refresh));box.querySelector('[data-clear]').addEventListener('click',()=>{box.querySelectorAll('input,select').forEach(el=>el.value='');sort.value='original';refresh();});refresh();
 });
 function openTarget(){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!target)return;if(target.matches('details')){target.hidden=false;target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));}}
 addEventListener('hashchange',openTarget);openTarget();
 if(window.AncestryGallery&&window.GUERREIRO_GALLERY)new window.AncestryGallery(document.querySelector('[data-gallery="guerreiro"]'),window.GUERREIRO_GALLERY,'Representantes da classe Guerreiro');
})();
