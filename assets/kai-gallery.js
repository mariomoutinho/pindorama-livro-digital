'use strict';
(() => {
  const host = document.querySelector('[data-gallery="kai-porah"]');
  if (!host || !window.AncestryGallery) return;
  const folder = 'assets/ancestralidades/kai-porah/';
  const alts = [
    'Kai’porah jovem de cabelos vermelhos, braços cruzados e roupas de folhas.',
    'Kai’porah de cabelos vermelhos sorrindo, com roupas de folhas.',
    'Kai’porah idoso sentado, com chapéu e cachimbo.',
    'Criança Kai’porah sorrindo com os braços erguidos.',
    'Kai’porah agachado, observando o chão.',
    'Kai’porah sentado, tocando flauta.',
    'Kai’porah com cabelos vermelhos segurando uma lança.'
  ];
  const items = alts.map((alt, index) => {
    const src = folder + 'kit/personagem-' + String(index + 1).padStart(2, '0') + '.webp';
    return {src, srcset: src + ' 300w', thumbnail: src, width: 300, height: 525, alt};
  }).concat([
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
      thumbnail: folder + 'kit/kaiporah12.thumb.webp',
      width: 941, height: 1672,
      alt: 'Personagem de cabelos vermelhos e orelhas pontudas, vestido com túnica escura, segurando um cajado e uma luz na outra mão.'
    }
  ]);
  new window.AncestryGallery(host, items, 'Ilustrações dos Kai’porah');
  host.classList.add('has-gallery');
})();
