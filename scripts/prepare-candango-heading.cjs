// Separa moldura e letreiro pelo alfa do PNG fornecido, sem redesenhar a arte.
// Uso: node scripts/prepare-candango-heading.cjs
const fs=require('node:fs'),path=require('node:path');
const folder=path.resolve(__dirname,'../assets/ancestralidades/candango');
require('../tests/browser.cjs')(async({navigate,evaluate})=>{
 await navigate('candango.html');
 const assets=await evaluate(`(async()=>{
  const image=new Image();image.src='assets/ancestralidades/candango/logotipo-candangos.png';await image.decode();
  const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
  const w=canvas.width,h=canvas.height,n=w*h,data=ctx.getImageData(0,0,w,h).data;
  const labels=new Int32Array(n),parts=[];let serial=0;
  const neighbors=p=>{const x=p%w,y=Math.floor(p/w),a=[];if(x)a.push(p-1);if(x<w-1)a.push(p+1);if(y)a.push(p-w);if(y<h-1)a.push(p+w);return a;};
  for(let start=0;start<n;start++){
   if(labels[start]||data[start*4+3]<180)continue;
   const id=++serial,points=[start];labels[start]=id;let left=w,right=0,top=h,bottom=0;
   for(let j=0;j<points.length;j++){const p=points[j],x=p%w,y=Math.floor(p/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);for(const near of neighbors(p))if(!labels[near]&&data[near*4+3]>=180){labels[near]=id;points.push(near);}}
   if(points.length>10000)parts.push({points,left,right,top,bottom});
  }
  if(parts.length!==2)throw Error('Esperadas duas peças independentes: moldura e letreiro.');
  const frame=parts.find(part=>part.right-part.left>w*.95&&part.top<h*.05);
  if(!frame)throw Error('Moldura externa não encontrada.');
  const title=parts.find(part=>part!==frame),nearest=new Uint8Array(n),queue=new Int32Array(n);let length=0;
  [frame,title].forEach((part,index)=>part.points.forEach(p=>{nearest[p]=index+1;queue[length++]=p;}));
  // Detalhes destacados pertencem à peça mais próxima; nenhuma peça é reconstruída.
  for(let j=0;j<length;j++)for(const near of neighbors(queue[j]))if(!nearest[near]){nearest[near]=nearest[queue[j]];queue[length++]=near;}
  const mask=new Uint8Array(n),distance=new Uint8Array(n);length=0;
  for(let p=0;p<n;p++)if(data[p*4+3]>=100){mask[p]=nearest[p];queue[length++]=p;}
  // Recupera a suavização contígua, sem incluir o ruído translúcido distante do PNG.
  for(let j=0;j<length;j++){const p=queue[j];if(distance[p]>=2)continue;for(const near of neighbors(p))if(!mask[near]&&data[near*4+3]>0){mask[near]=mask[p];distance[near]=distance[p]+1;queue[length++]=near;}}
  const results=[];
  for(const [owner,stem,maxWidth] of [[1,'moldura-candangos',1500],[2,'titulo-candangos',1100]]){
   let left=w,right=0,top=h,bottom=0;
   for(let p=0;p<n;p++)if(mask[p]===owner){const x=p%w,y=Math.floor(p/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
   const pad=12,cut=document.createElement('canvas');cut.width=right-left+1+pad*2;cut.height=bottom-top+1+pad*2;
   const cx=cut.getContext('2d'),pixels=cx.createImageData(cut.width,cut.height);
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){const p=y*w+x;if(mask[p]!==owner)continue;const to=((y-top+pad)*cut.width+x-left+pad)*4;for(let k=0;k<4;k++)pixels.data[to+k]=data[p*4+k];}
   cx.putImageData(pixels,0,0);
   const variants=[];
   for(const [suffix,width] of [['screen',maxWidth],['small',720]]){
    const height=Math.round(cut.height*width/cut.width),out=document.createElement('canvas');out.width=width;out.height=height;
    const ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(cut,0,0,width,height);
    variants.push({suffix,width,height,data:out.toDataURL('image/webp',.94).split(',')[1]});
   }
   results.push({stem,bounds:{left,top,right,bottom},variants});
  }
  return results;
 })()`);
 const manifest=assets.map(asset=>({stem:asset.stem,bounds:asset.bounds,variants:asset.variants.map(({data,...variant})=>variant)}));
 for(const asset of assets)for(const v of asset.variants)fs.writeFileSync(path.join(folder,asset.stem+'.'+v.suffix+'.webp'),Buffer.from(v.data,'base64'));
 fs.writeFileSync(path.join(folder,'cabecalho.json'),JSON.stringify(manifest,null,2)+'\n');
 console.log(JSON.stringify(manifest,null,2));
}).catch(error=>{console.error(error);process.exitCode=1;});
