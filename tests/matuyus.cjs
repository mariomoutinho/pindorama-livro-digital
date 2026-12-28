const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const official=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/matuyus.json'),'utf8'));
const expected=official.traits.map(t=>({title:t.title,paragraphs:t.paragraphs.map(p=>p.replaceAll('**',''))}));
require('./browser.cjs')(async({navigate,viewport,evaluate,until,key,delay,command,screenshot,artifacts})=>{
 for(const width of [320,390,768,1024,1440,1920]){
  await viewport(width);await navigate('matuyus.html');
  assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.ready`),true);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('#story>p')].map(p=>p.textContent)`),official.paragraphs);
  assert.equal(await evaluate(`document.querySelector('#epigraph').textContent`),official.epigraph);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.trait')].map(t=>({title:t.querySelector('h3').textContent,paragraphs:[...t.querySelectorAll('p')].map(p=>p.textContent)}))`),expected);
  assert.equal(await evaluate(`document.querySelectorAll('.curupira-form .curupira-powers .trait').length`),4);
  assert.equal(await evaluate(`document.querySelector('.curupira-form').getAttribute('aria-labelledby')`),'forma-curupira-title');
  const structure=await evaluate(`(()=>{const g=document.querySelector('[data-gallery]').ancestryGallery,frame=document.querySelector('.matuyus-frame'),r=frame.getBoundingClientRect(),page=document.querySelector('.page').getBoundingClientRect();return {overflow:document.documentElement.scrollWidth>innerWidth,visible:g.root.getBoundingClientRect().height>400,thumbnails:g.buttons.length,clean:g.buttons.every(b=>b.children.length===1&&b.firstElementChild.tagName==='IMG'&&b.textContent===''),extra:document.querySelectorAll('[data-gallery] figcaption,[data-gallery] .gallery-toggle,[data-gallery] .gallery-arrow,[data-gallery] .conveyor-item').length,frameFits:Math.abs(r.width-page.width)<1&&Math.abs(r.left-page.left)<1,frameRatio:Math.abs(r.height-r.width*277/1500)<1,title:document.querySelector('h1').textContent};})()`);
  assert.deepEqual(structure,{overflow:false,visible:true,thumbnails:3,clean:true,extra:0,frameFits:true,frameRatio:true,title:'Matuyús'});
  for(let index=0;index<3;index++){
   await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.buttons[${index}].click()`);
   await until(`document.querySelector('[data-gallery]').ancestryGallery.index===${index}`);
   await delay(300);
   assert.equal(await evaluate(`document.querySelectorAll('.slideshow-thumbnail[aria-pressed=true]').length`),1);
   assert.equal(await evaluate(`document.querySelector('.slideshow-thumbnail[aria-pressed=true]').dataset.index`),String(index));
   assert.equal(await evaluate(`(()=>{const img=document.querySelector('.slideshow-image'),r=img.getBoundingClientRect(),box=img.closest('button').getBoundingClientRect();return getComputedStyle(img).objectFit==='contain'&&r.width>0&&r.height>0&&r.left>=box.left&&r.right<=box.right&&r.top>=box.top&&r.bottom<=box.bottom&&Math.abs(img.naturalWidth/img.naturalHeight-2/3)<.002;})()`),true,'Corpo inteiro, proporção e área da imagem preservados');
   await evaluate(`document.querySelector('.slideshow-main').click()`);
   await until(`!!document.querySelector('.art-dialog[open] img')?.naturalWidth`);
   assert.equal(await evaluate(`document.querySelector('.art-dialog img').alt===document.querySelector('[data-gallery]').ancestryGallery.items[${index}].alt`),true);
   if(width===390&&index===2)await screenshot('matuyus-patrulheiro-ampliado-390');
   await key('Escape');await until(`!document.querySelector('.art-dialog').open`);
  }
  await key('Home');await until(`document.querySelector('[data-gallery]').ancestryGallery.index===0`);
  await key('ArrowRight');await until(`document.querySelector('[data-gallery]').ancestryGallery.index===1`);
  await key('End');await until(`document.querySelector('[data-gallery]').ancestryGallery.index===2`);
  await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='limite de gasto';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-5');await key('Escape');
  await evaluate(`document.querySelector('.ancestry-open').click()`);
  assert.equal(await evaluate(`document.querySelector('#ancestry-index a[aria-current=page]').textContent`),'Matuyús');
  assert.equal(await evaluate(`ANCESTRALIDADES.filter(name=>name==='Curupira').length`),0);await key('Escape');await until(`!document.querySelector('#ancestry-dialog').open`);
  await evaluate(`Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))`);
  await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.select(0,false,true);document.activeElement.blur();scrollTo({top:0,behavior:'instant'})`);await delay(320);
  await screenshot('matuyus-'+width,true);await screenshot('matuyus-abertura-'+width);
  console.log('PASS Matuyús '+width+'px: cânone integral, hierarquia, três artes completas, miniaturas, teclado, zoom e navegação.');
 }
 // O temporizador respeita a visibilidade e para definitivamente na interação manual.
 await viewport(390);await navigate('matuyus.html');await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.ready`);
 await evaluate(`(()=>{const g=document.querySelector('[data-gallery]').ancestryGallery;g.root.scrollIntoView({block:'center',behavior:'instant'});g.interval=160;document.activeElement.blur();g.syncMotion();})()`);
 await until(`document.querySelector('[data-gallery]').ancestryGallery.index!==0`,'Alternância automática');
 await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.buttons[0].click()`);await until(`document.querySelector('[data-gallery]').ancestryGallery.index===0`);await delay(700);
 assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.index`),0,'Interação interrompe a alternância');
 assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.timer`),null);
 await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await navigate('matuyus.html');await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.ready`);
 await evaluate(`(()=>{const g=document.querySelector('[data-gallery]').ancestryGallery;g.interval=100;g.root.scrollIntoView();g.syncMotion();})()`);await delay(350);
 assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.index`),0);
 assert.equal(await evaluate(`document.querySelector('[data-gallery]').ancestryGallery.timer`),null);
 assert.equal(await evaluate(`getComputedStyle(document.querySelector('.slideshow-image')).transitionDuration`),'0s');
 await command('Emulation.setEmulatedMedia',{features:[]});
 // O catálogo único leva a Matuyús a partir das páginas existentes.
 for(const page of ['index.html','ancestralidades.html','floratas.html','kai-porah.html','muiraquitas.html','candango.html','jaguaretes.html','oiaras.html','confluidos.html','mundo.html','divindades.html']){
  await navigate(page);assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index a[href="matuyus.html#matuyus"]').length`),1);
 }
 await navigate('matuyus.html');const url=await evaluate('location.href');
 await command('Emulation.setScriptExecutionDisabled',{value:true});await command('Page.navigate',{url});await delay(500);
 assert.equal(await evaluate(`document.querySelectorAll('#story>p').length`),7);
 assert.equal(await evaluate(`document.querySelectorAll('.trait').length`),7);
 assert.equal(await evaluate(`getComputedStyle(document.querySelector('.characters>img')).display`),'block');
 await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('PASS alternância automática, interrupção manual, movimento reduzido, catálogo nas 11 páginas e leitura sem JavaScript. Capturas: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1;});
