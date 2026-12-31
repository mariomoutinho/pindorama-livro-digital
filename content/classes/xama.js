// Somente informações fornecidas pelo autor. Textos e regras ausentes permanecem pendentes.
window.PINDORAMA_CLASSES = [{
 id:'xama', name:'Xamã', href:'xama.html', description:'Classe de Pindorama RPG.',
 introduction:['Em Pindorama, a existência não se limita àquilo que pode ser percebido pelos sentidos.'],
 introductionPending:true,
 hero:{src:'assets/ancestralidades/iakares/personagens/xama.screen.webp', alt:'Um personagem Iakaré da classe Xamã, com cajado e vestes de fibras.'},
 characteristics:[
  {name:'Pontos de Vida',icon:'vida',text:'16 PV + Constituição no primeiro nível. 4 PV + Constituição por nível subsequente.'},
  {name:'Pontos de Mana',icon:'mana',text:'5 PM por nível.'},
  {name:'Perícias',icon:'pericias',text:'Percepção (Sab) e Vontade (Sab), mais quatro perícias escolhidas entre aquelas estabelecidas no texto oficial da classe.',pending:true},
  {name:'Proficiências',icon:'proficiencias',text:'Escudos.'},
  {name:'Atributo-chave',icon:'sabedoria',text:'Sabedoria.'}
 ],
 abilities:['Âncora Espiritual','Magias','Sensibilidade Espiritual','Poder de Xamã','Projeção Espiritual','Forma Espiritual','Comunhão Espiritual','Domínio Espiritual','Existência Dual'].map(name=>({name, text:null})),
 milestones:{1:['Âncora Espiritual','Magias','Sensibilidade Espiritual'],2:['Poder de Xamã'],3:['Projeção Espiritual'],5:['Acesso ao segundo círculo de magias'],7:['Forma Espiritual','Aprimoramento da Sensibilidade Espiritual'],9:['Acesso ao terceiro círculo de magias'],11:['Comunhão Espiritual'],13:['Acesso ao quarto círculo de magias','Aprimoramento da Sensibilidade Espiritual'],15:['Domínio Espiritual'],17:['Acesso ao quinto círculo de magias'],20:['Existência Dual']},
 progression:{first:1,last:20,powerFrom:2,spellEven:true,extraSpellEvery:4,pvFirst:'16 + Constituição',pvAdditional:'4 + Constituição',manaPerLevel:5},
 powers:[]
}];
