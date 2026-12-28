# Pindorama RPG — livro digital

Página estática em HTML, CSS e JavaScript. Abra `index.html` no navegador ou sirva esta pasta com um servidor HTTP estático.

## Abertura e sumário do livro

`index.html` é a capa editorial do livro; os Floratas estão integralmente em `floratas.html`. `ancestralidades.html` reúne todas as ancestralidades implementadas. Os antigos acessos `index.html#floratas`, `#tracos`, `#traco-N` e `#reading-block-N` são encaminhados à página dos Floratas, preservando o fragmento e a query string. O marcador de leitura salvo no antigo `index.html` também é reconhecido na nova página.

O sumário e o índice são HTML estático e continuam navegáveis sem JavaScript. A navegação principal compartilhada inclui os capítulos disponíveis e indica os demais como em desenvolvimento. Para regenerar os dois índices e os cabeçalhos, executar `node scripts/build-editorial.cjs`; nenhum build é necessário para servir os arquivos no GitHub Pages.

O catálogo oficial permanece em `content/ancestralidades/index.js`; as prévias ilustradas estão em `content/ancestralidades/previas.js`, e os capítulos em `content/capitulos.js`. As artes exclusivas ainda serão produzidas. A [lista completa de arquivos, dimensões e instruções de substituição](assets/home/README.md) documenta os provisórios e a configuração `content/home-assets.json`.

Validação da reorganização: `node tests/editorial.cjs`, além dos testes existentes. A capa e o índice são verificados entre 320 e 1920 px, incluindo links antigos, navegação, pesquisa, disponibilidade dos recursos, caminhos relativos, redução de movimento e HTML sem JavaScript.

## Títulos das ancestralidades

Os Matuyús estão em `matuyus.html`, com sete traços oficiais e apenas as três artes aprovadas pelo autor. Sua galeria usa a variante optativa com imagem principal e miniaturas, sem legendas ou controles de reprodução; as esteiras das demais ancestralidades permanecem iguais. O [guia dos arquivos, fontes e preparação](assets/ancestralidades/matuyus/README.md) registra a implementação e os WebP. Validação: `node tests/matuyus.cjs`.

Floratas e Kai’porah usam as artes completas fornecidas pelo autor em `assets/ancestralidades/cabecalhos/`, com versões WebP responsivas e originais PNG preservados. Não há outro galho ou nome sobreposto. `assets/ancestry-heading.css` controla a apresentação e mantém o nome acessível em um `span.ancestry-name` dentro do `h1`, junto à imagem decorativa (`alt=""`). Para novas páginas, siga esse mesmo cabeçalho e escolha o arquivo correspondente em `ANCESTRALIDADE_CABECALHOS`, no índice oficial. Os 15 cabeçalhos estão preparados; somente as páginas com conteúdo implementado são publicadas.

## Interface mobile

Até 768 px, `assets/mobile.css` e `assets/mobile-ui.js` adaptam a estrutura existente: cabeçalho compacto com pesquisa, barra inferior, controles de leitura e marcador persistido no armazenamento local por página. O botão de retomar aparece quando há uma posição salva; não há sincronização de dados ou envio ao servidor. As regras desktop continuam nos estilos originais.

`assets/navigation.js` mantém o catálogo oficial e controla o painel de povos, filtro sem acentos, animações, foco, Escape, toque fora e gesto no puxador. O papel do painel e das páginas mobile usa a textura contínua já existente, sem bordas de uma folha finita.

`assets/gallery.js` expõe o componente reutilizável `AncestryGallery(host, items, label)`. `content/ancestralidades/floratas-gallery.js` reúne a dupla original, duas artes do kit de Floratas e as quatro variantes fornecidas em Pindorama-Floratas-galeria: arbóreo, caatinga, floresta florida e manguezal. A esteira contínua funciona em desktop e mobile, com teclado, gestos e ampliação por clique em diálogo; não há legendas nem botões de pausa, setas ou miniaturas de controle. Nenhum texto oficial é substituído.

Validação local: `node tests/kai-porah.cjs` e `node tests/mobile.cjs`. Os testes verificam conteúdo, responsividade, imagens, navegação, teclado, gestos, ampliação, armazenamento local e regressão desktop. Capturas são salvas em uma pasta temporária indicada na saída. Não há comando de deploy automático.

## Imagens para a tela

Os PNG originais são preservados. As páginas usam cópias WebP `.screen.webp` e `.small.webp`, escolhidas por `srcset`/`sizes` ou pelo CSS em telas pequenas. As imagens abaixo da primeira tela usam carregamento adiado; dimensões explícitas reservam seu espaço durante o carregamento.

Para recriar as cópias, execute `node scripts/optimize-images.cjs` com Node.js e Microsoft Edge (ou informe `BROWSER_PATH`). O script usa o encoder WebP do navegador, preserva transparência e proporção e registra dimensões e pesos em `scripts/image-optimization.json`. Se alterar as larguras geradas, atualize também os descritores de `srcset` correspondentes no HTML/JavaScript. Não é necessário executar esse script para publicar no GitHub Pages.

