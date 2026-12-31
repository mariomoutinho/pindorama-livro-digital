const assert=require('node:assert/strict');
require('./browser.cjs')(async({navigate,viewport,evaluate,until,screenshot,key,delay})=>{
 for(const width of [320,375,390,430,768,1024,1440]){
  await viewport(width);await navigate('humanos.html');await until('document.querySelectorAll(".conveyor-track button").length >= 7');
  assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'),false,'overflow '+width);
  assert.equal(await evaluate('document.querySelectorAll("#story p").length'),6);
  assert.equal(await evaluate('document.querySelectorAll(".trait").length'),8);
  assert.equal(await evaluate('[...document.images].filter(i=>i.complete&&!i.naturalWidth).length'),0);
  if(width===390||width===1440){await evaluate("Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))" );await screenshot('humanos-'+width,true);}
 }
 await viewport(390);await navigate('humanos.html');await until('document.querySelector(".conveyor-track button")');
 await evaluate('document.querySelector(".conveyor-track button").click()');await until('document.querySelector(".art-dialog[open]")');await key('Escape');await delay(250);
 assert.equal(await evaluate('!!document.querySelector(".art-dialog[open]")'),false);
 await evaluate('document.querySelector("body > .mobile-dock [data-section=peoples]").click()');await until('document.querySelector("#ancestry-dialog[open]")');
 assert.equal(await evaluate('!!document.querySelector("#ancestry-index a[href^=humanos]")'),true);
 console.log('PASS Humanos: conteúdo, galeria, painel e sete larguras');
}).catch(e=>{console.error(e);process.exitCode=1});


