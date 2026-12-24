const assert=require('node:assert/strict');
require('./browser.cjs')(async({viewport,navigate,evaluate,until,key,screenshot,command,delay})=>{
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);await navigate('kai-porah.html');
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#story p')).textAlign`),width<=768?'justify':'start');
  if(width<=768)assert.equal(await evaluate(`getComputedStyle(document.querySelector('.trait>div')).textAlign`),'justify');
  assert.equal(await evaluate(`document.querySelectorAll('[data-gallery="kai-porah"] .gallery-thumbnails button').length`),9);
  const stageHeight=await evaluate(`document.querySelector('.gallery-stage').getBoundingClientRect().height`);
  for(let i=0;i<7;i++){
   await evaluate(`document.querySelectorAll('.gallery-thumbnails button')[${i}].click()`);
   await until(`document.querySelectorAll('.gallery-thumbnails button')[${i}].getAttribute('aria-pressed')==='true'`);
   assert.equal(await evaluate(`document.querySelector('.gallery-stage').getBoundingClientRect().height`),stageHeight);
   assert.equal(await evaluate(`document.querySelector('.gallery-image').naturalWidth>0 && document.querySelector('.gallery-image').alt.length>0`),true);
  }
  await evaluate(`document.querySelector('.gallery-thumbnails button:last-child').click()`);
  await until(`document.querySelector('.gallery-image').getAttribute('src').includes('kaiporah12-transparente')`);
  const result=await evaluate(`(()=>{const img=document.querySelector('.gallery-image'),r=img.getBoundingClientRect(),c=document.createElement('canvas');c.width=c.height=1;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,1,1,0,0,1,1);return {loaded:img.complete&&img.naturalWidth>0,alpha:ctx.getImageData(0,0,1,1).data[3],overflow:document.documentElement.scrollWidth>innerWidth,visible:r.width>0&&r.height>0,first:document.querySelector('.gallery-thumbnails button:last-child').getAttribute('aria-pressed')}})()`);
  assert.equal(result.loaded,true);assert.equal(result.alpha,0);assert.equal(result.overflow,false);assert.equal(result.visible,true);assert.equal(result.first,'true');
  await evaluate(`document.querySelector('.gallery-zoom').click()`);
  assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),true);await key('Escape');
  await evaluate(`document.querySelector('.gallery-thumbnails button:first-child').click()`);await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
  await evaluate(`document.querySelector('.gallery-zoom').focus()`);await key('ArrowRight');await until(`document.querySelector('.gallery-thumbnails button:nth-child(2)').getAttribute('aria-pressed')==='true'`);await key('Home');await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
  if(width===390){
   await evaluate(`document.querySelector('.gallery-zoom').scrollIntoView({block:'center',behavior:'instant'})`);await delay(200);
   const p=await evaluate(`(()=>{const r=document.querySelector('.gallery-zoom').getBoundingClientRect();return {x:r.left+r.width*.8,y:r.top+r.height*.5,dx:r.width*.6}})()`);
   await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});
   for(let step=1;step<=4;step++)await command('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p.x-p.dx*step/4,y:p.y}]});
   await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await until(`document.querySelector('.gallery-thumbnails button:nth-child(2)').getAttribute('aria-pressed')==='true'`);
   assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),false);
   await evaluate(`document.querySelector('.gallery-thumbnails button:first-child').click()`);await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
   await evaluate(`scrollTo({top:0,behavior:'instant'})`);
  }
  await new Promise(resolve=>setTimeout(resolve,250));
  await evaluate(`document.activeElement.blur()`);
  assert.equal(await evaluate(`(()=>{const a=document.querySelector('.gallery-thumbnails button:first-child').getBoundingClientRect(),s=document.querySelector('.gallery-thumbnails').getBoundingClientRect();return a.left>=s.left-1&&a.right<=s.right+1})()`),true,'Miniatura selecionada visível');
  if(width===390||width===1440)await screenshot('kai-galeria-'+width,true);
  console.log('PASS galeria Kai’porah',width);
 }
});
