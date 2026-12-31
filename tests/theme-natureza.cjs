const assert=require('node:assert/strict');
require('./browser.cjs')(async({viewport,navigate,evaluate,screenshot})=>{
 const pages=['index.html','ancestralidades.html','humanos.html','iakares.html','floratas.html','kai-porah.html','muiraquitas.html','candango.html','confluidos.html','jaguaretes.html','oiaras.html','matuyus.html','mundo.html','divindades.html'];
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);
  for(const page of pages){await navigate(page);assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'),false,page+' em '+width);}
  console.log('PASS largura '+width+' px: '+pages.length+' páginas sem overflow');
 }
 for(const width of [390,1440]){await viewport(width);for(const page of ['index.html','ancestralidades.html']){await navigate(page);await evaluate("Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))");await screenshot(page.replace('.html','')+'-'+width,true);}}
}).catch(e=>{console.error(e);process.exitCode=1});
