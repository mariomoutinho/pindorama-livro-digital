const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const official=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/matuyus.json'),'utf8'));
const expected=official.traits.map(t=>({title:t.title,paragraphs:t.paragraphs.map(p=>p.replaceAll('**',''))}));
const checkGallery=require('./gallery-assertions.cjs');
require('./browser.cjs')(async browser=>{
 const {navigate,viewport,evaluate,until,key,delay,command,screenshot,artifacts}=browser;
 for(const width of [320,390,768,1024,1440,1920]){
  await viewport(width);await navigate('matuyus.html');
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('#story>p')].map(p=>p.textContent)`),official.paragraphs);
  assert.equal(await evaluate(`document.querySelector('#epigraph').textContent`),official.epigraph);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.trait')].map(t=>({title:t.querySelector('h3').textContent,paragraphs:[...t.querySelectorAll('p')].map(p=>p.textContent)}))`),expected);
  assert.equal(await evaluate(`document.querySelectorAll('.curupira-form .curupira-powers .trait').length`),4);
  assert.equal(await evaluate(`(()=>{const e=document.querySelector('#epigraph'),g=document.querySelector('[data-gallery]'),s=document.querySelector('#story');return !!(e.compareDocumentPosition(g)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(g.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING)&&g.getBoundingClientRect().bottom<=s.getBoundingClientRect().top;})()`),true,'Epigrafe, esteira e texto em sequencia');
  await checkGallery(browser,3);
  if(width===390){
  await navigate('matuyus.html');await until(`document.querySelector('[data-gallery].has-gallery')?.ancestryGallery?.animation`);
  await evaluate(`document.activeElement.blur();document.querySelector('.ancestry-conveyor').scrollIntoView({block:'center',behavior:'instant'})`);
  await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
  await delay(100);await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.syncMotion()`);
  await delay(800);
  await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='running'`);
  const before=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`);await delay(160);
  assert.ok(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`)>before+60);
  await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.buttons[0].click()`);await until(`document.querySelector('.art-dialog').open`);
  assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState`),'paused');
  await key('Escape');await until(`!document.querySelector('.art-dialog').open`);await delay(100);
  await evaluate(`document.activeElement.blur()`);await delay(100);await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='running'`);
  await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='paused'`);
  await command('Emulation.setEmulatedMedia',{features:[]});
  }
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='limite de gasto';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-5');await evaluate(`document.querySelector('#search-dialog [data-close]').click()`);await until(`!document.querySelector('#search-dialog').open`);
  if(width===390||width===1440){await evaluate(`scrollTo({top:0,behavior:'instant'})`);await screenshot('matuyus-'+width,true);}
  console.log('PASS Matuyus '+width+'px: conteudo, ordem, esteira, ampliacao e movimento reduzido');
 }
 await navigate('matuyus.html');const url=await evaluate('location.href');await command('Emulation.setScriptExecutionDisabled',{value:true});await command('Page.navigate',{url});await delay(500);
 assert.equal(await evaluate(`document.querySelectorAll('#story>p').length`),7);
 assert.equal(await evaluate(`getComputedStyle(document.querySelector('.characters>img')).display`),'block');
 await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('PASS conteudo e imagem sem JavaScript. Capturas: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1;});
