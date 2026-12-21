// Apenas artes já fornecidas no projeto; nenhuma alteração ao conteúdo oficial.
window.FLORATAS_GALLERY = [
  {
    src:'assets/ancestralidades/floratas/personagens.screen.webp',
    srcset:'assets/ancestralidades/floratas/personagens.small.webp 640w, assets/ancestralidades/floratas/personagens.screen.webp 1000w',
    thumbnail:'assets/ancestralidades/floratas/personagens.thumb.webp',
    width:1000,height:1250,
    alt:'Dois Floratas de corpos vegetais, com flores e folhas crescendo na região dos olhos.'
  },
  {
    src:'assets/ancestralidades/floratas/galeria/caatinga.screen.webp',
    srcset:'assets/ancestralidades/floratas/galeria/caatinga.small.webp 480w, assets/ancestralidades/floratas/galeria/caatinga.screen.webp 800w',
    thumbnail:'assets/ancestralidades/floratas/galeria/caatinga.thumb.webp',
    width:800,height:937,
    alt:'Florata agachado, com corpo de cascas, folhas secas e flores amarelas crescendo na região dos olhos, apoiado em um cajado de galhos.'
  },
  {
    src:'assets/ancestralidades/floratas/galeria/mata-tropical.screen.webp',
    srcset:'assets/ancestralidades/floratas/galeria/mata-tropical.small.webp 480w, assets/ancestralidades/floratas/galeria/mata-tropical.screen.webp 765w',
    thumbnail:'assets/ancestralidades/floratas/galeria/mata-tropical.thumb.webp',
    width:765,height:1048,
    alt:'Florata de corpo vegetal com folhas, raízes, bromélias e orquídeas crescendo na região dos olhos.'
  },
  ...[
    ['arboreo','Florata arbóreo de corpo de madeira e raízes, com flores amarelas na região dos olhos e um cajado de galhos.'],
    ['caatinga','Florata da caatinga de corpo de cactos e fibras, com espinhos e flores vermelhas na região dos olhos.'],
    ['floresta-florida','Florata de corpo vegetal com folhas, bromélias e flores rosadas e vermelhas na região dos olhos.'],
    ['manguezal','Florata do manguezal de corpo de raízes entrelaçadas, com ramos, folhas e flores brancas na região dos olhos.']
  ].map(([name,alt])=>({
    src:'assets/ancestralidades/floratas/galeria/florata-'+name+'.screen.webp',
    srcset:'assets/ancestralidades/floratas/galeria/florata-'+name+'.small.webp 480w, assets/ancestralidades/floratas/galeria/florata-'+name+'.screen.webp 800w',
    thumbnail:'assets/ancestralidades/floratas/galeria/florata-'+name+'.thumb.webp',
    width:800,height:1200,alt
  }))
];
