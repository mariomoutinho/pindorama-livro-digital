const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const http=require('node:http'),{spawn}=require('node:child_process');
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
module.exports=async function withBrowser(run){
  const root=path.resolve(__dirname,'..'),artifacts=fs.mkdtempSync(path.join(os.tmpdir(),'pindorama-mobile-'));
  const failures=[],exceptions=[];
  const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf'};
  const server=http.createServer((req,res)=>{
    if(req.url==='/favicon.ico'){res.writeHead(204).end();return;}
    const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    fs.readFile(file,(error,data)=>{if(error){failures.push(req.url);res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);});
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const browser=spawn(process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--no-sandbox','--disable-extensions','--disable-sync','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+path.join(artifacts,'profile'),'about:blank'],{stdio:'ignore'});
  let socket;
  try{
    let port;for(let i=0;i<80;i++){try{port=fs.readFileSync(path.join(artifacts,'profile','DevToolsActivePort'),'utf8').split('\n')[0];break;}catch{await delay(100);}}
    assert.ok(port,'Navegador iniciado');
    const tabs=await(await fetch('http://127.0.0.1:'+port+'/json')).json();socket=new WebSocket((tabs.find(tab=>tab.type==='page'&&tab.url==='about:blank')||tabs.find(tab=>tab.type==='page')).webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
    let serial=0;const pending=new Map();
    socket.onmessage=event=>{const message=JSON.parse(event.data);if(message.method==='Runtime.exceptionThrown')exceptions.push(message.params.exceptionDetails);if(pending.has(message.id)){const p=pending.get(message.id);pending.delete(message.id);message.error?p.reject(message.error):p.resolve(message.result);}};
    const command=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
    const evaluate=async expression=>{const result=await command('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});assert.ok(!result.exceptionDetails,JSON.stringify(result.exceptionDetails));return result.result.value;};
    const until=async(expression,label=expression)=>{for(let i=0;i<60;i++){if(await evaluate(expression))return;await delay(60);}throw Error('Tempo excedido: '+label);};
    await command('Page.enable');await command('Runtime.enable');await command('Network.enable');await command('Network.setCacheDisabled',{cacheDisabled:true});
    const navigate=async page=>{await command('Page.navigate',{url:base+'/'+page});await until(`document.readyState==='complete'&&document.body?.classList.contains('has-mobile-ui')`,'Página pronta: '+page);};
    const viewport=async width=>{await command('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<=768});await command('Emulation.setTouchEmulationEnabled',{enabled:width<=768});};
    const tap=async(x,y)=>{await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(60);};
    const key=async key=>{const codes={Escape:27,Tab:9,Home:36,End:35,ArrowLeft:37,ArrowRight:39};await command('Input.dispatchKeyEvent',{type:'keyDown',key,code:key,windowsVirtualKeyCode:codes[key]});await command('Input.dispatchKeyEvent',{type:'keyUp',key,code:key,windowsVirtualKeyCode:codes[key]});};
    const screenshot=async(name,full=false)=>{let params={format:'png',captureBeyondViewport:full};if(full){const metrics=await command('Page.getLayoutMetrics');params.clip={x:0,y:0,width:await evaluate('innerWidth'),height:Math.ceil(metrics.cssContentSize.height),scale:1};}const image=await command('Page.captureScreenshot',params);fs.writeFileSync(path.join(artifacts,name+'.png'),Buffer.from(image.data,'base64'));};
    await run({command,evaluate,until,navigate,viewport,tap,key,screenshot,delay,artifacts,root});
    assert.deepEqual(failures,[],'Recursos sem HTTP 404');assert.deepEqual(exceptions,[],'JavaScript sem exceções');
    console.log('PASS recursos HTTP e JavaScript. Capturas: '+artifacts);
  }finally{if(socket)socket.close();browser.kill();await new Promise(resolve=>server.close(resolve));}
};
