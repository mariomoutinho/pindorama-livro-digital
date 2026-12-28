'use strict';
(() => {
  const host = document.querySelector('[data-gallery="candango"]');
  if (!host || !window.AncestryGallery) return;
  const base = 'assets/ancestralidades/candango/';
  const data = [
    ['guerreiro-rato', 'Guerreiro', 667, 730, 'Guerreiro candango de cabelos cacheados, com lança, escudo de madeira, orelhas e cauda de rato.'],
    ['feiticeiro-rato-vento-verde', 'Feiticeiro', 667, 730, 'Feiticeiro candango de cabelos cacheados, orelhas e cauda de rato, conduzindo uma espiral de vento verde e folhas.', 329],
    ['ancia', 'Anciã', 841, 730, 'Anciã candanga sentada com ervas, bolsa e bengala.'],
    ['cangaceiro', 'Cangaceiro', 537, 730, 'Cangaceiro candango de chapéu de couro com a peixeira em punho.'],
    ['cleriga', 'Clériga', 478, 730, 'Clériga candanga de faixa azul com cajado de madeira ornamentado.'],
    ['ladino', 'Ladino', 712, 730, 'Ladino candango agachado com uma lâmina erguida.']
  ];
  const items = data.map(([file, label, width, height, alt, smallWidth]) => ({
    src: base + file + '.webp',
    srcset: (smallWidth ? base + file + '.small.webp ' + smallWidth + 'w, ' : '') + base + file + '.webp ' + width + 'w',
    thumbnail: base + file + '.small.webp', width, height, alt, label
  }));
  new window.AncestryGallery(host, items, 'Ilustrações dos Candangos');
})();
