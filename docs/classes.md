# Capítulo Classes

O catálogo e a página de classe são gerados como HTML estático, compatível com GitHub Pages. `content/classes/xama.js` concentra os dados conhecidos; `scripts/build-classes.cjs` gera `classes.html` e as páginas dos itens definidos em `PINDORAMA_CLASSES`. Depois de alterar o sumário, execute primeiro `node scripts/build-editorial.cjs` e depois `node scripts/build-classes.cjs`. Os recursos compartilhados estão em `assets/classes/shared/`; a prancha original foi preservada em `assets/classes/xama/prancha-original.png`. Os emblemas retangulares podem ser recriados com `node scripts/prepare-classes.cjs`.

A prancha tem fundo opaco e vários elementos sobrepostos. Foram extraídos onze emblemas retangulares com seu fundo de pergaminho. Não foi possível separar com fidelidade os letreiros, personagens, molduras e paisagem sem inventar ou cortar detalhes; a interface usa tipografia, elementos e imagens transparentes existentes como solução provisória. A ilustração transparente reutilizada representa um personagem Iakaré da classe, não uma restrição da classe a essa ancestralidade.

O autor ainda precisa fornecer o texto integral de apresentação, as opções de perícias, os textos completos das nove habilidades, a lista oficial de poderes e eventuais artes individuais de representantes. Os campos ausentes são identificados na página. A progressão usa somente os marcos e fórmulas explicitamente fornecidos; os poderes são uma lista vazia até receber os dados oficiais. Não há regras supostas para preencher lacunas.

Validação: `node tests/classes.cjs` e `node tests/editorial.cjs`. O primeiro registra as seis capturas em 390 × 844 px e verifica oito dimensões, filtros, progressão, imagens e navegação sem JavaScript.
