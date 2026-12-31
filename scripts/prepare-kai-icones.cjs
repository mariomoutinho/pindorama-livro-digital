// Recorta os cinco emblemas pelo alfa, sem modificar a prancha original.
const fs=require('node:fs'),path=require('node:path');
const withBrowser=require('../tests/browser.cjs');
const source=process.argv[2]||path.join(__dirname,'../assets/ancestralidades/kai-porah/icones/original-emblemas.png');
const data='data:image/png;base64,'+fs.readFileSync(source).toString('base64');
withBrowser(async({command})=>{
 const expression=`(async()=>{
  const img=new Image();img.src=${JSON.stringify(data)};await img.decode();
  if(img.width!==1536||img.height!==1024)throw Error('Dimensoes inesperadas da prancha');
  const w=img.width,h=img.height,c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);const original=ctx.getImageData(0,0,w,h),d=original.data,labels=new Uint8Array(w*h),stack=new Int32Array(w*h);
  function flood(seed,id){let n=0,k=0;stack[n++]=seed;labels[seed]=id;while(k<n){const p=stack[k++],x=p%w;for(const q of [p-1,p+1,p-w,p+w])if(q>=0&&q<w*h&&Math.abs(q%w-x)<=1&&!labels[q]&&d[q*4+3]>=20){labels[q]=id;stack[n++]=q}}}
  flood(200*w+200,1);flood(700*w+450,2);flood(700*w+1000,3);
  const specs=[['pequeno-enganador',1,0,0,525,500],['seres-da-mata',1,525,0,493,500],['magia-natural',1,1018,0,518,500],['empatia-animais',2,240,450,535,530],['encantaveis',3,770,450,530,530]];
  return specs.map(([name,id,x,y,cw,ch])=>{const out=document.createElement('canvas');out.width=cw;out.height=ch;const o=out.getContext('2d');const pix=o.createImageData(cw,ch);for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const gx=x+xx,gy=y+yy,p=gy*w+gx;let belongs=false;for(let dy=-2;dy<=2&&!belongs;dy++)for(let dx=-2;dx<=2;dx++){const nx=gx+dx,ny=gy+dy;if(nx>=0&&nx<w&&ny>=0&&ny<h&&labels[ny*w+nx]===id){belongs=true;break;}}if(belongs){const a=(yy*cw+xx)*4,b=p*4;pix.data[a]=d[b];pix.data[a+1]=d[b+1];pix.data[a+2]=d[b+2];pix.data[a+3]=d[b+3];}}o.putImageData(pix,0,0);const small=document.createElement('canvas');small.width=192;small.height=Math.round(ch*192/cw);const s=small.getContext('2d');s.imageSmoothingQuality='high';s.drawImage(out,0,0,small.width,small.height);return {name,data:small.toDataURL('image/webp',.9)};});
 })()`;
 const result=await command('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));
 for(const entry of result.result.value)fs.writeFileSync(path.join(__dirname,'../assets/ancestralidades/kai-porah/icones',entry.name+'.webp'),Buffer.from(entry.data.split(',')[1],'base64'));
}).catch(error=>{console.error(error);process.exitCode=1});
