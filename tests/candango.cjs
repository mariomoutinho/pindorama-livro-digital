const assert = require('node:assert/strict');
const checkGallery = require('./gallery-assertions.cjs');
require('./browser.cjs')(async ({viewport,navigate,evaluate,until,key,delay,command,screenshot}) => {
 for (const width of [360,768,1440,1902]) {
  await viewport(width); await navigate('floratas.html#floratas');
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="candango.html#candango"]')?.textContent`),'Candango');
  await evaluate(`document.querySelector('.ancestry-open').click();document.querySelector('#ancestry-index a[href="candango.html#candango"]').click()`);
  await until(`location.pathname.endsWith('/candango.html') && document.querySelector('.gallery-image')?.naturalWidth>0`);
  await checkGallery({evaluate,until,key},6);
  assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);
  const border=await evaluate(`(()=>{const page=document.querySelector('.page').getBoundingClientRect(),frame=document.querySelector('.page > .top-ornament').getBoundingClientRect(),heading=document.querySelector('.ancestry-heading').getBoundingClientRect();return {pageWidth:page.width,width:frame.width,height:frame.height,left:frame.left-page.left,right:frame.right-page.right,titleBelowCrown:heading.top>=frame.top+frame.width*.082};})()`);
  assert.ok(Math.abs(border.width-border.pageWidth)<1&&Math.abs(border.left)<1&&Math.abs(border.right)<1,'Moldura preenche a largura do pergaminho');
  assert.ok(Math.abs(border.height-border.width*492/1500)<1,'Nova moldura mantém a proporção original');
  assert.equal(border.titleBelowCrown,true,'Título fica abaixo do ornamento central');
  assert.equal(await evaluate(`(()=>{const frame=document.querySelector('.page > .top-ornament').getBoundingClientRect(),inset=frame.width*.08;return [...document.querySelectorAll('.epigraph,#story p')].every(block=>{const r=block.getBoundingClientRect();return r.top>=frame.bottom||(r.left>=frame.left+inset&&r.right<=frame.right-inset);});})()`),true,'Texto permanece dentro da área livre da moldura');
  assert.equal(await evaluate(`parseFloat(getComputedStyle(document.querySelector('#story p')).fontSize)>=18`),true,'Texto mantém tamanho legível');
  assert.equal(await evaluate(`document.querySelectorAll('#story p').length`),5);
  assert.equal(await evaluate(`document.querySelectorAll('#traits-list .trait').length`),4);
  const icons=await evaluate(`(async()=>{const icons=[...document.querySelectorAll('.candango-trait-icon')];icons.forEach(icon=>icon.loading='eager');await Promise.all(icons.map(icon=>icon.decode()));return icons.map(icon=>({src:icon.getAttribute('src'),alt:icon.alt,width:icon.naturalWidth,height:icon.naturalHeight}));})()`);
  assert.equal(icons.length,4); assert.equal(new Set(icons.map(icon=>icon.src)).size,4);
  assert.deepEqual(icons.map(icon=>icon.src.split('/').pop()),['sobrevivente-implacavel.webp','espelunqueiro.webp','pequenos-ligeiros.webp','faro.webp']);
  assert.ok(icons.every(icon=>icon.src.includes('/candango/emblemas/')));
  assert.ok(icons.every(icon=>icon.alt===''&&icon.width===264&&icon.height===264));
  assert.equal(await evaluate(`document.querySelectorAll('[data-gallery="candango"] figcaption').length`),0,'Galeria sem nomes visíveis');
  assert.equal(await evaluate(`document.querySelector('#ancestry-index [aria-current=page]').textContent`),'Candango');
  const dimensions=[[667,730],[667,730],[841,730],[537,730],[478,730],[712,730]];
  for(let i=0;i<dimensions.length;i++) {
   const resource=await evaluate(`(async()=>{const image=new Image();image.src=document.querySelector('[data-gallery]').ancestryGallery.buttons[${i}].firstElementChild.currentSrc;await image.decode();return {src:image.src,dimensions:[image.naturalWidth,image.naturalHeight]}})()`);
   if(i===1)assert.match(resource.src,/feiticeiro-rato-vento-verde(?:\.small)?\.webp$/);
   assert.deepEqual(resource.dimensions,i===1&&resource.src.endsWith('.small.webp')?[329,360]:dimensions[i]);
   assert.equal(await evaluate(`getComputedStyle(document.querySelector('.gallery-image')).objectFit`),'contain');
  }
  assert.equal(await evaluate(`document.querySelector('.gallery-toggle')`),null,'Botão de pausa removido');
  for(const [q,href] of [['espelunqueiro','#traco-2'],['cordel','candango.html#candango'],['candangos','candango.html#candango']]) {
   await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value=${JSON.stringify(q)};document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
   assert.equal(await evaluate(`document.querySelector('#search-results a')?.getAttribute('href')`),href);
   await evaluate(`document.querySelector('#search-dialog [data-close]').click()`);
  }
  assert.equal(await evaluate(`document.querySelector('a[href="#tracos"]').hash`),'#tracos');
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="floratas.html#floratas"]').textContent`),'Floratas');
  await evaluate(`document.querySelector('a[href="#tracos"]').click()`); await until(`location.hash==='#tracos'`);
  await evaluate(`document.querySelector('.ancestry-open').click();document.querySelector('#ancestry-index a[href="floratas.html#floratas"]').click()`);
  await until(`location.pathname.endsWith('/floratas.html') && location.hash==='#floratas' && document.querySelector('#story p')`);
  await navigate('candango.html#candango'); await until(`document.querySelector('.gallery-image')?.naturalWidth>0`);
  await evaluate(`(async()=>{const images=[...document.querySelectorAll('img[loading="lazy"]')];images.forEach(image=>image.loading='eager');await Promise.all(images.map(image=>image.decode()));})()`);
  await evaluate(`window.scrollTo({top:0,behavior:'instant'});document.activeElement.blur()`); await delay(250);
  await screenshot('candango-abertura-'+width); await screenshot('candango-'+width,true);
  console.log('PASS',width,'px; moldura',border.width.toFixed(0)+'x'+border.height.toFixed(1),'px (100% do pergaminho)');
 }
 await command('Emulation.setScriptExecutionDisabled',{value:true}); await command('Page.navigate',{url:'http://127.0.0.1:'+await evaluate('location.port')+'/candango.html'}); await delay(1200);
 assert.equal(await evaluate(`document.querySelectorAll('#story p').length`),5); assert.equal(await evaluate(`getComputedStyle(document.querySelector('.characters > img')).display !== 'none'`),true);
 assert.equal(await evaluate(`document.querySelectorAll('#traits-list .candango-trait-icon').length`),4);
 console.log('PASS HTML sem scripts');
});
