const assert=require('node:assert/strict');
require('./browser.cjs')(async({evaluate,navigate,viewport,key,screenshot,delay})=>{
 for(const width of [1440,768,390]){
  await viewport(width);await navigate('confluidos.html');
  await evaluate(`Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))`);
  const result=await evaluate(`(()=>{const img=document.querySelector('.characters img'),r=img.getBoundingClientRect();return {title:document.querySelector('h1').textContent,paragraphs:document.querySelectorAll('#story p').length,traits:document.querySelectorAll('.trait').length,overflow:document.documentElement.scrollWidth>innerWidth,ratio:r.width/r.height,natural:img.naturalWidth/img.naturalHeight,float:getComputedStyle(img.parentElement).float,images:[...document.images].every(i=>i.naturalWidth),current:document.querySelector('#ancestry-index a[aria-current=page]').textContent,resources:performance.getEntriesByType('resource').map(e=>e.name)};})()`);
  assert.equal(result.title,'Confluídos');assert.equal(result.paragraphs,5);assert.equal(result.traits,1);assert.equal(result.overflow,false);assert.ok(Math.abs(result.ratio-result.natural)<.01);assert.equal(result.float,width<=768?'none':'right');assert.ok(result.images);assert.equal(result.current,'Confluídos');
  for(const stem of ['banner','moldura-superior','moldura-inferior','personagem-quiantumare','cabecalhos/confluidos'])assert.ok(result.resources.filter(url=>url.includes(stem)&&/\.(small|screen)\.webp/.test(url)).length<=1,stem);
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='heranca divina';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-1');await key('Escape');
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='gestacoes';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#search-results a').textContent`),'Confluídos');await key('Escape');
  await evaluate(`document.querySelector('.ancestry-open').click();document.querySelector('#ancestry-filter').value='confluidos';document.querySelector('#ancestry-filter').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#ancestry-index li:not([hidden]) a').textContent`),'Confluídos');await key('Escape');await delay(250);
  await evaluate(`document.querySelector('.reading-save').click()`);
  assert.equal(await evaluate(`!!localStorage.getItem('pindorama:reading:'+location.pathname)`),true);
  await screenshot('confluidos-'+width,true);
  console.log('PASS Confluídos',width);
 }
 for(const page of ['index.html','kai-porah.html','mundo.html']){
  await viewport(390);await navigate(page);
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="confluidos.html#confluidos"]').textContent`),'Confluídos');
 }
});
