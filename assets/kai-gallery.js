'use strict';
(() => {
  const host = document.querySelector('[data-gallery="kai-porah"]');
  if (!host || !window.AncestryGallery) return;
  const folder = 'assets/ancestralidades/kai-porah/';
  const items = [
    {
      src: folder + 'kai-porah-grupo.screen.webp',
      srcset: folder + 'kai-porah-grupo.small.webp 640w, ' + folder + 'kai-porah-grupo.screen.webp 1000w',
      thumbnail: folder + 'kai-porah-grupo.small.webp',
      width: 1000, height: 810,
      alt: 'Dois Kai’porah de cabelos vermelhos e orelhas pontudas, com roupas de folhas; um está agachado e o outro em pé.'
    },
    {
      src: folder + 'kaiporah12-transparente.png',
      srcset: folder + 'kaiporah12-transparente.png 941w',
      thumbnail: folder + 'kaiporah12-transparente.png',
      width: 941, height: 1672,
      alt: 'Personagem de cabelos vermelhos e orelhas pontudas, vestido com túnica escura, segurando um cajado e uma luz na outra mão.'
    }
  ];
  new window.AncestryGallery(host, items, 'Ilustrações dos Kai’porah');
  host.classList.add('has-gallery');
})();
