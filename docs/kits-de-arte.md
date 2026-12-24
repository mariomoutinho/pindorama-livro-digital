# Kits de arte das ancestralidades

- Preserve a imagem original recebida e guarde os recursos publicados em `assets/ancestralidades/<ancestralidade>/`.
- Exporte o banner panorâmico em versões `.small.webp` e `.screen.webp`, com preload e seleção pelo mesmo breakpoint do CSS.
- Separe título, moldura e divisor com transparência real. Use título textual acessível no HTML e marque as imagens ornamentais como decorativas.
- Separe cada personagem em WebP transparente. Quando a arte de origem apresentar diferentes estaturas, mantenha a mesma escala e linha de chão em uma área de tamanho comum.
- Confira as bordas, os acessórios e os elementos próximos antes de publicar cada recorte. Caso não seja possível isolá-lo com qualidade, mantenha o recurso anterior e registre a limitação.
- Reutilize `AncestryGallery` de `assets/gallery.js`: informe caminhos relativos, dimensões reais, miniaturas e descrições alternativas em um arquivo de dados próprio da ancestralidade.
- Teste os controles por teclado e toque, a proporção das imagens e a ausência de rolagem horizontal em telas pequenas e grandes.
