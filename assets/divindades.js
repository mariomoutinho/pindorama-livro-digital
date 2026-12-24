'use strict';
(()=>{
 const dialog=document.querySelector('#search-dialog'),input=document.querySelector('#search-input'),results=document.querySelector('#search-results');
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const entries=[...document.querySelectorAll('main .chapter-section')].map(section=>({title:section.querySelector('h2').textContent,href:'#'+section.id,text:section.textContent})).concat(ANCESTRALIDADES.map(name=>({title:name,href:ANCESTRALIDADE_LINKS[name],text:''})));
 function render(){const q=normalize(input.value.trim());results.replaceChildren();const found=entries.filter(e=>normalize(e.title+' '+e.text).includes(q));if(!found.length){results.textContent='Nenhum resultado encontrado.';return}for(const e of found){const el=document.createElement(e.href?'a':'div');if(e.href){el.href=e.href;el.addEventListener('click',()=>dialog.close())}const title=document.createElement('strong');title.textContent=e.title;el.append(title);if(!e.href){const status=document.createElement('small');status.textContent='Página ainda não implementada';el.append(status)}results.append(el)}}
 document.querySelector('#search-open').addEventListener('click',()=>{dialog.showModal();render();input.focus()});input.addEventListener('input',render);dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 const bar=document.querySelector('.reading-progress');function progress(){const max=document.documentElement.scrollHeight-innerHeight,v=max>0?Math.round(Math.max(0,Math.min(1,scrollY/max))*100):100;bar.firstElementChild.style.width=v+'%';bar.setAttribute('aria-valuenow',v)}addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
})();
