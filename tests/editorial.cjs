// node tests/editorial.cjs — capa, migração, sumário e navegação integrada.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),catalog={};
vm.runInNewContext(fs.readFileSync(path.join(root,'content/ancestralidades/index.js'),'utf8'),{window:catalog});
const floratas=fs.readFileSync(path.join(root,'floratas.html'),'utf8');
const old=execFileSync('git',['-c','safe.directory='+root.replaceAll('\\','/'),'show','HEAD:floratas.html'],{cwd:root,encoding:'utf8'});
const main=html=>html.replace(/\r\n/g,'\n').match(/<main id="floratas">[\s\S]*?<\/main>/)[0];
assert.equal(main(floratas),main(old),'Floratas: HTML do conteúdo, imagens, molduras e galeria preservado integralmente');
assert.equal(floratas.replace(/\r\n/g,'\n').match(/<div class="page">[\s\S]*?<footer>/)[0],old.replace(/\r\n/g,'\n').match(/<div class="page">[\s\S]*?<footer>/)[0],'Molduras superior e inferior e toda a área de leitura preservadas');
// Links relativos funcionam em qualquer subdiretório do GitHub Pages.
for(const page of ['index.html','ancestralidades.html','floratas.html']){
 const html=fs.readFileSync(path.join(root,page),'utf8');
 for(const match of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){
  if(/^(https?:|data:)/.test(match[1]))continue;
  const target=match[1].split(/[?#]/)[0];
  assert.ok(fs.existsSync(path.join(root,target)),page+': '+target);
  assert.ok(new URL(target,'https://example.test/livro/'+page).pathname.startsWith('/livro/'),'Caminho relativo ao livro');
 }
}
require('./browser.cjs')(async({command,evaluate,until,navigate,viewport,key,screenshot,delay,artifacts})=>{
 const pages=['index.html','ancestralidades.html','floratas.html','mundo.html','divindades.html','candango.html','confluidos.html','kai-porah.html','muiraquitas.html','jaguaretes.html','oiaras.html','matuyus.html','iakares.html'];
 for(const width of [320,390,768,1024,1440,1920]){
  await viewport(width);
  for(const page of ['index.html','ancestralidades.html']){
   await navigate(page);
   await evaluate(`Promise.all([...document.querySelectorAll('main img')].map(image=>{image.loading='eager';return image.decode()}))`);
   await evaluate(`scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})`);await delay(100);
   await until(`[...document.querySelectorAll('main img')].every(image=>image.complete&&image.naturalWidth>0)`,'Imagens completas');
   assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false,page+' sem rolagem horizontal em '+width);
   assert.equal(await evaluate(`document.querySelector('.brand').getAttribute('href')`),'index.html');
   assert.equal(await evaluate(`document.querySelectorAll('main .gallery-toggle,main .gallery-arrow,main figcaption:not(.cover-panorama figcaption)').length`),0);
   if(page==='index.html'){
    assert.equal(await evaluate(`document.querySelector('h1').textContent`),'PINDORAMA');
    assert.equal(await evaluate(`document.querySelectorAll('.chapter-entry').length`),8);
    assert.equal(await evaluate(`document.querySelectorAll('a.chapter-content').length`),3);
    assert.equal(await evaluate(`document.querySelector('.cover-actions>a').getAttribute('href')`),'#capitulos');
    assert.equal(await evaluate(`document.querySelector('.pending-action').textContent`),'Criar personagemEm desenvolvimento');
    assert.equal(await evaluate(`document.querySelector('main .story')`),null);
    assert.equal(await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [aria-current]').dataset.section`),'home');
   }else{
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ancestry-preview')].map(a=>[a.dataset.ancestry,a.getAttribute('href')])`),Object.entries(catalog.ANCESTRALIDADE_LINKS).sort((a,b)=>catalog.ANCESTRALIDADES.indexOf(a[0])-catalog.ANCESTRALIDADES.indexOf(b[0])));
    assert.equal(await evaluate(`document.querySelectorAll('.preview-art img').length`),Object.keys(catalog.ANCESTRALIDADE_LINKS).length);
    assert.equal(await evaluate(`document.querySelector('.mobile-dock:not(.sheet-dock) [aria-current]').dataset.section`),'peoples');
   }
   await evaluate(`scrollTo({top:0,behavior:'instant'})`);await delay(250);
   await screenshot(page.replace('.html','')+'-'+width,true);
   if(width===390||width===1440)await screenshot(page.replace('.html','')+'-'+width+'-abertura');
  }
  console.log('PASS capa e índice ilustrado: '+width+'px');
 }
 for(const page of pages){
  await viewport(1440);await navigate(page);
  assert.equal(await evaluate(`document.querySelector('.brand').getAttribute('href')`),'index.html',page+' marca retorna à capa');
  assert.equal(await evaluate(`document.querySelector('.topbar>a').getAttribute('href')`),'index.html');
  assert.equal(await evaluate(`document.querySelectorAll('.chapters-submenu>a').length`),3);
  assert.equal(await evaluate(`document.querySelectorAll('.chapters-submenu>span[aria-disabled]').length`),5);
  await evaluate(`document.querySelector('.chapters-menu summary').click();document.querySelector('.chapters-menu summary').focus()`);
  assert.equal(await evaluate(`document.querySelector('.chapters-menu').open`),true);await key('Escape');
  assert.equal(await evaluate(`document.querySelector('.chapters-menu').open`),false);
  await evaluate(`document.querySelector('.ancestry-open').click()`);
  assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),true);
  assert.equal(await evaluate(`document.querySelector('.ancestry-directory-link').getAttribute('href')`),'ancestralidades.html');
  assert.equal(await evaluate(`document.querySelectorAll('#ancestry-index a').length`),Object.keys(catalog.ANCESTRALIDADE_LINKS).length);await key('Escape');
 }
 for(const hash of ['floratas','tracos','traco-1','traco-4','reading-block-2','epigraph','story','traits-list']){
  await navigate('index.html?origem=favorito#'+hash);
  await until(`location.pathname.endsWith('/floratas.html')&&location.hash==='#${hash}'&&document.querySelector('#story p')`);
  assert.equal(await evaluate('location.search'),'?origem=favorito');
 }
 await navigate('index.html#inicio');assert.equal(await evaluate(`document.body.classList.contains('home-page')`),true);
 await evaluate(`location.hash='traco-2'`);await until(`location.pathname.endsWith('/floratas.html')&&location.hash==='#traco-2'`);
 await navigate('index.html');await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='floratas';document.querySelector('#search-input').dispatchEvent(new Event('input'))`);
 assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'floratas.html#floratas');await key('Escape');
 await evaluate(`localStorage.clear();localStorage.setItem('pindorama:reading:'+location.pathname,JSON.stringify({anchor:'reading-block-2',fraction:0,y:500}))`);
 await navigate('floratas.html');assert.equal(await evaluate(`!!document.querySelector('.reading-resume')`),true,'Marcador antigo migrado');await evaluate(`localStorage.clear()`);
 await navigate('index.html');
 await evaluate(`localStorage.setItem('pindorama:reading:'+location.pathname.replace(/index\\.html$/,''),JSON.stringify({anchor:'reading-block-2',fraction:0,y:500}))`);
 await navigate('floratas.html');assert.equal(await evaluate(`!!document.querySelector('.reading-resume')`),true,'Marcador da raiz do site migrado');
 await evaluate(`document.querySelector('.reading-resume button:last-child').click()`);
 await navigate('floratas.html');assert.equal(await evaluate(`!!document.querySelector('.reading-resume')`),false,'Esquecer marcador não o importa novamente');await evaluate(`localStorage.clear()`);
 await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await navigate('index.html');
 assert.equal(await evaluate(`getComputedStyle(document.documentElement).scrollBehavior`),'auto');
 await command('Emulation.setEmulatedMedia',{features:[]});
 // O sumário e os links disponíveis continuam presentes sem JavaScript.
 await command('Emulation.setScriptExecutionDisabled',{value:true});
 for(const page of ['index.html','ancestralidades.html']){
  const url=await evaluate('new URL('+JSON.stringify(page)+',location.href).href');
  await command('Page.navigate',{url});await delay(600);
  assert.ok(await evaluate(`document.querySelectorAll('main a[href]').length`)>0,'Links estáticos sem JS');
  assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
 }
 await command('Emulation.setScriptExecutionDisabled',{value:false});
 console.log('PASS preservação integral dos Floratas, '+pages.length+' menus, busca, favoritos, marcadores, redução de movimento, HTML sem JS e caminhos GitHub Pages.');
 console.log('Capturas da revisão: '+artifacts);
}).catch(error=>{console.error(error);process.exitCode=1;});
