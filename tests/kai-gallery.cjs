const assert=require('node:assert/strict');
require('./browser.cjs')(async({viewport,navigate,evaluate,until,key,screenshot})=>{
 for(const width of [1440,768,390,320]){
  await viewport(width);await navigate('kai-porah.html');
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#story p')).textAlign`),width<=768?'justify':'start');
  if(width<=768)assert.equal(await evaluate(`getComputedStyle(document.querySelector('.trait>div')).textAlign`),'justify');
  assert.equal(await evaluate(`document.querySelectorAll('[data-gallery="kai-porah"] .gallery-thumbnails button').length`),2);
  await evaluate(`document.querySelector('[data-gallery="kai-porah"] .gallery-next').click()`);
  await until(`document.querySelector('.gallery-image').getAttribute('src').includes('kaiporah12-transparente')`);
  const result=await evaluate(`(()=>{const img=document.querySelector('.gallery-image'),r=img.getBoundingClientRect(),c=document.createElement('canvas');c.width=c.height=1;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,1,1,0,0,1,1);return {loaded:img.complete&&img.naturalWidth>0,alpha:ctx.getImageData(0,0,1,1).data[3],overflow:document.documentElement.scrollWidth>innerWidth,visible:r.width>0&&r.height>0,first:document.querySelector('.gallery-thumbnails button:last-child').getAttribute('aria-pressed')}})()`);
  assert.equal(result.loaded,true);assert.equal(result.alpha,0);assert.equal(result.overflow,false);assert.equal(result.visible,true);assert.equal(result.first,'true');
  await evaluate(`document.querySelector('.gallery-zoom').click()`);
  assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),true);await key('Escape');
  await screenshot('kai-galeria-'+width);
  console.log('PASS galeria Kai’porah',width);
 }
});
