// Separa as sete silhuetas já presentes no canal alfa da prancha original.
// Uso: node scripts/extract-jaguaretes.cjs [caminho-da-prancha.png]
const fs = require('node:fs');
const path = require('node:path');
const withBrowser = require('../tests/browser.cjs');
const root = path.resolve(__dirname, '..');
const source = path.resolve(process.argv[2] || path.join(root, '..', 'Folha de Personagens Jaguaretês Ancestrais.png'));
const output = path.join(root, 'assets/ancestralidades/jaguaretes');
const temporarySource = path.join(root, 'assets/jag-extraction-source.png');
fs.copyFileSync(source, temporarySource);
withBrowser(async ({navigate, evaluate}) => {
  await navigate('jaguaretes.html');
  const result = await evaluate(`(async () => {
    const image = new Image(); image.src = 'assets/jag-extraction-source.png'; await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
    const ctx = canvas.getContext('2d', {willReadFrequently:true}); ctx.drawImage(image,0,0);
    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height);
    const w = canvas.width, h = Math.min(675,canvas.height), labels = new Int32Array(w*h), components = [];
    let serial = 0;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
      const start=y*w+x;
      if(labels[start] || pixels.data[start*4+3]<180) continue;
      const label=++serial, queue=[start]; labels[start]=label;
      for(let j=0;j<queue.length;j++) {
        const p=queue[j], px=p%w, py=Math.floor(p/w);
        const neighbors=[];
        if(px>0)neighbors.push(p-1);if(px<w-1)neighbors.push(p+1);
        if(py>0)neighbors.push(p-w);if(py<h-1)neighbors.push(p+w);
        for(const n of neighbors) if(!labels[n] && pixels.data[n*4+3]>=180) {labels[n]=label;queue.push(n);}
      }
      if(queue.length>10000) components.push({label,points:queue});
    }
    if(components.length!==7)throw Error('Esperadas sete silhuetas; encontradas '+components.length);
    components.forEach(c=>c.left=Math.min(...c.points.map(p=>p%w)));
    components.sort((a,b)=>a.left-b.left);
    // Recupera somente a suavização contígua à própria silhueta, sem incluir figuras vizinhas.
    const ownership = new Int32Array(w*h);
    const queue=[], distances=new Uint8Array(w*h);
    components.forEach((c,index)=>c.points.forEach(p=>{ownership[p]=index+1;queue.push(p);}));
    for(let j=0;j<queue.length;j++) {
      const p=queue[j]; if(distances[p]>=2)continue;
      const x=p%w,y=Math.floor(p/w),near=[];
      if(x>0)near.push(p-1);if(x<w-1)near.push(p+1);if(y>0)near.push(p-w);if(y<h-1)near.push(p+w);
      for(const n of near) if(!ownership[n]&&pixels.data[n*4+3]>=100){ownership[n]=ownership[p];distances[n]=distances[p]+1;queue.push(n);}
    }
    const results=[];
    for(let index=0;index<components.length;index++) {
      let left=w,top=h,right=0,bottom=0;
      for(let p=0;p<ownership.length;p++)if(ownership[p]===index+1){const x=p%w,y=Math.floor(p/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
      const pad=8, width=right-left+1+pad*2,height=bottom-top+1+pad*2;
      const cut=document.createElement('canvas');cut.width=width;cut.height=height;
      const cutctx=cut.getContext('2d'), data=cutctx.createImageData(width,height);
      for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
        const p=y*w+x;if(ownership[p]!==index+1)continue;
        const dst=((y-top+pad)*width+x-left+pad)*4;
        for(let k=0;k<4;k++)data.data[dst+k]=pixels.data[p*4+k];
      }
      cutctx.putImageData(data,0,0);
      const small=document.createElement('canvas');small.width=Math.round(width*Math.min(1,420/height));small.height=Math.min(height,420);
      const sctx=small.getContext('2d');sctx.imageSmoothingQuality='high';sctx.drawImage(cut,0,0,small.width,small.height);
      results.push({index:index+1,width,height,smallWidth:small.width,smallHeight:small.height,screen:cut.toDataURL('image/webp',.93),small:small.toDataURL('image/webp',.90)});
    }
    return results;
  })()`);
  const dimensions=[];
  for(const item of result) {
    const stem='personagem-'+String(item.index).padStart(2,'0');
    for(const variant of ['screen','small'])fs.writeFileSync(path.join(output,stem+'.'+variant+'.webp'),Buffer.from(item[variant].split(',')[1],'base64'));
    // Mantém o fallback HTML compatível com o nome já usado na página.
    fs.copyFileSync(path.join(output,stem+'.screen.webp'),path.join(output,stem+'.webp'));
    dimensions.push({file:stem,width:item.width,height:item.height,smallWidth:item.smallWidth,smallHeight:item.smallHeight});
  }
  fs.writeFileSync(path.join(output,'personagens.json'),JSON.stringify(dimensions,null,2)+'\n');
  console.log(dimensions);
}).catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>fs.rmSync(temporarySource,{force:true}));
