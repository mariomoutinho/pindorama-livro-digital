'use strict';
document.querySelector('#epigraph').textContent = FLORATAS.epigraph;
const story = document.querySelector('#story');
FLORATAS.paragraphs.forEach(text => { const p = document.createElement('p'); p.textContent = text; story.append(p); });
const list = document.querySelector('#traits-list');
FLORATAS.traits.forEach((trait,i) => {
  const article = document.createElement('article'); article.className = 'trait'; article.id = 'traco-'+(i+1);
  const icon = document.createElement('img'); icon.className = 'medallion florata-medallion';
  icon.src = 'assets/ancestralidades/floratas/emblemas/'+['fotossintese','lamina-da-mata','protecao-da-mata','conexao-com-a-natureza'][i]+'.webp';
  icon.width = 264; icon.height = 264; icon.loading = 'lazy'; icon.decoding = 'async'; icon.alt = ''; icon.setAttribute('aria-hidden','true');
  const body = document.createElement('div'); const heading = document.createElement('h3'); heading.textContent = trait.title+'.';
  const p = document.createElement('p');
  if (i === 1) { const pieces = trait.text.split(/(Controlar Plantas|Controlar Madeira)/g); pieces.forEach(piece => { if (/^Controlar (Plantas|Madeira)$/.test(piece)) { const em=document.createElement('em'); em.textContent=piece; p.append(em); } else p.append(document.createTextNode(piece)); }); } else p.textContent=trait.text;
  body.append(heading,p); article.append(icon,body); list.append(article);
});
const dialog=document.querySelector('#search-dialog'), input=document.querySelector('#search-input'), results=document.querySelector('#search-results');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function render(){ results.replaceChildren(); const q=normalize(input.value.trim()); const entries=ANCESTRALIDADES.map(name=>({title:name,href:ANCESTRALIDADE_LINKS[name]||null,text:''})).concat([{title:'Uma breve história de Pindorama',href:'mundo.html',text:'O Mundo'}], FLORATAS.traits.map((t,i)=>({title:t.title,href:'#traco-'+(i+1),text:t.text}))); const found=entries.filter(e=>!q||normalize(e.title+' '+e.text).includes(q)); if(!found.length){results.textContent='Nenhum resultado encontrado.';return;} for(const e of found){const el=document.createElement(e.href?'a':'div'); if(e.href){el.href=e.href; el.addEventListener('click',()=>dialog.close());} const b=document.createElement('strong'); b.textContent=e.title; el.append(b); if(!e.href){const s=document.createElement('small');s.textContent='Página ainda não implementada';el.append(s);} results.append(el);} }
document.querySelector('#search-open').addEventListener('click',()=>{dialog.showModal();render();input.focus();}); input.addEventListener('input',render); document.querySelector('[data-close]').addEventListener('click',()=>dialog.close());

