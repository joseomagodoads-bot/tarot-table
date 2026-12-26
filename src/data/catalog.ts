import type { Arcana } from "../game/types.ts";

export const DECK: Arcana[] = [
  {
    n: 0,
    numeral: "0",
    name: "O Louco",
    nameEn: "The Fool",
    archetype: "o viajante sem mapa",
    element: "ar",
    polarity: "limiar",
    energy: "acao",
    keywords: ["começo", "risco", "fé", "salto"],
    upright:
      "O Louco pede um começo sem rede. Há um chamado para sair do conhecido, mesmo sem garantia de aplauso.",
    reversed:
      "O Louco invertido mostra medo de parecer imprudente, ou um salto dado sem olhar o chão. A liberdade ainda não encontrou responsabilidade.",
    themes: {
      amor: {
        upright:
          "No amor, O Louco fala de um começo que ainda não pediu licença. O coração quer experimentar, não assinar um contrato no primeiro olhar.",
        reversed:
          "No amor, O Louco invertido alerta para a pressa de se jogar ou para o recuo de quem teme o ridículo. Falta um passo honesto, não um discurso.",
      },
      trabalho: {
        upright:
          "No trabalho, O Louco abre uma porta nova: projeto, ofício ou risco calculado. O recurso nasce quando você aceita aprender em público.",
        reversed:
          "No trabalho, O Louco invertido aponta improviso demais ou medo de começar. Dinheiro e reputação pedem um primeiro passo, não um salto cego.",
      },
      decisao: {
        upright:
          "Na decisão, O Louco diz que o caminho começa quando você admite que ainda não sabe tudo. Escolher é também aceitar o desconhecido.",
        reversed:
          "Na decisão, O Louco invertido mostra adiamento disfarçado de prudência, ou uma escolha feita só para fugir do tédio.",
      },
      energia: {
        upright:
          "Na energia geral, O Louco sopra um ar de recomeço. A vida pede leveza, curiosidade e coragem de ser iniciante outra vez.",
        reversed:
          "Na energia geral, O Louco invertido revela dispersão ou estagnação. Há vontade de mudar, mas o corpo ainda não saiu do lugar.",
      },
    },
  },
  {
    n: 1,
    numeral: "I",
    name: "O Mago",
    nameEn: "The Magician",
    archetype: "quem já tem as ferramentas",
    element: "ar",
    polarity: "ativa",
    energy: "acao",
    keywords: ["vontade", "palavra", "recurso", "iniciativa"],
    upright:
      "O Mago lembra que as ferramentas já estão na mesa. Falta usar a palavra, a mão e a intenção no mesmo gesto.",
    reversed:
      "O Mago invertido mostra talento parado, conversa pela metade ou truque no lugar de ofício. O poder existe, mas ainda não foi dirigido.",
    themes: {
      amor: {
        upright:
          "No amor, O Mago pede que você diga o que sente com clareza. Encanto sem palavra vira espera; palavra com presença vira ponte.",
        reversed:
          "No amor, O Mago invertido fala de charme usado para evitar verdade, ou de alguém que sabe o que quer e ainda não age.",
      },
      trabalho: {
        upright:
          "No trabalho, O Mago confirma competência. Há recurso, contato e ideia. O dinheiro responde a quem organiza o que já tem.",
        reversed:
          "No trabalho, O Mago invertido aponta promessa maior que entrega, ou habilidade subutilizada por medo de se mostrar.",
      },
      decisao: {
        upright:
          "Na decisão, O Mago diz que você já tem o necessário para escolher. O próximo passo é nomear a intenção e agir.",
        reversed:
          "Na decisão, O Mago invertido mostra dúvida alimentada por excesso de opções, ou uma escolha adiada enquanto se ensaia o discurso perfeito.",
      },
      energia: {
        upright:
          "Na energia geral, O Mago acende foco. É tempo de juntar pensamento, fala e gesto numa só direção.",
        reversed:
          "Na energia geral, O Mago invertido revela dispersão de poder pessoal. Muita ideia, pouca execução.",
      },
    },
  },
  {
    n: 2,
    numeral: "II",
    name: "A Sacerdotisa",
    nameEn: "The High Priestess",
    archetype: "a guardiã do não dito",
    element: "agua",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["silêncio", "intuição", "segredo", "escuta"],
    upright:
      "A Sacerdotisa pede escuta. Há uma verdade que ainda não cabe em voz alta, mas já se faz sentir no corpo.",
    reversed:
      "A Sacerdotisa invertida mostra intuição abafada, segredo pesado ou recusa de olhar o que já se sabe por dentro.",
    themes: {
      amor: {
        upright:
          "No amor, A Sacerdotisa fala do que nunca foi dito. O silêncio entre vocês já conta uma história; vale escutá-la antes de cobrar resposta.",
        reversed:
          "No amor, A Sacerdotisa invertida alerta para omissão, ciúme mudo ou intuição ignorada. O que se esconde começa a pesar.",
      },
      trabalho: {
        upright:
          "No trabalho, A Sacerdotisa pede leitura fina do ambiente. Nem tudo está no contrato; há informação no que não foi anunciado.",
        reversed:
          "No trabalho, A Sacerdotisa invertida mostra dado oculto, fofoca ou decisão tomada sem ouvir o próprio critério.",
      },
      decisao: {
        upright:
          "Na decisão, A Sacerdotisa pede pausa. A resposta certa ainda está amadurecendo; forçar agora embaralha o sinal.",
        reversed:
          "Na decisão, A Sacerdotisa invertida mostra alguém decidindo no escuro por recusar o que a intuição já apontou.",
      },
      energia: {
        upright:
          "Na energia geral, A Sacerdotisa convida ao recolhimento. Sonho, silêncio e observação valem mais que pressa.",
        reversed:
          "Na energia geral, A Sacerdotisa invertida revela ruído interno. Há cansaço de tanto guardar o que pedia nome.",
      },
    },
  },
  {
    n: 3,
    numeral: "III",
    name: "A Imperatriz",
    nameEn: "The Empress",
    archetype: "o cuidado que se pode tocar",
    element: "terra",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["cuidado", "corpo", "abundância", "presença"],
    upright:
      "A Imperatriz pede cuidado concreto: tempo, toque, alimento, beleza, presença. O que cresce precisa de chão.",
    reversed:
      "A Imperatriz invertida mostra cuidado negligenciado, excesso que sufoca ou dificuldade de receber o que já está disponível.",
    themes: {
      amor: {
        upright:
          "No amor, A Imperatriz pede afeto que se prova no cotidiano. Presença, calor e tempo valem mais que promessa distante.",
        reversed:
          "No amor, A Imperatriz invertida fala de carência, cuidado desigual ou relação que esqueceu o corpo e o prazer simples.",
      },
      trabalho: {
        upright:
          "No trabalho, A Imperatriz favorece o que se cultiva com paciência. Projeto, casa e recurso crescem quando há constância.",
        reversed:
          "No trabalho, A Imperatriz invertida aponta esgotamento, gasto sem nutrição ou dificuldade de colher o que já foi plantado.",
      },
      decisao: {
        upright:
          "Na decisão, A Imperatriz pergunta o que faz a vida crescer de verdade. Escolha o que alimenta, não só o que impressiona.",
        reversed:
          "Na decisão, A Imperatriz invertida mostra escolha feita por carência, ou recusa de um caminho fértil por medo de merecer.",
      },
      energia: {
        upright:
          "Na energia geral, A Imperatriz pede descanso fértil. Corpo, casa e prazer pedem atenção, não só produtividade.",
        reversed:
          "Na energia geral, A Imperatriz invertida revela secura. Há pouco cuidado consigo, e isso já aparece no humor e no ritmo.",
      },
    },
  },
  {
    n: 4,
    numeral: "IV",
    name: "O Imperador",
    nameEn: "The Emperor",
    archetype: "a ordem que protege",
    element: "fogo",
    polarity: "ativa",
    energy: "acao",
    keywords: ["estrutura", "limite", "acordo", "autoridade"],
    upright:
      "O Imperador pede estrutura. Há necessidade de limite claro, acordo e responsabilidade — proteção, não dureza vazia.",
    reversed:
      "O Imperador invertido mostra controle excessivo, autoridade frouxa ou regra usada para evitar conversa verdadeira.",
    themes: {
      amor: {
        upright:
          "No amor, O Imperador pede acordo. O vínculo precisa de combinado, respeito e presença firme, não de posse.",
        reversed:
          "No amor, O Imperador invertido alerta para controle, ciúme de mando ou falta de alguém que sustente o combinado.",
      },
      trabalho: {
        upright:
          "No trabalho, O Imperador favorece organização, liderança e regra clara. Dinheiro gosta de estrutura previsível.",
        reversed:
          "No trabalho, O Imperador invertido mostra chefia rígida demais, ou ausência de método que deixa tudo no improviso.",
      },
      decisao: {
        upright:
          "Na decisão, O Imperador pede critério. Escolha com regra própria, não só com o humor do momento.",
        reversed:
          "Na decisão, O Imperador invertido mostra teimosia ou medo de assumir autoridade sobre a própria vida.",
      },
      energia: {
        upright:
          "Na energia geral, O Imperador pede ordem no cotidiano. Rotina e limite devolvem força.",
        reversed:
          "Na energia geral, O Imperador invertido revela caos ou rigidez. Falta um eixo, ou o eixo virou prisão.",
      },
    },
  },
  {
    n: 5,
    numeral: "V",
    name: "O Hierofante",
    nameEn: "The Hierophant",
    archetype: "o pacto e a tradição",
    element: "terra",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["compromisso", "rito", "conselho", "pertencimento"],
    upright:
      "O Hierofante fala de compromisso, rito e conselho. Há um pacto — escolhido ou herdado — pedindo consciência.",
    reversed:
      "O Hierofante invertido mostra regra alheia pesando demais, ou recusa de qualquer pacto por medo de perder liberdade.",
    themes: {
      amor: {
        upright:
          "No amor, O Hierofante aponta compromisso. Pode ser um pedido sério, uma bênção, ou a opinião dos outros pesando no vínculo.",
        reversed:
          "No amor, O Hierofante invertido questiona o modelo. Talvez o casal precise de um acordo próprio, não do figurino esperado.",
      },
      trabalho: {
        upright:
          "No trabalho, O Hierofante favorece instituição, mentoria e caminho já testado. Há valor em aprender com quem veio antes.",
        reversed:
          "No trabalho, O Hierofante invertido mostra burocracia, dogma ou vontade de romper com um sistema que já não serve.",
      },
      decisao: {
        upright:
          "Na decisão, O Hierofante pede conselho e coerência com seus valores. Nem toda tradição é prisão; algumas são chão.",
        reversed:
          "Na decisão, O Hierofante invertido mostra conflito entre o que se espera de você e o que você realmente escolhe.",
      },
      energia: {
        upright:
          "Na energia geral, O Hierofante pede rito simples: estudo, conversa séria, pertencimento a algo maior.",
        reversed:
          "Na energia geral, O Hierofante invertido revela cansaço de regras vazias. A alma pede um sentido próprio.",
      },
    },
  },
  {
    n: 6,
    numeral: "VI",
    name: "Os Enamorados",
    nameEn: "The Lovers",
    archetype: "a escolha do coração",
    element: "ar",
    polarity: "limiar",
    energy: "transformacao",
    keywords: ["escolha", "vínculo", "desejo", "alinhamento"],
    upright:
      "Os Enamorados não falam só de romance. Falam de escolha: dois caminhos, um valor, um sim que precisa ser inteiro.",
    reversed:
      "Os Enamorados invertidos mostram indecisão, desejo dividido ou união mantida sem escolha verdadeira.",
    themes: {
      amor: {
        upright:
          "No amor, Os Enamorados pedem escolha consciente. Não é destino cego: é um sim que os dois ainda podem dar, ou recusar.",
        reversed:
          "No amor, Os Enamorados invertidos falam de dúvida, triângulo, ou de um vínculo em que ninguém escolheu de verdade.",
      },
      trabalho: {
        upright:
          "No trabalho, Os Enamorados pedem alinhamento entre o que você faz e o que você valoriza. Parceria certa também é escolha.",
        reversed:
          "No trabalho, Os Enamorados invertidos mostram sociedade mal combinada, ou ofício aceito só por medo de recusar.",
      },
      decisao: {
        upright:
          "Na decisão, Os Enamorados colocam a encruzilhada na mesa. Escolher um caminho é também abrir mão do outro com honestidade.",
        reversed:
          "Na decisão, Os Enamorados invertidos mostram alguém tentando ficar com as duas portas, e por isso nenhuma se abre.",
      },
      energia: {
        upright:
          "Na energia geral, Os Enamorados pedem coerência. O que você deseja e o que você vive precisam se olhar de frente.",
        reversed:
          "Na energia geral, Os Enamorados invertidos revelam divisão interna. Há um sim e um não ocupando o mesmo peito.",
      },
    },
  },
  {
    n: 7,
    numeral: "VII",
    name: "O Carro",
    nameEn: "The Chariot",
    archetype: "quem toma as rédeas",
    element: "agua",
    polarity: "ativa",
    energy: "acao",
    keywords: ["avanço", "direção", "vontade", "conquista"],
    upright:
      "O Carro pede movimento dirigido. Há forças opostas, mas a viagem acontece quando alguém segura as rédeas.",
    reversed:
      "O Carro invertido mostra pressa sem rumo, disputa interna ou avanço travado por falta de comando.",
    themes: {
      amor: {
        upright:
          "No amor, O Carro pede iniciativa. Quem quer este vínculo precisa ir até a pessoa e falar com clareza.",
        reversed:
          "No amor, O Carro invertido fala de perseguição, fuga ou de um casal puxando para lados diferentes.",
      },
      trabalho: {
        upright:
          "No trabalho, O Carro favorece avanço, meta e conquista. Há combustível; falta manter a direção.",
        reversed:
          "No trabalho, O Carro invertido mostra atropelo, conflito de prioridades ou projeto que corre sem destino.",
      },
      decisao: {
        upright:
          "Na decisão, O Carro diz: depois de escolher, ande. A dúvida já cumpriu o papel dela.",
        reversed:
          "Na decisão, O Carro invertido mostra impulso sem plano, ou paralisia depois de tanto querer controlar o resultado.",
      },
      energia: {
        upright:
          "Na energia geral, O Carro traz ímpeto. É tempo de sair do lugar e conduzir a própria semana.",
        reversed:
          "Na energia geral, O Carro invertido revela cansaço de guerra interna. Duas vontades brigam pelo mesmo corpo.",
      },
    },
  },
  {
    n: 8,
    numeral: "VIII",
    name: "A Força",
    nameEn: "Strength",
    archetype: "a coragem mansa",
    element: "fogo",
    polarity: "ativa",
    energy: "acao",
    keywords: ["paciência", "coragem", "domínio", "ternura"],
    upright:
      "A Força não vence no grito. Ela segura o impulso com mão firme e mansa, até o medo ceder.",
    reversed:
      "A Força invertida mostra explosão, autocrítica cruel ou coragem que virou dureza contra si.",
    themes: {
      amor: {
        upright:
          "No amor, A Força pede paciência com o ciúme e o medo. O vínculo amadurece quando ninguém precisa vencer a conversa.",
        reversed:
          "No amor, A Força invertida alerta para explosão, chantagem emocional ou alguém se diminuindo para manter a paz.",
      },
      trabalho: {
        upright:
          "No trabalho, A Força favorece persistência calma. Pressão existe; o diferencial é não se perder nela.",
        reversed:
          "No trabalho, A Força invertida mostra esgotamento, irritação ou medo de ocupar o próprio lugar.",
      },
      decisao: {
        upright:
          "Na decisão, A Força pede coragem sem violência. Escolher também é sustentar o desconforto sem fugir.",
        reversed:
          "Na decisão, A Força invertida mostra decisão tomada no impulso da raiva, ou adiamento por medo de não aguentar.",
      },
      energia: {
        upright:
          "Na energia geral, A Força pede domínio gentil. Há fogo interno; ele precisa de rédea, não de apagamento.",
        reversed:
          "Na energia geral, A Força invertida revela irritação acumulada. O corpo pede descarga consciente, não explosão.",
      },
    },
  },
  {
    n: 9,
    numeral: "IX",
    name: "O Eremita",
    nameEn: "The Hermit",
    archetype: "a lanterna da solitude",
    element: "terra",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["recolhimento", "busca", "sabedoria", "pausa"],
    upright:
      "O Eremita pede um tempo só. A solitude aqui serve para entender, não para desaparecer.",
    reversed:
      "O Eremita invertido mostra isolamento amargo, recusa de ajuda ou fuga disfarçada de espiritualidade.",
    themes: {
      amor: {
        upright:
          "No amor, O Eremita diz que um de vocês precisa de espaço. Distância pode ser cuidado, se houver volta e palavra.",
        reversed:
          "No amor, O Eremita invertido fala de sumiço, frieza ou medo de intimidade vestido de independência.",
      },
      trabalho: {
        upright:
          "No trabalho, O Eremita favorece estudo, especialização e trabalho quieto. Nem todo avanço é barulho.",
        reversed:
          "No trabalho, O Eremita invertido mostra isolamento profissional, recusa de parceria ou perfeccionismo solitário.",
      },
      decisao: {
        upright:
          "Na decisão, O Eremita pede tempo. A resposta aparece quando o ruído baixa.",
        reversed:
          "Na decisão, O Eremita invertido mostra alguém se escondendo da escolha, ou decidindo sem ouvir ninguém.",
      },
      energia: {
        upright:
          "Na energia geral, O Eremita convida ao recolhimento lúcido. Menos plateia, mais verdade.",
        reversed:
          "Na energia geral, O Eremita invertido revela solidão pesada. Falta contato, ou sobra fuga.",
      },
    },
  },
  {
    n: 10,
    numeral: "X",
    name: "A Roda da Fortuna",
    nameEn: "Wheel of Fortune",
    archetype: "o giro do ciclo",
    element: "fogo",
    polarity: "limiar",
    energy: "transformacao",
    keywords: ["ciclo", "virada", "acaso", "movimento"],
    upright:
      "A Roda da Fortuna anuncia giro. O que estava parado começa a se mover; o ciclo não pede permissão.",
    reversed:
      "A Roda invertida mostra resistência à mudança, repetição do mesmo ciclo ou sensação de azar que pede leitura, não superstição.",
    themes: {
      amor: {
        upright:
          "No amor, A Roda diz que o ciclo virou. O que estava travado entre vocês começa a andar — para melhor ou para verdade.",
        reversed:
          "No amor, A Roda invertida mostra o mesmo roteiro se repetindo. Sem mudança de gesto, o giro volta ao mesmo ponto.",
      },
      trabalho: {
        upright:
          "No trabalho, A Roda favorece virada: proposta, ciclo novo, dinheiro que circula de outro jeito.",
        reversed:
          "No trabalho, A Roda invertida aponta instabilidade ou oportunidade perdida por apego ao arranjo antigo.",
      },
      decisao: {
        upright:
          "Na decisão, A Roda lembra que o tempo também escolhe. Há uma janela; ela não fica aberta para sempre.",
        reversed:
          "Na decisão, A Roda invertida mostra alguém esperando o acaso resolver o que pedia escolha.",
      },
      energia: {
        upright:
          "Na energia geral, A Roda traz movimento. Algo muda de lugar; acompanhe o giro sem se agarrar ao ponto antigo.",
        reversed:
          "Na energia geral, A Roda invertida revela sensação de looping. O mesmo problema volta porque a postura não mudou.",
      },
    },
  },
  {
    n: 11,
    numeral: "XI",
    name: "A Justiça",
    nameEn: "Justice",
    archetype: "a conversa reta",
    element: "ar",
    polarity: "ativa",
    energy: "acao",
    keywords: ["verdade", "equilíbrio", "consequência", "clareza"],
    upright:
      "A Justiça pede conversa reta. Sem meia verdade. O equilíbrio nasce quando cada um responde pelo que fez.",
    reversed:
      "A Justiça invertida mostra parcialidade, culpa mal colocada ou recusa de encarar a consequência.",
    themes: {
      amor: {
        upright:
          "No amor, A Justiça pede honestidade. O vínculo pede conta clara: o que foi dito, o que foi feito, o que falta reparar.",
        reversed:
          "No amor, A Justiça invertida fala de injustiça, omissão ou julgamento duro demais de um lado só.",
      },
      trabalho: {
        upright:
          "No trabalho, A Justiça favorece contrato, acerto e decisão ética. Dinheiro e reputação pedem transparência.",
        reversed:
          "No trabalho, A Justiça invertida mostra acordo torto, cobrança desigual ou medo de formalizar o que já deveria estar no papel.",
      },
      decisao: {
        upright:
          "Na decisão, A Justiça pede fatos. Pese os dois pratos sem dramatizar e sem se enganar.",
        reversed:
          "Na decisão, A Justiça invertida mostra escolha enviesada por culpa, medo ou desejo de ter razão.",
      },
      energia: {
        upright:
          "Na energia geral, A Justiça pede acerto de contas consigo. Há algo a nomear com precisão.",
        reversed:
          "Na energia geral, A Justiça invertida revela desequilíbrio. Você está se cobrando demais, ou se absolvendo cedo demais.",
      },
    },
  },
  {
    n: 12,
    numeral: "XII",
    name: "O Enforcado",
    nameEn: "The Hanged Man",
    archetype: "quem vê de outro ângulo",
    element: "agua",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["pausa", "entrega", "perspectiva", "suspensão"],
    upright:
      "O Enforcado pede suspensão. O que parece atraso pode ser o tempo necessário para ver a mesma história de outro ângulo.",
    reversed:
      "O Enforcado invertido mostra sacrifício inútil, teimosia em ficar parado ou recusa de mudar o ponto de vista.",
    themes: {
      amor: {
        upright:
          "No amor, O Enforcado diz que o que trava é o jeito de olhar. A mesma história, vista de outro lado, muda.",
        reversed:
          "No amor, O Enforcado invertido fala de espera sem sentido, martírio ou recusa de soltar um papel antigo no vínculo.",
      },
      trabalho: {
        upright:
          "No trabalho, O Enforcado pede pausa estratégica. Nem todo atraso é perda; às vezes o projeto precisa de outro ângulo.",
        reversed:
          "No trabalho, O Enforcado invertido mostra estagnação, sacrifício sem retorno ou apego a um método que já não rende.",
      },
      decisao: {
        upright:
          "Na decisão, O Enforcado pede que você não force. A escolha amadurece quando a pressa sai de cena.",
        reversed:
          "Na decisão, O Enforcado invertido mostra alguém suspenso por medo, chamando isso de paciência.",
      },
      energia: {
        upright:
          "Na energia geral, O Enforcado convida a parar e olhar. Há uma inversão de perspectiva pedindo licença.",
        reversed:
          "Na energia geral, O Enforcado invertido revela cansaço de esperar. A pausa já não ensina; só prende.",
      },
    },
  },
  {
    n: 13,
    numeral: "XIII",
    name: "A Morte",
    nameEn: "Death",
    archetype: "o fim de uma forma",
    element: "agua",
    polarity: "limiar",
    energy: "transformacao",
    keywords: ["fim", "passagem", "luto", "renovação"],
    upright:
      "A Morte fecha um capítulo. Não é castigo: é o fim de um jeito antigo de viver, amar ou trabalhar.",
    reversed:
      "A Morte invertida mostra apego ao que já acabou, medo da passagem ou mudança feita pela metade.",
    themes: {
      amor: {
        upright:
          "No amor, A Morte fala do fim de uma forma. Pode ser o fim de um ciclo, de um papel, ou de um jeito antigo de se relacionar.",
        reversed:
          "No amor, A Morte invertida mostra alguém segurando um vínculo ou uma versão de si que já não vive.",
      },
      trabalho: {
        upright:
          "No trabalho, A Morte anuncia encerramento necessário: função, sociedade, hábito de gasto. Depois disso, outro ofício cabe.",
        reversed:
          "No trabalho, A Morte invertida mostra medo de encerrar o que já não sustenta, e por isso o novo não entra.",
      },
      decisao: {
        upright:
          "Na decisão, A Morte pede que você aceite o que já terminou. Escolher o novo exige despedir o antigo.",
        reversed:
          "Na decisão, A Morte invertida mostra adiamento do luto. Sem fechar a porta, a próxima não aparece.",
      },
      energia: {
        upright:
          "Na energia geral, A Morte pede passagem. Há uma pele velha saindo; o desconforto é de muda, não de ruína.",
        reversed:
          "Na energia geral, A Morte invertida revela resistência. Você já sabe o que precisa acabar, e ainda negocia com o fim.",
      },
    },
  },
  {
    n: 14,
    numeral: "XIV",
    name: "A Temperança",
    nameEn: "Temperance",
    archetype: "a mistura lenta",
    element: "fogo",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["medida", "cura", "ritmo", "alquimia"],
    upright:
      "A Temperança mistura ritmos diferentes sem forçar. Cura pede medida, tempo e troca paciente.",
    reversed:
      "A Temperança invertida mostra excesso, pressa de misturar o que ainda não combina, ou recusa de ceder um pouco.",
    themes: {
      amor: {
        upright:
          "No amor, A Temperança diz que os ritmos são diferentes. Funciona se vocês misturarem devagar, sem impor o próprio passo.",
        reversed:
          "No amor, A Temperança invertida fala de descompasso, excesso de um lado ou impaciência com o tempo do outro.",
      },
      trabalho: {
        upright:
          "No trabalho, A Temperança favorece colaboração, ajuste fino e crescimento sustentável. Dinheiro gosta de medida.",
        reversed:
          "No trabalho, A Temperança invertida mostra exagero, conflito de ritmo na equipe ou gasto sem dosagem.",
      },
      decisao: {
        upright:
          "Na decisão, A Temperança pede o meio lúcido. Nem impulso, nem adiamento eterno: um passo dosado.",
        reversed:
          "Na decisão, A Temperança invertida mostra extremos. Ou tudo agora, ou nada nunca.",
      },
      energia: {
        upright:
          "Na energia geral, A Temperança pede equilíbrio de água e fogo. O corpo quer ritmo, não pico.",
        reversed:
          "Na energia geral, A Temperança invertida revela descompasso. Há excesso de estímulo ou falta de pausa.",
      },
    },
  },
  {
    n: 15,
    numeral: "XV",
    name: "O Diabo",
    nameEn: "The Devil",
    archetype: "o desejo e a corrente",
    element: "terra",
    polarity: "ativa",
    energy: "transformacao",
    keywords: ["desejo", "apego", "sombra", "vício"],
    upright:
      "O Diabo mostra atração e corrente. Há desejo verdadeiro, e há hábito que prende. Vale separar os dois.",
    reversed:
      "O Diabo invertido mostra corrente afrouxando, vergonha da própria sombra ou recusa de olhar o apego de frente.",
    themes: {
      amor: {
        upright:
          "No amor, O Diabo fala de atração intensa e de corrente. Veja o que é desejo, e o que é hábito que segura.",
        reversed:
          "No amor, O Diabo invertido aponta chance de soltar um padrão, ou medo de admitir o quanto o desejo ainda manda.",
      },
      trabalho: {
        upright:
          "No trabalho, O Diabo mostra apego a status, dinheiro ou rotina que prende. Há ganho, e há preço escondido.",
        reversed:
          "No trabalho, O Diabo invertido fala de libertação de um contrato tóxico, ou de tentação ainda não nomeada.",
      },
      decisao: {
        upright:
          "Na decisão, O Diabo pede honestidade sobre o que te prende. Escolher livre exige ver a corrente.",
        reversed:
          "Na decisão, O Diabo invertido mostra alguém começando a soltar o vício da escolha antiga.",
      },
      energia: {
        upright:
          "Na energia geral, O Diabo ilumina a sombra. Há um desejo ou medo mandando mais do que você admite.",
        reversed:
          "Na energia geral, O Diabo invertido revela início de soltura. A corrente já não está tão apertada.",
      },
    },
  },
  {
    n: 16,
    numeral: "XVI",
    name: "A Torre",
    nameEn: "The Tower",
    archetype: "a verdade que cai de uma vez",
    element: "fogo",
    polarity: "ativa",
    energy: "transformacao",
    keywords: ["ruptura", "revelação", "queda", "clareza"],
    upright:
      "A Torre derruba o que era falso. Dói, e limpa. Depois do raio, o chão aparece.",
    reversed:
      "A Torre invertida mostra crise adiada, medo do impacto ou reconstrução começando por dentro, ainda sem barulho.",
    themes: {
      amor: {
        upright:
          "No amor, A Torre anuncia uma verdade que cai de uma vez. Dói, e tira o que era fachada.",
        reversed:
          "No amor, A Torre invertida fala de conversa evitada, crise engolida ou medo de que a verdade desmonte o arranjo.",
      },
      trabalho: {
        upright:
          "No trabalho, A Torre mostra ruptura: demissão, quebra de plano, revelação. O que cai não sustentava mais.",
        reversed:
          "No trabalho, A Torre invertida aponta crise contida, estrutura rachada ou mudança que ainda se tenta negar.",
      },
      decisao: {
        upright:
          "Na decisão, A Torre diz que a ilusão já não cabe. Escolher agora é aceitar o chão real.",
        reversed:
          "Na decisão, A Torre invertida mostra alguém adiando o impacto, como se o prédio ainda estivesse inteiro.",
      },
      energia: {
        upright:
          "Na energia geral, A Torre traz revelação brusca. Algo se quebra para a verdade passar.",
        reversed:
          "Na energia geral, A Torre invertida revela tensão acumulada. O raio ainda não caiu, mas o ar já mudou.",
      },
    },
  },
  {
    n: 17,
    numeral: "XVII",
    name: "A Estrela",
    nameEn: "The Star",
    archetype: "a esperança quieta",
    element: "ar",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["cura", "fé", "alívio", "orientação"],
    upright:
      "A Estrela vem depois do choque. Há uma esperança quieta, sem espetáculo, que ainda sabe curar.",
    reversed:
      "A Estrela invertida mostra fé abalada, cansaço de esperar o alívio ou dificuldade de acreditar de novo.",
    themes: {
      amor: {
        upright:
          "No amor, A Estrela diz que depois do susto ainda resta uma esperança quieta. O vínculo pode cicatrizar.",
        reversed:
          "No amor, A Estrela invertida fala de desânimo, medo de se abrir outra vez ou cura que ainda não foi permitida.",
      },
      trabalho: {
        upright:
          "No trabalho, A Estrela favorece recuperação, propósito e confiança gradual. O recurso volta quando a pressa baixa.",
        reversed:
          "No trabalho, A Estrela invertida mostra desmotivação, projeto sem norte ou fé abalada depois de uma perda.",
      },
      decisao: {
        upright:
          "Na decisão, A Estrela pede que você escolha o que devolve sentido. Esperança aqui é direção, não ilusão.",
        reversed:
          "Na decisão, A Estrela invertida mostra alguém sem norte, decidindo só para aliviar a ansiedade.",
      },
      energia: {
        upright:
          "Na energia geral, A Estrela traz alívio. Há espaço para respirar e recomeçar com delicadeza.",
        reversed:
          "Na energia geral, A Estrela invertida revela cansaço da alma. Falta um sinal de que ainda vale a pena.",
      },
    },
  },
  {
    n: 18,
    numeral: "XVIII",
    name: "A Lua",
    nameEn: "The Moon",
    archetype: "a névoa e o medo",
    element: "agua",
    polarity: "receptiva",
    energy: "introspeccao",
    keywords: ["névoa", "sonho", "medo", "imaginação"],
    upright:
      "A Lua cobre o caminho de névoa. Há medo, imaginação e coisa não vista. Não é hora de decidir no escuro.",
    reversed:
      "A Lua invertida mostra névoa se dissipando, ou medo que já não se esconde tão bem. A confusão começa a ter nome.",
    themes: {
      amor: {
        upright:
          "No amor, A Lua pede cuidado. Há névoa: medo, fantasia, coisa que você ainda não vê. Não decida este amor no escuro.",
        reversed:
          "No amor, A Lua invertida fala de ilusão começando a cair, ou de ansiedade que já não cabe mais no silêncio.",
      },
      trabalho: {
        upright:
          "No trabalho, A Lua alerta para informação incompleta. Contrato, rumor e medo pedem verificação antes do passo.",
        reversed:
          "No trabalho, A Lua invertida mostra confusão diminuindo, ou um autoengano profissional começando a aparecer.",
      },
      decisao: {
        upright:
          "Na decisão, A Lua pede espera lúcida. Com névoa, qualquer escolha parece destino.",
        reversed:
          "Na decisão, A Lua invertida mostra a névoa abrindo. Ainda há sombra, mas já dá para distinguir o chão.",
      },
      energia: {
        upright:
          "Na energia geral, A Lua intensifica sonho e medo. O inconsciente está alto; anote, não conclua.",
        reversed:
          "Na energia geral, A Lua invertida revela ansiedade saindo do porão. Nomear o medo já é metade da clareza.",
      },
    },
  },
  {
    n: 19,
    numeral: "XIX",
    name: "O Sol",
    nameEn: "The Sun",
    archetype: "a vida à luz do dia",
    element: "fogo",
    polarity: "ativa",
    energy: "acao",
    keywords: ["clareza", "alegria", "vitalidade", "verdade"],
    upright:
      "O Sol traz clareza. O que é bom aparece na luz. Há calor, verdade e encontro sem esconderijo.",
    reversed:
      "O Sol invertido mostra alegria tímida, sucesso pela metade ou dificuldade de receber o que já está iluminado.",
    themes: {
      amor: {
        upright:
          "No amor, O Sol pede encontro à luz. O que é bom aparece sem jogo de sombra.",
        reversed:
          "No amor, O Sol invertido fala de alegria contida, orgulho ferido ou medo de mostrar o quanto se importa.",
      },
      trabalho: {
        upright:
          "No trabalho, O Sol favorece reconhecimento, clareza de meta e vitalidade. O esforço encontra luz.",
        reversed:
          "No trabalho, O Sol invertido mostra sucesso incompleto, cansaço apesar do resultado ou dificuldade de celebrar.",
      },
      decisao: {
        upright:
          "Na decisão, O Sol pede simplicidade. A escolha certa costuma ser a que você consegue dizer em voz alta.",
        reversed:
          "Na decisão, O Sol invertido mostra dúvida mesmo com sinais claros, ou medo de uma escolha feliz demais.",
      },
      energia: {
        upright:
          "Na energia geral, O Sol aquece. Há vitalidade, humor e vontade de aparecer.",
        reversed:
          "Na energia geral, O Sol invertido revela brilho baixo. A alegria existe, mas ainda pede permissão.",
      },
    },
  },
  {
    n: 20,
    numeral: "XX",
    name: "O Julgamento",
    nameEn: "Judgement",
    archetype: "o chamado para responder",
    element: "fogo",
    polarity: "limiar",
    energy: "transformacao",
    keywords: ["chamado", "perdão", "despertar", "resposta"],
    upright:
      "O Julgamento chama. Alguém precisa responder de verdade. Se houver perdão, que seja consciente.",
    reversed:
      "O Julgamento invertido mostra chamado ignorado, culpa paralisante ou recusa de acordar para a própria vida.",
    themes: {
      amor: {
        upright:
          "No amor, O Julgamento diz que alguém está sendo chamado a responder. Perdão, se vier, precisa ser consciente.",
        reversed:
          "No amor, O Julgamento invertido fala de conversa adiada, culpa que não se resolve ou recusa de ouvir o chamado do vínculo.",
      },
      trabalho: {
        upright:
          "No trabalho, O Julgamento anuncia avaliação, vocação ou acerto de contas. É hora de responder pelo próprio ofício.",
        reversed:
          "No trabalho, O Julgamento invertido mostra medo de julgamento, oportunidade ignorada ou autocrítica que impede o passo.",
      },
      decisao: {
        upright:
          "Na decisão, O Julgamento pede um sim ou um não à altura da vida que você quer. Não há mais como fingir que não ouviu.",
        reversed:
          "Na decisão, O Julgamento invertido mostra alguém adiando o chamado, esperando que a vida decida sozinha.",
      },
      energia: {
        upright:
          "Na energia geral, O Julgamento traz despertar. Há um chamado interno pedindo resposta, não desculpa.",
        reversed:
          "Na energia geral, O Julgamento invertido revela peso de culpa ou recusa de olhar o que já mudou por dentro.",
      },
    },
  },
  {
    n: 21,
    numeral: "XXI",
    name: "O Mundo",
    nameEn: "The World",
    archetype: "o ciclo que se fecha inteiro",
    element: "terra",
    polarity: "limiar",
    energy: "transformacao",
    keywords: ["conclusão", "inteireza", "pertença", "realização"],
    upright:
      "O Mundo fecha o ciclo com limpeza. Há inteireza: nenhuma peça essencial ficou de fora.",
    reversed:
      "O Mundo invertido mostra ciclo quase fechado, sensação de falta ou conclusão adiada no último passo.",
    themes: {
      amor: {
        upright:
          "No amor, O Mundo fala de um ciclo que se fecha com sentido. O vínculo encontra o próprio lugar, sem peça faltando.",
        reversed:
          "No amor, O Mundo invertido mostra quase-encontro, medo de concluir ou relação que ainda não se sente inteira.",
      },
      trabalho: {
        upright:
          "No trabalho, O Mundo favorece conclusão, reconhecimento e ciclo bem fechado. Há colheita.",
        reversed:
          "No trabalho, O Mundo invertido mostra projeto quase pronto, falta de fechamento ou sucesso que ainda não foi integrado.",
      },
      decisao: {
        upright:
          "Na decisão, O Mundo diz que o caminho pode se completar. Escolher agora é honrar o ciclo inteiro.",
        reversed:
          "Na decisão, O Mundo invertido mostra alguém no último passo, ainda negociando com o medo de chegar.",
      },
      energia: {
        upright:
          "Na energia geral, O Mundo traz sensação de inteireza. Há chão, ciclo e pertencimento.",
        reversed:
          "Na energia geral, O Mundo invertido revela uma peça faltando. Quase tudo está no lugar, e o quase ainda incomoda.",
      },
    },
  },
];

export function getCard(n: number): Arcana {
  const card = DECK[n];
  if (!card || card.n !== n) {
    throw new Error(`Carta desconhecida: ${n}`);
  }
  return card;
}
