// Recortes do alfa original e WebP local, sem gerar ou reconstruir ilustrações.
const fs=require('node:fs'),path=require('node:path');
const folder=path.resolve(__dirname,'../assets/ancestralidades/matuyus');
require('../tests/browser.cjs')(async({navigate,evaluate})=>{
 await navigate('oiaras.html');
 const assets=await evaluate(`(async()=>{
  const base='assets/ancestralidades/matuyus/',results=[];
  async function load(file){const im=new Image();im.src=base+file;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);return {c,x,w:c.width,h:c.height,data:x.getImageData(0,0,c.width,c.height).data};}
  function encode(c,stem,widths){const variants=widths.map(([suffix,maxW,maxH,quality])=>{const scale=Math.min(1,maxW/c.width,maxH/c.height),out=document.createElement('canvas');out.width=Math.round(c.width*scale);out.height=Math.round(c.height*scale);const x=out.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,out.width,out.height);return {suffix,width:out.width,height:out.height,data:out.toDataURL('image/webp',quality).split(',')[1]};});results.push({stem,variants});}
  function near(p,w,h){const x=p%w,y=Math.floor(p/w),a=[];if(x)a.push(p-1);if(x<w-1)a.push(p+1);if(y)a.push(p-w);if(y<h-1)a.push(p+w);return a;}
  function cropMask(im,owners,owner,square=false){const {w,h,data}=im;let l=w,r=-1,t=h,b=-1;for(let p=0;p<w*h;p++)if(owners[p]===owner){const x=p%w,y=Math.floor(p/w);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}if(r<l)throw Error('Recorte vazio');const pad=12,c=document.createElement('canvas'),cw=r-l+1+pad*2,ch=b-t+1+pad*2;c.width=square?Math.max(cw,ch):cw;c.height=square?Math.max(cw,ch):ch;const dx=Math.floor((c.width-cw)/2)+pad,dy=Math.floor((c.height-ch)/2)+pad,x=c.getContext('2d'),pixels=x.createImageData(c.width,c.height);for(let y=t;y<=b;y++)for(let a=l;a<=r;a++){const p=y*w+a;if(owners[p]!==owner)continue;const to=((y-t+dy)*c.width+a-l+dx)*4;for(let k=0;k<4;k++)pixels.data[to+k]=data[p*4+k];}x.putImageData(pixels,0,0);return c;}
  function soften(im,mask){const n=im.w*im.h,q=new Int32Array(n),distance=new Uint8Array(n);let length=0;for(let p=0;p<n;p++)if(mask[p])q[length++]=p;for(let j=0;j<length;j++){const p=q[j];if(distance[p]>=2)continue;for(const k of near(p,im.w,im.h))if(!mask[k]&&im.data[k*4+3]>0){mask[k]=mask[p];distance[k]=distance[p]+1;q[length++]=k;}}return mask;}
  const heading=await load('original-cabecalho.png'),hm=new Uint8Array(heading.w*heading.h);
  for(let p=0;p<hm.length;p++)if(heading.data[p*4+3]>=100)hm[p]=Math.floor(p/heading.w)<400?1:2;
  soften(heading,hm);
  encode(cropMask(heading,hm,1),'moldura-matuyus',[['screen',1500,1500,.89],['small',720,720,.85]]);
  encode(cropMask(heading,hm,2),'titulo-matuyus',[['screen',1100,1100,.91],['small',720,720,.87]]);
  for(const file of ['paje','ladina','patrulheiro']){const im=await load('original-'+file+'.png');encode(im.c,file,[['screen',800,800,.86],['small',360,360,.82],['thumb',120,160,.80]]);}
  const icons=await load('original-medalhoes.png'),n=icons.w*icons.h,labels=new Int32Array(n),parts=[];let serial=0;
  for(let start=0;start<n;start++){if(labels[start]||icons.data[start*4+3]<180)continue;const id=++serial,points=[start];labels[start]=id;let left=icons.w,top=icons.h;for(let j=0;j<points.length;j++){const p=points[j];left=Math.min(left,p%icons.w);top=Math.min(top,Math.floor(p/icons.w));for(const k of near(p,icons.w,icons.h))if(!labels[k]&&icons.data[k*4+3]>=180){labels[k]=id;points.push(k);}}if(points.length>10000)parts.push({left,top,points});}
  if(parts.length!==7)throw Error('Esperados sete medalhões independentes.');parts.sort((a,b)=>(a.top<500?0:1)-(b.top<500?0:1)||a.left-b.left);
  const nearest=new Uint8Array(n),q=new Int32Array(n);let length=0;parts.forEach((part,i)=>part.points.forEach(p=>{nearest[p]=i+1;q[length++]=p;}));for(let j=0;j<length;j++)for(const k of near(q[j],icons.w,icons.h))if(!nearest[k]){nearest[k]=nearest[q[j]];q[length++]=k;}
  const mask=new Uint8Array(n);for(let p=0;p<n;p++)if(icons.data[p*4+3]>=100)mask[p]=nearest[p];soften(icons,mask);
  const names=['pegadas-enganosas','assobio-desnorteador','forma-curupira','protecao-antepassados','dominio-chamas','fogo-ancestral','controle-chamas'];
  names.forEach((name,i)=>encode(cropMask(icons,mask,i+1,true),name,[['icon',192,192,.90]]));
  return results;
 })()`);
 const manifest={};
 for(const asset of assets){manifest[asset.stem]={};for(const v of asset.variants){const file=asset.stem+(v.suffix==='icon'?'':'.'+v.suffix)+'.webp',bytes=Buffer.from(v.data,'base64');fs.writeFileSync(path.join(folder,file),bytes);manifest[asset.stem][v.suffix]={file,width:v.width,height:v.height,bytes:bytes.length};}}
 fs.writeFileSync(path.join(folder,'assets.json'),JSON.stringify(manifest,null,2)+'\n');
 console.log(JSON.stringify(manifest,null,2));
}).catch(error=>{console.error(error);process.exitCode=1;});
