const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const data={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../content/ancestralidades/iakares.js'),'utf8'),{window:data});const official=JSON.parse(JSON.stringify(data.IAKARES));
require('./browser.cjs')(async browser=>{
 const {viewport,navigate,evaluate,until,key,command,delay,screenshot,artifacts,tap}=browser;
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);await navigate('iakares.html');
  await until(`document.querySelector('[data-gallery].has-gallery')?.ancestryGallery?.animation`);
  const result=await evaluate(`(async()=>{const icons=[...document.querySelectorAll('.trait img')];await Promise.all(icons.map(i=>{i.loading='eager';return i.decode()}));const g=document.querySelector('[data-gallery]').ancestryGallery;return {epigraph:document.querySelector('#epigraph').textContent,paragraphs:[...document.querySelectorAll('#story p')].map(p=>p.textContent),traits:[...document.querySelectorAll('.trait')].map(t=>({title:t.querySelector('h3').textContent,text:t.querySelector('p').textContent,src:t.querySelector('img').getAttribute('src'),loaded:t.querySelector('img').naturalWidth>0})),people:g.items.map(x=>x.alt),peopleLoaded:g.buttons.every(b=>b.firstElementChild.complete&&b.firstElementChild.naturalWidth>0),current:document.querySelector('#ancestry-index [aria-current=page]')?.textContent,overflow:document.documentElement.scrollWidth>innerWidth,heading:document.querySelector('h1').textContent,order:document.querySelector('#epigraph').compareDocumentPosition(document.querySelector('[data-gallery]'))&Node.DOCUMENT_POSITION_FOLLOWING,assets:[...document.images].filter(i=>i.loading!=='lazy').every(i=>i.complete&&i.naturalWidth)}})()`);
  assert.equal(result.epigraph,official.epigraph);assert.deepEqual(result.paragraphs,official.paragraphs);
  assert.deepEqual(result.traits.map(t=>({title:t.title,text:t.text})),official.traits.map(t=>({title:t.title+'.',text:t.text})));
  assert.deepEqual(result.traits.map(t=>t.src.split('/').pop()),['mandibulas.screen.webp','couraca.screen.webp','semiaquatico.screen.webp','emboscada.screen.webp','giro.screen.webp','sangue-frio.screen.webp']);
  assert.ok(result.traits.every(t=>t.loaded));assert.equal(result.people.length,7);assert.ok(result.peopleLoaded);assert.match(result.people[0],/^Cuca/);assert.equal(result.current,'Iakarés');assert.equal(result.heading,'Iakarés');assert.equal(result.overflow,false);assert.ok(result.order);assert.ok(result.assets);
  assert.equal(await evaluate(`document.querySelectorAll('.conveyor-group:not(.conveyor-copy) .conveyor-item').length`),7);
  await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.select(0,true)`);await key('End');await until(`document.activeElement.dataset.index==='6'`);
  await evaluate(`document.activeElement.click()`);await until(`document.querySelector('.art-dialog').open`);await key('Escape');await until(`!document.querySelector('.art-dialog').open`);
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='giro da morte';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-5');await evaluate(`document.querySelector('#search-dialog [data-close]').click()`);
  if(width===390||width===1440){await evaluate(`document.activeElement.blur();scrollTo({top:0,behavior:'instant'})`);await screenshot('iakares-'+width,true);}
  console.log('PASS Iakares '+width+'px: texto, emblemas, catalogo, busca e galeria');
 }
 await viewport(390);await navigate('ancestralidades.html');assert.equal(await evaluate(`document.querySelector('a[href="iakares.html#iakares"] h2')?.textContent`),'Iakarés');
 await navigate('iakares.html');await until(`!!document.querySelector('[data-gallery].has-gallery')`);await evaluate(`document.querySelector('.ancestry-conveyor').scrollIntoView({block:'center',behavior:'instant'});document.activeElement.blur()`);await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});await delay(300);
 await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='running'`);
 await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.buttons[0].click()`);await until(`document.querySelector('.art-dialog').open`);assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState`),'paused');await key('Escape');await until(`!document.querySelector('.art-dialog').open`);await delay(100);await evaluate(`document.activeElement.blur()`);await delay(100);await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='running'`);
 await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='paused'`);await command('Emulation.setEmulatedMedia',{features:[]});
 await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.select(0,true)`);
 const point=await evaluate(`(()=>{const r=document.activeElement.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
 await tap(point.x,point.y);await until(`document.querySelector('.art-dialog').open`);await tap(2,2);await until(`!document.querySelector('.art-dialog').open`);
 for(const page of ['index.html','floratas.html','kai-porah.html','muiraquitas.html','candango.html','jaguaretes.html','oiaras.html','confluidos.html','matuyus.html','humanos.html','mundo.html','divindades.html']){
  await navigate(page);assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index a[href="iakares.html#iakares"]').length`),1);
 }
 await navigate('iakares.html');const pageUrl=await evaluate('location.href');await command('Emulation.setScriptExecutionDisabled',{value:true});await command('Page.navigate',{url:pageUrl});await delay(500);
 assert.equal(await evaluate(`document.querySelectorAll('#story p').length`),7);assert.equal(await evaluate(`document.querySelectorAll('.trait').length`),6);assert.equal(await evaluate(`document.querySelector('[data-gallery]>img').naturalWidth>0`),true);await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('PASS pausa, retomada e movimento reduzido. Capturas: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1});
