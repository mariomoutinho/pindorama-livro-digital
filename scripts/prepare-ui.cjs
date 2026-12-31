const fs=require('node:fs'),path=require('node:path');
const withBrowser=require('../tests/browser.cjs');
const source=process.argv[2];
if(!source) throw Error('Informe a prancha universal PNG.');
const image='data:image/png;base64,'+fs.readFileSync(source).toString('base64');
const crops={
 'barra-ornamental':[175,0,1595,235,1200], 'moldura-lateral':[0,0,175,887,175],
 'canto-esquerdo':[195,230,590,365,590], 'canto-direito':[1135,230,590,365,590],
 'divisor':[320,525,1135,100,900], 'cristal-confluencia':[1480,500,150,145,150],
 'icons/inicio':[180,635,210,230,120], 'icons/mundo':[390,635,210,230,120],
 'icons/ancestralidades':[600,635,210,230,120], 'icons/capitulos':[810,635,210,230,120],
 'icons/pesquisa':[1018,635,210,230,120], 'icons/marcador':[1225,635,210,230,120],
 'icons/menu':[1430,660,180,180,120], 'icons/topo':[1600,660,170,180,120]
};
withBrowser(async({command})=>{
 for(const [name,[x,y,w,h,max]] of Object.entries(crops)){
  const expr=`(async()=>{const im=new Image();im.src=${JSON.stringify(image)};await im.decode();const c=document.createElement('canvas');c.width=${max};c.height=Math.round(${h}*${max}/${w});const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(im,${x},${y},${w},${h},0,0,c.width,c.height);return c.toDataURL('image/webp',.86)})()`;
  const result=await command('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});
  if(result.exceptionDetails) throw Error(JSON.stringify(result.exceptionDetails));
  const target=path.join(__dirname,'../assets/ui',name+'.webp');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,Buffer.from(result.result.value.split(',')[1],'base64'));
 }
}).catch(error=>{console.error(error);process.exitCode=1});
