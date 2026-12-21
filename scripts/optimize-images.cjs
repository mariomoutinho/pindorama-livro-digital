// node scripts/optimize-images.cjs — WebP com o encoder nativo do navegador.
// Não modifica os originais; requer Edge ou BROWSER_PATH.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const http=require('node:http'),{spawn}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const floratas='assets/ancestralidades/floratas/';
const world='assets/images/mundo/historia/era-da-criacao/';
const images=[
  [floratas+'floresta',1440,768,.80],
  [floratas+'moldura-superior',1500,800,.82],
  [floratas+'vegetacao-inferior',1500,800,.82],
  [floratas+'personagens',1000,640,.80,160],
  [floratas+'galeria/caatinga',800,480,.82,160],
  [floratas+'galeria/mata-tropical',800,480,.82,160],
  ...['arboreo','caatinga','floresta-florida','manguezal'].map(name=>[floratas+'galeria/florata-'+name,800,480,.82,160]),
  [floratas+'medalhoes',320,null,.86],
  ['assets/ancestralidades/kai-porah/kai-porah-grupo',1000,640,.84],
  [world+'aldeia-suspensa',1600,800,.76],
  [world+'quatro-ventos',720,360,.76],
  [world+'espiritos-dos-ventos',1600,800,.76],
  [world+'tupa-nango-anhum',720,360,.76],
  [world+'exu-lua-de-fogo',720,400,.76]
];
// Os próximos cabeçalhos são preparados sem criar páginas ou conteúdo dos povos.
const catalog={};require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'content/ancestralidades/index.js'),'utf8'),{window:catalog});
for(const stem of Object.values(catalog.ANCESTRALIDADE_CABECALHOS))images.push(['assets/ancestralidades/cabecalhos/'+stem,1100,720,.84]);
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'pindorama-encoder-'));
  const server=http.createServer((req,res)=>{
    if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><title>Image encoder</title>');return;}
    const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    fs.readFile(file,(error,data)=>{if(error){res.writeHead(404).end();return;}res.setHeader('Content-Type','image/png');res.end(data);});
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const browser=spawn(process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
    '--headless','--disable-gpu','--no-sandbox','--remote-debugging-port=0','--user-data-dir='+path.join(temp,'profile'),'about:blank'
  ],{stdio:'ignore'});
  let socket;
  try{
    let port;
    for(let i=0;i<80;i++){try{port=fs.readFileSync(path.join(temp,'profile','DevToolsActivePort'),'utf8').split('\n')[0];break;}catch{await delay(100);}}
    if(!port)throw Error('Navegador indisponível');
    const tabs=await(await fetch('http://127.0.0.1:'+port+'/json')).json();
    socket=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
    let serial=0;const pending=new Map();
    socket.onmessage=event=>{const message=JSON.parse(event.data);if(pending.has(message.id)){const p=pending.get(message.id);pending.delete(message.id);message.error?p.reject(message.error):p.resolve(message.result);}};
    const command=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
    await command('Page.enable');await command('Page.navigate',{url:base});await delay(200);
    const report=[];
    for(const [stem,large,small,quality,thumb] of images){
      const original=stem+'.png';
      const before=fs.existsSync(path.join(root,stem+'.opt.webp'))?stem+'.opt.webp':original;
      const entry={original,before,beforeBytes:fs.statSync(path.join(root,before)).size,variants:[]};
      for(const [label,maxWidth] of [['screen',large],['small',small],['thumb',thumb]]){
        if(!maxWidth)continue;
        const result=await command('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
          const image=new Image();image.src=${JSON.stringify(base+'/'+original)};await image.decode();
          const width=Math.min(${maxWidth},image.naturalWidth),height=Math.round(image.naturalHeight*width/image.naturalWidth);
          const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
          const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,width,height);
          return {width,height,data:canvas.toDataURL('image/webp',${quality})};
        })()`});
        if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));
        let {width,height,data}=result.result.value;
        if(!data.startsWith('data:image/webp;'))throw Error('Encoder WebP indisponível');
        const output=stem+'.'+label+'.webp';
        let bytes=Buffer.from(data.split(',')[1],'base64');
        // Evita aumentar o download quando a versão existente já era menor.
        if(label==='screen' && before.endsWith('.webp') && entry.beforeBytes<bytes.length){
          const previous=await command('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{const image=new Image();image.src=${JSON.stringify(base+'/'+before)};await image.decode();return {width:image.naturalWidth,height:image.naturalHeight};})()`});
          ({width,height}=previous.result.value);bytes=fs.readFileSync(path.join(root,before));
        }
        fs.writeFileSync(path.join(root,output),bytes);
        entry.variants.push({file:output,width,height,bytes:bytes.length});
      }
      report.push(entry);
      console.log(stem+': '+Math.round(entry.beforeBytes/1024)+' KB -> '+entry.variants.map(v=>v.width+'px / '+Math.round(v.bytes/1024)+' KB').join(', '));
    }
    fs.writeFileSync(path.join(__dirname,'image-optimization.json'),JSON.stringify(report,null,2)+'\n');
    const before=report.reduce((sum,e)=>sum+e.beforeBytes,0),after=report.reduce((sum,e)=>sum+e.variants[0].bytes,0),mobile=report.reduce((sum,e)=>sum+(e.variants.find(v=>v.file.endsWith('.small.webp'))||e.variants[0]).bytes,0);
    console.log(JSON.stringify({beforeBytes:before,desktopBytes:after,mobileBytes:mobile,reduction:Math.round((1-after/before)*100)+'%'}));
  }finally{if(socket)socket.close();browser.kill();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exitCode=1;});
