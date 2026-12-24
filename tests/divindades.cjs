const assert=require('node:assert/strict');
require('./browser.cjs')(async({evaluate,navigate,viewport,key,delay,screenshot})=>{
 for(const width of [1440,768,390,320]){
  await viewport(width);await navigate('divindades.html');
  assert.equal(await evaluate(`document.querySelectorAll('.deity-section').length`),20);
  assert.equal(await evaluate(`document.querySelectorAll('tbody tr').length`),20);
  assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);
  assert.equal(await evaluate(`[...document.querySelectorAll('.world-sidebar a')].every(a=>document.querySelector(a.hash))`),true);
  assert.equal(await evaluate(`document.querySelector('#aelohim').textContent.includes('Coragem Total') && document.querySelector('tbody tr').textContent.includes('Coragem Inabalável')`),true);
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='dominio das transformacoes';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`[...document.querySelectorAll('#search-results a')].some(a=>a.getAttribute('href')==='#kiantumere')`),true);
  await key('Escape');await key('Escape');await delay(100);assert.equal(await evaluate(`document.querySelector('#search-dialog').open`),false);
  await evaluate(`document.querySelector('.reading-save').click()`);assert.equal(await evaluate(`!!localStorage.getItem('pindorama:reading:'+location.pathname)`),true);
  await screenshot('divindades-'+width);
  console.log('PASS divindades',width);
 }
 for(const page of ['index.html','mundo.html','kai-porah.html','confluidos.html']){
  await viewport(390);await navigate(page);
  assert.equal(await evaluate(`document.querySelector('.topbar a[href="divindades.html#conteudo"]')!==null`),true);
  assert.equal(await evaluate(`document.querySelector('.mobile-dock [data-section=divine]').getAttribute('href')`),'divindades.html#conteudo');
 }
 await navigate('confluidos.html');assert.equal(await evaluate(`document.querySelector('a[href="divindades.html#poderes-concedidos"]')!==null`),true);
});
