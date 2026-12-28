// Validação local: node tests/kai-porah.cjs (Edge, ou BROWSER_PATH).
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const http=require('node:http');
const {spawn}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const expected={
  epigraph:"“Não se atreva a caçar na floresta sem antes fazer uma oferenda ao Kai'Porah.” — Raposo Tavares Capitão do Mato",
  paragraphs:[
    'Os Kai’porahs são seres encantados originados pela Confluência em regiões da floresta onde gerações de animais silvestres encontravam alimento, abrigo e proteção. Segundo suas tradições, os primeiros Kai’porahs surgiram da transformação da matéria orgânica acumulada nesses refúgios, herdando uma profunda ligação com a vida animal. Nesses lugares cresciam também os pés de fumo, planta que passaram a venerar e cuja oferta é, até hoje, uma das melhores maneiras de conquistar sua amizade.',
    'De pequena estatura, pele avermelhada e cabelos intensamente rubros, costumam vestir folhas e cascas de árvores, que facilitam sua camuflagem entre a vegetação. Embora ariscos e desconfiados diante de desconhecidos, mantêm relações amistosas com outros povos da floresta, tendo os Floratas como importantes aliados.',
    'Por sua natureza encantada, possuem uma habilidade natural para produzir ilusões que, combinada à capacidade de se camuflar, os torna excelentes exploradores. Entretanto, são particularmente suscetíveis a magias que afetam a mente.',
    'Os Kai’porahs são capazes de se comunicar com animais silvestres, estabelecendo vínculos de amizade e cooperação. Costumam cavalgar porcos-do-mato e capivaras, tanto em suas jornadas quanto na defesa de seus territórios. Quando ameaçados, confundem seus perseguidores com ilusões, preparam armadilhas e realizam ataques furtivos em bandos.',
    'Raramente encontrados nos grandes centros urbanos de Pindorama, preferem viver em pequenas aldeias ocultas nas florestas, onde compartilham tarefas e cuidam uns dos outros. Seu profundo conhecimento da fauna e da flora permite que prosperem mesmo nas regiões mais selvagens.'
  ],
  traits:[
    ['Pequeno Enganador.','Seu tamanho é Pequeno (veja a página ##) e seu deslocamento é 6m. Você recebe +2 em Enganação e pode usar Destreza como atributo-chave de Atletismo (em vez de Força).'],
    ['Seres da Mata.','Kai’porahs possuem +2 em testes de Furtividade em florestas e matas e têm visão na penumbra.'],
    ['Magia Natural.','Você pode lançar duas das magias a seguir (atributo-chave Carisma): Criar Ilusão, Imagem Duplicata, Névoa e Amedrontar. Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.'],
    ['Empatia com Animais.','Você pode se compreender e se comunicar verbalmente com animais. Você pode usar Adestramento para mudar atitude e persuasão com animais (veja Diplomacia, na página ##). Caso receba esta habilidade novamente, recebe +2 em Adestramento.'],
    ['Encantáveis.','Você sofre uma penalidade de -2 em testes de resistência de Vontade contra efeitos mágicos.']
  ]
};
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
  const artifacts=fs.mkdtempSync(path.join(os.tmpdir(),'pindorama-kai-qa-'));
  const failures=[];
  const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf'};
  const server=http.createServer((req,res)=>{
    if(req.url==='/favicon.ico'){res.writeHead(204).end();return;}
    const requested=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(!requested.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    fs.readFile(requested,(error,body)=>{if(error){failures.push(req.url);res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[path.extname(requested)]||'application/octet-stream'});res.end(body);});
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const browser=spawn(process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
    '--headless','--disable-gpu','--no-sandbox','--remote-debugging-port=0','--user-data-dir='+path.join(artifacts,'profile'),'about:blank'
  ],{stdio:'ignore'});
  let socket;
  try{
    let debugPort;
    for(let i=0;i<80;i++){try{debugPort=fs.readFileSync(path.join(artifacts,'profile','DevToolsActivePort'),'utf8').split('\n')[0];break;}catch{await delay(100);}}
    assert.ok(debugPort,'O navegador deve iniciar');
    let tab;
    for(let i=0;i<40;i++){tab=(await(await fetch('http://127.0.0.1:'+debugPort+'/json')).json()).find(t=>t.type==='page');if(tab)break;await delay(100);}
    socket=new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
    let serial=0;const pending=new Map(),runtimeErrors=[];
    socket.onmessage=event=>{const message=JSON.parse(event.data);if(message.method==='Runtime.exceptionThrown')runtimeErrors.push(message.params.exceptionDetails);if(pending.has(message.id)){const promise=pending.get(message.id);pending.delete(message.id);message.error?promise.reject(message.error):promise.resolve(message.result);}};
    const command=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
    const evaluate=async expression=>{const result=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});assert.ok(!result.exceptionDetails,JSON.stringify(result.exceptionDetails));return result.result.value;};
    await command('Page.enable');await command('Runtime.enable');
    await command('Network.enable');await command('Network.setCacheDisabled',{cacheDisabled:true});
    const navigate=async file=>{await command('Page.navigate',{url:base+'/'+file});for(let i=0;i<60;i++){if(await evaluate(`document.readyState==='complete' && !!document.querySelector('.ancestry-floating')`))return;await delay(100);}throw Error('Tempo excedido: '+file);};
    const press=async(x,y,touch)=>{
      if(touch){
        await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
        await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      }else{
        await command('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
        await command('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
      }
      await delay(50);
    };
    for(const width of [1440,820,390,320]){
      await command('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
      await command('Emulation.setTouchEmulationEnabled',{enabled:width<600});
      await navigate('kai-porah.html');
      await evaluate(`document.fonts.ready`);
      assert.equal(await evaluate(`(()=>{const image=document.querySelector('.ancestry-heading img');return image.complete&&image.naturalWidth>0&&image.getAttribute('alt')===''&&image.currentSrc.includes('/kai-porah/kit/titulo.webp');})()`),true,'Arte do título carregada com nome acessível');
      assert.equal(await evaluate(`getComputedStyle(document.querySelector('.ancestry-heading'),'::before').content`),'none','Sem galho sobreposto');
      assert.equal(await evaluate(`(()=>{const h=document.querySelector('.ancestry-heading h1').getBoundingClientRect(),r=document.querySelector('.ancestry-heading').getBoundingClientRect();return h.right<=r.right+1&&h.bottom<=r.bottom;})()`),true,'Nome cabe no título');
      assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),false,'Índice fechado ao entrar');
      assert.equal(await evaluate(`document.querySelectorAll('.sidebar, [data-ancestry-list]').length`),0,'Sem quadro fixo');
      assert.deepEqual(await evaluate(`(()=>{const text=node=>node.textContent.replace(/\\s+/g,' ').trim();return {epigraph:text(document.querySelector('#epigraph')),paragraphs:[...document.querySelectorAll('#story p')].map(text),traits:[...document.querySelectorAll('.trait')].map(t=>[text(t.querySelector('h3')),text(t.querySelector('p'))])};})()`),expected,'Conteúdo integral');
      const layout=await evaluate(`(()=>{const img=document.querySelector('.characters .gallery-image'),canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);return {title:document.querySelector('h1').textContent,loaded:img.complete&&img.naturalWidth>0,fit:getComputedStyle(img).objectFit,alpha:ctx.getImageData(0,0,1,1).data[3],overflow:document.documentElement.scrollWidth>innerWidth,float:getComputedStyle(img.closest('.characters')).float,selected:[...document.querySelectorAll('[aria-current=page]')].map(a=>a.textContent),icons:document.querySelectorAll('.kai-medallion use').length};})()`);
      assert.equal(layout.title,'Kai’porah');assert.ok(layout.loaded);assert.equal(layout.alpha,0);assert.equal(layout.fit,'contain');assert.equal(layout.overflow,false);assert.equal(layout.float,'none');assert.deepEqual(layout.selected,['Kai’porah']);assert.equal(layout.icons,5);
      assert.equal(await evaluate(`(()=>{const image=document.querySelector('.characters .gallery-image').getBoundingClientRect();for(const paragraph of document.querySelectorAll('#story p')){const range=document.createRange();range.selectNodeContents(paragraph);for(const line of range.getClientRects()){if(line.top<image.bottom&&line.bottom>image.top&&line.left<image.right&&line.right>image.left)return true;}}return false;})()`),false,'Texto sem sobreposição com a ilustração');
      await evaluate(`(()=>{const button=innerWidth<=768?document.querySelector('.mobile-dock:not(.sheet-dock) .ancestry-open'):document.querySelector('.ancestry-floating');button.focus();button.click();})()`);
      assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),true);
      assert.equal(await evaluate(`getComputedStyle(document.querySelector('#ancestry-dialog')).backgroundImage.includes('pergaminho-continuo.svg')`),width<=768);
      await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
      await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
      await delay(220);
      assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),false);
      assert.equal(await evaluate(`document.activeElement.classList.contains('ancestry-open')`),true);
      await evaluate(`document.querySelector('.ancestry-open').click()`);
      const inside=await evaluate(`(()=>{const r=document.querySelector('#ancestry-dialog').getBoundingClientRect();return {x:r.left+6,y:r.top+6};})()`);
      await press(inside.x,inside.y,width<600);
      assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),true,'Toque dentro mantém a janela');
      await press(2,2,width<600);
      await delay(220);
      assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open`),false,'Clique/toque fora fecha a janela');
      await evaluate(`document.querySelector('#search-open').click();document.querySelector('#search-input').value='encantaveis';document.querySelector('#search-input').dispatchEvent(new Event('input'));`);
      assert.equal(await evaluate(`document.querySelector('#search-results a').getAttribute('href')`),'#traco-5');
      await evaluate(`document.querySelector('#search-results a').click()`);
      assert.equal(await evaluate(`document.querySelector('#search-dialog').open`),false);
      assert.equal(await evaluate(`location.hash`),'#traco-5');
      await evaluate(`scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})`);
      await delay(150);
      await evaluate(`Promise.all([...document.images].map(image=>image.decode()))`);
      assert.equal(await evaluate(`[...document.images].every(image=>image.complete&&image.naturalWidth>0)`),true,'Todas as imagens carregadas');
      await evaluate(`scrollTo({top:0,behavior:'instant'})`);
      const metrics=await command('Page.getLayoutMetrics');
      const shot=await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.ceil(metrics.cssContentSize.height),scale:1}});
      fs.writeFileSync(path.join(artifacts,'kai-'+width+'.png'),Buffer.from(shot.data,'base64'));
      console.log('PASS conteúdo, layout, índice inicialmente fechado, toque dentro/fora, Esc e pesquisa:',width+'px');
    }
    for(const page of ['floratas.html','mundo.html']){
      await navigate(page);
      if(page==='floratas.html'){
        await evaluate(`document.fonts.ready`);
        assert.equal(await evaluate(`(()=>{const image=document.querySelector('.ancestry-heading img');return image.complete&&image.naturalWidth>0&&image.currentSrc.includes('/cabecalhos/floratas.');})()`),true,'Arte dos Floratas carregada');
        const clip=await evaluate(`(()=>{const r=document.querySelector('.ancestry-heading').getBoundingClientRect();return {x:r.x,y:r.y+scrollY,width:r.width,height:r.height};})()`);
        const image=await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{...clip,scale:1}});
        fs.writeFileSync(path.join(artifacts,'floratas-heading-320.png'),Buffer.from(image.data,'base64'));
      }
      if(page==='floratas.html')assert.equal(await evaluate(`JSON.stringify([...document.querySelectorAll('#story p')].map(p=>p.textContent))===JSON.stringify(FLORATAS.paragraphs)`),true,'Floratas preservados');
      await evaluate(`document.querySelector('.ancestry-open').click()`);
      assert.equal(await evaluate(`document.querySelector('#ancestry-index a[href^="kai-porah.html"]').textContent`),'Kai’porah');
      await evaluate(`document.querySelector('#ancestry-index a[href^="kai-porah.html"]').click()`);
      for(let i=0;i<40;i++){if(await evaluate(`location.pathname.endsWith('/kai-porah.html') && document.readyState==='complete'`))break;await delay(100);}
      assert.equal(await evaluate(`document.querySelector('h1').textContent`),'Kai’porah');
      assert.equal(await evaluate(`document.querySelector('#ancestry-dialog').open || !!document.querySelector('.sidebar')`),false,'Chegada sem quadro aberto');
      console.log('PASS navegação para Kai’porah a partir de',page);
    }
    const optimized=JSON.parse(fs.readFileSync(path.join(root,'scripts/image-optimization.json'),'utf8'));
    const variants=new Map(optimized.flatMap(entry=>entry.variants.map(variant=>[variant.file,entry])));
    const variantDimensions=new Map(optimized.flatMap(entry=>entry.variants.map(variant=>[variant.file,variant])));
    for(const [width,dpr] of [[1440,1],[390,1],[390,2]])for(const page of ['floratas.html','kai-porah.html','mundo.html']){
      await command('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:dpr,mobile:width<600});
      await navigate(page);
      await evaluate(`document.fonts.ready`);
      await evaluate(`(async()=>{for(const image of document.images){image.scrollIntoView({behavior:'instant'});await new Promise(resolve=>setTimeout(resolve,80));await image.decode();}scrollTo({top:0,behavior:'instant'});})()`);
      const resources=await evaluate(`[...new Set(performance.getEntriesByType('resource').map(entry=>new URL(entry.name).pathname.slice(1)).filter(name=>/\.(png|webp)$/.test(name)))]`);
      assert.ok(resources.length>2);
      assert.equal(resources.some(name=>(name.endsWith('.png')&&!name.endsWith('/kaiporah12-transparente.png'))||name.endsWith('.opt.webp')),false,'Sem download dos arquivos antigos');
      assert.equal(await evaluate(`document.documentElement.scrollWidth>innerWidth`),false,'Sem rolagem horizontal');
      const images=await evaluate(`[...document.images].filter(image=>image.getBoundingClientRect().width>0).map(image=>({src:new URL(image.currentSrc).pathname.slice(1),fit:getComputedStyle(image).objectFit,width:image.getBoundingClientRect().width,height:image.getBoundingClientRect().height,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight}))`);
      for(const image of images){const source=variantDimensions.get(image.src)||{width:image.naturalWidth,height:image.naturalHeight};assert.ok(image.naturalWidth>0);assert.ok(image.fit==='contain'||Math.abs(image.width/image.height-source.width/source.height)<.01,'Proporção mantida: '+JSON.stringify(image));}
      if(width===390&&dpr===1)assert.ok(images.filter(image=>variants.has(image.src)).every(image=>/\.(small|thumb)\.webp$/.test(image.src)),'Celular usa variantes menores');
      const bytes=resources.reduce((sum,file)=>sum+fs.statSync(path.join(root,file)).size,0);
      const before=resources.reduce((sum,file)=>sum+(variants.get(file)?.beforeBytes||fs.statSync(path.join(root,file)).size),0);
      assert.ok(bytes<before,'Menor peso total das imagens');
      console.log('PASS imagens responsivas, carregamento e proporção:',page,width+'px @'+dpr+'x',Math.round(before/1024)+' -> '+Math.round(bytes/1024)+' KB');
    }
    const catalog={};require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'content/ancestralidades/index.js'),'utf8'),{window:catalog});
    assert.deepEqual(Object.keys(catalog.ANCESTRALIDADE_CABECALHOS),Array.from(catalog.ANCESTRALIDADES).filter(name=>!['Jaguaretês','Humano','Matuyús'].includes(name)),'Artes disponíveis associadas ao índice oficial; Jaguaretês e Matuyús possuem cabeçalhos próprios');
    const headingFiles=Object.values(catalog.ANCESTRALIDADE_CABECALHOS).flatMap(stem=>['small','screen'].map(size=>'assets/ancestralidades/cabecalhos/'+stem+'.'+size+'.webp'));
    const headingSizes=await evaluate(`Promise.all(${JSON.stringify(headingFiles)}.map(async src=>{const image=new Image();image.src=src;await image.decode();return {width:image.naturalWidth,height:image.naturalHeight};}))`);
    assert.equal(headingSizes.length,Object.keys(catalog.ANCESTRALIDADE_CABECALHOS).length*2);for(const [i,size] of headingSizes.entries())assert.ok(Math.abs(size.width/size.height-(headingFiles[i].includes('/confluidos.')?3:1100/360))<.01,'Proporção dos cabeçalhos');
    console.log('PASS '+Object.keys(catalog.ANCESTRALIDADE_CABECALHOS).length+' cabeçalhos disponíveis, em versões desktop e celular');
    const svg=fs.readFileSync(path.join(root,'assets/ancestralidades/kai-porah/tracos.svg'),'utf8');
    for(const id of ['astucia','mata','magia','animais','encanto'])assert.ok(svg.includes('id="'+id+'"'));
    assert.deepEqual(failures,[],'Recursos sem erro HTTP');assert.deepEqual(runtimeErrors,[],'JavaScript sem exceções');
    console.log('PASS cinco símbolos SVG, recursos HTTP e JavaScript; capturas em '+artifacts);
  }finally{if(socket)socket.close();browser.kill();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exitCode=1;});
