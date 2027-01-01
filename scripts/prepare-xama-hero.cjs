// Gera imagens responsivas a partir da arte original fornecida pelo autor.
const fs=require('fs'),path=require('path'),withBrowser=require('../tests/browser.cjs');
const root=path.resolve(__dirname,'..');
const source=process.argv[2]||path.resolve(root,'../Xamã Crocodilo da Floresta Encantada.png');
const data=fs.readFileSync(source).toString('base64');
withBrowser(async({command})=>{
 const result=await command('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{const img=new Image();img.src='data:image/png;base64,${data}';await img.decode();return [360,720].map(width=>{const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(width*img.height/img.width);const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,width,canvas.height);return {width,height:canvas.height,data:canvas.toDataURL('image/webp',.83)}})})()`});
 if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));
 for(const entry of result.result.value){const name=entry.width===360?'small':'screen';const target=path.join(root,'assets/classes/xama/xama-crocodilo.'+name+'.webp');fs.writeFileSync(target,Buffer.from(entry.data.split(',')[1],'base64'));console.log(`${name}: ${entry.width} × ${entry.height}, ${fs.statSync(target).size} bytes`);}
}).catch(error=>{console.error(error);process.exitCode=1});
