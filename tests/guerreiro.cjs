const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),source={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../content/classes/guerreiro.js'),'utf8'),source);
const g=source.window.GUERREIRO;
require('./browser.cjs')(async({command,evaluate,navigate,until,delay,screenshot,key,artifacts})=>{
 for(const [width,height] of [[320,568],[360,800],[390,844],[412,915],[430,932],[768,1024],[1440,900]]){
  await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=768});
  await navigate('guerreiro.html');
  assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false,'sem rolagem horizontal '+width);
  assert.equal(await evaluate(`document.querySelectorAll('.warrior-nav a').length`),6);
  assert.equal(await evaluate(`document.querySelectorAll('.levels>li').length`),20);
  for(const [id,n] of [['posturas',15],['aprimoramentos',27],['poderes',24]])assert.equal(await evaluate(`document.querySelectorAll('#lista-${id}>details').length`),n);
  assert.equal(await evaluate(`document.querySelectorAll('.class-accordions>details').length`),10);
  assert.deepEqual(await evaluate(`(()=>{const all=[...document.querySelectorAll('[id]')].map(x=>x.id);return all.filter((v,i)=>all.indexOf(v)!==i)})()`),[],'IDs únicos');
  assert.equal(await evaluate(`document.querySelector('.class-hero').naturalWidth>0`),true);
  assert.equal(await evaluate(`document.querySelector('#caracteristicas').textContent.includes('Natureza das habilidades')`),false);
  assert.equal(await evaluate(`document.querySelector('#ataque-elemental').textContent.includes('considerado não mágico')`),true);
  await until(`!!document.querySelector('[data-gallery="guerreiro"]').ancestryGallery`,'Galeria');
  console.log('PASS Guerreiro '+width+' × '+height);
 }
 for(const group of [g.abilities,g.posturas,g.aprimoramentos,g.poderes])for(const item of group){
  const actual=await evaluate(`[...document.querySelectorAll('#${item.id}>div>p, #${item.id}>div>.elemental>p')].map(x=>x.textContent)`);
  assert.deepEqual(actual,Array.from(item.text),item.name);
 }
 for(const p of g.progression)assert.ok((await evaluate(`document.querySelector('.levels>li:nth-child(${p.level})').textContent`)).includes(p.text));
 await evaluate(`document.querySelector('[data-filter="posturas"] [data-query]').value='ariete';document.querySelector('[data-filter="posturas"] [data-query]').dispatchEvent(new Event('input'))`);
 assert.equal(await evaluate(`document.querySelectorAll('#lista-posturas>details:not([hidden])').length`),1);
 await evaluate(`document.querySelector('[data-filter="posturas"] [data-clear]').click();location.hash='#ataque-elemental'`);await delay(200);
 assert.equal(await evaluate(`document.querySelector('#ataque-elemental').open`),true);
 assert.equal(await evaluate(`document.querySelectorAll('#ataque-elemental .elemental').length`),4);
 await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='ariete implacavel';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
 await until(`!!document.querySelector('#search-results a[href="guerreiro.html#postura-ariete-implacavel"]')`,'Busca global');await key('Escape');
 await evaluate(`document.querySelector('[data-gallery="guerreiro"] .conveyor-item').click()`);assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),true);await key('Escape');
 await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await navigate('classes.html');await screenshot('01-catalogo');await navigate('guerreiro.html');await screenshot('02-abertura');
 for(const [id,name] of [['caracteristicas','04-caracteristicas'],['progressao','05-progressao'],['posturas','06-posturas'],['ataque-especial','07-ataque-especial'],['ataque-elemental','08-ataque-elemental'],['poderes','09-poderes']]){
  await evaluate(`(()=>{const el=document.getElementById('${id}');if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({behavior:'instant'})})()`);await delay(180);await screenshot(name);
 }
 await evaluate(`document.querySelector('[data-gallery="guerreiro"]').scrollIntoView({behavior:'instant'})`);await delay(300);await screenshot('03-galeria');
 await command('Emulation.setScriptExecutionDisabled',{value:true});await command('Page.navigate',{url:await evaluate(`new URL('guerreiro.html',location.href).href`)});await delay(400);
 assert.equal(await evaluate(`document.querySelectorAll('#lista-aprimoramentos details').length`),27);
 await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('Capturas Guerreiro: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1});
