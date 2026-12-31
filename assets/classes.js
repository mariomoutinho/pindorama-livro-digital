'use strict';
(()=>{
 const nav=document.querySelector('.class-nav');
 const links=[...nav.querySelectorAll('a')],sections=links.map(a=>document.querySelector(a.getAttribute('href')));
 const update=()=>{let active=0;const edge=nav.getBoundingClientRect().bottom+150;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<edge)active=i});links.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));};
 addEventListener('scroll',update,{passive:true});addEventListener('hashchange',update);update();
 document.querySelectorAll('[data-range]').forEach(button=>button.addEventListener('click',()=>{const start=Number(button.dataset.range);document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-level]').forEach(item=>{if(item.closest('#power-list'))return;let n=Number(item.dataset.level);item.hidden=!!start&&(n<start||n>start+4)});}));
 const search=document.querySelector('#power-search'),level=document.querySelector('#power-level'),prereq=document.querySelector('#power-prerequisite'),category=document.querySelector('#power-category'),sort=document.querySelector('#power-sort'),list=document.querySelector('#power-list'),empty=document.querySelector('#power-empty'),powers=[...list.querySelectorAll('.power')];
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function filter(){let visible=0;powers.forEach(p=>{const matches=normalize(p.dataset.name+' '+p.textContent).includes(normalize(search.value.trim()))&&(!level.value||Number(p.dataset.level)===Number(level.value))&&(!category.value||p.dataset.category===category.value)&&(!prereq.value||p.dataset.prerequisite===prereq.value);p.hidden=!matches;if(matches)visible++;});empty.hidden=visible>0;}
 function reorder(){[...powers].sort((a,b)=>sort.value==='alpha'?a.dataset.name.localeCompare(b.dataset.name,'pt-BR'):Number(a.dataset.order)-Number(b.dataset.order)).forEach(p=>list.append(p));}
 [search,level,prereq,category].forEach(el=>el.addEventListener('input',filter));sort.addEventListener('change',reorder);reorder();filter();
 function openAbility(){const id=decodeURIComponent(location.hash.slice(1)),target=document.getElementById(id);if(target?.matches('.class-accordions details'))target.open=true;}
 document.querySelectorAll('.ability-link').forEach(a=>a.addEventListener('click',()=>{const target=document.getElementById(a.hash.slice(1));if(target)target.open=true;}));addEventListener('hashchange',openAbility);openAbility();
})();
