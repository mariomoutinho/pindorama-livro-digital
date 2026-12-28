'use strict';
(() => {
  const host = document.querySelector('[data-gallery="oiaras"]');
  if (!host || !window.AncestryGallery) return;
  const folder = 'assets/ancestralidades/oiaras/';
  const characters = [
    ['guerreira-oceanos', 'Guerreira dos oceanos', 459, 492, 336, 'Guerreira dos oceanos de pele azul-acinzentada, cauda de tubarão, longos cabelos escuros e lança ornamentada.'],
    ['feiticeiro-profundezas', 'Feiticeiro das profundezas', 366, 502, 262, 'Feiticeiro das profundezas de pele azul, cauda sinuosa bioluminescente, cajado e arco de água sobre a mão.'],
    ['ancia-memorias', 'Anciã guardiã das memórias', 401, 488, 296, 'Anciã guardiã das memórias de cabelos grisalhos, cauda verde e dourada, chocalho de concha e mão erguida.'],
    ['ladino-manguezais', 'Ladino dos manguezais', 348, 443, 283, 'Ladino dos manguezais de pele verde, nadadeiras nos braços, agachado sobre pernas e pés, com uma lâmina curva.'],
    ['sacerdote-duas-aguas', 'Sacerdote das duas águas', 455, 570, 287, 'Sacerdote das duas águas em forma terrestre, com tecidos brancos e turquesa, adornos de conchas e cajado encimado por duas conchas.'],
    ['navegadora-ribeirinha', 'Navegadora ribeirinha', 387, 566, 246, 'Navegadora ribeirinha em forma terrestre, carregando rede e cabaça, com um remo decorado em vermelho e dourado.'],
    ['crianca-aguas', 'Criança das águas', 468, 538, 313, 'Criança das águas sorrindo, com cauda azul e nadadeira laranja, segurando uma concha junto ao ouvido.']
  ];
  const items = characters.map(([file,label,width,height,smallWidth,alt]) => ({
    src: folder + file + '.screen.webp',
    srcset: folder + file + '.small.webp ' + smallWidth + 'w, ' + folder + file + '.screen.webp ' + width + 'w',
    width, height, label, alt
  }));
  new window.AncestryGallery(host, items, 'Personagens dos Oiáras');
})();
