const assert = require('node:assert/strict');
module.exports = async function checkGallery({evaluate,until,key}, expected) {
  await until(`document.querySelector('[data-gallery].has-gallery')?.ancestryGallery?.animation`,'Esteira pronta');
  const result = await evaluate(`(()=>{const host=document.querySelector('[data-gallery]'),gallery=host.ancestryGallery;return {count:gallery.buttons.length,regions:host.querySelectorAll('.ancestry-conveyor').length,dialogs:document.querySelectorAll('.art-dialog').length,overflow:document.documentElement.scrollWidth>innerWidth,images:gallery.buttons.every(button=>{const image=button.firstElementChild;return image.complete&&image.naturalWidth>0&&image.alt&&getComputedStyle(image).objectFit==='contain'}),copies:[...host.querySelectorAll('.conveyor-copy')].every(group=>group.getAttribute('aria-hidden')==='true'&&[...group.querySelectorAll('button')].every(button=>button.tabIndex===-1)),oldControls:host.querySelectorAll('.gallery-toggle,.gallery-thumbnails,.gallery-arrow,figcaption').length};})()`);
  assert.equal(result.count,expected);assert.equal(result.regions,1);assert.equal(result.dialogs,1);
  assert.equal(result.overflow,false);assert.ok(result.images);assert.ok(result.copies);assert.equal(result.oldControls,0);
  const sizes=await evaluate(`(()=>{const gallery=document.querySelector('[data-gallery]').ancestryGallery;return gallery.buttons.map(button=>{const image=button.firstElementChild,box=button.getBoundingClientRect(),art=image.getBoundingClientRect(),canvas=document.createElement('canvas');canvas.width=Math.ceil(box.width);canvas.height=Math.ceil(box.height);const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,art.left-box.left,art.top-box.top,art.width,art.height);const pixels=context.getImageData(0,0,canvas.width,canvas.height).data;let left=canvas.width,top=canvas.height,right=-1,bottom=-1;for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++)if(pixels[(y*canvas.width+x)*4+3]){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}return {height:bottom-top+1,bottom,uncut:left>0&&top>0&&right<canvas.width-1&&bottom<canvas.height-1,proportion:Math.abs((art.width/art.height)/(image.naturalWidth/image.naturalHeight)-1)};});})()`);
  // Pontas de brilho quase transparentes podem desaparecer ao reduzir a imagem.
  const edgeTolerance=Math.max(2,Math.max(...sizes.map(size=>size.height))*.0125);
  assert.ok(Math.max(...sizes.map(size=>size.height))-Math.min(...sizes.map(size=>size.height))<=edgeTolerance,'Altura da arte visível uniforme, inclusive com margens transparentes: '+JSON.stringify(sizes));
  assert.ok(Math.max(...sizes.map(size=>size.bottom))-Math.min(...sizes.map(size=>size.bottom))<=2,'Artes alinhadas na mesma base');
  assert.ok(sizes.every(size=>size.uncut&&size.proportion<.003),'Arte completa e proporções preservadas');
  await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.select(0,true)`);
  await key('End');
  await until(`document.activeElement.dataset.index==='${expected-1}'`);
  assert.equal(await evaluate(`(()=>{const button=document.activeElement.getBoundingClientRect(),viewport=document.querySelector('.conveyor-viewport').getBoundingClientRect();return button.left>=viewport.left-1&&button.right<=viewport.right+1;})()`),true,'Última imagem fica visível pelo teclado');
  await evaluate(`document.activeElement.click()`);
  await until(`document.querySelector('.art-dialog').open`);
  await evaluate(`document.querySelector('.art-dialog img').decode()`);
  assert.equal(await evaluate(`document.querySelector('.art-dialog img').alt===document.querySelector('[data-gallery]').ancestryGallery.items[${expected-1}].alt`),true);
  await key('Escape');await until(`!document.querySelector('.art-dialog').open`);
  assert.equal(await evaluate(`document.activeElement.dataset.index`),String(expected-1));
  await key('Home');await until(`document.activeElement.dataset.index==='0'`);
  return {height:await evaluate(`document.querySelector('.conveyor-item').getBoundingClientRect().height-8`)};
};
