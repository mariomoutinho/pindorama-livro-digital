const assert=require('node:assert/strict');
require('./browser.cjs')(async({viewport,navigate,evaluate,until,command,screenshot,delay,root})=>{
 const titles=['Pequeno Enganador.','Seres da Mata.','Magia Natural.','Empatia com Animais.','Encantáveis.'];
 const files=['pequeno-enganador','seres-da-mata','magia-natural','empatia-animais','encantaveis'];
 for(const width of [320,390,768,1440]){
  await viewport(width);await navigate('kai-porah.html');
  const icons=await evaluate(`(async()=>{const images=[...document.querySelectorAll('.trait img.kai-medallion')];await Promise.all(images.map(i=>{i.loading='eager';return i.decode()}));return images.map(i=>{const r=i.getBoundingClientRect();return {title:i.closest('.trait').querySelector('h3').textContent,src:i.getAttribute('src'),loaded:i.naturalWidth>0,width:r.width,height:r.height,hidden:i.getAttribute('aria-hidden'),alt:i.alt}})})()`);
  assert.deepEqual(icons.map(i=>i.title),titles);
  assert.deepEqual(icons.map(i=>i.src.split('/').pop()),files.map(f=>f+'.webp'));
  assert.ok(icons.every(i=>i.loaded&&i.width>=40&&i.height>=40&&i.hidden==='true'&&i.alt===''));
  assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
  await evaluate(`document.querySelector('#tracos').scrollIntoView({block:'start',behavior:'instant'})`);await delay(100);
  if(width===390||width===1440)await screenshot('kai-tracos-'+width);
 }
 const fileUrl='file:///'+root.replaceAll('\\','/')+'/kai-porah.html';
 await command('Page.navigate',{url:encodeURI(fileUrl)});await until(`document.readyState==='complete'&&document.querySelectorAll('img.kai-medallion').length===5`);
 assert.equal(await evaluate(`Promise.all([...document.querySelectorAll('img.kai-medallion')].map(i=>{i.loading='eager';return i.decode()})).then(()=>true)`),true);
 console.log('PASS cinco emblemas em quatro larguras e abertura local');
}).catch(error=>{console.error(error);process.exitCode=1});
