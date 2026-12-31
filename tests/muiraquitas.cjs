const assert=require('node:assert/strict');
const checkGallery=require('./gallery-assertions.cjs');
require('./browser.cjs')(async({viewport,navigate,evaluate,until,key,screenshot,delay})=>{
 const names=['Minérios das Profundezas.','Coração Solar.','Esqueleto Metálico.','Mestres da Forja.'];
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);await navigate('muiraquitas.html');
  await checkGallery({evaluate,until,key},7);
  const result=await evaluate(`(()=>{let title=document.querySelector('.ancestry-heading img').getBoundingClientRect();return {overflow:document.documentElement.scrollWidth>innerWidth,paragraphs:document.querySelectorAll('#story p').length,traits:[...document.querySelectorAll('.trait h3')].map(x=>x.textContent),images:document.querySelector('[data-gallery]').ancestryGallery.buttons.length,titleVisible:title.left>=0&&title.right<=innerWidth+1&&title.height>0,selected:document.querySelector('#ancestry-index [aria-current=page]')?.textContent,heading:document.querySelector('h1').textContent}})()`);
  const emblems=await evaluate(`(async()=>{const icons=[...document.querySelectorAll('.muiraquitas-trait-icon')];await Promise.all(icons.map(i=>{i.loading='eager';return i.decode()}));return icons.map(i=>({src:i.getAttribute('src').split('/').pop(),loaded:i.naturalWidth>0,hidden:i.getAttribute('aria-hidden'),alt:i.alt}))})()`);
  assert.deepEqual(emblems.map(i=>i.src),['minerios-das-profundezas.webp','coracao-solar.webp','esqueleto-metalico.webp','mestres-da-forja.webp']);
  assert.ok(emblems.every(i=>i.loaded&&i.hidden==='true'&&i.alt===''));
  assert.equal(result.overflow,false);assert.equal(result.paragraphs,5);assert.deepEqual(result.traits,names);assert.equal(result.images,7);assert.equal(result.titleVisible,true);assert.equal(result.selected,'Muiraquitãs');assert.equal(result.heading,'Muiraquitãs');
  assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.buttons.every(button=>{const img=button.firstElementChild,c=document.createElement('canvas');c.width=c.height=1;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,1,1,0,0,1,1);return ctx.getImageData(0,0,1,1).data[3]===0;})`),true,'Transparência preservada nas sete artes');
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='minerios das profundezas';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-1');await key('Escape');await key('Escape');await delay(200);
  if(width===390||width===1440){await evaluate(`document.activeElement.blur()`);await screenshot('muiraquitas-'+width,true);}
  console.log('PASS Muiraquitãs',width);
 }
 for(const page of ['index.html','kai-porah.html','confluidos.html','mundo.html']){
  await viewport(390);await navigate(page);
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="muiraquitas.html#muiraquitas"]').textContent`),'Muiraquitãs');
 }
});
