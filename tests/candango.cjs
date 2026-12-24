const assert = require('node:assert/strict');
require('./browser.cjs')(async ({viewport,navigate,evaluate,until,key,delay,command,screenshot}) => {
 for (const width of [360,768,1440]) {
  await viewport(width); await navigate('index.html#floratas');
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="candango.html#candango"]')?.textContent`),'Candango');
  await evaluate(`document.querySelector('.ancestry-open').click();document.querySelector('#ancestry-index a[href="candango.html#candango"]').click()`);
  await until(`location.pathname.endsWith('/candango.html') && document.querySelector('.gallery-image')?.naturalWidth>0`);
  assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);
  assert.equal(await evaluate(`(()=>{const heading=document.querySelector('.ancestry-heading').getBoundingClientRect(),frame=document.querySelector('.top-ornament').getBoundingClientRect(),quote=document.querySelector('.epigraph').getBoundingClientRect();return heading.height<230&&frame.bottom<=quote.top&&quote.top-heading.bottom<45;})()`),true,'Título e moldura compõem um único cabeçalho compacto');
  assert.equal(await evaluate(`parseFloat(getComputedStyle(document.querySelector('#story p')).fontSize)>=18`),true,'Texto mantém tamanho legível');
  assert.equal(await evaluate(`(()=>{const strip=document.querySelector('.gallery-thumbnails').getBoundingClientRect();return [...document.querySelectorAll('.gallery-thumbnails button')].every(button=>{const r=button.getBoundingClientRect();return r.left>=strip.left&&r.right<=strip.right+1;});})()`),true,'Seis miniaturas visíveis sem rolagem lateral');
  assert.equal(await evaluate(`document.querySelectorAll('#story p').length`),5);
  assert.equal(await evaluate(`document.querySelectorAll('#traits-list .trait').length`),4);
  const icons=await evaluate(`(async()=>{const icons=[...document.querySelectorAll('.candango-trait-icon')];icons.forEach(icon=>icon.loading='eager');await Promise.all(icons.map(icon=>icon.decode()));return icons.map(icon=>({src:icon.getAttribute('src'),alt:icon.alt,width:icon.naturalWidth,height:icon.naturalHeight}));})()`);
  assert.equal(icons.length,4); assert.equal(new Set(icons.map(icon=>icon.src)).size,4);
  assert.ok(icons.every(icon=>icon.alt===''&&icon.width===627&&icon.height===627));
  assert.equal(await evaluate(`document.querySelector('#ancestry-index [aria-current=page]').textContent`),'Candango');
  const dimensions=[[656,730],[895,730],[841,730],[537,730],[478,730],[712,730]];
  for(const [i,label] of ['Guerreiro','Mago','Anciã','Cangaceiro','Clériga','Ladino'].entries()) {
   await evaluate(`document.querySelectorAll('.gallery-thumbnails button')[${i}].click()`);
   await until(`document.querySelectorAll('.gallery-thumbnails button')[${i}].getAttribute('aria-pressed')==='true'`);
   assert.equal(await evaluate(`document.querySelectorAll('.gallery-thumbnails button')[${i}].getAttribute('aria-label')`),'Mostrar '+label);
   assert.deepEqual(await evaluate(`(async()=>{const image=new Image();image.src=document.querySelector('.gallery-image').currentSrc;await image.decode();return [image.naturalWidth,image.naturalHeight]})()`),dimensions[i]);
   assert.equal(await evaluate(`getComputedStyle(document.querySelector('.gallery-image')).objectFit`),'contain');
  }
  await evaluate(`document.querySelector('.gallery-previous').click()`); await until(`document.querySelectorAll('.gallery-thumbnails button')[4].getAttribute('aria-pressed')==='true'`);
  await evaluate(`document.querySelector('.gallery-next').click()`); await until(`document.querySelectorAll('.gallery-thumbnails button')[5].getAttribute('aria-pressed')==='true'`);
  await evaluate(`document.querySelector('.gallery-toggle').click()`); assert.equal(await evaluate(`document.querySelector('.gallery-toggle').textContent`),'Retomar alternância');
  await evaluate(`document.querySelector('.gallery-toggle').click()`); assert.equal(await evaluate(`document.querySelector('.gallery-toggle').textContent`),'Pausar alternância');
  await evaluate(`document.querySelector('.gallery-zoom').click()`); assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),true); await key('Escape'); assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),false);
  for(const [q,href] of [['espelunqueiro','#traco-2'],['cordel','candango.html#candango'],['candangos','candango.html#candango']]) {
   await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value=${JSON.stringify(q)};document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
   assert.equal(await evaluate(`document.querySelector('#search-results a')?.getAttribute('href')`),href);
   await evaluate(`document.querySelector('#search-dialog [data-close]').click()`);
  }
  assert.equal(await evaluate(`document.querySelector('a[href="#tracos"]').hash`),'#tracos');
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="index.html#floratas"]').textContent`),'Floratas');
  await evaluate(`document.querySelector('a[href="#tracos"]').click()`); await until(`location.hash==='#tracos'`);
  await evaluate(`document.querySelector('.ancestry-open').click();document.querySelector('#ancestry-index a[href="index.html#floratas"]').click()`);
  await until(`location.pathname.endsWith('/index.html') && location.hash==='#floratas' && document.querySelector('#story p')`);
  await navigate('candango.html#candango'); await until(`document.querySelector('.gallery-image')?.naturalWidth>0`);
  await evaluate(`(async()=>{const images=[...document.querySelectorAll('img[loading="lazy"]')];images.forEach(image=>image.loading='eager');await Promise.all(images.map(image=>image.decode()));})()`);
  await evaluate(`window.scrollTo({top:0,behavior:'instant'});document.activeElement.blur()`); await delay(250);
  await screenshot('candango-'+width,true); console.log('PASS',width);
 }
 await command('Emulation.setScriptExecutionDisabled',{value:true}); await command('Page.navigate',{url:'http://127.0.0.1:'+await evaluate('location.port')+'/candango.html'}); await delay(1200);
 assert.equal(await evaluate(`document.querySelectorAll('#story p').length`),5); assert.equal(await evaluate(`getComputedStyle(document.querySelector('.characters > img')).display !== 'none'`),true);
 assert.equal(await evaluate(`document.querySelectorAll('#traits-list .candango-trait-icon').length`),4);
 console.log('PASS HTML sem scripts');
});
