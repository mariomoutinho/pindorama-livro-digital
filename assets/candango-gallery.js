'use strict';
(() => {
  const host = document.querySelector('[data-gallery="candango"]');
  if (!host || !window.AncestryGallery) return;
  const base = 'assets/ancestralidades/candango/';
  const data = [
    ['guerreiro', 'Guerreiro', 656, 730, 'Guerreiro candango com lança e escudo de madeira.'],
    ['mago', 'Mago', 895, 730, 'Mago candango conduzindo folhas numa espiral de vento dourado.'],
    ['ancia', 'Anciã', 841, 730, 'Anciã candanga sentada com ervas, bolsa e bengala.'],
    ['cangaceiro', 'Cangaceiro', 537, 730, 'Cangaceiro candango de chapéu de couro com a peixeira em punho.'],
    ['cleriga', 'Clériga', 478, 730, 'Clériga candanga de faixa azul com cajado de madeira ornamentado.'],
    ['ladino', 'Ladino', 712, 730, 'Ladino candango agachado com uma lâmina erguida.']
  ];
  const items = data.map(([file, label, width, height, alt]) => ({src: base + file + '.webp', srcset: base + file + '.webp ' + width + 'w', thumbnail: base + file + '.small.webp', width, height, alt, label}));
  new window.AncestryGallery(host, items, 'Ilustrações dos Candangos');
})();
