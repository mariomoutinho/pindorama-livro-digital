# Matuyús

`matuyus.html` preserva literalmente os sete parágrafos, a epígrafe e os sete traços do texto oficial fornecido pelo autor. As quatro habilidades da transformação ficam dentro do grupo visual e semântico da Forma de Curupira. Curupira não é uma entrada independente do catálogo.

São usadas **somente as três ilustrações aprovadas pelo autor**: pajé, ladina e patrulheiro. As três representam Matuyús na forma de Curupira; os textos alternativos descrevem essa forma. Nomes e identificações não aparecem na galeria. Não há artes pendentes para a seleção atual, nem imagens substitutas.

## Fontes e versões otimizadas

| Original fornecido | Cópia preservada | Recursos de apresentação |
| --- | --- | --- |
| Ramo em chamas e título Matuyús.png | `original-cabecalho.png` | `moldura-matuyus.{screen,small}.webp` e `titulo-matuyus.{screen,small}.webp`, separados pelo alfa original |
| Pajé Curupira com Cabelos de Fogo.png | `original-paje.png` | `paje.{screen,small,thumb}.webp` |
| Curupira ladina de pés reversos.png | `original-ladina.png` | `ladina.{screen,small,thumb}.webp` |
| Ranger de pernas juntas e arco flamejante.png | `original-patrulheiro.png` | `patrulheiro.{screen,small,thumb}.webp` |
| Sete medalhões de fantasia brasileira.png | `original-medalhoes.png` | Sete medalhões isolados de 192 × 192 px, um para cada traço |

`assets.json` registra as dimensões e os pesos reais dos 20 WebP. As personagens preservam o corpo inteiro, o canal alfa e as proporções originais: versões de 800 px, 360 px e miniaturas de 160 px de altura. As principais pesam aproximadamente 104–131 KB; as pequenas 27–32 KB; as miniaturas 8–9 KB. Os PNG originais não são requisitados pelas páginas.

O título e a borda são imagens independentes; a borda acompanha a largura do pergaminho, sem deformação. Os medalhões mantêm a ordem do texto oficial. Os divisores são ornamentação discreta em CSS, sem novas ilustrações ou símbolos de cânone.

## Comportamento da galeria

`assets/gallery-slideshow.js` oferece uma variante de `AncestryGallery`, reutilizando a definição das imagens, a ampliação e o diálogo do componente compartilhado. Somente Matuyús usa essa variante: imagem principal, transição suave e miniaturas clicáveis com rolagem natural por toque. As demais ancestralidades mantêm suas esteiras contínuas.

A troca automática ocorre a cada seis segundos enquanto a galeria estiver visível e sem interação. Foco e ponteiro suspendem a troca; seleção, teclado ou toque interrompem-na. A preferência de movimento reduzido desativa a alternância e as transições. A imagem principal pode ser ampliada por clique. Não há legendas, setas, botões de reprodução, nomes ou indicadores numéricos visíveis.

O texto e a primeira ilustração continuam disponíveis sem JavaScript. A pesquisa inclui todos os parágrafos de cada traço, inclusive o aprimoramento de Domínio das Chamas. Marcadores de leitura, menu mobile e seleção da ancestralidade usam os componentes existentes.

## Manutenção

1. `node scripts/prepare-matuyus.cjs`: extrai título, borda e medalhões dos originais e prepara os WebP. Não redesenha as artes.
2. `node scripts/build-matuyus.cjs`: gera o HTML estático a partir de `content/ancestralidades/matuyus.js` e da configuração das três artes. Gera também `content/ancestralidades/matuyus-gallery.js`.
3. `node scripts/build-editorial.cjs`: atualiza os menus e o índice geral a partir do catálogo único.
4. `node scripts/prepare-home.cjs ancestralidades`: atualiza somente a vinheta de ancestralidades da capa, incluindo Matuyús.
5. `node tests/matuyus.cjs`: verifica texto oficial, sete traços, hierarquia, imagens, miniaturas, seleção, teclado, zoom, alternância, interrupção, movimento reduzido, navegação e leitura sem JavaScript entre 320 e 1920 px.

Arquivos específicos: `matuyus.html`, `assets/matuyus.css`, `assets/matuyus.js`, `assets/matuyus-gallery.js`, `content/ancestralidades/matuyus.js`, `content/ancestralidades/matuyus-gallery.js`, esta pasta, os dois scripts de preparação e geração, `tests/matuyus.cjs` e `tests/fixtures/matuyus.json`.

Integração: variante compartilhada em `assets/gallery-slideshow.js` e `assets/gallery-slideshow.css`, opção de inicialização em `assets/gallery.js`, catálogo e prévia em `content/ancestralidades/index.js` e `previas.js`, índice `ancestralidades.html`, vinheta da capa e respectivos testes de navegação. Nenhum texto das outras ancestralidades foi reescrito.

## Validação

Passaram `tests/matuyus.cjs`, `tests/editorial.cjs`, `tests/mobile.cjs`, `tests/gallery-conveyor.cjs`, `tests/candango.cjs`, `tests/kai-porah.cjs`, `tests/kai-gallery.cjs`, `tests/muiraquitas.cjs`, `tests/jaguaretes.cjs`, `tests/confluidos.cjs` e `tests/divindades.cjs`. Os Matuyús e os índices foram conferidos em seis larguras, de 320 a 1920 px. Os testes verificam a integridade literal do texto e das regras, a hierarquia dos traços, as três artes inteiras, a seleção, a alternância e sua interrupção, redução de movimento, teclado, zoom, navegação e leitura sem JavaScript.

`tests/oiaras.cjs` encontra uma divergência preexistente entre o conteúdo atual e sua referência de teste: o HTML existente usa Mondjá onde a fixture usa Yaomí, além de diferenças de indentação. O texto e a fixture dos Oiáras foram preservados; a verificação separada de sua galeria passa em 390, 768 e 1440 px. Essa divergência não foi ocultada alterando o conteúdo ou enfraquecendo o teste.

`tests/editorial.cjs` obtém a quantidade de ancestralidades do catálogo e solicita explicitamente a decodificação de imagens carregadas de forma adiada antes de conferir todos os recursos. `tests/kai-porah.cjs` reconhece que o título dos Matuyús, assim como o dos Jaguaretês, usa uma arte própria fora da pasta de cabeçalhos genéricos.

Os arquivos estão preparados para revisão local, sem push ou publicação.
