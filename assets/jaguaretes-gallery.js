'use strict';
(() => {
  const host = document.querySelector('[data-gallery="jaguaretes"]');
  if (!host || !window.AncestryGallery) return;
  const folder = 'assets/ancestralidades/jaguaretes/';
  const descriptions = [
    'Jaguaretê ancião de cabelos grisalhos segurando um cajado.',
    'Jaguaretê guerreira agachada, com lâmina, cauda e cabelos cacheados.',
    'Jaguaretê jovem segurando um livro.',
    'Jaguaretê de cabelos longos segurando uma lança, com cauda felina.',
    'Jaguaretê tocando um tambor, com cabelos longos e cauda felina.',
    'Jaguaretê agachado, apoiado nas mãos, com a cauda erguida.',
    'Jovem Jaguaretê sorrindo com as mãos na cintura e cauda felina.'
  ];
  const dimensions = [[298,658,190],[334,610,230],[250,646,163],[273,652,176],[325,636,215],[302,436,291],[235,505,195]];
  const items = descriptions.map((alt,index) => {
    const stem = folder + 'personagem-' + String(index + 1).padStart(2,'0');
    const [width,height,smallWidth] = dimensions[index];
    return {src:stem+'.screen.webp',srcset:stem+'.small.webp '+smallWidth+'w, '+stem+'.screen.webp '+width+'w',width,height,alt};
  });
  new window.AncestryGallery(host,items,'Personagens Jaguaretês');
})();
