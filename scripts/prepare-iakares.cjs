// Prepara WebP de tela a partir dos originais transparentes dos Iakarés.
const fs=require('fs'),path=require('path'),withBrowser=require('../tests/browser.cjs');
const folder=path.resolve(__dirname,'../assets/ancestralidades/iakares');
const jobs=[
 ['originais/personagens.png',[
  ['personagens/cuca',520,0,495,520,760,380],['personagens/guerreiro',25,0,485,520,760,380],['personagens/xama',1025,20,485,500,760,380],
  ['personagens/cacadora',5,535,395,475,760,380],['personagens/rustico',365,520,440,500,760,380],['personagens/sacerdotisa',790,510,355,510,760,380],['personagens/cangaceiro',1150,520,386,500,760,380]]],
 ['originais/titulo-borda.png', [['moldura-iakares',0,110,1536,220,1200,600],['titulo-iakares',30,450,1470,465,1000,500]]],
 ['originais/tracos.png', [['emblemas/mandibulas',0,0,515,490,264,0],['emblemas/couraca',515,0,505,490,264,0],['emblemas/semiaquatico',1020,0,516,490,264,0],['emblemas/emboscada',0,490,515,495,264,0],['emblemas/giro',515,490,505,495,264,0],['emblemas/sangue-frio',1020,490,516,495,264,0]]]
];
withBrowser(async({command})=>{
 const report={};
 for(const [source,crops] of jobs){
  const data='data:image/png;base64,'+fs.readFileSync(path.join(folder,source)).toString('base64');
  if(source==='originais/personagens.png'){
   const expression=`(async()=>{const im=new Image();im.src=${JSON.stringify(data)};await im.decode();const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);const raw=ctx.getImageData(0,0,w,h),pixels=raw.data,labels=new Uint8Array(w*h),stack=new Int32Array(w*h);const seeds=[[750,250],[250,250],[1260,250],[150,700],[550,800],[960,800],[1300,800]];seeds.forEach(([sx,sy],i)=>{const seed=sy*w+sx;if(pixels[seed*4+3]<20||labels[seed])throw Error('Semente invalida '+i);let n=0,k=0;stack[n++]=seed;labels[seed]=i+1;while(k<n){const p=stack[k++],x=p%w;for(const q of [p-1,p+1,p-w,p+w])if(q>=0&&q<w*h&&Math.abs(q%w-x)<=1&&!labels[q]&&pixels[q*4+3]>=20){labels[q]=i+1;stack[n++]=q;}}});return ${JSON.stringify(crops)}.flatMap(([name,x,y,cw,ch,screen,small],index)=>[['screen',screen],['small',small]].map(([suffix,max])=>{const cut=document.createElement('canvas');cut.width=cw;cut.height=ch;const out=cut.getContext('2d'),part=out.createImageData(cw,ch);for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const p=(y+yy)*w+x+xx,label=labels[p],a=(yy*cw+xx)*4,b=p*4;if(label&&label!==index+1)continue;part.data[a]=pixels[b];part.data[a+1]=pixels[b+1];part.data[a+2]=pixels[b+2];part.data[a+3]=pixels[b+3];}out.putImageData(part,0,0);const result=document.createElement('canvas');result.width=Math.min(max,cw);result.height=Math.round(ch*result.width/cw);const rc=result.getContext('2d');rc.imageSmoothingQuality='high';rc.drawImage(cut,0,0,result.width,result.height);return {name,suffix,width:result.width,height:result.height,data:result.toDataURL('image/webp',.86)};}));})()`;
   const result=await command('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));
   for(const entry of result.result.value){const file=entry.name+'.'+entry.suffix+'.webp',target=path.join(folder,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,Buffer.from(entry.data.split(',')[1],'base64'));(report[entry.name]??={})[entry.suffix]={file,width:entry.width,height:entry.height};}
   continue;
  }
  for(const [name,x,y,w,h,screen,small] of crops){
   report[name]={};
   for(const [suffix,max] of [['screen',screen],['small',small]]){
    if(!max)continue;const width=Math.min(max,w),height=Math.round(h*width/w);
    const expression=`(async()=>{const i=new Image();i.src=${JSON.stringify(data)};await i.decode();if(i.width!==1536||i.height!==1024)throw Error('Dimensoes inesperadas');const c=document.createElement('canvas');c.width=${width};c.height=${height};const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(i,${x},${y},${w},${h},0,0,c.width,c.height);return c.toDataURL('image/webp',.86)})()`;
    const result=await command('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));
    const file=name+'.'+suffix+'.webp',target=path.join(folder,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,Buffer.from(result.result.value.split(',')[1],'base64'));report[name][suffix]={file,width,height};
   }
  }
 }
 fs.writeFileSync(path.join(folder,'assets.json'),JSON.stringify(report,null,2)+'\n');
}).catch(error=>{console.error(error);process.exitCode=1});
