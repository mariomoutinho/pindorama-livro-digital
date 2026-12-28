// Extrai as silhuetas do alfa original, sem redesenho nem reconstrução da arte.
// Uso: node scripts/prepare-oiaras.cjs [prancha.png] [titulo.png]
const fs=require('node:fs'),path=require('node:path');
const withBrowser=require('../tests/browser.cjs');
const root=path.resolve(__dirname,'..'),folder=path.join(root,'assets/ancestralidades/oiaras');
fs.mkdirSync(folder,{recursive:true});
const temporary=['oiaras-characters-source.png','oiaras-heading-source.png'].map(name=>path.join(root,'assets',name));
const inputs=[process.argv[2]||path.join(root,'..','personagensoiaras.png'),process.argv[3]||path.join(root,'..','Logotipo Oiáras com Ornamentos Marinhos.png')];
inputs.forEach((file,index)=>fs.copyFileSync(file,temporary[index]));
withBrowser(async({navigate,evaluate})=>{
 await navigate('jaguaretes.html');
 const assets=await evaluate(`(async()=>{
  const image=new Image();image.src='assets/oiaras-characters-source.png';await image.decode();
  const c=document.createElement('canvas');c.width=image.width;c.height=image.height;
  const context=c.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);
  const data=context.getImageData(0,0,c.width,c.height),w=c.width,h=c.height,total=w*h;
  const labels=new Int32Array(total),components=[];let serial=0;
  const neighbors=p=>{const x=p%w,y=Math.floor(p/w),list=[];if(x)list.push(p-1);if(x<w-1)list.push(p+1);if(y)list.push(p-w);if(y<h-1)list.push(p+w);return list;};
  for(let start=0;start<total;start++){
   if(labels[start]||data.data[start*4+3]<180)continue;
   const label=++serial,points=[start];labels[start]=label;let left=w,right=0,top=h,bottom=0;
   for(let j=0;j<points.length;j++){
    const p=points[j],x=p%w,y=Math.floor(p/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    for(const near of neighbors(p))if(!labels[near]&&data.data[near*4+3]>=180){labels[near]=label;points.push(near);}
   }
   components.push({label,points,left,right,top,bottom});
  }
  const main=components.filter(part=>part.points.length>10000);
  if(main.length!==7)throw Error('A prancha deve conter sete silhuetas separadas; encontradas '+main.length);
  main.sort((a,b)=>(a.top<400?0:1)-(b.top<400?0:1)||a.left-b.left);
  const names=['guerreira-oceanos','feiticeiro-profundezas','ancia-memorias','ladino-manguezais','sacerdote-duas-aguas','navegadora-ribeirinha','crianca-aguas'];
  // Atribui detalhes destacados (como o arco de água e borlas da lança) à silhueta mais próxima.
  const nearest=new Int32Array(total),queue=new Int32Array(total);let length=0;
  main.forEach((part,index)=>part.points.forEach(p=>{nearest[p]=index+1;queue[length++]=p;}));
  for(let j=0;j<length;j++)for(const near of neighbors(queue[j]))if(!nearest[near]){nearest[near]=nearest[queue[j]];queue[length++]=near;}
  const ownership=new Int32Array(total);
  for(const part of components){const votes=new Uint32Array(8);for(const p of part.points)votes[nearest[p]]++;let target=1;for(let n=2;n<=7;n++)if(votes[n]>votes[target])target=n;for(const p of part.points)ownership[p]=target;}
  const border=new Uint8Array(total);length=0;
  for(let p=0;p<total;p++)if(ownership[p])queue[length++]=p;
  for(let j=0;j<length;j++){const p=queue[j];if(border[p]>=2)continue;for(const near of neighbors(p))if(!ownership[near]&&data.data[near*4+3]>=100){ownership[near]=ownership[p];border[near]=border[p]+1;queue[length++]=near;}}
  const results=[];
  function encode(canvas,maxWidth,maxHeight,quality){const scale=Math.min(1,maxWidth/canvas.width,maxHeight/canvas.height),out=document.createElement('canvas');out.width=Math.round(canvas.width*scale);out.height=Math.round(canvas.height*scale);const ctx=out.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(canvas,0,0,out.width,out.height);return {width:out.width,height:out.height,data:out.toDataURL('image/webp',quality)};}
  for(let n=1;n<=7;n++){
   let left=w,right=-1,top=h,bottom=-1;
   for(let p=0;p<total;p++)if(ownership[p]===n){const x=p%w,y=Math.floor(p/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
   const pad=10,cut=document.createElement('canvas');cut.width=right-left+1+pad*2;cut.height=bottom-top+1+pad*2;
   const ctx=cut.getContext('2d'),pixels=ctx.createImageData(cut.width,cut.height);
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){const p=y*w+x;if(ownership[p]!==n)continue;const dst=((y-top+pad)*cut.width+x-left+pad)*4;for(let k=0;k<4;k++)pixels.data[dst+k]=data.data[p*4+k];}
   ctx.putImageData(pixels,0,0);
   results.push({file:names[n-1],bounds:{left,top,right,bottom},screen:encode(cut,800,800,.91),small:encode(cut,360,360,.86)});
  }
  const title=new Image();title.src='assets/oiaras-heading-source.png';await title.decode();
  const tc=document.createElement('canvas');tc.width=title.width;tc.height=title.height;const tx=tc.getContext('2d');tx.drawImage(title,0,0);
  const td=tx.getImageData(0,0,tc.width,tc.height),tw=tc.width,th=tc.height,tn=tw*th;
  const tl=new Int32Array(tn),parts=[];let partId=0;
  const around=p=>{const x=p%tw,y=Math.floor(p/tw),out=[];if(x)out.push(p-1);if(x<tw-1)out.push(p+1);if(y)out.push(p-tw);if(y<th-1)out.push(p+tw);return out;};
  for(let start=0;start<tn;start++){
   if(tl[start]||td.data[start*4+3]<180)continue;
   const id=++partId,points=[start];tl[start]=id;let left=tw,right=0,top=th,bottom=0;
   for(let j=0;j<points.length;j++){const p=points[j],x=p%tw,y=Math.floor(p/tw);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);for(const near of around(p))if(!tl[near]&&td.data[near*4+3]>=180){tl[near]=id;points.push(near);}}
   parts.push({id,points,left,right,top,bottom});
  }
  // A moldura é uma silhueta independente: atravessa a largura superior da prancha.
  const frame=parts.find(part=>part.right-part.left>tw*.95&&part.top<th*.05);
  if(!frame)throw Error('Moldura independente não encontrada no título original.');
  const titleOwner=new Int32Array(tn),titleQueue=new Int32Array(tn);let titleLength=0;
  for(const part of parts)if(part.points.length>=100)for(const p of part.points){titleOwner[p]=part.id===frame.id?1:2;titleQueue[titleLength++]=p;}
  for(let j=0;j<titleLength;j++)for(const near of around(titleQueue[j]))if(!titleOwner[near]){titleOwner[near]=titleOwner[titleQueue[j]];titleQueue[titleLength++]=near;}
  const headingMask=new Int32Array(tn);
  for(const part of parts){let frameVotes=0;for(const p of part.points)if(titleOwner[p]===1)frameVotes++;const owner=frameVotes>part.points.length/2?1:2;for(const p of part.points)headingMask[p]=owner;}
  const edgeDistance=new Uint8Array(tn);titleLength=0;
  for(let p=0;p<tn;p++)if(headingMask[p])titleQueue[titleLength++]=p;
  for(let j=0;j<titleLength;j++){const p=titleQueue[j];if(edgeDistance[p]>=2)continue;for(const near of around(p))if(!headingMask[near]&&td.data[near*4+3]>=100){headingMask[near]=headingMask[p];edgeDistance[near]=edgeDistance[p]+1;titleQueue[titleLength++]=near;}}
  for(const [owner,file,maxWidth] of [[1,'moldura-oiaras',1500],[2,'titulo-oiaras',1100]]){
   let left=tw,right=-1,top=th,bottom=-1;
   for(let p=0;p<tn;p++)if(headingMask[p]===owner){const x=p%tw,y=Math.floor(p/tw);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
   const padding=12,cut=document.createElement('canvas');cut.width=right-left+1+padding*2;cut.height=bottom-top+1+padding*2;
   const ctx=cut.getContext('2d'),pixels=ctx.createImageData(cut.width,cut.height);
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){const p=y*tw+x;if(headingMask[p]!==owner)continue;const dest=((y-top+padding)*cut.width+x-left+padding)*4;for(let k=0;k<4;k++)pixels.data[dest+k]=td.data[p*4+k];}
   ctx.putImageData(pixels,0,0);
   results.push({file,bounds:{left,top,right,bottom},screen:encode(cut,maxWidth,maxWidth,.91),small:encode(cut,720,720,.88)});
  }
  return results;
 })()`);
 const manifest=[];
 for(const asset of assets){const metadata={file:asset.file,bounds:asset.bounds};for(const size of ['screen','small']){const filename=asset.file+(asset.file==='titulo-oiaras'&&size==='screen'?'':'.'+size)+'.webp';const v=asset[size],bytes=Buffer.from(v.data.split(',')[1],'base64');fs.writeFileSync(path.join(folder,filename),bytes);metadata[size]={file:filename,width:v.width,height:v.height,bytes:bytes.length};}manifest.push(metadata);}
 fs.writeFileSync(path.join(folder,'assets.json'),JSON.stringify(manifest,null,2)+'\n');console.log(JSON.stringify(manifest,null,2));
}).catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>temporary.forEach(file=>fs.rmSync(file,{force:true})));
