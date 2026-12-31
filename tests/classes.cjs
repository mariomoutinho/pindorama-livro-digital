const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),source={window:{}};
for(const file of ['xama.js','xama-oficial.js','xama-poderes.js','xama-quadros.js'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../content/classes',file),'utf8'),source);
require('./browser.cjs')(async({command,evaluate,navigate,delay,screenshot,artifacts})=>{
 const sizes=[[320,568],[360,800],[375,812],[390,844],[412,915],[430,932],[768,1024],[1440,900]];
 for(const [width,height] of sizes){
  await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=768});
  for(const page of ['index.html','classes.html','xama.html']){
   await navigate(page);assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'),false,`${page} ${width}px`);
   assert.equal(await evaluate(`document.querySelector('.chapters-submenu a[href="classes.html"]')!==null`),true);
  }
  assert.equal(await evaluate(`document.querySelectorAll('.levels>li').length`),20);
  assert.equal(await evaluate(`document.querySelectorAll('.class-accordions details').length`),9);
  assert.equal(await evaluate(`document.querySelectorAll('#power-list .power').length`),28);
  assert.equal(await evaluate(`document.querySelectorAll('#visao-geral > p:not(.class-pending)').length`),10);
  assert.equal(await evaluate(`document.querySelectorAll('.class-stat').length`),5);
  assert.equal(await evaluate(`document.querySelector('.class-hero').naturalWidth>0`),true);
  await evaluate(`document.querySelector('[data-range="6"]').click()`);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.levels>li:not([hidden])')].map(x=>+x.dataset.level)`),[6,7,8,9,10]);
  await evaluate(`document.querySelector('[data-range="all"]').click();document.querySelector('.levels>li:nth-child(20) details').open=true`);
  assert.ok((await evaluate(`document.querySelector('.levels>li:nth-child(20)').textContent`)).includes('100'));
  for(let n=1;n<=20;n++){
   const value=await evaluate(`document.querySelector('.levels>li:nth-child(${n})').textContent`);
   assert.ok(value.includes('Magias conhecidas: '+(3+Math.floor(n/2)+Math.floor(n/4))));
   assert.ok(value.includes('Círculo máximo: '+(1+Math.floor((n-1)/4))+'º'));
   assert.ok(value.includes('Poderes de classe adquiridos: '+(n-1)));
   assert.ok(value.includes('PV: '+(16+4*(n-1))+' + '+n+' × Constituição'));
   assert.ok(value.includes('PM: '+5*n+' + Sabedoria'));
  }
  await evaluate(`document.querySelector('.class-accordions details').open=true`);
  assert.equal(await evaluate(`document.querySelector('.class-accordions details').open`),true);
  for(const id of ['visao-geral','caracteristicas','progressao','poderes'])assert.equal(await evaluate(`!!document.querySelector('#${id}')`),true);
  console.log('PASS classes: '+width+' × '+height);
 }
 await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await navigate('xama.html');
 for(const [i,text] of source.window.PINDORAMA_CLASSES[0].introduction.entries())assert.equal(await evaluate(`document.querySelectorAll('#visao-geral > p:not(.class-pending)')[${i}].textContent`),text);
 for(const ability of source.window.PINDORAMA_CLASSES[0].abilities){assert.deepEqual(await evaluate(`[...document.querySelectorAll('#habilidade-${ability.id} > div > p')].map(x=>x.textContent)`),Array.from(ability.text));}
 for(const power of source.window.XAMA_PODERES){assert.deepEqual(await evaluate(`[...document.querySelectorAll('#poder-${power.id} > div > p')].slice(0,${power.text.length}).map(x=>x.textContent)`),Array.from(power.text));}
 await evaluate(`document.querySelector('#power-search').value='equInOcios';document.querySelector('#power-search').dispatchEvent(new Event('input'))`);
 assert.deepEqual(await evaluate(`[...document.querySelectorAll('.power:not([hidden])')].map(x=>x.dataset.name)`),['Espírito dos Equinócios']);
 await evaluate(`document.querySelector('#power-search').value='';document.querySelector('#power-search').dispatchEvent(new Event('input'));document.querySelector('#power-category').value='Auras';document.querySelector('#power-category').dispatchEvent(new Event('input'))`);
 assert.equal(await evaluate(`document.querySelectorAll('.power:not([hidden])').length`),4);
 await evaluate(`document.querySelector('#power-category').value='';document.querySelector('#power-category').dispatchEvent(new Event('input'));document.querySelector('#power-level').value='3';document.querySelector('#power-level').dispatchEvent(new Event('input'))`);
 assert.equal(await evaluate(`document.querySelectorAll('.power:not([hidden])').length`),4);
 await evaluate(`document.querySelector('#power-level').value='';document.querySelector('#power-level').dispatchEvent(new Event('input'));document.querySelector('a[href="#habilidade-existencia"]').click()`);
 assert.equal(await evaluate(`document.querySelector('#habilidade-existencia').open`),true);
 assert.equal(await evaluate(`document.querySelectorAll('#quadro-espiritos section').length`),5);
 await navigate('index.html');await evaluate(`document.querySelector('#capitulo-classes').scrollIntoView({behavior:'instant'})`);await delay(250);await screenshot('01-sumario');
 await navigate('classes.html');await screenshot('02-catalogo');
 await navigate('xama.html');await screenshot('03-xama');
 for(const [n,id] of [['04','caracteristicas'],['05','progressao'],['06','poderes']]){await evaluate(`document.querySelector('#${id}').scrollIntoView({behavior:'instant'})`);await delay(250);assert.ok(await evaluate(`document.querySelector('.class-nav').getBoundingClientRect().top < 100`),'Navegação aderente');await screenshot(n+'-'+id);}
 for(const [id,name] of [['poder-aspecto-inverno','07-poder-expandido'],['poder-companheiro','08-quadro-companheiro'],['poder-chamado','09-quadro-espiritos']]){await evaluate(`(()=>{document.querySelector('#${id}').open=true;const box=document.querySelector('#${id} .reference-box');box?.setAttribute('open','');(box||document.querySelector('#${id}')).scrollIntoView({behavior:'instant'})})()`);await delay(250);await screenshot(name);}
 await command('Emulation.setScriptExecutionDisabled',{value:true});
 await command('Page.navigate',{url:await evaluate(`new URL('xama.html',location.href).href`)});await delay(500);
 assert.equal(await evaluate(`document.querySelectorAll('.levels>li').length`),20);
 assert.equal(await evaluate(`document.querySelectorAll('.class-nav a').length`),4);
 await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('Capturas 390 × 844: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1});
