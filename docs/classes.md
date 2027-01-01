# Capítulo Classes

O catálogo e a página de classe são gerados como HTML estático, compatível com GitHub Pages. `content/classes/xama.js` concentra os dados conhecidos; `scripts/build-classes.cjs` gera `classes.html` e as páginas dos itens definidos em `PINDORAMA_CLASSES`. Depois de alterar o sumário, execute primeiro `node scripts/build-editorial.cjs` e depois `node scripts/build-classes.cjs`. Os recursos compartilhados estão em `assets/classes/shared/`; a prancha original foi preservada em `assets/classes/xama/prancha-original.png`. Os emblemas retangulares podem ser recriados com `node scripts/prepare-classes.cjs`.

A prancha tem fundo opaco e vários elementos sobrepostos. Foram extraídos onze emblemas retangulares com seu fundo de pergaminho. Não foi possível separar com fidelidade os letreiros, personagens, molduras e paisagem sem inventar ou cortar detalhes; a interface usa tipografia, elementos e imagens transparentes existentes como solução provisória. A ilustração transparente reutilizada representa um personagem Iakaré da classe, não uma restrição da classe a essa ancestralidade.

A abertura usa a arte fornecida `Xamã Crocodilo da Floresta Encantada.png`, otimizada em WebP nas larguras de 360 e 720 pixels, com transparência e proporções preservadas. Para recriar as versões, execute `node scripts/prepare-xama-hero.cjs` com o original na pasta superior do projeto ou informe o caminho do arquivo como argumento. O catálogo mantém sua ilustração anterior.

O conteúdo atualizado fornecido pelo autor está em `content/classes/xama-oficial.js`, `xama-poderes.js` e `xama-quadros.js`: dez parágrafos, nove habilidades, 28 poderes e dois quadros complementares. A progressão básica inclui Constituição nos PV e Sabedoria nos PM. Os poderes são publicados como autorizados, inclusive as referências a Forma Selvagem e Carisma, para posterior revisão mecânica pelo autor. O trecho incompleto sobre o boi foi registrado no quadro sem criar um custo. As artes individuais dos representantes continuam pendentes de extração satisfatória da prancha opaca.

Validação: `node tests/classes.cjs` e `node tests/editorial.cjs`. O primeiro registra as seis capturas em 390 × 844 px e verifica oito dimensões, filtros, progressão, imagens e navegação sem JavaScript.

## Guerreiro

O texto fornecido está preservado em `content/classes/guerreiro-fonte.txt` e estruturado por `node scripts/parse-guerreiro.cjs` em `content/classes/guerreiro.js`. O item geral “Natureza das habilidades” foi excluído da apresentação, conforme orientação editorial; a regra específica de Ataque Elemental permanece. A fonte inclui 10 habilidades, 15 posturas, 27 aprimoramentos, 24 poderes e 20 níveis. Tornado de Dor conserva a observação oficial de que sua descrição mecânica precisa de revisão.

As artes originais estão em `assets/classes/guerreiro/originais/`. `node scripts/prepare-guerreiro.cjs` cria versões WebP responsivas, recorta os 56 emblemas e gera o mapa em `icones.json`. O script usa as imagens fornecidas na pasta superior do projeto e mantém os originais. Após alterar dados ou assets, execute `node scripts/build-classes.cjs`; ele atualiza o catálogo, a página estática do Guerreiro e o índice de pesquisa. A galeria reaproveita o componente compartilhado e utiliza as versões corrigidas da Jaguaretê e do Candango.

Validação: `node tests/guerreiro.cjs`, `node tests/classes.cjs` e `node tests/editorial.cjs`. As capturas da página estão em `docs/capturas-guerreiro/`.
