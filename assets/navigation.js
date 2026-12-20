'use strict';
const worldMenus=document.querySelectorAll('.world-menu');
worldMenus.forEach(menu=>{const toggle=menu.querySelector('.world-toggle');function setOpen(open){toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open)}toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));document.addEventListener('click',e=>{if(!menu.contains(e.target))setOpen(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus()}})});

// O indice oficial alimenta o seletor compartilhado.
const ancestryDialog=document.querySelector('#ancestry-dialog');
const currentAncestry=document.body.dataset.ancestry || (document.querySelector('#floratas')?'Floratas':null);
for(const ancestryList of document.querySelectorAll('#ancestry-index, [data-ancestry-list]')){
  for(const name of ANCESTRALIDADES){
    const li=document.createElement('li');
    const href=ANCESTRALIDADE_LINKS[name];
    const item=document.createElement(href?'a':'span');
    item.textContent=name;
    if(href){
      item.href=href;
      if(name===currentAncestry) item.setAttribute('aria-current','page');
      item.addEventListener('click',()=>ancestryDialog.close());
    }
    else {const status=document.createElement('small');status.textContent='Em breve';item.append(status);}
    li.append(item);ancestryList.append(li);
  }
}
const ancestryFloating=document.createElement('button');
ancestryFloating.type='button';
ancestryFloating.className='ancestry-open ancestry-floating';
ancestryFloating.textContent='Ancestralidades';
ancestryFloating.setAttribute('aria-haspopup','dialog');
ancestryFloating.setAttribute('aria-controls','ancestry-dialog');
document.body.append(ancestryFloating);
document.querySelectorAll('.ancestry-open').forEach(button=>{
  button.setAttribute('aria-controls','ancestry-dialog');
  button.addEventListener('click',()=>ancestryDialog.showModal());
});
ancestryDialog.querySelector('.ancestry-close').addEventListener('click',()=>ancestryDialog.close());
// O backdrop de um dialog modal recebe eventos com o próprio dialog como alvo.
function isOutsideAncestryDialog(event){
  const bounds=ancestryDialog.getBoundingClientRect();
  return event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom;
}
let ancestryBackdropPress=false;
ancestryDialog.addEventListener('pointerdown',event=>{
  ancestryBackdropPress=event.target===ancestryDialog && isOutsideAncestryDialog(event);
});
ancestryDialog.addEventListener('click',event=>{
  if(ancestryBackdropPress && event.target===ancestryDialog && isOutsideAncestryDialog(event)) ancestryDialog.close();
  ancestryBackdropPress=false;
});
