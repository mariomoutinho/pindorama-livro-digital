const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),context={};vm.runInNewContext(fs.readFileSync(path.join(root,'content/ancestralidades/floratas.js'),'utf8'),{window:context});
const expected=JSON.parse(JSON.stringify(context.FLORATAS));
require('./browser.cjs')(async({viewport,navigate,evaluate,until,command,screenshot,delay,root})=>{
 const names=['fotossintese','lamina-da-mata','protecao-da-mata','conexao-com-a-natureza'];
 for(const width of [320,390,768,1440]){
  await viewport(width);await navigate('floratas.html');
  const result=await evaluate(`(async()=>{const icons=[...document.querySelectorAll('.trait img.florata-medallion')];await Promise.all(icons.map(i=>{i.loading='eager';return i.decode()}));return {paragraphs:[...document.querySelectorAll('#story p')].map(p=>p.textContent),traits:[...document.querySelectorAll('.trait')].map(t=>({title:t.querySelector('h3').textContent,text:t.querySelector('p').textContent})),icons:icons.map(i=>({src:i.getAttribute('src'),width:i.naturalWidth,height:i.naturalHeight,alt:i.alt,hidden:i.getAttribute('aria-hidden')})),overflow:document.documentElement.scrollWidth>innerWidth}})()`);
  assert.deepEqual(result.paragraphs,expected.paragraphs);assert.deepEqual(result.traits,expected.traits.map(t=>({title:t.title+'.',text:t.text})));
  assert.deepEqual(result.icons.map(i=>i.src.split('/').pop()),names.map(n=>n+'.webp'));assert.ok(result.icons.every(i=>i.width===264&&i.height===264&&i.alt===''&&i.hidden==='true'));assert.equal(result.overflow,false);
  await evaluate(`document.querySelector('#tracos').scrollIntoView({block:'start',behavior:'instant'})`);await delay(100);if(width===390||width===1440)await screenshot('floratas-tracos-'+width);
 }
 const fileUrl='file:///'+root.replaceAll('\\','/')+'/floratas.html';await command('Page.navigate',{url:encodeURI(fileUrl)});await until(`document.readyState==='complete'&&document.querySelectorAll('img.florata-medallion').length===4`);
 assert.equal(await evaluate(`Promise.all([...document.querySelectorAll('img.florata-medallion')].map(i=>{i.loading='eager';return i.decode()})).then(()=>true)`),true);
 console.log('PASS quatro emblemas, texto oficial, quatro larguras e abertura local');
}).catch(error=>{console.error(error);process.exitCode=1});
