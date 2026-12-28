# Artes da abertura do livro

A capa atual usa uma paisagem do acervo já existente, sem personagens. Ela é provisória e **não é uma representação do Grande Brasil**. O letreiro é tipográfico; as molduras são traços editoriais em CSS. As vinhetas usam o acervo ou desenhos geométricos de tinta, sem novos símbolos oficiais, criaturas ou regras. Nenhum serviço externo foi usado.

## Imagens definitivas pendentes

Todos os caminhos abaixo são relativos a `assets/home/`. Exportar em WebP; preservar transparência em títulos, bordas e vinhetas. Não adicionar textos às ilustrações dos capítulos: os títulos já existem no HTML.

| Arquivo | Dimensões recomendadas | Proporção | Finalidade e direção |
| --- | --- | --- | --- |
| `capa-pindorama.screen.webp` | 1600 × 800 px | 2:1 | Panorama com o Grande Brasil, pau-brasil primordial plantado por Sãín, como elemento central; biomas, rios, montanhas e diversidade de Pindorama, sem privilegiar uma ancestralidade. |
| `capa-pindorama.small.webp` | 800 × 400 px | 2:1 | Versão leve da mesma capa, mantendo a composição completa e a árvore reconhecível. |
| `titulo-pindorama.webp` | 1400 × 320 px | 35:8 | Letreiro PINDORAMA isolado, com fundo transparente. Opcional: a tipografia atual permanece funcional. |
| `borda-superior.webp` | 1600 × 240 px | 20:3 | Ornamentação orgânica superior, independente do título e com fundo transparente. Opcional. |
| `borda-inferior.webp` | 1600 × 240 px | 20:3 | Ornamentação orgânica inferior, independente da capa e com fundo transparente. Opcional. |
| `capitulos/mundo.webp` | 600 × 450 px | 4:3 | Paisagens, mapas, cidades, territórios e biomas brasileiros. |
| `capitulos/ancestralidades.webp` | 600 × 450 px | 4:3 | Diversidade das ancestralidades, sem protagonismo de um único povo; preservar anatomias oficiais. |
| `capitulos/classes.webp` | 600 × 450 px | 4:3 | Aventureiros de diferentes ancestralidades, funções e equipamentos coerentes com o livro. |
| `capitulos/divindades.webp` | 600 × 450 px | 4:3 | Manifestações divinas e elementos cosmológicos já estabelecidos. |
| `capitulos/magia-confluencia.webp` | 600 × 450 px | 4:3 | Confluência, fenômenos sobrenaturais e Soprar, conforme orientação do autor. |
| `capitulos/regras.webp` | 600 × 450 px | 4:3 | Dados, manuscritos e instrumentos da experiência de jogar RPG, sem inventar mecânicas. |
| `capitulos/bestiario.webp` | 600 × 450 px | 4:3 | Criaturas aprovadas pelo autor, inspiradas nos mitos e paisagens brasileiras. |
| `capitulos/aventuras.webp` | 600 × 450 px | 4:3 | Cenas narrativas, expedições, cidades e acontecimentos aprovados do universo. |

Para **cada uma das oito imagens de capítulo**, entregar também `capitulos/<nome>.small.webp`, com **300 × 225 px (4:3)**. Os 16 arquivos já existem como versões provisórias e podem ser sobrescritos diretamente. Manter margens internas para que as figuras continuem legíveis quando reduzidas a 80–145 px. As vinhetas são decorativas, acompanhadas pelo título e pela descrição acessíveis de cada capítulo.

## Substituição

1. Colocar as duas capas definitivas nesta pasta. Em `content/home-assets.json`, trocar `cover.src` e `cover.small` pelos respectivos caminhos `assets/home/capa-pindorama.screen.webp` e `assets/home/capa-pindorama.small.webp`.
2. Atualizar `cover.alt` para descrever a arte efetivamente produzida, colocar `cover.provisional` como `false` e remover a legenda provisória definindo `cover.caption` como `""` (ou inserir a legenda final aprovada). A capa definitiva preserva a imagem inteira também no celular.
3. Caso produzidos, preencher `title`, `topBorder` e `bottomBorder` com os caminhos dos arquivos. Enquanto forem `null`, não há referência nem requisição a imagens ausentes. Título e bordas continuam sendo elementos separados, sem cortes por posicionamento absoluto.
4. Sobrescrever os 16 arquivos de capítulos mantendo os nomes, formatos e dimensões da tabela. A identidade do capítulo, seus textos e sua disponibilidade estão em `content/capitulos.js`.
5. Executar `node scripts/build-editorial.cjs`. O script lê as dimensões reais dos WebP da capa, do letreiro, das bordas e das prévias das ancestralidades e atualiza o HTML estático. O catálogo oficial em `content/ancestralidades/index.js` decide quais ancestralidades aparecem; `previas.js` contém apenas resumos e referências às artes.
6. Executar `node tests/editorial.cjs` e `node tests/mobile.cjs`, revisar as capturas e só então publicar os arquivos estáticos. Não há build obrigatório no GitHub Pages.

