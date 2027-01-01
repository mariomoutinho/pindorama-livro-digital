// Gerado de guerreiro-fonte.txt por scripts/parse-guerreiro.cjs.
window.GUERREIRO = {
  "id": "guerreiro",
  "name": "Guerreiro",
  "href": "guerreiro.html",
  "description": "Mestres das armas e das técnicas de combate, os guerreiros aperfeiçoam suas habilidades através do treinamento, da experiência e do domínio de diferentes estilos de luta.",
  "epigraph": "“A força pode decidir um golpe, mas é o conhecimento que decide uma batalha.” — Provérbio guerreiro.",
  "introduction": [
    "Entre os diferentes povos de Pindorama, inúmeras tradições de combate foram desenvolvidas ao longo dos séculos. Algumas nasceram da necessidade de proteger comunidades e territórios, outras surgiram das guerras entre nações, das disputas por recursos ou da busca pelo aperfeiçoamento individual. Aqueles que dedicam suas vidas ao domínio das armas e ao aprimoramento das técnicas de combate são conhecidos como guerreiros.",
    "Entre os Unhabás e os Tapuias, conhecimentos marciais são transmitidos de geração em geração, preservando técnicas de combate com tacapes, lanças, arcos e outras armas. Os Muiraquitãs combinam seus conhecimentos de metalurgia com o desenvolvimento de técnicas de combate armado. Os Iakarés cultivam tradições guerreiras nas quais os confrontos físicos ocupam um importante papel cultural. Entre os Cáucazis, escolas de esgrima e instituições militares formam combatentes especializados em diferentes estilos de luta. Cada povo possui suas próprias tradições marciais, desenvolvidas de acordo com sua história, seus conhecimentos e suas necessidades.",
    "O que distingue o guerreiro dos demais combatentes é sua dedicação ao estudo e à prática da arte do combate. Conhecer as propriedades de uma arma, reconhecer os movimentos de um adversário, identificar falhas em sua defesa e compreender o momento adequado para atacar ou recuar são conhecimentos tão importantes quanto a força necessária para empunhar uma arma. Através do treinamento e da experiência, o guerreiro desenvolve a capacidade de adaptar suas técnicas às circunstâncias de cada confronto.",
    "Não existe um único caminho para alcançar a maestria marcial. Enquanto alguns guerreiros dedicam suas vidas ao domínio de uma única arma, outros buscam desenvolver habilidades com diferentes armamentos. Há aqueles que privilegiam a precisão e a velocidade de seus movimentos, os que se especializam em técnicas defensivas e os que empregam armas pesadas para desferir golpes devastadores. Outros dedicam-se ao estudo das estratégias militares, das formações de combate e da condução de tropas.",
    "A condição de guerreiro não está necessariamente associada à honra, à lealdade ou a qualquer código moral. Entre eles encontram-se defensores de comunidades, soldados, mercenários, conquistadores, guardas, mestres de armas e duelistas. Alguns colocam seus conhecimentos a serviço de grandes causas, enquanto outros buscam riquezas, reconhecimento, poder ou simplesmente a satisfação de superar seus próprios limites.",
    "Muitos guerreiros tornam-se aventureiros, encontrando em suas jornadas oportunidades de conhecer novas armas, enfrentar adversários extraordinários e aprender técnicas desconhecidas. O contato com diferentes culturas permite que seus conhecimentos ultrapassem as fronteiras das tradições nas quais foram instruídos, possibilitando a criação de estilos próprios de combate e o desenvolvimento de técnicas que poderão ser transmitidas às gerações futuras.",
    "Os mais experientes alcançam tamanha maestria que seus feitos desafiam os limites considerados possíveis para um combatente comum. São capazes de enfrentar criaturas colossais, resistir a ferimentos devastadores, antecipar movimentos adversários e superar inimigos dotados de capacidades sobrenaturais. Seus nomes tornam-se conhecidos entre exércitos, comunidades e escolas de combate, e suas técnicas podem sobreviver durante séculos, mesmo após suas mortes.",
    "Em um mundo onde sacerdotes realizam milagres, xamãs convocam espíritos e feiticeiros manifestam poderes extraordinários, os guerreiros demonstram que o conhecimento, a disciplina e o aperfeiçoamento das próprias capacidades também são caminhos para alcançar feitos lendários."
  ],
  "characteristics": [
    "Pontos de Vida. Um guerreiro começa com 20 PV + Constituição e ganha 5 PV + Constituição por nível subsequente.",
    "Pontos de Mana. 3 PM por nível.",
    "Perícias. Luta (For), Pontaria (Des) e Fortitude (Con), mais três à sua escolha entre Adestramento (Car), Atletismo (For), Cavalgar (Des), Guerra (Int), Iniciativa (Des), Intimidação (Car), Ofício (Int), Percepção (Sab) e Reflexos (Des).",
    "Proficiências. Armas marciais, armaduras pesadas e escudos."
  ],
  "abilities": [
    {
      "name": "Ataque Especial",
      "level": 1,
      "id": "habilidade-ataque-especial",
      "text": [
        "Quando faz um ataque, você pode gastar 1 PM para receber +4 no teste de ataque ou na rolagem de dano.",
        "A cada quatro níveis, você pode gastar +1 PM para aumentar o bônus em +4. Você pode dividir esse bônus igualmente entre o teste de ataque e a rolagem de dano.",
        "No 5º nível, o bônus máximo aumenta para +8; no 9º nível, para +12; no 13º nível, para +16; e no 17º nível, para +20."
      ],
      "icon": 1
    },
    {
      "name": "Aprimoramentos do Ataque Especial",
      "level": 1,
      "id": "aprimoramentos-do-ataque-especial",
      "text": [
        "Seu conhecimento marcial permite desenvolver técnicas capazes de modificar os efeitos de seus Ataques Especiais.",
        "No 1º nível, você aprende dois aprimoramentos do Ataque Especial à sua escolha.",
        "No 5º, 9º, 13º e 17º níveis, aprende dois aprimoramentos adicionais, totalizando dez aprimoramentos adquiridos através da progressão natural da classe.",
        "Você deve cumprir os pré-requisitos dos aprimoramentos escolhidos.",
        "Você também pode aprender aprimoramentos adicionais utilizando suas escolhas de Poder de Guerreiro.",
        "Quando realiza um Ataque Especial, pode combinar diferentes aprimoramentos, pagando seus respectivos custos adicionais em PM e respeitando seu limite de gasto de PM.",
        "Cada aprimoramento pode ser aplicado apenas uma vez por ataque, salvo indicação contrária."
      ],
      "icon": 2
    },
    {
      "name": "Posturas de Combate",
      "level": 1,
      "id": "posturas-de-combate",
      "text": [
        "Seu treinamento marcial permite assumir diferentes posturas de combate, adaptando suas técnicas ofensivas e defensivas às circunstâncias da batalha.",
        "No 1º nível, você aprende três posturas de combate à sua escolha.",
        "No 5º, 9º, 13º e 17º níveis, aprende duas posturas adicionais.",
        "Assumir uma postura exige uma ação de movimento e 2 PM. Seus efeitos permanecem até o final da cena, salvo indicação contrária.",
        "Você pode manter apenas uma postura ativa por vez. Assumir uma nova postura encerra imediatamente a anterior.",
        "Você deve cumprir os requisitos de equipamento de uma postura para receber seus benefícios."
      ],
      "icon": 3
    },
    {
      "name": "Poder de Guerreiro",
      "level": 2,
      "id": "poder-de-guerreiro",
      "text": [
        "No 2º nível e a cada nível subsequente, você escolhe um poder de guerreiro à sua escolha, desde que cumpra seus pré-requisitos.",
        "Você pode utilizar essa escolha para adquirir um poder convencional de guerreiro ou aprender um aprimoramento adicional do Ataque Especial.",
        "Os poderes adquiridos dessa maneira são independentes das posturas e dos aprimoramentos recebidos automaticamente através da progressão da classe."
      ],
      "icon": 4
    },
    {
      "name": "Durão",
      "level": 3,
      "id": "durao",
      "text": [
        "Sua resistência física e sua experiência em combate permitem que você suporte ferimentos que seriam devastadores para outros combatentes.",
        "Quando sofre dano, você pode gastar 3 PM para reduzi-lo à metade."
      ],
      "icon": 5
    },
    {
      "name": "Transição Marcial",
      "level": 5,
      "id": "transicao-marcial",
      "text": [
        "Sua experiência permite alternar entre diferentes técnicas de combate sem comprometer seus movimentos ofensivos ou defensivos.",
        "Uma vez por rodada, enquanto estiver mantendo uma postura de combate, você pode assumir outra postura conhecida como uma ação livre em seu turno, pagando seu custo normalmente."
      ],
      "icon": 6
    },
    {
      "name": "Ataque Extra",
      "level": 6,
      "id": "ataque-extra",
      "text": [
        "Sua maestria com as armas permite realizar sucessivos ataques com velocidade e precisão.",
        "Uma vez por rodada, quando utiliza a ação agredir, você pode gastar 2 PM para realizar um ataque adicional."
      ],
      "icon": 7
    },
    {
      "name": "Economia de Movimentos",
      "level": 11,
      "id": "economia-de-movimentos",
      "text": [
        "Após anos de treinamento e experiência, assumir diferentes posturas de combate torna-se um movimento natural.",
        "O custo em PM para assumir uma postura de combate é reduzido em 1 PM, até o mínimo de 1 PM."
      ],
      "icon": 8
    },
    {
      "name": "Maestria Marcial",
      "level": 17,
      "id": "maestria-marcial",
      "text": [
        "Seu domínio das técnicas marciais permite combinar diferentes estilos de combate, empregando simultaneamente conhecimentos que guerreiros menos experientes seriam incapazes de conciliar.",
        "Você pode manter duas posturas de combate simultaneamente, desde que cumpra os requisitos de ambas.",
        "Caso uma postura impeça determinada ação ou movimentação, a outra não elimina essa restrição.",
        "Bônus numéricos concedidos pelas duas posturas à mesma característica não se acumulam, prevalecendo o maior."
      ],
      "icon": 9
    },
    {
      "name": "Mestre das Artes Marciais",
      "level": 20,
      "id": "mestre-das-artes-marciais",
      "text": [
        "Você alcançou o ápice do conhecimento marcial. Sua compreensão das armas, dos movimentos e das técnicas de combate permite adaptar seu estilo de luta instantaneamente às circunstâncias da batalha.",
        "Você conhece todas as posturas de combate da classe.",
        "No início de cada cena de combate, pode assumir gratuitamente até duas posturas, sem gastar ações ou PM para sua ativação básica.",
        "Além disso, uma vez por rodada, pode substituir uma de suas posturas ativas por outra conhecida, sem gastar ações ou PM para sua ativação básica.",
        "Aprimoramentos e efeitos adicionais das posturas continuam exigindo seus custos normais."
      ],
      "icon": 10
    }
  ],
  "posturas": [
    {
      "id": "postura-ariete-implacavel",
      "name": "Aríete Implacável",
      "text": [
        "Ao assumir esta postura, você recebe +2 em testes de ataque realizados durante investidas, além do bônus normal da investida.",
        "Para cada 2 PM adicionais gastos ao assumir esta postura, aumente esse bônus em +1.",
        "Além disso, suas investidas causam +2d8 pontos de dano contra construtos e objetos.",
        "Você precisa se deslocar pelo menos 3 metros durante seu turno para manter esta postura ativa."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 11
    },
    {
      "id": "postura-castigo-de-ferro",
      "name": "Castigo de Ferro",
      "text": [
        "Uma vez por rodada, quando um aliado adjacente sofrer um ataque corpo a corpo, você pode gastar 1 PM para realizar um ataque contra a criatura responsável, desde que ela esteja ao alcance de sua arma."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 12
    },
    {
      "id": "postura-chamariz",
      "name": "Chamariz",
      "text": [
        "Enquanto mantiver esta postura, inimigos que iniciarem seus turnos em alcance curto devem realizar um teste de Vontade (CD Carisma).",
        "Se falharem, suas ações hostis que tenham uma criatura como alvo deverão priorizar você, desde que possam alcançá-lo.",
        "Uma criatura que passar no teste fica imune a esta postura até o final da cena.",
        "Efeito mental."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 13
    },
    {
      "id": "postura-foco-de-batalha",
      "name": "Foco de Batalha",
      "text": [
        "Sempre que um inimigo realizar um ataque contra você, independentemente de acertar ou errar, você recebe 1 PM temporário.",
        "Você pode receber uma quantidade máxima de PM temporários por cena igual ao seu nível de guerreiro.",
        "Esses pontos desaparecem ao final da cena."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 14
    },
    {
      "id": "postura-muralha-intransponivel",
      "name": "Muralha Intransponível",
      "text": [
        "Para assumir esta postura, você precisa estar empunhando um escudo.",
        "Você recebe +1 na Defesa e em testes de Reflexos. Para cada 2 PM adicionais gastos ao assumir esta postura, aumente esses bônus em +1.",
        "Quando sofrer um efeito que permita um teste de Reflexos para reduzir o dano à metade, você não sofre nenhum dano caso seja bem-sucedido.",
        "Enquanto mantiver esta postura, seu deslocamento é reduzido para 3 metros."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 15
    },
    {
      "id": "postura-torre-inabalavel",
      "name": "Torre Inabalável",
      "text": [
        "Você assume uma posição defensiva que o torna imune a efeitos que tentem deslocá-lo involuntariamente, sejam eles mundanos ou mágicos.",
        "Você soma sua Constituição à Defesa e pode substituir testes de Reflexos e Vontade por testes de Fortitude.",
        "Enquanto mantiver esta postura, você não pode se deslocar voluntariamente."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 16
    },
    {
      "id": "postura-lamina-voraz",
      "name": "Lâmina Voraz",
      "text": [
        "Você concentra seus esforços na potência dos ataques, sacrificando parte de sua capacidade defensiva.",
        "Enquanto mantiver esta postura, recebe +4 nas rolagens de dano com armas, mas sofre –2 na Defesa.",
        "Para cada 2 PM adicionais gastos ao assumir esta postura, aumente o bônus de dano em +2."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 17
    },
    {
      "id": "postura-guarda-do-duelista",
      "name": "Guarda do Duelista",
      "text": [
        "Você assume uma postura que privilegia movimentos precisos e a proteção oferecida pela própria arma.",
        "Enquanto estiver empunhando uma arma corpo a corpo leve ou ágil e mantendo uma das mãos livre, recebe +2 na Defesa e +1 na margem de ameaça de seus ataques com essa arma."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 18
    },
    {
      "id": "postura-presas-gemeas",
      "name": "Presas Gêmeas",
      "text": [
        "Você assume uma postura especializada no combate com duas armas.",
        "Enquanto estiver empunhando duas armas e utilizando o poder Ambidestria, não sofre a penalidade de –2 nos testes de ataque imposta por esse poder.",
        "Além disso, quando acertar os dois ataques concedidos pela Ambidestria contra uma mesma criatura, o segundo ataque causa +1d6 pontos de dano.",
        "Pré-requisito: Ambidestria."
      ],
      "prereq": [
        "Pré-requisito: Ambidestria."
      ],
      "level": 0,
      "cost": 0,
      "icon": 19
    },
    {
      "id": "postura-olhar-do-predador",
      "name": "Olhar do Predador",
      "text": [
        "Você controla sua respiração e seus movimentos, concentrando-se na precisão dos disparos.",
        "Enquanto estiver utilizando uma arma de ataque à distância, recebe +2 nos testes de ataque e ignora as penalidades impostas por cobertura leve.",
        "Caso não tenha se deslocado durante seu turno, também recebe +1 na margem de ameaça dos ataques à distância realizados nesse turno."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 20
    },
    {
      "id": "postura-dominio-do-territorio",
      "name": "Domínio do Território",
      "text": [
        "Você utiliza o alcance de sua arma para controlar o espaço ao seu redor e dificultar a movimentação dos adversários.",
        "Enquanto estiver empunhando uma arma corpo a corpo, o espaço dentro do alcance de seus ataques é considerado terreno difícil para seus inimigos.",
        "Uma vez por rodada, quando um inimigo entrar voluntariamente nesse alcance, você pode gastar 1 PM para realizar um ataque contra ele."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 21
    },
    {
      "id": "postura-retaliacao",
      "name": "Retaliação",
      "text": [
        "Você mantém sua atenção voltada para os erros cometidos por seus adversários.",
        "Uma vez por rodada, quando uma criatura errar um ataque corpo a corpo contra você, pode gastar 1 PM para realizar imediatamente um ataque contra ela, desde que esteja ao alcance de sua arma.",
        "Esse ataque recebe +2 no teste de ataque."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 22
    },
    {
      "id": "postura-quebra-de-guarda",
      "name": "Quebra de Guarda",
      "text": [
        "Você direciona seus golpes para comprometer o equilíbrio, a postura e a capacidade defensiva dos adversários.",
        "Você recebe +2 em testes de manobras de combate.",
        "Uma vez por rodada, quando realizar com sucesso uma manobra de combate contra uma criatura, pode gastar 1 PM para deixá-la desprevenida até o início do seu próximo turno."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 23
    },
    {
      "id": "postura-passos-da-batalha",
      "name": "Passos da Batalha",
      "text": [
        "Você assume uma postura dinâmica, utilizando deslocamentos rápidos para evitar ataques e alcançar posições vantajosas.",
        "Você recebe +3 metros de deslocamento e ignora terreno difícil não mágico.",
        "Sempre que se deslocar pelo menos 3 metros voluntariamente durante seu turno, recebe +2 na Defesa até o início do seu próximo turno."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 24
    },
    {
      "id": "postura-golpe-demolidor",
      "name": "Golpe Demolidor",
      "text": [
        "Você emprega todo o peso de sua arma para superar as proteções inimigas.",
        "Enquanto estiver empunhando uma arma corpo a corpo de duas mãos, seus ataques ignoram 5 pontos de redução de dano.",
        "Além disso, o multiplicador de crítico dessa arma aumenta em +1.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 25
    }
  ],
  "aprimoramentos": [
    {
      "id": "ataque-preciso",
      "name": "Ataque Preciso",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para rolar dois dados no teste de ataque e utilizar o melhor resultado."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 26
    },
    {
      "id": "ataque-brutal",
      "name": "Ataque Brutal",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para acrescentar um dado de dano do mesmo tipo e tamanho dos dados de dano da arma utilizada."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 27
    },
    {
      "id": "ataque-penetrante",
      "name": "Ataque Penetrante",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para ignorar 10 pontos de redução de dano do alvo."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 28
    },
    {
      "id": "ataque-impactante",
      "name": "Ataque Impactante",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para empurrar o alvo 1,5 metro para cada 10 pontos de dano causado."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 29
    },
    {
      "id": "ataque-ameacador",
      "name": "Ataque Ameaçador",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para obrigar a criatura atingida a realizar um teste de Vontade (CD Força ou Destreza, conforme o atributo utilizado no ataque).",
        "Se falhar, a criatura fica abalada por uma rodada.",
        "Cada criatura pode ser afetada por este aprimoramento apenas uma vez por cena."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 30
    },
    {
      "id": "ataque-desarmante",
      "name": "Ataque Desarmante",
      "text": [
        "Quando realiza um Ataque Especial corpo a corpo, você pode gastar 1 PM adicional para realizar uma manobra desarmar contra o alvo, caso acerte o ataque.",
        "A manobra não exige uma ação adicional, mas requer seu próprio teste."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 31
    },
    {
      "id": "ataque-derrubador",
      "name": "Ataque Derrubador",
      "text": [
        "Quando realiza um Ataque Especial corpo a corpo, você pode gastar 1 PM adicional para realizar uma manobra derrubar contra o alvo, caso acerte o ataque.",
        "A manobra não exige uma ação adicional, mas requer seu próprio teste."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 32
    },
    {
      "id": "ataque-vislumbrante",
      "name": "Ataque Vislumbrante",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para deixar a criatura atingida desprevenida até o final do seu próximo turno."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 33
    },
    {
      "id": "ataque-de-longo-alcance",
      "name": "Ataque de Longo Alcance",
      "text": [
        "Quando realiza um Ataque Especial com uma arma de ataque à distância, você pode gastar 1 PM adicional para aumentar o alcance da arma em um passo durante esse ataque."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 34
    },
    {
      "id": "ataque-perseguidor",
      "name": "Ataque Perseguidor",
      "text": [
        "Quando realiza um Ataque Especial com uma arma de ataque à distância, você pode gastar 1 PM adicional para ignorar as penalidades impostas por camuflagem leve e cobertura leve."
      ],
      "prereq": [],
      "level": 0,
      "cost": 1,
      "icon": 35
    },
    {
      "id": "ataque-letal",
      "name": "Ataque Letal",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para aumentar a margem de ameaça da arma em +2 durante esse ataque.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 36
    },
    {
      "id": "ataque-destruidor",
      "name": "Ataque Destruidor",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para aumentar o multiplicador de crítico da arma em +1 durante esse ataque.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 37
    },
    {
      "id": "ataque-atordoante",
      "name": "Ataque Atordoante",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para obrigar a criatura atingida a realizar um teste de Fortitude (CD Força ou Destreza, conforme o atributo utilizado no ataque).",
        "Se falhar, a criatura fica atordoada por uma rodada.",
        "Cada criatura pode ser afetada por este aprimoramento apenas uma vez por cena.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 38
    },
    {
      "id": "ataque-amplo",
      "name": "Ataque Amplo",
      "text": [
        "Quando realiza um Ataque Especial corpo a corpo, você pode gastar 3 PM adicionais para atingir todas as criaturas ao alcance de sua arma, incluindo aliados.",
        "Faça um único teste de ataque e compare seu resultado com a Defesa de cada criatura.",
        "Todos os aprimoramentos utilizados nesse Ataque Especial são aplicados a todas as criaturas atingidas, sem custos adicionais.",
        "Caso algum aprimoramento permita um teste de resistência, cada criatura atingida deverá realizar seu próprio teste.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 39
    },
    {
      "id": "ataque-repartidor",
      "name": "Ataque Repartidor",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 1 PM adicional para reduzir a Defesa da criatura atingida em –2 até o final da cena.",
        "Esse efeito é cumulativo, mas a penalidade máxima não pode ultrapassar seu nível de guerreiro.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 1,
      "icon": 40
    },
    {
      "id": "ataque-elemental",
      "name": "Ataque Elemental",
      "text": [
        "Seu domínio das técnicas marciais permite produzir efeitos elementais através de seus ataques, sem recorrer à conjuração de magias.",
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para causar +1d6 pontos de dano elemental, escolhendo um dos seguintes elementos.",
        "Fogo. Causa dano de fogo. A criatura atingida deve realizar um teste de Fortitude. Se falhar, fica em chamas.",
        "Frio. Causa dano de frio. A criatura atingida deve realizar um teste de Fortitude. Se falhar, fica lenta por uma rodada.",
        "Eletricidade. Causa dano de eletricidade. A criatura atingida deve realizar um teste de Fortitude. Se falhar, fica atordoada por uma rodada. Cada criatura pode sofrer essa condição através deste aprimoramento apenas uma vez por cena.",
        "Ácido. Causa dano de ácido. A criatura atingida deve realizar um teste de Fortitude. Se falhar, fica vulnerável por uma rodada.",
        "A CD dos testes de resistência é determinada pela Força ou Destreza, conforme o atributo utilizado no ataque.",
        "Um sucesso no teste de resistência evita a condição, mas não o dano elemental adicional.",
        "O dano produzido por este aprimoramento é considerado não mágico, estando sujeito às imunidades, resistências e vulnerabilidades das criaturas.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 41
    },
    {
      "id": "ataque-debilitante",
      "name": "Ataque Debilitante",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para obrigar a criatura atingida a realizar um teste de Fortitude (CD Força ou Destreza, conforme o atributo utilizado no ataque).",
        "Se falhar, fica fraca até o final do seu próximo turno.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 42
    },
    {
      "id": "ataque-incapacitante",
      "name": "Ataque Incapacitante",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para comprometer a mobilidade do adversário.",
        "A criatura atingida deve realizar um teste de Fortitude (CD Força ou Destreza, conforme o atributo utilizado no ataque). Se falhar, fica lenta por uma rodada.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 43
    },
    {
      "id": "ataque-sangrento",
      "name": "Ataque Sangrento",
      "text": [
        "Quando realiza um Ataque Especial com uma arma que cause dano de corte ou perfuração, você pode gastar 2 PM adicionais para obrigar a criatura atingida a realizar um teste de Fortitude (CD Força ou Destreza, conforme o atributo utilizado no ataque).",
        "Se falhar, fica sangrando.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 44
    },
    {
      "id": "ataque-exaustivo",
      "name": "Ataque Exaustivo",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 3 PM adicionais para obrigar a criatura atingida a realizar um teste de Fortitude (CD Força ou Destreza, conforme o atributo utilizado no ataque).",
        "Se falhar, fica fatigada até o final da cena.",
        "Cada criatura pode ser afetada por este aprimoramento apenas uma vez por cena.",
        "Pré-requisito: 9º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 9º nível de guerreiro."
      ],
      "level": 9,
      "cost": 0,
      "icon": 45
    },
    {
      "id": "ataque-irresistivel",
      "name": "Ataque Irresistível",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 3 PM adicionais para ignorar até 20 pontos de redução de dano do alvo.",
        "Esse efeito não se acumula com Ataque Penetrante.",
        "Pré-requisitos: Ataque Penetrante, 9º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisitos: Ataque Penetrante, 9º nível de guerreiro."
      ],
      "level": 9,
      "cost": 0,
      "icon": 46
    },
    {
      "id": "ataque-avassalador",
      "name": "Ataque Avassalador",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 3 PM adicionais para aumentar o dano da arma em dois passos durante esse ataque.",
        "Pré-requisitos: Ataque Brutal, 9º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisitos: Ataque Brutal, 9º nível de guerreiro."
      ],
      "level": 9,
      "cost": 0,
      "icon": 47
    },
    {
      "id": "ataque-cirurgico",
      "name": "Ataque Cirúrgico",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 2 PM adicionais para aumentar em +2 a CD dos testes de resistência exigidos pelos demais aprimoramentos utilizados nesse ataque.",
        "Pré-requisito: 9º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 9º nível de guerreiro."
      ],
      "level": 9,
      "cost": 0,
      "icon": 48
    },
    {
      "id": "ataque-devastador",
      "name": "Ataque Devastador",
      "text": [
        "Quando realiza um Ataque Especial, você pode gastar 3 PM adicionais para aumentar a margem de ameaça da arma em +2 e seu multiplicador de crítico em +1.",
        "Esses benefícios não se acumulam com Ataque Letal e Ataque Destruidor.",
        "Pré-requisitos: Ataque Letal, Ataque Destruidor, 13º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisitos: Ataque Letal, Ataque Destruidor, 13º nível de guerreiro."
      ],
      "level": 13,
      "cost": 0,
      "icon": 49
    },
    {
      "id": "ataque-ricocheteante",
      "name": "Ataque Ricocheteante",
      "text": [
        "Quando realiza um Ataque Especial com uma arma de arremesso apropriada, você pode gastar 1 PM adicional para fazer com que ela retorne às suas mãos após o ataque.",
        "A trajetória de retorno não pode atravessar obstáculos sólidos.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 1,
      "icon": 50
    },
    {
      "id": "ataque-concentrado",
      "name": "Ataque Concentrado",
      "text": [
        "Você pode realizar um Ataque Especial como uma ação completa, concentrando-se na execução de uma técnica marcial.",
        "Ao fazer isso, o custo total do Ataque Especial e de seus aprimoramentos é reduzido em 2 PM, até o mínimo de 1 PM.",
        "Essa redução não se acumula com Último Esforço.",
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 5º nível de guerreiro."
      ],
      "level": 5,
      "cost": 0,
      "icon": 51
    },
    {
      "id": "ultimo-esforco",
      "name": "Último Esforço",
      "text": [
        "Quando estiver com um quarto ou menos de seus pontos de vida máximos, o custo de seus Ataques Especiais, incluindo seus aprimoramentos, é reduzido em 2 PM, até o mínimo de 1 PM.",
        "Essa redução não se acumula com Ataque Concentrado.",
        "Pré-requisito: 9º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 9º nível de guerreiro."
      ],
      "level": 9,
      "cost": 0,
      "icon": 52
    }
  ],
  "poderes": [
    {
      "id": "poder-ambidestria",
      "name": "Ambidestria",
      "text": [
        "Se estiver empunhando duas armas, sendo pelo menos uma delas leve, e realizar a ação agredir, você pode fazer dois ataques, um com cada arma.",
        "Se fizer isso, sofre –2 em todos os testes de ataque até o início do seu próximo turno.",
        "Pré-requisito: Des 2."
      ],
      "prereq": [
        "Pré-requisito: Des 2."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-aparar",
      "name": "Aparar",
      "text": [
        "Uma vez por rodada, quando for atingido por um ataque, você pode gastar 1 PM para realizar um teste de ataque com um bônus adicional igual ao seu nível de guerreiro.",
        "Se o resultado do seu teste for superior ao resultado do teste de ataque do adversário, você evita o ataque.",
        "Você só pode utilizar este poder enquanto estiver empunhando uma arma corpo a corpo leve ou ágil.",
        "Pré-requisito: Esgrimista."
      ],
      "prereq": [
        "Pré-requisito: Esgrimista."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-aparada-dupla",
      "name": "Aparada Dupla",
      "text": [
        "Você pode utilizar Aparar enquanto estiver empunhando duas armas corpo a corpo leves ou ágeis.",
        "Pré-requisitos: Aparar, Ambidestria."
      ],
      "prereq": [
        "Pré-requisitos: Aparar, Ambidestria."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-arqueiro",
      "name": "Arqueiro",
      "text": [
        "Enquanto estiver utilizando uma arma de ataque à distância, você soma sua Sabedoria às rolagens de dano, limitado pelo seu nível de guerreiro.",
        "Pré-requisito: Sab 1."
      ],
      "prereq": [
        "Pré-requisito: Sab 1."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-ataque-reflexo",
      "name": "Ataque Reflexo",
      "text": [
        "Quando uma criatura ao alcance de seus ataques corpo a corpo ficar desprevenida ou se deslocar voluntariamente para fora desse alcance, você pode gastar 1 PM para realizar um ataque corpo a corpo contra ela.",
        "Você pode utilizar este poder apenas uma vez por criatura a cada rodada.",
        "Pré-requisito: Des 1."
      ],
      "prereq": [
        "Pré-requisito: Des 1."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-aumento-de-atributo",
      "name": "Aumento de Atributo",
      "text": [
        "Você recebe +1 em um atributo à sua escolha.",
        "Você pode escolher este poder diversas vezes, mas apenas uma vez por patamar para um mesmo atributo."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-bater-e-correr",
      "name": "Bater e Correr",
      "text": [
        "Quando realiza uma investida, você pode continuar se deslocando após o ataque, respeitando o limite de deslocamento permitido pela investida.",
        "Além disso, pode gastar 2 PM para realizar uma investida sobre terreno difícil e sem sofrer a penalidade na Defesa normalmente imposta por essa ação."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-contra-atacar",
      "name": "Contra-atacar",
      "text": [
        "Uma vez por rodada, quando uma criatura errar um ataque corpo a corpo contra você, pode gastar 2 PM para realizar um ataque corpo a corpo contra ela, recebendo +2 no teste de ataque."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-destruidor",
      "name": "Destruidor",
      "text": [
        "Quando causa dano com uma arma corpo a corpo de duas mãos, você pode rolar novamente quaisquer resultados 1 ou 2 nos dados de dano da arma.",
        "Pré-requisito: For 1."
      ],
      "prereq": [
        "Pré-requisito: For 1."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-equipamento-padrao",
      "name": "Equipamento Padrão",
      "text": [
        "Quando estiver empunhando uma arma com a qual possua o poder Especialização em Arma e utilizando uma armadura que conceda os benefícios de Especialização em Armadura, os benefícios desses dois poderes são dobrados.",
        "Pré-requisitos: Especialização em Arma, Especialização em Armadura."
      ],
      "prereq": [
        "Pré-requisitos: Especialização em Arma, Especialização em Armadura."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-esgrimista",
      "name": "Esgrimista",
      "text": [
        "Enquanto estiver utilizando uma arma corpo a corpo leve ou ágil, você soma sua Inteligência às rolagens de dano, limitado pelo seu nível de guerreiro.",
        "Pré-requisito: Int 1."
      ],
      "prereq": [
        "Pré-requisito: Int 1."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-especializacao-em-arma",
      "name": "Especialização em Arma",
      "text": [
        "Escolha uma arma. Você recebe +2 nas rolagens de dano realizadas com essa arma.",
        "Você pode escolher este poder outras vezes para armas diferentes."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-especializacao-em-armadura",
      "name": "Especialização em Armadura",
      "text": [
        "Você recebe redução de dano 5 enquanto estiver utilizando uma armadura pesada.",
        "Pré-requisito: 12º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisito: 12º nível de guerreiro."
      ],
      "level": 12,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-estocada",
      "name": "Estocada",
      "text": [
        "Quando realiza um ataque com uma arma corpo a corpo, você pode gastar 1 PM para aumentar o alcance da arma em 1,5 metro durante esse ataque."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-golpe-de-raspao",
      "name": "Golpe de Raspão",
      "text": [
        "Uma vez por rodada, quando erra um ataque, você pode gastar 2 PM para causar metade do dano que causaria caso tivesse acertado.",
        "Efeitos adicionais que dependam do acerto do ataque não são aplicados."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-golpe-demolidor",
      "name": "Golpe Demolidor",
      "text": [
        "Quando utiliza a manobra quebrar ou realiza um ataque contra um objeto, você pode gastar 2 PM para ignorar sua redução de dano."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-impeto",
      "name": "Ímpeto",
      "text": [
        "Você pode gastar 1 PM para aumentar seu deslocamento em 6 metros durante uma rodada."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-manobra-agil",
      "name": "Manobra Ágil",
      "text": [
        "Escolha uma manobra de combate. Você pode realizar essa manobra como uma ação de movimento."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-mestre-em-arma",
      "name": "Mestre em Arma",
      "text": [
        "Escolha uma arma com a qual possua o poder Especialização em Arma.",
        "O dano dessa arma aumenta em um passo. Além disso, você pode gastar 2 PM para rolar novamente um teste de ataque recém-realizado com ela.",
        "Pré-requisitos: Especialização em Arma com a arma escolhida, 12º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisitos: Especialização em Arma com a arma escolhida, 12º nível de guerreiro."
      ],
      "level": 12,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-mira-estavel",
      "name": "Mira Estável",
      "text": [
        "Quando realiza um ataque à distância com uma arma simples, marcial ou exótica, você não sofre a penalidade de –5 por atacar um adversário envolvido em combate corpo a corpo.",
        "Pré-requisito: Arqueiro."
      ],
      "prereq": [
        "Pré-requisito: Arqueiro."
      ],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-passo-evasivo",
      "name": "Passo Evasivo",
      "text": [
        "Caso possua espaço suficiente para se movimentar, você pode gastar 1 PM para receber +2 na Defesa até o final da próxima rodada."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-planejamento-marcial",
      "name": "Planejamento Marcial",
      "text": [
        "Uma vez por dia, você pode gastar uma hora e 3 PM para escolher um poder de guerreiro ou de combate cujos pré-requisitos cumpra.",
        "Você recebe os benefícios desse poder até o próximo dia.",
        "Pré-requisitos: treinado em Guerra, 10º nível de guerreiro."
      ],
      "prereq": [
        "Pré-requisitos: treinado em Guerra, 10º nível de guerreiro."
      ],
      "level": 10,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-solidez",
      "name": "Solidez",
      "text": [
        "Enquanto estiver utilizando um escudo, você aplica o bônus na Defesa concedido pelo escudo aos seus testes de resistência."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    },
    {
      "id": "poder-tornado-de-dor",
      "name": "Tornado de Dor",
      "text": [
        "Você pode gastar uma ação padrão e 2 PM para desferir uma sequência de golpes giratórios contra os inimigos ao seu redor.",
        "A descrição mecânica completa deste poder ainda precisa ser revisada, especialmente sua interação com Ataque Amplo."
      ],
      "prereq": [],
      "level": 0,
      "cost": 0,
      "icon": 0
    }
  ],
  "progression": [
    {
      "level": 1,
      "text": "Ataque Especial +4, dois aprimoramentos do Ataque Especial e três Posturas de Combate."
    },
    {
      "level": 2,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 3,
      "text": "Durão e Poder de Guerreiro."
    },
    {
      "level": 4,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 5,
      "text": "Ataque Especial +8, dois novos aprimoramentos, duas novas posturas, Transição Marcial e Poder de Guerreiro."
    },
    {
      "level": 6,
      "text": "Ataque Extra e Poder de Guerreiro."
    },
    {
      "level": 7,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 8,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 9,
      "text": "Ataque Especial +12, dois novos aprimoramentos, duas novas posturas e Poder de Guerreiro."
    },
    {
      "level": 10,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 11,
      "text": "Economia de Movimentos e Poder de Guerreiro."
    },
    {
      "level": 12,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 13,
      "text": "Ataque Especial +16, dois novos aprimoramentos, duas novas posturas e Poder de Guerreiro."
    },
    {
      "level": 14,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 15,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 16,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 17,
      "text": "Ataque Especial +20, dois novos aprimoramentos, duas novas posturas, Maestria Marcial e Poder de Guerreiro."
    },
    {
      "level": 18,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 19,
      "text": "Poder de Guerreiro."
    },
    {
      "level": 20,
      "text": "Mestre das Artes Marciais e Poder de Guerreiro."
    }
  ]
};
