const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const checkGallery = require('./gallery-assertions.cjs');
require('./browser.cjs')(async browser => {
  const {viewport,navigate,evaluate,until,key,screenshot,delay,artifacts,root} = browser;
  for(const width of [320,360,390,768,1024,1440]) {
    await viewport(width);await navigate('jaguaretes.html');
    await checkGallery(browser,7);await until(`!document.querySelector("[data-gallery]").ancestryGallery.largeImage.isConnected`);
    assert.equal(await evaluate(`document.querySelectorAll('.jag-gallery-controls,.gallery-arrow,.gallery-toggle,.gallery-thumbnails').length`),0,'Sem controles extras, como as outras esteiras');
    assert.equal(await evaluate(`document.querySelectorAll('.trait').length`),4);
    for(let index=0;index<7;index++) {
      await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.open(${index})`);
      await until(`document.querySelector('.art-dialog img')?.complete`);
      await evaluate(`document.querySelector('.art-dialog img').decode()`);
      assert.ok(await evaluate(`(()=>{const image=document.querySelector('.art-dialog img'),r=image.getBoundingClientRect();return image.naturalWidth>0&&r.width<=innerWidth&&r.height<=innerHeight;})()`),'Figura integral na ampliação');
      await key('Escape');await until(`!document.querySelector("[data-gallery]").ancestryGallery.largeImage.isConnected`);
    }
    if(width===390||width===1440) {
      await evaluate(`(()=>{const g=document.querySelector('[data-gallery]').ancestryGallery;g.select(0);document.activeElement.blur();g.animation.pause();document.querySelector('.ancestry-conveyor').scrollIntoView({block:'center',behavior:'instant'});})()`);
      await delay(100);await screenshot('jaguaretes-'+width);
      const destination=path.resolve(root,'../capturas-jaguaretes');fs.mkdirSync(destination,{recursive:true});
      fs.copyFileSync(path.join(artifacts,'jaguaretes-'+width+'.png'),path.join(destination,width===390?'mobile.png':'desktop.png'));
    }
    console.log('PASS '+width+'px: sete figuras completas, sem controles extras, proporções, teclado e ampliação');
  }
  const masks=await evaluate(`Promise.all(Array.from({length:7},async(_,index)=>{
    const image=new Image();image.src='assets/ancestralidades/jaguaretes/personagem-0'+(index+1)+'.screen.webp';await image.decode();
    const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;
    let left=c.width,right=-1,top=c.height,bottom=-1,count=0;
    for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]){count++;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
    return {index:index+1,transparent:count<c.width*c.height*.85,padding:Math.min(left,top,c.width-1-right,c.height-1-bottom)};
  }))`);
  for(const mask of masks){assert.ok(mask.transparent,'Fundo transparente: '+mask.index);assert.ok(mask.padding>=7,'Margem protege silhueta completa: '+mask.index);}
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='Garras da Caçada';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.ok(await evaluate(`document.querySelector('#search-results').textContent.includes('Garras da Caçada')`));
  console.log('PASS transparência real, margens das sete silhuetas e pesquisa');
}).catch(error=>{console.error(error);process.exitCode=1;});