`node scripts/prepare-home.cjs` recria **somente os provisórios**, usando Edge local. Não executar após substituir as vinhetas por artes definitivas: ele sobrescreve os 16 arquivos de capítulos. O script não modifica os originais do acervo.

## Arquivos da implementação

- `index.html`: capa, apresentação literal fornecida pelo autor e sumário dos oito capítulos.
- `floratas.html`: antiga página inicial completa, com o conteúdo e a esteira preservados.
- `ancestralidades.html`: páginas implementadas, em ordem do catálogo e com tratamento visual equivalente; demais ancestralidades listadas como em desenvolvimento.
- `content/capitulos.js`, `content/home-assets.json`, `content/ancestralidades/previas.js`: dados de apresentação e disponibilidade existente.
- `assets/home.css`, `assets/book-navigation.css`, `assets/editorial.js`, `assets/legacy-floratas.js`: composição, navegação, pesquisa e compatibilidade.
- `assets/navigation.js`, `assets/mobile-ui.js`, `assets/mundo.js` e cabeçalhos das páginas existentes: navegação compartilhada, destino dos Floratas e migração dos marcadores de leitura.
- `scripts/build-editorial.cjs`, `scripts/prepare-home.cjs`: manutenção do HTML estático e dos recursos provisórios.
- `tests/editorial.cjs` e testes existentes de Floratas, mobile, Kai’porah, Candango e esteiras: validação da nova estrutura.

Cabeçalhos atualizados em `candango.html`, `confluidos.html`, `divindades.html`, `jaguaretes.html`, `kai-porah.html`, `muiraquitas.html`, `mundo.html` e `oiaras.html`. Também foram alterados `content/ancestralidades/index.js` (destino dos Floratas), `tests/browser.cjs` (espera segura durante redirecionamentos e navegador de teste sem extensões nem telas de primeira execução), `tests/candango.cjs`, `tests/gallery-conveyor.cjs`, `tests/kai-porah.cjs` e `tests/mobile.cjs` (novo endereço dos Floratas), além do README principal. `assets/gallery.js` não recebeu alterações nesta implementação.

Os recursos provisórios presentes nesta pasta são `capa-provisoria.screen.webp`, `capa-provisoria.small.webp` e os oito nomes de capítulos da tabela, cada um com sua versão `.small.webp`: 18 WebP ao todo. Os originais do acervo permanecem intactos.

## Revisão local

Passaram os testes `editorial.cjs`, `mobile.cjs`, `kai-porah.cjs`, `kai-gallery.cjs`, `candango.cjs`, `gallery-conveyor.cjs`, `jaguaretes.cjs`, `muiraquitas.cjs`, `oiaras.cjs` e `divindades.cjs`. A capa e o índice foram inspecionados em navegador entre 320 e 1920 px; também foram verificados teclado, menus, busca, imagens, ausência de erros JavaScript/HTTP 404, HTML estático, links relativos para GitHub Pages e migração de favoritos e marcadores de leitura. O HTML de toda a área de leitura dos Floratas, incluindo as duas molduras, é comparado literalmente com o antigo `index.html` versionado.

Dois testes específicos de Confluídos reproduzem pendências preexistentes, sem alterações nesta tarefa: `tests/confluidos.cjs` falha na verificação de recurso `personagem-quiantumare` em 768 px; `tests/confluidos-gallery.cjs` falha na verificação da última arte visível em 390 px. O teste compartilhado das cinco esteiras passa, incluindo Confluídos. Esses testes específicos não foram relaxados para ocultar as falhas.

Esta revisão prepara arquivos locais. Não foi executado push ou publicação.

Não foram criadas páginas de Classes, Magia e Confluência, Regras, Bestiário, Aventuras ou criação de personagem: seus conteúdos ainda não estão implementados nesta cópia do livro.
