'use strict';
(() => {
 const host=document.querySelector('[data-gallery="humanos"]');
 if(!host || !window.AncestryGallery)return;
 const dimensions=[[410,500],[350,500],[390,500],[386,500],[590,524],[340,524],[500,524]];
 const items=dimensions.map(([w,h],i)=>{const file='assets/ancestralidades/humanos/personagens/'+String(i+1).padStart(2,'0');const sw=Math.min(w,600),sm=Math.min(w,300);return {src:file+'.screen.webp',srcset:file+'.small.webp '+sm+'w, '+file+'.screen.webp '+sw+'w',width:sw,height:Math.round(h*sw/w),label:'Personagem humano '+(i+1),alt:'Ilustração de personagem humano '+(i+1)+'.'};});
 new window.AncestryGallery(host,items,'Personagens humanos');
})();
