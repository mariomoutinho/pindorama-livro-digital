const assert=require('node:assert/strict');
require('./browser.cjs')(async({viewport,navigate,evaluate,until,key,screenshot,delay})=>{
 const names=['Minérios das Profundezas.','Coração Solar.','Esqueleto Metálico.','Mestres da Forja.'];
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);await navigate('muiraquitas.html');
  await until(`document.querySelector('.gallery-image')?.naturalWidth>0`);
  const result=await evaluate(`(()=>{let title=document.querySelector('.ancestry-heading img').getBoundingClientRect();return {overflow:document.documentElement.scrollWidth>innerWidth,paragraphs:document.querySelectorAll('#story p').length,traits:[...document.querySelectorAll('.trait h3')].map(x=>x.textContent),images:document.querySelectorAll('.gallery-thumbnails button').length,titleVisible:title.left>=0&&title.right<=innerWidth+1&&title.height>0,selected:document.querySelector('#ancestry-index [aria-current=page]')?.textContent,heading:document.querySelector('h1').textContent}})()`);
  assert.equal(result.overflow,false);assert.equal(result.paragraphs,5);assert.deepEqual(result.traits,names);assert.equal(result.images,7);assert.equal(result.titleVisible,true);assert.equal(result.selected,'Muiraquitãs');assert.equal(result.heading,'Muiraquitãs');
  const stageHeight=await evaluate(`document.querySelector('.gallery-stage').getBoundingClientRect().height`);
  for(let i=0;i<7;i++){
   await evaluate(`document.querySelectorAll('.gallery-thumbnails button')[${i}].click()`);
   await until(`document.querySelectorAll('.gallery-thumbnails button')[${i}].getAttribute('aria-pressed')==='true'`);
   const art=await evaluate(`(()=>{const img=document.querySelector('.gallery-image'),c=document.createElement('canvas');c.width=c.height=1;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,1,1,0,0,1,1);return {loaded:img.complete&&img.naturalWidth>0,alpha:ctx.getImageData(0,0,1,1).data[3],alt:img.alt,stage:document.querySelector('.gallery-stage').getBoundingClientRect().height}})()`);
   assert.ok(art.loaded&&art.alt);assert.equal(art.alpha,0);assert.equal(art.stage,stageHeight);
  }
  await evaluate(`document.querySelector('.gallery-zoom').focus()`);await key('Home');await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
  await evaluate(`document.querySelector('.gallery-zoom').click()`);assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),true);await key('Escape');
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
