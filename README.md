# Pindorama RPG — livro digital

Página estática em HTML, CSS e JavaScript. Abra `index.html` no navegador ou sirva esta pasta com um servidor HTTP estático.

## Títulos das ancestralidades

Floratas e Kai’porah usam as artes completas fornecidas pelo autor em `assets/ancestralidades/cabecalhos/`, com versões WebP responsivas e originais PNG preservados. Não há outro galho ou nome sobreposto. `assets/ancestry-heading.css` controla a apresentação e mantém o nome acessível em um `span.ancestry-name` dentro do `h1`, junto à imagem decorativa (`alt=""`). Para novas páginas, siga esse mesmo cabeçalho e escolha o arquivo correspondente em `ANCESTRALIDADE_CABECALHOS`, no índice oficial. Os 15 cabeçalhos estão preparados; somente as páginas com conteúdo implementado são publicadas.

## Interface mobile

Até 768 px, `assets/mobile.css` e `assets/mobile-ui.js` adaptam a estrutura existente: cabeçalho compacto com pesquisa, barra inferior, controles de leitura e marcador persistido no armazenamento local por página. O botão de retomar aparece quando há uma posição salva; não há sincronização de dados ou envio ao servidor. As regras desktop continuam nos estilos originais.

`assets/navigation.js` mantém o catálogo oficial e controla o painel de povos, filtro sem acentos, animações, foco, Escape, toque fora e gesto no puxador. O papel do painel e das páginas mobile usa a textura contínua já existente, sem bordas de uma folha finita.

`assets/gallery.js` expõe o componente reutilizável `AncestryGallery(host, items, label)`. `content/ancestralidades/floratas-gallery.js` reúne a dupla original, duas artes do kit de Floratas e as quatro variantes fornecidas em Pindorama-Floratas-galeria: arbóreo, caatinga, floresta florida e manguezal. A galeria só é inicializada em telas mobile; usa miniaturas leves com rolagem horizontal, setas, teclado, gestos e ampliação em diálogo. A figura original continua no desktop. Nenhum texto oficial é substituído.

Validação local: `node tests/kai-porah.cjs` e `node tests/mobile.cjs`. Os testes verificam conteúdo, responsividade, imagens, navegação, teclado, gestos, ampliação, armazenamento local e regressão desktop. Capturas são salvas em uma pasta temporária indicada na saída. Não há comando de deploy automático.

## Imagens para a tela

Os PNG originais são preservados. As páginas usam cópias WebP `.screen.webp` e `.small.webp`, escolhidas por `srcset`/`sizes` ou pelo CSS em telas pequenas. As imagens abaixo da primeira tela usam carregamento adiado; dimensões explícitas reservam seu espaço durante o carregamento.

Para recriar as cópias, execute `node scripts/optimize-images.cjs` com Node.js e Microsoft Edge (ou informe `BROWSER_PATH`). O script usa o encoder WebP do navegador, preserva transparência e proporção e registra dimensões e pesos em `scripts/image-optimization.json`. Se alterar as larguras geradas, atualize também os descritores de `srcset` correspondentes no HTML/JavaScript. Não é necessário executar esse script para publicar no GitHub Pages.

O índice oficial único está em `content/ancestralidades/index.js`; o conteúdo integral atualizado dos Floratas está em `content/ancestralidades/floratas.js`. A navegação e a pesquisa usam o mesmo índice. As outras ancestralidades estão apenas listadas, sem páginas inventadas.

Fontes: texto atualizado de Floratas fornecido pelo autor; índice das demais ancestralidades fornecido pelo autor com referência ao documento `raças 2024.docx`; imagem conceitual exclusivamente como referência visual; artes de Floratas no novo conjunto de imagens. O documento de 2024 não estava disponível nesta cópia do projeto, portanto não foi possível conferir ou extrair seus conteúdos e ilustrações. Nenhum conteúdo de outras ancestralidades foi alterado.

Pendências editoriais para o autor: a expressão “A percepção do Acostumados” e a referência “ver página ##” foram preservadas literalmente. A arte dos personagens fornecida mostra estruturas vegetais na região dos olhos; a conformidade anatômica da imagem deve ser confirmada pelo autor, pois não é possível verificar o que está sob essas estruturas.

Os arquivos originais das artes foram preservados; cópias utilizadas na página estão em `assets/ancestralidades/floratas/`. As pranchas de medalhões são recortadas visualmente por CSS. A prancha de divisores tem fundo opaco e permanece preservada entre os assets.

## O Mundo

`mundo.html` apresenta a história em leitura contínua; `content/mundo/historia.js` concentra os trechos e seções oficiais, e `assets/mundo.js` cria o sumário a partir desse conteúdo. A navegação compartilhada está em `assets/navigation.js`. A introdução e a Era da Criação foram atualizadas com o texto completo fornecido pelo autor. Os mockups e ilustrações definitivas também não vieram com a tarefa. A abertura usa a arte da aldeia suspensa e o trecho do Incriado usa a arte Primeiro Sopro; as demais ilustrações ainda têm espaços reservados.

Ilustrações pendentes para `assets/images/mundo/historia/era-da-criacao/` (WebP): `ventos-primordiais.webp` (1000 × 1000); `tupa-nango.webp`, `anhum.webp` e `ex-us.webp` (900 × 1200 cada); `kuaracyr-iacir.webp`, `gumede-tessa.webp` e `mondja-axumewa-namburuk.webp` (1800 × 900 cada); `kiantumere.webp` (1800 × 600). Dimensões recomendadas, não arquivos já existentes. Posicionar as imagens junto aos trechos correspondentes quando o texto e as artes forem disponibilizados.



