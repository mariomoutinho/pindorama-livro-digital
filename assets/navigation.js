'use strict';
const worldMenus=document.querySelectorAll('.world-menu');
worldMenus.forEach(menu=>{const toggle=menu.querySelector('.world-toggle');function setOpen(open){toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open)}toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));document.addEventListener('click',e=>{if(!menu.contains(e.target))setOpen(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus()}})});
