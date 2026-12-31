// Extrai os quatro emblemas da prancha original sem alterar o arquivo de origem.
const fs=require('node:fs'),path=require('node:path');
const withBrowser=require('../tests/browser.cjs');
const folder=path.join(__dirname,'../assets/ancestralidades/muiraquitas/emblemas');
const source=process.argv[2]||path.join(folder,'original-emblemas.png');
const data='data:image/png;base64,'+fs.readFileSync(source).toString('base64');
const crops=[['minerios-das-profundezas',240,0,505,472],['coracao-solar',783,0,510,472],['esqueleto-metalico',240,480,505,483],['mestres-da-forja',783,480,510,483]];
withBrowser(async({command})=>{
 const expression=`(async()=>{const im=new Image();im.src=${JSON.stringify(data)};await im.decode();if(im.width!==1536||im.height!==1024)throw Error('Dimensoes inesperadas da prancha');return ${JSON.stringify(crops)}.map(([name,x,y,w,h])=>{const canvas=document.createElement('canvas');canvas.width=264;canvas.height=264;const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';const scale=Math.min(264/w,264/h),dw=w*scale,dh=h*scale;ctx.drawImage(im,x,y,w,h,(264-dw)/2,(264-dh)/2,dw,dh);const pixels=ctx.getImageData(0,0,264,264);for(let i=3;i<pixels.data.length;i+=4)pixels.data[i]=Math.max(0,Math.min(255,Math.round((pixels.data[i]-55)*255/165)));ctx.putImageData(pixels,0,0);return {name,data:canvas.toDataURL('image/webp',.9)}})})()`;
 const result=await command('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));
 for(const entry of result.result.value)fs.writeFileSync(path.join(folder,entry.name+'.webp'),Buffer.from(entry.data.split(',')[1],'base64'));
}).catch(error=>{console.error(error);process.exitCode=1});
