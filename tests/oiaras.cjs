const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const checkGallery=require('./gallery-assertions.cjs');
const official=require('./fixtures/oiaras.json');
const names=['Guerreira dos oceanos','Feiticeiro das profundezas','Anciã guardiã das memórias','Ladino dos manguezais','Sacerdote das duas águas','Navegadora ribeirinha','Criança das águas'];
require('./browser.cjs')(async browser=>{
 const {viewport,navigate,evaluate,until,command,key,delay,screenshot,artifacts,root}=browser;
 const assetManifest=JSON.parse(fs.readFileSync(path.join(root,'assets/ancestralidades/oiaras/assets.json'),'utf8'));
 const headingAsset=assetManifest.find(asset=>asset.file==='titulo-oiaras');
 const frameAsset=assetManifest.find(asset=>asset.file==='moldura-oiaras');
 const captures=path.resolve(root,'../capturas-oiaras');fs.mkdirSync(captures,{recursive:true});
 for(const width of [360,390,768,1024,1440,1920]){
  await viewport(width);await navigate('oiaras.html');
  await until(`document.querySelector('[data-gallery=oiaras]')?.ancestryGallery?.animation`);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('#story p')].map(p=>p.textContent)`),official.paragraphs,'Sete parágrafos oficiais completos');
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.trait')].map(t=>({title:t.querySelector('h3').textContent,text:t.querySelector('p').textContent}))`),official.traits,'Mecânicas oficiais sem alterações');
  assert.equal(await evaluate(`document.querySelector('#epigraph').textContent`),official.epigraph);
  assert.equal(await evaluate(`document.querySelector('h1').textContent`),'Oiáras');
  assert.equal(await evaluate(`ANCESTRALIDADES.filter(name=>name==='Oiáras').length`),1);
  assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index a[href="oiaras.html#oiaras"]').length`),1);
  assert.equal(await evaluate(`document.querySelector('#ancestry-index [aria-current=page]').textContent`),'Oiáras');
  assert.deepEqual(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.items.map(item=>item.label)`),names);
  assert.equal(await evaluate(`document.querySelectorAll('[data-gallery] .gallery-caption,[data-gallery] .gallery-navigation,[data-gallery] .gallery-thumbnails,[data-gallery] .gallery-arrow,[data-gallery] .gallery-toggle,[data-gallery] figcaption').length`),0,'Sem legendas, setas, miniaturas ou controles extras');
  const layout=await evaluate(`(()=>{const title=document.querySelector('.ancestry-heading img').getBoundingClientRect();return {overflow:document.documentElement.scrollWidth>innerWidth,titleVisible:title.left>=0&&title.right<=innerWidth&&title.width>0,titleRatio:title.width/title.height};})()`);
  assert.equal(layout.overflow,false);assert.ok(layout.titleVisible);assert.ok(Math.abs(layout.titleRatio-headingAsset.screen.width/headingAsset.screen.height)<.01);
  const ornament=await evaluate(`(()=>{const page=document.querySelector('.page').getBoundingClientRect(),frame=document.querySelector('.oiaras-frame').getBoundingClientRect(),title=document.querySelector('.ancestry-heading img').getBoundingClientRect();return {width:frame.width,pageWidth:page.width,left:frame.left-page.left,right:frame.right-page.right,ratio:frame.width/frame.height,titleInset:title.left>=frame.left+frame.width*.08&&title.right<=frame.right-frame.width*.08,titleBelowTop:title.top>=frame.top+frame.width*.04,headerClear:document.querySelector('.masthead').getBoundingClientRect().bottom<=frame.top+1,independent:document.querySelector('.oiaras-frame').src!==document.querySelector('.ancestry-heading img').src};})()`);
  assert.ok(ornament.independent,'Letreiro e moldura em arquivos independentes');
  assert.ok(Math.abs(ornament.width-ornament.pageWidth)<1&&Math.abs(ornament.left)<1&&Math.abs(ornament.right)<1,'Moldura inteira acompanha a largura do pergaminho');
  assert.ok(Math.abs(ornament.ratio-frameAsset.screen.width/frameAsset.screen.height)<.01,'Moldura mantém proporção sem cortes');
  assert.ok(ornament.titleInset&&ornament.titleBelowTop,'Letreiro fica na área central livre da moldura');
  assert.ok(ornament.headerClear,'Cabeçalho mobile não encobre nem corta a moldura');
  await checkGallery(browser,7);
  await until(`!document.querySelector('[data-gallery]').ancestryGallery.largeImage.isConnected`);
  for(let index=0;index<7;index++){
   await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.open(${index})`);
   await until(`document.querySelector('.art-dialog img')?.complete`);
   await evaluate(`document.querySelector('.art-dialog img').decode()`);
   assert.ok(await evaluate(`(()=>{const image=document.querySelector('.art-dialog img'),r=image.getBoundingClientRect();return image.naturalWidth>0&&r.width<=innerWidth&&r.height<=innerHeight;})()`),'Cada figura aparece integralmente na ampliação');
   await key('Escape');await until(`!document.querySelector('[data-gallery]').ancestryGallery.largeImage.isConnected`);
  }
  if(width===390||width===1440){
   await evaluate(`document.querySelector('.conveyor-viewport').scrollIntoView({block:'center',behavior:'instant'});document.activeElement.blur()`);
   await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
   await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='running'`,'Movimento contínuo automático');
   const before=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`);await delay(160);
   assert.ok(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`)>before+60);
   if(width===390){
    await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.seek(0)`);
    const swipe=await evaluate(`(()=>{const r=document.querySelector('.conveyor-viewport').getBoundingClientRect();return {x:r.left+r.width*.8,y:r.top+r.height*.5};})()`);
    await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[swipe]});
    for(let step=1;step<=5;step++)await command('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:swipe.x-step*24,y:swipe.y}]});
    await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    assert.ok(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.offset()`)>80,'Arraste desloca a esteira');
    assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),false,'Arraste não abre ampliação');
   }
   await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
   await until(`document.querySelector('[data-gallery]').ancestryGallery.animation.playState==='paused'`);
   const stopped=await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`);await delay(100);
   assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.animation.currentTime`),stopped,'Movimento reduzido respeitado');
   await command('Emulation.setEmulatedMedia',{features:[]});
  }
  if(width===390||width===1440||width===1920){
   await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
   await evaluate(`(()=>{const g=document.querySelector('[data-gallery]').ancestryGallery;g.select(0);document.activeElement.blur();scrollTo({top:0,behavior:'instant'});document.querySelectorAll('img[loading=lazy]').forEach(image=>image.loading='eager');})()`);
   await evaluate(`Promise.all([...document.images].map(image=>image.decode().catch(()=>{})))`);
   await delay(250);await screenshot('oiaras-'+width,true);fs.copyFileSync(path.join(artifacts,'oiaras-'+width+'.png'),path.join(captures,'oiaras-'+width+'.png'));
   await screenshot('oiaras-cabecalho-'+width);fs.copyFileSync(path.join(artifacts,'oiaras-cabecalho-'+width+'.png'),path.join(captures,'oiaras-cabecalho-'+width+'.png'));
   await command('Emulation.setEmulatedMedia',{features:[]});
  }
  console.log('PASS Oiáras '+width+'px: esteira padrão, sem legendas ou controles extras, sete artes completas e moldura preservada');
 }
 const masks=await evaluate(`Promise.all(${JSON.stringify(assetManifest.slice(0,7))}.map(async item=>{const image=new Image();image.src='assets/ancestralidades/oiaras/'+item.screen.file;await image.decode();const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const data=ctx.getImageData(0,0,c.width,c.height).data;let left=c.width,top=c.height,right=-1,bottom=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(data[(y*c.width+x)*4+3]){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}return {file:item.file,padding:Math.min(left,top,c.width-1-right,c.height-1-bottom),ratio:image.width/image.height,sourceRatio:item.screen.width/item.screen.height};}))`);
 for(const mask of masks){assert.ok(mask.padding>=9,'Transparência real e margem integral: '+mask.file);assert.ok(Math.abs(mask.ratio-mask.sourceRatio)<.001);}
 await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='melodia fascinante';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
 assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-3');await key('Escape');
 for(const page of ['index.html','mundo.html','kai-porah.html','muiraquitas.html','candango.html','jaguaretes.html']){
  await navigate(page);assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href="oiaras.html#oiaras"]').textContent`),'Oiáras');
 }
 console.log('PASS transparência, texto oficial integral, pesquisa e navegação. Capturas: '+captures);
}).catch(error=>{console.error(error);process.exitCode=1;});
