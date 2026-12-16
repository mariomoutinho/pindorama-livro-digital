'use strict';
const content=document.querySelector('#world-sections'),toc=document.querySelector('#world-toc');
for(const section of HISTORIA_PINDORAMA.sections){
  const article=document.createElement('section');article.id=section.id;article.className='chapter-section';
  const h=document.createElement(section.level===3?'h3':'h2');h.textContent=section.title;article.append(h);
  if(section.subtitle){const subtitle=document.createElement('p');subtitle.className='era-subtitle';subtitle.textContent=section.subtitle;article.append(subtitle)}
  section.paragraphs.forEach((text,i)=>{const p=document.createElement('p');p.textContent=text;article.append(p);for(const art of (section.illustrations||[]).filter(a=>a.after===i)){if(art.key==='ventos-primordiais'){const figure=document.createElement('figure');figure.className='wind-cross-figure';const image=document.createElement('img');image.className='wind-cross-image';image.src='assets/images/mundo/historia/era-da-criacao/quatro-ventos.png';image.alt='Emblema sagrado dos Quatro Ventos Primordiais';image.width=1254;image.height=1254;image.loading='lazy';figure.append(image);article.append(figure);continue}if(art.key==='primeiro-sopro'){const image=document.createElement('img');image.className='narrative-art narrative-image '+art.style;image.src='assets/images/mundo/historia/era-da-criacao/primeiro-sopro-atualizado.png';image.alt='Correntes luminosas e ondas de energia percorrem uma paisagem primordial de montanhas e águas.';image.width=1254;image.height=1254;image.loading='lazy';article.append(image);continue}const placeholder=document.createElement('div');placeholder.className='illustration-placeholder narrative-art '+art.style;placeholder.dataset.futureSrc='assets/images/mundo/historia/era-da-criacao/'+art.key+'.webp';placeholder.setAttribute('role','img');placeholder.setAttribute('aria-label','Espaço reservado para ilustração: '+art.label);const mark=document.createElement('span');mark.setAttribute('aria-hidden','true');mark.textContent='❧';placeholder.append(mark);article.append(placeholder)}});
  content.append(article);const li=document.createElement('li'),a=document.createElement('a');if(section.level===3)li.className='toc-subsection';a.href='#'+section.id;a.textContent=section.title;li.append(a);toc.append(li)
}
const sections=[...document.querySelectorAll('.chapter-section')],links=[...toc.querySelectorAll('a')];function select(id){links.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}if(sections.length){select(sections[0].id);const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(visible.length)select(visible[0].target.id)},{rootMargin:'-15% 0px -65% 0px',threshold:0});sections.forEach(s=>observer.observe(s));links.forEach(a=>a.addEventListener('click',()=>select(a.hash.slice(1))))}
const progress=document.querySelector('.reading-progress');function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;const value=max>0?Math.min(100,Math.max(0,Math.round(scrollY/max*100))):100;progress.firstElementChild.style.width=value+'%';progress.setAttribute('aria-valuenow',value)}window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
const dialog=document.querySelector('#search-dialog'),input=document.querySelector('#search-input'),results=document.querySelector('#search-results');const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function render(){results.replaceChildren();const q=normalize(input.value.trim());const entries=[{title:HISTORIA_PINDORAMA.title,href:'#conteudo',text:HISTORIA_PINDORAMA.sections.flatMap(s=>s.paragraphs).join(' ')}].concat(ANCESTRALIDADES.map(name=>({title:name,href:name==='Floratas'?'index.html#floratas':null,text:''})),FLORATAS.traits.map((t,i)=>({title:t.title,href:'index.html#traco-'+(i+1),text:t.text})));const found=entries.filter(e=>!q||normalize(e.title+' '+e.text).includes(q));if(!found.length){results.textContent='Nenhum resultado encontrado.';return}for(const entry of found){const el=document.createElement(entry.href?'a':'div');if(entry.href){el.href=entry.href;el.addEventListener('click',()=>dialog.close())}const strong=document.createElement('strong');strong.textContent=entry.title;el.append(strong);if(!entry.href){const small=document.createElement('small');small.textContent='Página ainda não implementada';el.append(small)}results.append(el)}}
document.querySelector('#search-open').addEventListener('click',()=>{dialog.showModal();render();input.focus()});input.addEventListener('input',render);document.querySelector('[data-close]').addEventListener('click',()=>dialog.close());


// Narração da introdução usa o próprio texto oficial da página.
const introSection=document.querySelector('#introducao');
if(introSection){
  const controls=document.createElement('div');controls.className='narration-controls';
  const play=document.createElement('button');play.type='button';play.className='narration-play';
  const stop=document.createElement('button');stop.type='button';stop.className='narration-stop';stop.textContent='Parar';stop.hidden=true;
  const status=document.createElement('span');status.className='narration-status';status.setAttribute('role','status');
  controls.append(play,stop,status);introSection.append(controls);
  const supported='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let state='idle',generation=0;
  function update(next,message=''){state=next;play.textContent=next==='playing'?'❚❚ Pausar narração':next==='paused'?'▶ Continuar narração':'▶ Ouvir introdução';stop.hidden=next==='idle';status.textContent=message}
  function end(){generation++;window.speechSynthesis.cancel();update('idle')}
  function narrate(){
    const id=++generation;const paragraphs=HISTORIA_PINDORAMA.sections.find(s=>s.id==='introducao').paragraphs;
    function speak(index){if(id!==generation)return;if(index>=paragraphs.length){update('idle','Narração concluída.');return}
      const utterance=new SpeechSynthesisUtterance(paragraphs[index]);utterance.lang='pt-BR';const voices=window.speechSynthesis.getVoices();utterance.voice=voices.find(v=>v.lang.toLowerCase()==='pt-br')||voices.find(v=>v.lang.toLowerCase().startsWith('pt-'))||null;
      utterance.onend=()=>{if(id===generation)speak(index+1)};utterance.onerror=()=>{if(id===generation)update('idle','Não foi possível reproduzir a narração neste navegador.')};window.speechSynthesis.speak(utterance)
    }update('playing');speak(0)
  }
  if(!supported){play.disabled=true;update('idle','Narração indisponível neste navegador.')}
  else{update('idle');play.addEventListener('click',()=>{if(state==='playing'){window.speechSynthesis.pause();update('paused')}else if(state==='paused'){window.speechSynthesis.resume();update('playing')}else narrate()});stop.addEventListener('click',end);window.addEventListener('pagehide',end)}
}



