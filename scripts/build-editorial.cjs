// Gera HTML estático acessível. Reexecutar ao atualizar capítulos ou o catálogo.
// Não altera os textos nem as galerias das ancestralidades.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),data={};
for(const file of ['content/ancestralidades/index.js','content/ancestralidades/previas.js','content/capitulos.js'])vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),{window:data});
const chapters=data.PINDORAMA_CAPITULOS;
const art=JSON.parse(fs.readFileSync(path.join(root,'content/home-assets.json'),'utf8'));
const escape=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function dimensions(file){
 // WebP VP8X/VP8L/VP8: os recursos existentes podem usar qualquer variante.
 const b=fs.readFileSync(path.join(root,file));
 for(let at=12;at+8<b.length;){const kind=b.toString('ascii',at,at+4),n=b.readUInt32LE(at+4),p=at+8;
  if(kind==='VP8X')return [1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];
  if(kind==='VP8L'){const bits=b.readUInt32LE(p+1);return [(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1];}
  if(kind==='VP8 ')return [b.readUInt16LE(p+6)&0x3fff,b.readUInt16LE(p+8)&0x3fff];
  at=p+n+(n%2);
 }throw Error('Dimensões indisponíveis: '+file);
}
const previews=data.ANCESTRALIDADES.filter(name=>data.ANCESTRALIDADE_LINKS[name]).map(name=>{
 const p=data.ANCESTRALIDADE_PREVIAS[name];if(!p)throw Error('Adicionar prévia para '+name);
 const base='assets/ancestralidades/',src=base+p.image,[width,height]=dimensions(src);
 const small=p.small?base+p.small:src,smallWidth=dimensions(small)[0];
 return {name,...p,src,small,width,height,smallWidth,href:data.ANCESTRALIDADE_LINKS[name]};
});
function ornament(src,className){if(!src)return '';const [width,height]=dimensions(src);return `<img class="${className}" src="${escape(src)}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="" aria-hidden="true">`;}
const [coverWidth,coverHeight]=dimensions(art.cover.src),[coverSmallWidth]=dimensions(art.cover.small);
const coverSrcset=`${art.cover.small} ${coverSmallWidth}w, ${art.cover.src} ${coverWidth}w`;
function navigation(page){
 const ancestry=page==='ancestralidades.html'||previews.some(p=>p.href.split('#')[0]===page);
 const current=(file)=>page===file?' aria-current="page"':'';
 return `<nav class="topbar" aria-label="Navegação principal">
<a href="index.html"${current('index.html')}>Início</a>
<div class="world-menu${page==='mundo.html'?' current':''}"><a href="mundo.html"${current('mundo.html')}>O Mundo</a><button class="world-toggle" type="button" aria-label="Abrir submenu O Mundo" aria-expanded="false" aria-controls="world-submenu">▾</button><div class="world-submenu" id="world-submenu"><a href="mundo.html">Uma breve história de Pindorama</a></div></div>
<div class="ancestry-menu${ancestry?' current':''}"><a href="ancestralidades.html"${current('ancestralidades.html')}${ancestry&&page!=='ancestralidades.html'?' aria-current="location"':''}>Ancestralidades</a><button class="ancestry-open" type="button" aria-label="Escolher ancestralidade" aria-haspopup="dialog">▾</button></div>
<a href="divindades.html#conteudo"${current('divindades.html')}>Divindades</a>
<details class="chapters-menu"><summary>Capítulos</summary><div class="chapters-submenu">${chapters.map(c=>c.href?`<a href="${c.href}"${current(c.href.split('#')[0])}>${c.title}</a>`:`<span aria-disabled="true">${c.title}<small>Em desenvolvimento</small></span>`).join('')}</div></details>
${previews.some(p=>p.href.split('#')[0]===page)?'<a href="#tracos">Traços Ancestrais</a>':''}
<button id="search-open" type="button" aria-label="Pesquisar no livro">⌕</button></nav>`;
}
const dialogs=`<dialog id="ancestry-dialog" aria-labelledby="ancestry-title"><div class="dialog-top"><h2 id="ancestry-title">Povos de Pindorama</h2><button type="button" class="ancestry-close" aria-label="Fechar">×</button></div><p>Escolha uma ancestralidade:</p><ul id="ancestry-index"></ul></dialog>
<dialog id="search-dialog" aria-labelledby="search-title"><div class="dialog-top"><h2 id="search-title">Pesquisar no livro</h2><button type="button" data-close aria-label="Fechar">×</button></div><label for="search-input">O que você procura?</label><input id="search-input" type="search" autocomplete="off"><div id="search-results" aria-live="polite"></div></dialog>`;
function document(page,title,description,main){return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="${description}"><meta name="theme-color" content="#263521"><title>${title} | Pindorama RPG</title>
${page==='index.html'?`<script src="assets/legacy-floratas.js"></script><link rel="preload" as="image" href="${escape(art.cover.src)}" imagesrcset="${escape(coverSrcset)}" imagesizes="(max-width:1500px) 100vw, 1500px" fetchpriority="high">`:''}
<link rel="stylesheet" href="assets/style.css"><link rel="stylesheet" href="assets/mobile.css"><link rel="stylesheet" href="assets/book-navigation.css"><link rel="stylesheet" href="assets/home.css"><link rel="stylesheet" href="assets/theme-natureza.css">
<script src="content/ancestralidades/index.js" defer></script><script src="content/capitulos.js" defer></script><script src="assets/navigation.js" defer></script><script src="assets/editorial.js" defer></script><script src="assets/mobile-ui.js" defer></script></head>
<body class="editorial-page ${page==='index.html'?'home-page':'ancestralidades-page'}"><a class="skip" href="#conteudo">Ir para o conteúdo</a><div class="book" id="inicio">
<header class="masthead"><a class="brand" href="index.html" aria-label="Pindorama — página inicial"><img src="assets/marca.webp" width="58" height="58" alt=""><span>PINDORAMA<small>RPG DE FANTASIA BRASILEIRA</small></span></a></header>
${navigation(page)}<main class="editorial-paper" id="conteudo">${main}</main><footer>Pindorama RPG · Livro digital em desenvolvimento</footer></div>${dialogs}</body></html>\n`;}
const home=`${ornament(art.topBorder,'home-border')}<section class="cover${art.cover.provisional?'':' has-final-art'}" aria-labelledby="cover-title"><p class="folio">Um livro de fantasia brasileira</p><h1 id="cover-title">${art.title?`<span class="visually-hidden">PINDORAMA</span>${ornament(art.title,'home-title-art').replace('loading="lazy"','loading="eager"')}`:'PINDORAMA'}</h1><p class="cover-subtitle">Livro Digital de RPG</p><p class="cover-quote">Uma terra onde os mitos caminham, os ancestrais sussurram e o extraordinário floresce.</p>
<div class="cover-actions"><a href="#capitulos">Explorar Pindorama <span aria-hidden="true">↓</span></a><span class="pending-action" aria-disabled="true">Criar personagem<small>Em desenvolvimento</small></span></div>
<figure class="cover-panorama"><img src="${escape(art.cover.src)}" srcset="${escape(coverSrcset)}" sizes="(max-width:1500px) 100vw, 1500px" width="${coverWidth}" height="${coverHeight}" fetchpriority="high" alt="${escape(art.cover.alt)}">${art.cover.caption?`<figcaption>${escape(art.cover.caption)}</figcaption>`:''}</figure></section>
<section class="editorial-intro" aria-labelledby="welcome-title"><h2 id="welcome-title">Bem-vindo a Pindorama</h2><p>Pindorama é uma terra de muitas ancestralidades, onde humanos e encantados compartilham territórios, crenças, histórias e conflitos. Uma terra marcada pela presença das divindades, pelas manifestações da Confluência e pelas disputas entre diferentes visões de mundo.</p><p>Aqui, os mitos não pertencem apenas ao passado. Eles habitam as matas, percorrem os rios, atravessam as cidades e participam da construção da história.</p><p>Em Pindorama, cada personagem tem a oportunidade de escrever a sua própria.</p></section>
<section class="contents" id="capitulos" aria-labelledby="contents-title"><header class="contents-heading"><p class="folio">Sumário do livro</p><h2 id="contents-title">Explore Pindorama</h2></header><ol class="chapter-list">${chapters.map((c,i)=>`<li class="chapter-entry" id="capitulo-${c.id}"><${c.href?'a':'div'} class="chapter-content"${c.href?` href="${c.href}"`:''}><img src="assets/home/capitulos/${c.id}.webp" srcset="assets/home/capitulos/${c.id}.small.webp 300w, assets/home/capitulos/${c.id}.webp 600w" sizes="(max-width:768px) 100px, 145px" width="600" height="450" loading="lazy" decoding="async" alt=""><div><span class="chapter-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><h3>${c.title}</h3><p>${c.description}</p>${c.href?'<span class="chapter-turn">Abrir capítulo →</span>':'<span class="chapter-status">Em desenvolvimento</span>'}</div></${c.href?'a':'div'}></li>`).join('\n')}</ol></section>${ornament(art.bottomBorder,'home-border')}`;
const directory=`<header class="directory-heading"><p class="folio">Povos de Pindorama</p><h1>Ancestralidades</h1><p>Conheça os diferentes povos e suas origens. Explore as ancestralidades disponíveis no livro e seus traços ancestrais.</p></header><ul class="directory-list">${previews.map(p=>`<li><a class="ancestry-preview" href="${p.href}" data-ancestry="${escape(p.name)}"><div class="preview-art"><img src="${p.src}" srcset="${p.small} ${p.smallWidth}w${p.small!==p.src?`, ${p.src} ${p.width}w`:''}" sizes="(max-width:480px) 280px, (max-width:768px) 40vw, 300px" width="${p.width}" height="${p.height}" loading="lazy" decoding="async" alt="${escape(p.alt)}"></div><h2>${p.name}</h2><p>${p.description}</p><span class="chapter-turn">Conhecer ${p.name} →</span></a></li>`).join('\n')}</ul><section class="directory-forthcoming"><h2>Outras ancestralidades em desenvolvimento</h2><p>${data.ANCESTRALIDADES.filter(name=>!data.ANCESTRALIDADE_LINKS[name]).join(' · ')}</p></section>`;
fs.writeFileSync(path.join(root,'index.html'),document('index.html','Livro Digital','Abra o livro de Pindorama RPG e explore seu mundo, suas ancestralidades e suas divindades.',home));
fs.writeFileSync(path.join(root,'ancestralidades.html'),document('ancestralidades.html','Ancestralidades','Índice ilustrado das ancestralidades disponíveis no livro digital de Pindorama RPG.',directory));
for(const page of fs.readdirSync(root).filter(file=>file.endsWith('.html')&&!['index.html','ancestralidades.html'].includes(file))){
 let html=fs.readFileSync(path.join(root,page),'utf8');
 html=html.replace(/<nav class="topbar"[\s\S]*?<\/nav>/,navigation(page));
 html=html.replace(/<div class="brand">([\s\S]*?)<\/div>/, '<a class="brand" href="index.html" aria-label="Pindorama — página inicial">$1</a>');
 html=html.replaceAll('index.html#tracos','floratas.html#tracos');
 if(!html.includes('assets/book-navigation.css'))html=html.replace('</head>','<link rel="stylesheet" href="assets/book-navigation.css"></head>');
 if(!html.includes('assets/theme-natureza.css'))html=html.replace('</head>','<link rel="stylesheet" href="assets/theme-natureza.css"></head>');
 if(page==='floratas.html')html=html.replace('<body>','<body class="floratas-page" data-ancestry="Floratas">');
 fs.writeFileSync(path.join(root,page),html);
}
console.log('Capa, navegação e índice estático: '+previews.length+' ancestralidades implementadas.');
