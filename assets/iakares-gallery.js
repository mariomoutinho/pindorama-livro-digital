'use strict';
(() => {
 const host=document.querySelector('[data-gallery="iakares"]');
 if(host&&window.AncestryGallery&&window.IAKARES_GALLERY)new window.AncestryGallery(host,window.IAKARES_GALLERY,'Personagens dos Iakarés');
})();
