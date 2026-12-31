const fs=require('fs'),path=require('path'),vm=require('vm');const root=path.resolve(__dirname,'..'),context={};
vm.runInNewContext(fs.readFileSync(path.join(root,'content/ancestralidades/iakares.js'),'utf8'),{window:context});
const data=context.IAKARES,assets=JSON.parse(fs.readFileSync(path.join(root,'assets/ancestralidades/iakares/assets.json'),'utf8'));
const base='assets/ancestralidades/iakares/',escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function image(name,attrs='',sizes='(max-width:768px) 90vw, 760px'){const a=assets[name],v=a.screen;return `<img src="${base+v.file}"${a.small?` srcset="${base+a.small.file} ${a.small.width}w, ${base+v.file} ${v.width}w" sizes="${sizes}"`:''} width="${v.width}" height="${v.height}" decoding="async" ${attrs}>`;}
const people=[
 ['cuca','Cuca, grande feiticeira Iakaré de cabelos dourados, vestes roxas, cajado e magia de água.'],
 ['guerreiro','Guerreiro Iakaré com lança, escudo e colar de dentes.'],
 ['xama','Xamã Iakaré com manto de fibras, cajado e folhas junto à mão.'],
 ['cacadora','Caçadora Iakaré com arco e flecha, ajoelhada.'],
 ['rustico','Predador Iakaré robusto, de armadura e porrete, com a boca aberta.'],
 ['sacerdotisa','Sacerdotisa Iakaré com cocar de penas, lança e recipiente ritual.'],
 ['cangaceiro','Cangaceiro Iakaré de chapéu e roupas de couro, com armas e cauda.']
];
const gallery=people.map(([stem,alt])=>{const a=assets['personagens/'+stem];return {src:base+a.screen.file,srcset:base+a.small.file+' '+a.small.width+'w, '+base+a.screen.file+' '+a.screen.width+'w',width:a.screen.width,height:a.screen.height,alt};});
fs.writeFileSync(path.join(root,'content/ancestralidades/iakares-gallery.js'),'window.IAKARES_GALLERY = '+JSON.stringify(gallery,null,2)+';\n');
const template=fs.readFileSync(path.join(root,'oiaras.html'),'utf8'),header=template.match(/<header class="masthead">[\s\S]*?<\/nav>/)[0],dialogs=template.slice(template.indexOf('<dialog id="ancestry-dialog"'));
const icons=['mandibulas','couraca','semiaquatico','emboscada','giro','sangue-frio'];
const traits=data.traits.map((t,i)=>`<article class="trait" id="traco-${i+1}">${image('emblemas/'+icons[i],'class="medallion" loading="lazy" alt="" aria-hidden="true"')}<div><h3>${escape(t.title)}.</h3> <p>${escape(t.text)}</p></div></article>`).join('\n');
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="Iakarés — ancestralidade de Pindorama RPG."><meta name="theme-color" content="#30432d"><title>Iakarés | Pindorama RPG</title>
<link rel="stylesheet" href="assets/style.css"><link rel="stylesheet" href="assets/ancestry-heading.css"><link rel="stylesheet" href="assets/mobile.css"><link rel="stylesheet" href="assets/gallery.css"><link rel="stylesheet" href="assets/book-navigation.css"><link rel="stylesheet" href="assets/iakares.css"><link rel="stylesheet" href="assets/theme-natureza.css">
<script src="content/ancestralidades/index.js" defer></script><script src="assets/navigation.js" defer></script><script src="assets/iakares.js" defer></script><script src="assets/mobile-ui.js" defer></script><script src="assets/gallery.js" defer></script><script src="content/ancestralidades/iakares-gallery.js" defer></script><script src="assets/iakares-gallery.js" defer></script></head>
<body class="iakares-page" data-ancestry="Iakarés"><a class="skip" href="#iakares">Ir para o conteúdo</a><div class="book" id="inicio">${header}
<div class="page">${image('moldura-iakares','class="top-ornament iakares-frame" alt="" aria-hidden="true"','100vw')}<div class="layout"><main id="iakares">
<header class="ancestry-heading"><h1><span class="ancestry-name">Iakarés</span>${image('titulo-iakares','alt="" aria-hidden="true"')}</h1></header>
<p class="epigraph" id="epigraph">${escape(data.epigraph)}</p>
<div class="story-layout"><figure class="characters" data-gallery="iakares">${image('personagens/cuca',`alt="${escape(people[0][1])}"`)}</figure><div class="story" id="story">${data.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('\n')}</div></div>
<section class="traits" id="tracos" aria-labelledby="traits-title"><h2 id="traits-title">Traços Ancestrais</h2><div id="traits-list">${traits}</div></section></main></div></div><footer>Pindorama RPG · Livro digital em desenvolvimento</footer></div>${dialogs}`;
fs.writeFileSync(path.join(root,'iakares.html'),html);
let search=fs.readFileSync(path.join(root,'assets/oiaras.js'),'utf8').replace("name==='Oiáras'","name==='Iakarés'");fs.writeFileSync(path.join(root,'assets/iakares.js'),search);
console.log('Iakarés: sete parágrafos, seis traços e sete personagens.');
