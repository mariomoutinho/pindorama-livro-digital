# Sistema visual — Pindorama RPG

A interface apresenta o livro como uma peça moldada por madeira, fibras, folhas e cristais da Confluência. O pergaminho permanece limpo nas áreas de leitura; cada ancestralidade conserva seus títulos, molduras e personagens próprios.

## Fundamentos

A camada compartilhada é `assets/theme-natureza.css`, carregada depois dos estilos das páginas. Ela define as cores de floresta `#263a24`, madeira `#52271a`, cobre `#8b4725`, dourado `#bd8b46`, pergaminho `#f1deb5` e tinta `#392719`. A leitura usa Georgia e suas alternativas serifadas; a abertura usa Cinzel Decorative, já incluída no projeto. Contraste e foco visível prevalecem sobre a ornamentação.

A barra superior, a moldura do cabeçalho, o dock móvel, os painéis, os cartões do índice e os traços usam a mesma paleta. As texturas e elementos não devem cobrir o texto ou alterar as artes de cada povo. A navegação, a pesquisa e o marcador permanecem nos componentes existentes; `content/ancestralidades/index.js` é a fonte única do catálogo.

## Recursos e responsividade

`assets/ui/` contém recortes independentes WebP da prancha universal; `icons/` reúne os ícones por função. O original fornecido é preservado fora da pasta do projeto. `node scripts/prepare-ui.cjs "caminho/da/prancha.png"` refaz os recortes usando Edge ou `BROWSER_PATH`. Não use a prancha inteira como fundo.

Até 768 px o cabeçalho é compacto e reduz ao rolar; o dock respeita a área segura do dispositivo. O painel de povos é retrátil, pesquisável e utilizável com teclado. As ações de leitura ficam fora da coluna reservada ao texto. Acima dessa largura a navegação superior permanece disponível. Transições são curtas e desativadas com `prefers-reduced-motion`.

## Galerias e novas ancestralidades

Use `AncestryGallery` de `assets/gallery.js`: imagens individuais transparentes, dimensões explícitas, versões `small` e `screen`, `srcset`, ampliação acessível e movimento reduzido. A esteira pausa durante a ampliação. Não adicione legendas ou controles visíveis à esteira. As exceções editoriais já existentes devem ser avaliadas com o autor.

Para uma ancestralidade, obtenha texto e arte oficiais, preserve o texto e as regras, prepare variantes WebP, associe os medalhões corretos e crie a página seguindo as estruturas existentes. Registre o link no catálogo e a prévia em `content/ancestralidades/previas.js`; execute `node scripts/build-editorial.cjs` para atualizar a navegação e os índices. Não crie conteúdo ausente. Humanos usa `scripts/prepare-humanos.cjs` para recortar as três pranchas fornecidas; os originais não são alterados.

## Otimização e validação

O fluxo geral está em `scripts/optimize-images.cjs` e `scripts/image-optimization.json`. Use WebP com transparência, `srcset` e `sizes`, dimensões explícitas e carregamento adiado fora da abertura. Confira visualmente cada recorte, inclusive bordas e elementos próximos. Rode os testes de conteúdo, navegação, galeria e mobile, confira a regeneração editorial e teste em larguras pequenas e grandes. Nunca altere a anatomia ou identidade cultural de um povo para uniformizar a interface.
