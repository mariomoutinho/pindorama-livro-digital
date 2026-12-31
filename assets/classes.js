'use strict';
(()=>{
 const nav=document.querySelector('.class-nav');
 const links=[...nav.querySelectorAll('a')],sections=links.map(a=>document.querySelector(a.getAttribute('href')));
 const update=()=>{let active=0;const edge=nav.getBoundingClientRect().bottom+150;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<edge)active=i});links.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));};
 addEventListener('scroll',update,{passive:true});addEventListener('hashchange',update);update();
 document.querySelectorAll('[data-range]').forEach(button=>button.addEventListener('click',()=>{const start=Number(button.dataset.range);document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-level]').forEach(item=>{if(item.closest('#power-list'))return;let n=Number(item.dataset.level);item.hidden=!!start&&(n<start||n>start+4)});}));
 const search=document.querySelector('#power-search'),level=document.querySelector('#power-level'),prereq=document.querySelector('#power-prerequisite'),empty=document.querySelector('#power-empty'),powers=[...document.querySelectorAll('#power-list .power')];
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function filter(){let visible=0;powers.forEach(p=>{const matches=normalize(p.dataset.name+' '+p.textContent).includes(normalize(search.value.trim()))&&(!level.value||Number(p.dataset.level)<=Number(level.value))&&(!prereq.value||p.dataset.prerequisite===prereq.value);p.hidden=!matches;if(matches)visible++;});if(powers.length)empty.hidden=visible>0;}
 [search,level,prereq].forEach(el=>el.addEventListener('input',filter));filter();
})();
