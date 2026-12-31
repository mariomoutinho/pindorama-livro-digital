const assert=require('node:assert/strict');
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
  assert.equal(await evaluate(`document.querySelectorAll('.class-stat').length`),5);
  assert.equal(await evaluate(`document.querySelector('.class-hero').naturalWidth>0`),true);
  await evaluate(`document.querySelector('[data-range="6"]').click()`);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.levels>li:not([hidden])')].map(x=>+x.dataset.level)`),[6,7,8,9,10]);
  await evaluate(`document.querySelector('[data-range="all"]').click();document.querySelector('.levels>li:nth-child(20) details').open=true`);
  assert.ok((await evaluate(`document.querySelector('.levels>li:nth-child(20)').textContent`)).includes('100'));
  await evaluate(`document.querySelector('.class-accordions details').open=true`);
  assert.equal(await evaluate(`document.querySelector('.class-accordions details').open`),true);
  for(const id of ['visao-geral','caracteristicas','progressao','poderes'])assert.equal(await evaluate(`!!document.querySelector('#${id}')`),true);
  console.log('PASS classes: '+width+' × '+height);
 }
 await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await navigate('index.html');await evaluate(`document.querySelector('#capitulo-classes').scrollIntoView({behavior:'instant'})`);await delay(250);await screenshot('01-sumario');
 await navigate('classes.html');await screenshot('02-catalogo');
 await navigate('xama.html');await screenshot('03-xama');
 for(const [n,id] of [['04','caracteristicas'],['05','progressao'],['06','poderes']]){await evaluate(`document.querySelector('#${id}').scrollIntoView({behavior:'instant'})`);await delay(250);assert.ok(await evaluate(`document.querySelector('.class-nav').getBoundingClientRect().top < 100`),'Navegação aderente');await screenshot(n+'-'+id);}
 await command('Emulation.setScriptExecutionDisabled',{value:true});
 await command('Page.navigate',{url:await evaluate(`new URL('xama.html',location.href).href`)});await delay(500);
 assert.equal(await evaluate(`document.querySelectorAll('.levels>li').length`),20);
 assert.equal(await evaluate(`document.querySelectorAll('.class-nav a').length`),4);
 await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('Capturas 390 × 844: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1});
