const fs=require('fs'),path=require('path'),withBrowser=require('../tests/browser.cjs');
const base=process.argv[2]||'..';
const jobs=[
 ['Sete personagens de Pindorama humanos.png', [
 ['personagens/01',0,0,410,500],['personagens/02',410,0,350,500],['personagens/03',760,0,390,500],['personagens/04',1150,0,386,500],
 ['personagens/05',0,500,590,524],['personagens/06',590,500,340,524],['personagens/07',930,500,500,524]]],
 ['Humanos em filigrana tropical.png',[['moldura-humanos',0,0,1536,325],['titulo-humanos',0,400,1536,565]]],
 ['Ícones Fantásticos de Heranças e Saberes.png',[['icones/vivencias',0,0,320,410],['icones/formacao',320,0,305,410],['icones/memoria',0,430,510,540],['icones/terra',510,430,480,540],['icones/tradicao',1000,430,520,540]]]
];
withBrowser(async({command})=>{for(const [file,crops] of jobs){const data='data:image/png;base64,'+fs.readFileSync(path.join(base,file)).toString('base64');for(const [name,x,y,w,h] of crops){for(const [suffix,max] of [['screen',600],['small',300]]){const width=Math.min(w,max),height=Math.round(h*width/w);const expression=`(async()=>{const i=new Image();i.src=${JSON.stringify(data)};await i.decode();const c=document.createElement('canvas');c.width=${width};c.height=${height};let ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(i,${x},${y},${w},${h},0,0,c.width,c.height);return c.toDataURL('image/webp',.87)})()`;const result=await command('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));const target=path.join(__dirname,'../assets/ancestralidades/humanos',name+'.'+suffix+'.webp');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,Buffer.from(result.result.value.split(',')[1],'base64'));}}}}).catch(e=>{console.error(e);process.exitCode=1});
