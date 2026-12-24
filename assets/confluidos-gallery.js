'use strict';

(() => {
    const host = document.querySelector('[data-gallery="confluidos"]');
    if (!host || !window.AncestryGallery) return;

    const folder = 'assets/ancestralidades/confluidos/';

    const items = [{
        src: folder + 'personagem-quiantumare.screen.webp',
        srcset: folder + 'personagem-quiantumare.small.webp 640w, ' +
            folder + 'personagem-quiantumare.screen.webp 937w',
        thumbnail: folder + 'personagem-quiantumare.small.webp',
        width: 937,
        height: 1679,
        alt: 'Confluído de Quiantumaré com olhos amarelos e aura iridescente.'
    }];

    const figures = [
        [
            'exu.webp',
            710,
            900,
            'Confluído de Exu com vestes vermelhas, segurando uma chave dourada.'
        ],
        [
            'ancia.webp',
            1335,
            1178,
            'Anciã sentada com cajado, vestes roxas e cabelos longos.'
        ],
        [
            'espiritos.webp',
            900,
            600,
            'Mulher agachada com cabelos escuros e espíritos ao seu redor.'
        ],
        [
            'guerreiro.webp',
            723,
            900,
            'Guerreiro de cabelos brancos sentado, segurando uma lança.'
        ],
        [
            'solar.webp',
            1000,
            1030,
            'Mulher de cabelos avermelhados e ornamentos dourados, com os braços abertos.'
        ],
        [
            'iridescente.png',
            536,
            549,
            'Pessoa de cabelos brancos sentada em meio a fitas de luz iridescente.'
        ]
    ];

    for (const [name, width, height, alt] of figures) {
        const src = folder + 'galeria-' + name;

        items.push({
            src,
            srcset: src + ' ' + width + 'w',
            thumbnail: src,
            width,
            height,
            alt
        });
    }

    new window.AncestryGallery(
        host,
        items,
        'Ilustrações dos Confluídos'
    );

})();