O índice oficial único está em `content/ancestralidades/index.js`; o conteúdo integral atualizado dos Floratas está em `content/ancestralidades/floratas.js`. A navegação e a pesquisa usam o mesmo índice. Tapuias, Tupiniquins, Unhabá e Cáucazi são povos humanos e aparecem no catálogo apenas como **Humano**, sem páginas individuais. As ancestralidades sem conteúdo implementado permanecem apenas listadas.

Fontes: texto atualizado de Floratas fornecido pelo autor; índice das demais ancestralidades fornecido pelo autor com referência ao documento `raças 2024.docx`; imagem conceitual exclusivamente como referência visual; artes de Floratas no novo conjunto de imagens. O documento de 2024 não estava disponível nesta cópia do projeto, portanto não foi possível conferir ou extrair seus conteúdos e ilustrações. Nenhum conteúdo de outras ancestralidades foi alterado.

Pendências editoriais para o autor: a expressão “A percepção do Acostumados” e a referência “ver página ##” foram preservadas literalmente. A arte dos personagens fornecida mostra estruturas vegetais na região dos olhos; a conformidade anatômica da imagem deve ser confirmada pelo autor, pois não é possível verificar o que está sob essas estruturas.

Os arquivos originais das artes foram preservados; cópias utilizadas na página estão em `assets/ancestralidades/floratas/`. As pranchas de medalhões são recortadas visualmente por CSS. A prancha de divisores tem fundo opaco e permanece preservada entre os assets.

## O Mundo

`mundo.html` apresenta a história em leitura contínua; `content/mundo/historia.js` concentra os trechos e seções oficiais, e `assets/mundo.js` cria o sumário a partir desse conteúdo. A navegação compartilhada está em `assets/navigation.js`. A introdução e a Era da Criação foram atualizadas com o texto completo fornecido pelo autor. Os mockups e ilustrações definitivas também não vieram com a tarefa. A abertura usa a arte da aldeia suspensa e o trecho do Incriado usa a arte Primeiro Sopro; as demais ilustrações ainda têm espaços reservados.

Ilustrações pendentes para `assets/images/mundo/historia/era-da-criacao/` (WebP): `ventos-primordiais.webp` (1000 × 1000); `tupa-nango.webp`, `anhum.webp` e `ex-us.webp` (900 × 1200 cada); `kuaracyr-iacir.webp`, `gumede-tessa.webp` e `mondja-axumewa-namburuk.webp` (1800 × 900 cada); `kiantumere.webp` (1800 × 600). Dimensões recomendadas, não arquivos já existentes. Posicionar as imagens junto aos trechos correspondentes quando o texto e as artes forem disponibilizados.




## Oiáras

`oiaras.html` contém os sete parágrafos oficiais e os quatro traços fornecidos pelo autor. O catálogo em `content/ancestralidades/index.js` usa a grafia atualizada **Oiáras** e o link `oiaras.html#oiaras`, compartilhado pelos menus e pela pesquisa. As personalizações estão restritas a `.oiaras-page` em `assets/oiaras.css`; `assets/oiaras.js` pesquisa o próprio conteúdo da página.

`assets/oiaras-gallery.js` usa a mesma esteira contínua do componente compartilhado `AncestryGallery`, sem legendas, setas, miniaturas ou controles de reprodução. As sete artes mantêm a mesma altura visual e aparecem inteiras. Teclado, arraste, pausa por foco ou ponteiro, ampliação ao tocar e movimento reduzido seguem o padrão das outras ancestralidades.

As sete silhuetas foram separadas pelo canal alfa de `personagensoiaras.png`, preservando caudas, nadadeiras, acessórios e detalhes destacados, sem redesenhar a arte. O título vem de `Logotipo Oiáras com Ornamentos Marinhos.png`. A moldura superior foi separada do letreiro pelo canal alfa e acompanha toda a largura do pergaminho; o título é dimensionado independentemente dentro da área central. Os 18 arquivos WebP responsivos estão em `assets/ancestralidades/oiaras/`; `assets.json` registra dimensões, recortes e pesos. As imagens usam `srcset` e `sizes` conforme a convenção da galeria compartilhada. Medalhões e divisor usam SVGs locais. O banner panorâmico reaproveita a paisagem já disponível no livro.

Para preparar novamente as imagens, execute `node scripts/prepare-oiaras.cjs "caminho/personagensoiaras.png" "caminho/Logotipo Oiáras com Ornamentos Marinhos.png"`. Os originais são preservados e nenhuma dependência adicional é necessária. `node tests/oiaras.cjs` verifica o texto contra `tests/fixtures/oiaras.json`, as seis larguras de 360 a 1920 px, os recortes, a esteira sem legendas ou controles extras e a integração com as outras páginas. As capturas são salvas em `../capturas-oiaras/`.
