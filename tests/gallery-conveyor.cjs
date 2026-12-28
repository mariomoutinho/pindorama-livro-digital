const assert=require('node:assert/strict');
const checkGallery=require('./gallery-assertions.cjs');
const pages=[['floratas.html',7],['kai-porah.html',9],['confluidos.html',7],['muiraquitas.html',7],['candango.html',6]];
require('./browser.cjs')(async browser=>{
 const {evaluate,until,navigate,viewport,key,command,delay,screenshot}=browser;
 const heights=new Map();
 for(const width of [360,768,1440])for(const [page,count] of pages){
  await viewport(width);await navigate(page);const gallery=await checkGallery(browser,count);
  if(heights.has(width))assert.ok(Math.abs(heights.get(width)-gallery.height)<=2,'Mesma altura nas cinco ancestralidades');
  else heights.set(width,gallery.height);
  await delay(80);
  await evaluate(`document.activeElement.blur();document.querySelector('.ancestry-conveyor').scrollIntoView({block:'center',behavior:'instant'})`);
  await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
  await delay(80);
  await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='running'`,'Movimento automático');
  const time=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`);await delay(180);
  assert.ok(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`)>time+80,'Esteira se desloca continuamente');
  const loop=await evaluate(`(()=>{const g=document.querySelector('[data-gallery]').ancestryGallery,first=g.group.getBoundingClientRect(),copy=g.track.children[1].getBoundingClientRect();return {distance:copy.left-first.left,width:first.width,items:[...g.track.children[1].querySelectorAll('img')].map(image=>image.getAttribute('src')),original:g.buttons.map(button=>button.firstElementChild.getAttribute('src'))};})()`);
  assert.ok(Math.abs(loop.distance-loop.width)<1,'Grupos consecutivos sem espaço extra na emenda');assert.deepEqual(loop.items,loop.original);
  const point=await evaluate(`(()=>{const r=document.querySelector('.conveyor-viewport').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  await command('Input.dispatchMouseEvent',{type:'mouseMoved',...point});await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='paused'`);
  const stopped=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`);await delay(100);
  assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`),stopped,'Ponteiro suspende o movimento');
  await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
  await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.select(0,true)`);
  assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState`),'paused','Foco suspende o movimento');
  if(width===360){
   await evaluate(`document.activeElement.blur();document.querySelector('[data-gallery]').ancestryGallery.seek(0)`);
   await delay(50);const before=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.offset()`);
   const start=await evaluate(`(()=>{const r=document.querySelector('.conveyor-viewport').getBoundingClientRect();return {x:r.left+r.width*.8,y:r.top+r.height*.55};})()`);
   await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});
   for(let i=1;i<=5;i++)await command('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:start.x-i*20,y:start.y}]});
   await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const after=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.offset()`);
   assert.ok(after-before>60,`Arraste desloca a esteira (${before} → ${after})`);assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),false,'Arraste não abre zoom');
   await delay(400);
  }
  await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await evaluate(`document.activeElement.blur()`);await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='paused'`);
  const reduced=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`);await delay(100);
  assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`),reduced,'Preferência por movimento reduzido respeitada');
  await command('Emulation.setEmulatedMedia',{features:[]});
  await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.select(0,true)`);
  if(width===360||width===1440)await screenshot('esteira-'+page.replace('.html','')+'-'+width);
  console.log('PASS esteira',page,width,'px; artes com',gallery.height,'px de altura');
 }
 // Conteúdo alternativo permanece visível em todas as páginas sem JavaScript.
 await viewport(360);
 for(const [page]of pages){
  const url=await evaluate(`new URL(${JSON.stringify(page)},location.href).href`);
  await command('Emulation.setScriptExecutionDisabled',{value:true});await command('Page.navigate',{url});
  await until(`document.readyState==='complete'`);
  assert.equal(await evaluate(`(()=>{const image=document.querySelector('[data-gallery] > img');return image.complete&&image.naturalWidth>0&&getComputedStyle(image).display!=='none';})()`),true,'Fallback sem JavaScript: '+page);
  await command('Emulation.setScriptExecutionDisabled',{value:false});
 }
 console.log('PASS imagens estáticas sem JavaScript nas cinco páginas');
});
