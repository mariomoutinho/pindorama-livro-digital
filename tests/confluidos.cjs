const assert=require('node:assert/strict');
const expected=[
 ['Natureza Divina.','natureza-divina.webp','Você recebe +2 em testes de resistência de Vontade contra efeitos mágicos e possui visão na penumbra.'],
 ['Herança Divina.','heranca-divina.webp','Escolha a divindade responsável por sua concepção. Você recebe um de seus poderes concedidos, mesmo que não seja devoto dessa divindade. O Confluído pode se tornar devoto de outra divindade, seguindo normalmente as regras de devoção. O poder recebido por sua Herança Divina não exige o cumprimento das Obrigações e Restrições da divindade responsável por sua concepção.'],
 ['Centelha Divina.','centelha-divina.webp','Uma vez por cena, quando realiza um teste de perícia, você pode gastar 2 PM para receber um bônus de +5 nesse teste. Você deve utilizar esta habilidade antes de realizar a rolagem.'],
 ['Manifestação do Sagrado.','manifestacao-do-sagrado.webp','Você pode gastar 1 PM para manifestar uma aura que carrega características da divindade responsável por sua concepção. Até o final da cena, você recebe +2 em Diplomacia e Intimidação.'],
 ['Entre a Dádiva e a Maldição.','entre-a-dadiva-e-a-maldicao.webp','Você recebe +2 em Religião. Entretanto, sua natureza divina pode ser reconhecida através de suas características sobrenaturais, despertando devoção, temor ou hostilidade, de acordo com as crenças daqueles que o cercam.']
];
require('./browser.cjs')(async({evaluate,navigate,viewport,key,screenshot,delay})=>{
 for(const width of [1440,768,390]){
  await viewport(width);await navigate('confluidos.html');
  await evaluate(`Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))`);
  const result=await evaluate(`(()=>{const img=document.querySelector('.gallery-image'),r=img.getBoundingClientRect();return {title:document.querySelector('h1').textContent,paragraphs:document.querySelectorAll('#story p').length,traits:document.querySelectorAll('.trait').length,overflow:document.documentElement.scrollWidth>innerWidth,ratio:r.width/r.height,natural:img.naturalWidth/img.naturalHeight,float:getComputedStyle(img.closest('.characters')).float,images:[...document.images].every(i=>i.naturalWidth),current:document.querySelector('#ancestry-index a[aria-current=page]').textContent,resources:performance.getEntriesByType('resource').map(e=>e.name)};})()`);
  assert.equal(result.title,'Confluídos');assert.equal(result.paragraphs,5);assert.equal(result.traits,5);assert.equal(result.overflow,false);assert.ok(result.ratio>0);assert.equal(result.float,'none');assert.ok(result.images);assert.equal(result.current,'Confluídos');
  const traits=await evaluate(`[...document.querySelectorAll('.trait')].map(t=>{const img=t.querySelector('img'),ir=img.getBoundingClientRect(),content=t.querySelector('div').getBoundingClientRect(),range=document.createRange();range.selectNodeContents(t.querySelector('p'));return {title:t.querySelector('h3').textContent,src:img.getAttribute('src').split('/').pop(),text:t.querySelector('p').innerText.replace(/\\s+/g,' ').trim(),visible:!!t.getClientRects().length&&getComputedStyle(t).visibility==='visible',loaded:img.complete&&img.naturalWidth===192,ratio:ir.width/ir.height,noOverlap:ir.right<=content.left+1,inside:[...range.getClientRects()].every(r=>r.left>=content.left-1&&r.right<=content.right+1)};})`);
  assert.deepEqual(traits.map(t=>[t.title,t.src,t.text]),expected);
  assert.equal(await evaluate(`[...document.querySelectorAll('.trait img')].every(i=>i.getAttribute('src').includes('/confluidos/emblemas/'))`),true);
  assert.ok(traits.every(t=>t.visible&&t.loaded&&Math.abs(t.ratio-1)<.01&&t.noOverlap&&t.inside),'Medalhões e textos visíveis sem cortes ou sobreposição');
  for(const stem of ['banner','moldura-superior','moldura-inferior','guerreiro-serpente-iridescente','cabecalhos/confluidos'])assert.ok(result.resources.filter(url=>url.includes(stem)&&/\.(small|screen)\.webp/.test(url)).length<=1,stem);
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
