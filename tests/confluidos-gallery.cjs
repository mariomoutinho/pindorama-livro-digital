const checkGallery=require('./gallery-assertions.cjs');
require('./browser.cjs')(async browser=>{
 for(const width of [320,390,768,1024,1440]){
  await browser.viewport(width);await browser.navigate('confluidos.html');await checkGallery(browser,7);
  console.log('PASS esteira Confluídos',width);
 }
});
