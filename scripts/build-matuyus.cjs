// HTML estático com o conteúdo oficial literal e as três artes aprovadas.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),context={};
vm.runInNewContext(fs.readFileSync(path.join(root,'content/ancestralidades/matuyus.js'),'utf8'),{window:context});
const data=context.MATUYUS,assets=JSON.parse(fs.readFileSync(path.join(root,'assets/ancestralidades/matuyus/assets.json'),'utf8'));
const base='assets/ancestralidades/matuyus/';
const escape=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rich=value=>escape(value).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
function image(stem,attrs=''){
 const asset=assets[stem],v=asset.screen||asset.icon;
 return `<img src="${base+v.file}"${asset.small?` srcset="${base+asset.small.file} ${asset.small.width}w, ${base+v.file} ${v.width}w" sizes="${stem==='moldura-matuyus'?'(max-width:1500px) 100vw, 1500px':stem==='titulo-matuyus'?'(max-width:768px) 80vw, 760px':'(max-width:768px) 70vw, 360px'}"`:''} width="${v.width}" height="${v.height}" decoding="async" ${attrs}>`;
}
const descriptions=[
 ['paje','Pajé ancião dos Matuyús na forma de Curupira, com pele verde, cabelos flamejantes, pés invertidos, cajado e uma chama na mão.'],
 ['ladina','Ladina dos Matuyús na forma de Curupira, com pele verde, cabelos flamejantes, pés invertidos e duas lâminas.'],
 ['patrulheiro','Patrulheiro dos Matuyús na forma de Curupira, com pele verde, cabelos flamejantes, pés invertidos, arco e flecha em chamas.']
];
const gallery=descriptions.map(([stem,alt])=>{const {screen,small,thumb}=assets[stem];return {src:base+screen.file,srcset:base+small.file+' '+small.width+'w, '+base+screen.file+' '+screen.width+'w',thumbnail:base+thumb.file,width:screen.width,height:screen.height,thumbWidth:thumb.width,thumbHeight:thumb.height,alt};});
fs.writeFileSync(path.join(root,'content/ancestralidades/matuyus-gallery.js'),'window.MATUYUS_GALLERY = '+JSON.stringify(gallery,null,2)+';\n');
const icons=['pegadas-enganosas','assobio-desnorteador','forma-curupira','protecao-antepassados','dominio-chamas','fogo-ancestral','controle-chamas'];
function trait(index){const t=data.traits[index];return `<article class="trait" id="traco-${index+1}" data-trait="${icons[index]}">${image(icons[index],'class="medallion matuyus-medallion" loading="lazy" alt="" aria-hidden="true"')}<div><h3${index===2?' id="forma-curupira-title"':''}>${escape(t.title)}</h3>${t.paragraphs.map(p=>'<p>'+rich(p)+'</p>').join('')}</div></article>`;}
const template=fs.readFileSync(path.join(root,'oiaras.html'),'utf8');
const header=template.match(/<header class="masthead">[\s\S]*?<\/nav>/)[0];
const dialogs=template.slice(template.indexOf('<dialog id="ancestry-dialog"'));
const html=`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="Matuyús — ancestralidade de Pindorama RPG."><meta name="theme-color" content="#253f2c"><title>Matuyús | Pindorama RPG</title>
<link rel="stylesheet" href="assets/style.css"><link rel="stylesheet" href="assets/ancestry-heading.css"><link rel="stylesheet" href="assets/mobile.css"><link rel="stylesheet" href="assets/gallery.css"><link rel="stylesheet" href="assets/gallery-slideshow.css"><link rel="stylesheet" href="assets/book-navigation.css"><link rel="stylesheet" href="assets/matuyus.css"><link rel="stylesheet" href="assets/theme-natureza.css">
<script src="content/ancestralidades/index.js" defer></script><script src="assets/navigation.js" defer></script><script src="assets/matuyus.js" defer></script><script src="assets/mobile-ui.js" defer></script><script src="assets/gallery.js" defer></script><script src="assets/gallery-slideshow.js" defer></script><script src="content/ancestralidades/matuyus-gallery.js" defer></script><script src="assets/matuyus-gallery.js" defer></script>
</head><body class="matuyus-page" data-ancestry="Matuyús"><a class="skip" href="#matuyus">Ir para o conteúdo</a><div class="book" id="inicio">${header}
<div class="page">${image('moldura-matuyus','class="top-ornament matuyus-frame" alt="" aria-hidden="true"')}<div class="layout"><main id="matuyus">
<header class="ancestry-heading"><h1><span class="ancestry-name">Matuyús</span>${image('titulo-matuyus','alt="" aria-hidden="true"')}</h1></header>
<p class="epigraph" id="epigraph">${escape(data.epigraph).replace(/^(“.*?”)/,'<em>$1</em>')}</p>
<div class="story-layout"><figure class="characters" data-gallery="matuyus">${image('paje',`alt="${escape(gallery[0].alt)}"`)}</figure><div class="story" id="story">${data.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('\n')}</div></div>
<div class="matuyus-divider" aria-hidden="true"></div>
<section class="traits" id="tracos" aria-labelledby="traits-title"><h2 id="traits-title">Traços Ancestrais</h2><div id="traits-list">${trait(0)}${trait(1)}<section class="curupira-form" aria-labelledby="forma-curupira-title">${trait(2)}<div class="curupira-powers" role="group" aria-label="Habilidades concedidas pela Forma de Curupira">${[3,4,5,6].map(trait).join('')}</div></section></div></section>
</main></div></div><footer>Pindorama RPG · Livro digital em desenvolvimento</footer></div>${dialogs}`;
fs.writeFileSync(path.join(root,'matuyus.html'),html);
console.log('Matuyús: sete parágrafos, sete traços e três personagens.');
