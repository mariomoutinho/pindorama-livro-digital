'use strict';
(() => {
 const host=document.querySelector('[data-gallery="muiraquitas"]');
 if(!host||!window.AncestryGallery)return;
 const folder='assets/ancestralidades/muiraquitas/';
 const alts=[
  'Muiraquitã de corpo metálico com cristais nos ombros e luz no peito.',
  'Muiraquitã com cabelos escuros, vestes claras e cristais no ombro.',
  'Muiraquitã de cabelos grisalhos segurando um martelo.',
  'Muiraquitã jovem com cabelos avermelhados e chama no peito.',
  'Muiraquitã sentado, com cristais roxos nos ombros.',
  'Muiraquitã com cabelos longos e uma chama acima da mão.',
  'Muiraquitã com faixa na cabeça, cristais nos ombros e vestes em tons de vermelho.'
 ];
 const dimensions=[[220,524],[228,516],[214,492],[167,431],[228,366],[284,517],[280,498]];
 const items=alts.map((alt,i)=>{const src=folder+'personagem-'+String(i+1).padStart(2,'0')+'.webp';const [width,height]=dimensions[i];return {src,srcset:src+' '+width+'w',thumbnail:src,width,height,alt}});
 new AncestryGallery(host,items,'Ilustrações dos Muiraquitãs');host.classList.add('has-gallery');
})();
