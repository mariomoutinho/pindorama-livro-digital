// node tests/mobile.cjs — gestos reais via CDP e regressão mobile/desktop.
const assert=require('node:assert/strict');
require('./browser.cjs')(async({command,evaluate,until,navigate,viewport,tap,key,screenshot,delay})=>{
  for(const width of [320,360,390,430,768]){
    await viewport(width);await navigate('index.html');
    await until(`document.querySelector('.gallery-image')?.complete&&document.querySelector('.gallery-image').naturalWidth>0`,'Galeria pronta');
    assert.equal(await evaluate(`JSON.stringify([...document.querySelectorAll('#story p')].map(p=>p.textContent))===JSON.stringify(FLORATAS.paragraphs)&&document.querySelector('#epigraph').textContent===FLORATAS.epigraph`),true,'Texto oficial preservado');
    const layout=await evaluate(`(()=>{const nav=document.querySelector('.mobile-dock:not(.sheet-dock)'),header=document.querySelector('.masthead'),search=document.querySelector('#search-open');return {overflow:document.documentElement.scrollWidth>innerWidth,topbar:getComputedStyle(document.querySelector('.topbar')).display,labels:[...nav.children].map(item=>item.textContent),touch:[...nav.children].every(item=>{const r=item.getBoundingClientRect();return r.width>=44&&r.height>=44}),height:header.getBoundingClientRect().height,searchAtHeader:header.contains(search),thumbs:document.querySelectorAll('.gallery-thumbnails button').length};})()`);
    assert.equal(layout.overflow,false);assert.equal(layout.topbar,'none');assert.deepEqual(layout.labels,['Início','Mundo','Povos','Deuses','Traços']);assert.ok(layout.touch);assert.ok(layout.height<=170);assert.ok(layout.searchAtHeader);assert.equal(layout.thumbs,await evaluate(`FLORATAS_GALLERY.length`));
    await screenshot('floratas-'+width+'-top');
    if(width===390){
      assert.equal(await evaluate(`(async()=>{await Promise.all(FLORATAS_GALLERY.flatMap(item=>[item.src,item.thumbnail]).map(async src=>{const image=new Image();image.src=src;await image.decode();if(!image.naturalWidth)throw Error(src);}));return true;})()`),true,'Todas as artes e miniaturas carregam');
      await evaluate(`document.querySelector('.gallery-zoom').focus()`);await key('End');
      await until(`document.querySelector('.gallery-thumbnails button:last-child').getAttribute('aria-pressed')==='true'`);
      assert.equal(await evaluate(`(()=>{const active=document.querySelector('.gallery-thumbnails button:last-child').getBoundingClientRect(),strip=document.querySelector('.gallery-thumbnails').getBoundingClientRect();return active.left>=strip.left&&active.right<=strip.right+1;})()`),true,'Miniatura selecionada visível');
      await screenshot('florata-manguezal-390');
      await key('Home');await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
    }
    await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=peoples]').focus();document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=peoples]').click()`);
    await delay(250);
    assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open&&document.documentElement.classList.contains('dialog-active')`),true);
    assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index li').length`),15);assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index a').length`),4,'Disponibilidade preservada');
    assert.equal(await evaluate(`document.querySelector('#ancestry-index a[aria-current=page]').textContent`),'Floratas');
    await evaluate(`document.querySelector('#ancestry-filter').value='curinqueas';document.querySelector('#ancestry-filter').dispatchEvent(new Event('input'))`);
    assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index li:not([hidden])').length`),1,'Busca sem acentos');
    await evaluate(`document.querySelector('#ancestry-filter').value='naoexiste';document.querySelector('#ancestry-filter').dispatchEvent(new Event('input'))`);
    assert.equal(await evaluate(`document.querySelector('.ancestry-empty').hidden`),false);
    await evaluate(`document.querySelector('#ancestry-filter').value='';document.querySelector('#ancestry-filter').dispatchEvent(new Event('input'))`);
    if(width===390)await screenshot('povos-390');
    for(let i=0;i<12;i++){await key('Tab');assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').contains(document.activeElement)`),true,'Foco contido no painel');}
    await key('Escape');await until(`!document.querySelector('#ancestry-dialog').open`);
    assert.equal(await evaluate(`document.activeElement.dataset.section`),'peoples','Foco devolvido ao botão');
    await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=peoples]').click()`);await delay(250);
    const inside=await evaluate(`(()=>{const r=document.querySelector('#ancestry-dialog').getBoundingClientRect();return {x:r.left+5,y:r.top+5};})()`);
    await tap(inside.x,inside.y);assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),true,'Toque dentro mantém painel');
    await tap(2,2);await until(`!document.querySelector('#ancestry-dialog').open`,'Toque fora fecha painel');
    await evaluate(`document.querySelector('.ancestry-gallery').scrollIntoView({block:'center',behavior:'instant'})`);await delay(250);
    await evaluate(`document.querySelector('.gallery-next').click()`);await until(`document.querySelector('.gallery-thumbnails button:nth-child(2)').getAttribute('aria-pressed')==='true'`);
    await evaluate(`document.querySelector('.gallery-thumbnails button:nth-child(3)').click()`);await until(`document.querySelector('.gallery-thumbnails button:nth-child(3)').getAttribute('aria-pressed')==='true'`);
    await evaluate(`document.querySelector('.gallery-zoom').focus()`);await key('Home');await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
    const swipe=await evaluate(`(()=>{const r=document.querySelector('.gallery-zoom').getBoundingClientRect();return {x:r.left+r.width*.8,y:r.top+r.height*.5,dx:r.width*.6};})()`);
    await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:swipe.x,y:swipe.y}]});
    for(let i=1;i<=4;i++)await command('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:swipe.x-swipe.dx*i/4,y:swipe.y}]});
    await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await until(`document.querySelector('.gallery-thumbnails button:nth-child(2)').getAttribute('aria-pressed')==='true'`,'Gesto horizontal troca imagem');
    assert.equal(await evaluate(`document.querySelector('.art-dialog').open`),false,'Gesto não amplia imagem');await delay(400);
    await evaluate(`document.querySelector('.gallery-zoom').click()`);await until(`document.querySelector('.art-dialog').open`);
    assert.equal(await evaluate(`document.querySelector('.art-dialog img').alt===document.querySelector('.gallery-image').alt`),true);
    await key('Escape');await until(`!document.querySelector('.art-dialog').open`);
    assert.equal(await evaluate(`document.activeElement.className`),'gallery-zoom');
    await evaluate(`document.querySelector('.gallery-thumbnails button:first-child').click()`);await until(`document.querySelector('.gallery-thumbnails button:first-child').getAttribute('aria-pressed')==='true'`);
    await evaluate(`scrollTo({top:800,behavior:'instant'})`);await delay(280);
    assert.ok(await evaluate(`document.querySelector('.masthead').getBoundingClientRect().height<=67`),'Cabeçalho compacto');
    assert.ok(await evaluate(`Math.abs(document.querySelector('.masthead').getBoundingClientRect().top)<1`),'Cabeçalho permanece visível');
    await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=traits]').click()`);
    await until(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=traits]').classList.contains('is-active')`);
    await delay(650);await evaluate(`document.querySelector('.reading-save').click()`);
    assert.equal(await evaluate(`(()=>{const rail=document.querySelector('.reading-actions').getBoundingClientRect();for(const p of document.querySelectorAll('main p')){const range=document.createRange();range.selectNodeContents(p);for(const line of range.getClientRects()){if(line.top<rail.bottom&&line.bottom>rail.top&&line.left<rail.right&&line.right>rail.left)return true;}}return false;})()`),false,'Controles não cobrem o texto');
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem('pindorama:reading:'+location.pathname)).anchor.length>0`),true);
    await navigate('index.html');await until(`!!document.querySelector('.reading-resume')`);
    await evaluate(`document.querySelector('.reading-resume button').click()`);await delay(300);
    assert.ok(await evaluate(`scrollY>400`),'Posição retomada');
    await evaluate(`scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})`);await delay(150);
    assert.equal(await evaluate(`document.querySelector('footer').getBoundingClientRect().bottom<=document.querySelector('.mobile-dock:not(.sheet-dock)').getBoundingClientRect().top`),true,'Espaço inferior evita sobreposição');
    await evaluate(`localStorage.clear();scrollTo({top:0,behavior:'instant'})`);await delay(250);
    console.log('PASS mobile '+width+'px: conteúdo, dock, busca, painel, foco, gestos, zoom e leitura salva');
  }
  await viewport(390);await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await navigate('index.html');
  await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=peoples]').click()`);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('#ancestry-dialog')).animationName`),'none','Movimento reduzido');await key('Escape');await until(`!document.querySelector('#ancestry-dialog').open`);
  await evaluate(`scrollTo({top:1000,behavior:'instant'})`);await delay(100);await evaluate(`document.querySelector('.reading-top').click()`);await until('scrollY===0','Voltar ao topo');
  await command('Emulation.setEmulatedMedia',{features:[]});
  for(const width of [320,360,390,430,768])for(const page of ['kai-porah.html','mundo.html']){
    await viewport(width);await navigate(page);assert.equal(await evaluate(`getComputedStyle(document.querySelector('.topbar')).display`),'none');
    assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
    await evaluate(`document.querySelector('#search-open').click()`);assert.equal(await evaluate(`document.querySelector('#search-dialog').open`),true,'Pesquisa do cabeçalho');await key('Escape');
    if(page==='mundo.html')assert.equal(await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=traits]').getAttribute('href')`),'index.html#tracos');
    if(width===390)await screenshot(page.replace('.html','')+'-390');
  }
  await command('Emulation.setDeviceMetricsOverride',{width:320,height:568,deviceScaleFactor:1,mobile:true});await navigate('index.html');
  await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [data-section=peoples]').click()`);await delay(250);
  assert.equal(await evaluate(`(()=>{const d=document.querySelector('#ancestry-dialog').getBoundingClientRect(),list=document.querySelector('#ancestry-index'),nav=document.querySelector('.sheet-dock').getBoundingClientRect();return d.top>=0&&d.bottom<=innerHeight+1&&list.scrollHeight>list.clientHeight&&list.getBoundingClientRect().bottom<=nav.top;})()`),true,'Painel cabe em tela de pouca altura e lista continua rolável');
  const grip=await evaluate(`(()=>{const r=document.querySelector('.sheet-grip').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[grip]});
  await command('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:grip.x,y:grip.y+110}]});
  await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await until(`!document.querySelector('#ancestry-dialog').open`,'Puxar painel para baixo fecha');
  console.log('PASS três páginas nas cinco larguras, tela 320×568 e fechamento por arraste');
  await viewport(1440);
  for(const page of ['index.html','kai-porah.html','mundo.html']){
    await navigate(page);
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.mobile-dock:not(.sheet-dock)')).display`),'none');
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.topbar')).display`),'flex');
    assert.equal(await evaluate(`document.querySelector('.topbar').contains(document.querySelector('#search-open'))`),true);
    assert.equal(await evaluate(`!!document.querySelector('.ancestry-gallery')`),page==='kai-porah.html','Galeria desktop segue a configuração de cada página');
    if(page==='index.html')await screenshot('desktop-1440');
  }
  console.log('PASS pesquisa nas três páginas, movimento reduzido, retorno ao topo e desktop preservado');
}).catch(error=>{console.error(error);process.exitCode=1;});
