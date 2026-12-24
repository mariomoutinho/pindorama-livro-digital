const assert=require('node:assert/strict');
const checkGallery=require('./gallery-assertions.cjs');
require('./browser.cjs')(async browser=>{
 const {viewport,navigate,evaluate,screenshot}=browser;
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);await navigate('kai-porah.html');await checkGallery(browser,9);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#story p')).textAlign`),width<=768?'justify':'start');
  if(width<=768)assert.equal(await evaluate(`getComputedStyle(document.querySelector('.trait>div')).textAlign`),'justify');
  const last=await evaluate(`(()=>{const image=document.querySelector('[data-gallery]').ancestryGallery.buttons.at(-1).firstElementChild,c=document.createElement('canvas');c.width=c.height=1;c.getContext('2d').drawImage(image,0,0,1,1,0,0,1,1);return {src:image.getAttribute('src'),alpha:c.getContext('2d').getImageData(0,0,1,1).data[3]};})()`);
  assert.ok(last.src.includes('kaiporah12-transparente'));assert.equal(last.alpha,0);
  if(width===390||width===1440)await screenshot('kai-esteira-'+width,true);
  console.log('PASS esteira Kai’porah',width);
 }
});
