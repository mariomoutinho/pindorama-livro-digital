'use strict';
(() => {
  const host=document.querySelector('[data-gallery="matuyus"]');
  if(!host||!window.AncestrySlideshow)return;
  // Apenas as três artes aprovadas pelo autor; nomes exclusivos da acessibilidade.
  new window.AncestrySlideshow(host,window.MATUYUS_GALLERY,'Personagens dos Matuyús');
})();
