const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const baseline=execFileSync('git',['-c','safe.directory='+root.replaceAll('\\','/'),'show','HEAD:oiaras.html'],{cwd:root,encoding:'utf8'});
const current=fs.readFileSync(path.join(root,'oiaras.html'),'utf8');
const content=html=>html.replace(/\r\n/g,'\n').match(/<div class="story" id="story">[\s\S]*?<\/div>\s*<\/div>/)[0];
const traits=html=>[...html.matchAll(/<article class="trait"[\s\S]*?<\/article>/g)].map(([v])=>v.replace(/<svg[\s\S]*?<\/svg>|<img[^>]*>/,'').replace(/\s+/g,' ').trim());
assert.equal(content(current),content(baseline),'Texto narrativo preservado');assert.deepEqual(traits(current),traits(baseline),'Texto e regras dos tracos preservados');
require('./browser.cjs')(async({viewport,navigate,evaluate,until,command,screenshot,delay,root})=>{
 const names=['transformacao-anfibia','filhos-das-aguas','melodia-fascinante','aparencia-encantada'];
 for(const width of [320,390,768,1440]){
  await viewport(width);await navigate('oiaras.html');
  const icons=await evaluate(`(async()=>{const images=[...document.querySelectorAll('.trait img.oiaras-medallion')];await Promise.all(images.map(i=>{i.loading='eager';return i.decode()}));return images.map(i=>({name:i.closest('.trait').dataset.trait,src:i.getAttribute('src'),width:i.naturalWidth,height:i.naturalHeight,hidden:i.getAttribute('aria-hidden'),alt:i.alt}))})()`);
  assert.deepEqual(icons.map(i=>i.name),names);assert.deepEqual(icons.map(i=>i.src.split('/').pop()),names.map(n=>n+'.webp'));
  assert.ok(icons.every(i=>i.width===264&&i.height===264&&i.hidden==='true'&&i.alt===''));assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
  await evaluate(`document.querySelector('#tracos').scrollIntoView({block:'start',behavior:'instant'})`);await delay(100);if(width===390||width===1440)await screenshot('oiaras-tracos-'+width);
 }
 const fileUrl='file:///'+root.replaceAll('\\','/')+'/oiaras.html';await command('Page.navigate',{url:encodeURI(fileUrl)});await until(`document.readyState==='complete'&&document.querySelectorAll('img.oiaras-medallion').length===4`);
 assert.equal(await evaluate(`Promise.all([...document.querySelectorAll('img.oiaras-medallion')].map(i=>{i.loading='eager';return i.decode()})).then(()=>true)`),true);
 console.log('PASS quatro emblemas, conteudo preservado, quatro larguras e abertura local');
}).catch(error=>{console.error(error);process.exitCode=1});
