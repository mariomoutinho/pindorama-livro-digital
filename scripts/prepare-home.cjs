// WebP local com o encoder nativo do Edge, sem serviços externos.
// Paisagem já existente + vinhetas provisórias de tinta; nenhuma arte de cânone nova.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),folder=path.join(root,'assets/home'),data={};
// Opcional: node scripts/prepare-home.cjs ancestralidades (somente essa vinheta).
const chapters=['mundo','ancestralidades','classes','divindades','magia-confluencia','regras','bestiario','aventuras'];
const selected=process.argv.slice(2);
if(selected.some(id=>!chapters.includes(id)))throw Error('Capítulo desconhecido.');
for(const file of ['content/ancestralidades/index.js','content/ancestralidades/previas.js'])vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),{window:data});
fs.mkdirSync(path.join(folder,'capitulos'),{recursive:true});
if(!selected.length)for(const variant of ['screen','small'])fs.copyFileSync(path.join(root,`assets/images/mundo/historia/era-da-criacao/aldeia-suspensa.${variant}.webp`),path.join(folder,`capa-provisoria.${variant}.webp`));
const previews=data.ANCESTRALIDADES.filter(name=>data.ANCESTRALIDADE_LINKS[name]).map(name=>'assets/ancestralidades/'+data.ANCESTRALIDADE_PREVIAS[name].image);
require('../tests/browser.cjs')(async({navigate,evaluate})=>{
 await navigate('floratas.html');
 const output=await evaluate(`(async()=>{
  const result=[];
  async function load(src){const i=new Image();i.src=src;await i.decode();return i;}
  const landscape=await load('assets/ancestralidades/kai-porah/kit/banner.screen.webp');
  const spirits=await load('assets/images/mundo/historia/era-da-criacao/espiritos-dos-ventos.screen.webp');
  const people=await Promise.all(${JSON.stringify(previews)}.map(load));
  const ids=${JSON.stringify(selected.length?[...new Set(selected)]:chapters)};
  for(const id of ids){
   const c=document.createElement('canvas');c.width=600;c.height=450;const x=c.getContext('2d');
   x.strokeStyle='#8b713f';x.fillStyle='#8b713f';x.lineWidth=2.5;x.lineCap='round';x.lineJoin='round';
   const line=points=>{x.beginPath();points.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();};
   const circle=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,Math.PI*2);x.stroke();};
   const book=()=>{line([[300,345],[120,310],[120,110],[300,145],[480,110],[480,310],[300,345],[300,145]]);for(let j=0;j<5;j++){line([[150,150+j*28],[260,172+j*28]]);line([[340,172+j*28],[450,150+j*28]]);}};
   if(id==='mundo'){x.save();x.beginPath();x.ellipse(300,225,285,170,0,0,Math.PI*2);x.clip();x.drawImage(landscape,0,50,600,350);x.restore();}
   if(id==='ancestralidades'){const rowHeight=410/Math.ceil(people.length/4);people.forEach((p,i)=>{const row=Math.floor(i/4),col=i%4,count=Math.min(4,people.length-row*4),offset=(600-count*150)/2,scale=Math.min(125/p.width,(rowHeight-20)/p.height),w=p.width*scale,h=p.height*scale;x.drawImage(p,offset+col*150+(150-w)/2,20+row*rowHeight+rowHeight-20-h,w,h);});}
   if(id==='divindades'){x.save();x.beginPath();x.ellipse(300,225,240,190,0,0,Math.PI*2);x.clip();const scale=Math.max(480/spirits.width,380/spirits.height);const w=spirits.width*scale,h=spirits.height*scale;x.drawImage(spirits,300-w/2,225-h/2,w,h);x.restore();}
   if(id==='classes'){circle(300,220,140);line([[300,345],[300,225],[210,120]]);line([[300,225],[395,120]]);line([[300,225],[300,75]]);for(const [a,b] of [[210,120],[395,120],[300,75]]){circle(a,b,15);}line([[270,325],[300,355],[330,325]]);}
   if(id==='magia-confluencia'){circle(300,225,125);circle(300,225,55);for(let j=0;j<8;j++){x.save();x.translate(300,225);x.rotate(j*Math.PI/4);x.beginPath();x.moveTo(60,0);x.bezierCurveTo(110,-85,160,80,220,-15);x.stroke();x.restore();}}
   if(id==='regras'){book();line([[255,65],[300,40],[345,65],[345,110],[300,135],[255,110],[255,65],[300,90],[345,65]]);line([[300,90],[300,135]]);}
   if(id==='bestiario'){book();for(let j=0;j<3;j++){circle(240+j*60,70,9);}line([[480,260],[525,225],[525,310],[480,340]]);}
   if(id==='aventuras'){circle(300,225,150);circle(300,225,120);line([[300,60],[330,225],[300,390],[270,225],[300,60]]);line([[135,225],[465,225]]);circle(300,225,8);}
   for(const width of [600,300]){const out=document.createElement('canvas');out.width=width;out.height=width*3/4;out.getContext('2d').drawImage(c,0,0,out.width,out.height);result.push({file:'capitulos/'+id+(width===300?'.small':'')+'.webp',base64:out.toDataURL('image/webp',.85).split(',')[1]});}
  }return result;
 })()`);
 for(const asset of output)fs.writeFileSync(path.join(folder,asset.file),Buffer.from(asset.base64,'base64'));
 console.log(output.length+' vinhetas WebP preparadas a partir do acervo e de motivos editoriais provisórios.');
}).catch(error=>{console.error(error);process.exitCode=1;});
