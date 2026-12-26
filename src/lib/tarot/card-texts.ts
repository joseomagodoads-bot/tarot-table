import type { ThemeGroup } from "./types";

type CardCopy = Record<ThemeGroup, { normal: string; invertida: string }>;

export const CARD_TEXTS: Record<number, CardCopy> = {
  0: {
    amor: {
      normal:
        "O Louco pede um começo honesto, sem roteiro ensaiado. Nesta história, o salto só vale se os dois pisarem no mesmo chão.",
      invertida:
        "O Louco invertido mostra impulso sem chão: alguém quer pular etapas ou fugir da conversa que definiria o vínculo.",
    },
    trabalho: {
      normal:
        "O Louco abre uma porta nova no trabalho. Há espaço para recomeçar, desde que o salto tenha um mínimo de plano.",
      invertida:
        "O Louco invertido avisa contra largar tudo no susto. O impulso existe, mas ainda falta chão para o próximo passo.",
    },
    decisao_eu: {
      normal:
        "O Louco aponta um começo possível. A escolha pede coragem simples, sem transformar medo em desculpa eterna.",
      invertida:
        "O Louco invertido mostra salto mal calculado ou paralisia disfarçada de prudência. Falta um passo pequeno e real.",
    },
  },
  1: {
    amor: {
      normal:
        "O Mago diz que você já tem as palavras. O que falta é usar o que sabe, em vez de esperar um sinal perfeito.",
      invertida:
        "O Mago invertido mostra talento travado ou jogo de cena. Alguém fala bonito e entrega pouco.",
    },
    trabalho: {
      normal:
        "O Mago lembra que a ferramenta já está na sua mão. Resultado agora depende de execução, não de mais teoria.",
      invertida:
        "O Mago invertido mostra habilidade parada ou promessa sem entrega. O plano existe e não sai do papel.",
    },
    decisao_eu: {
      normal:
        "O Mago pede iniciativa. Você já enxerga o movimento; falta transformar intenção em gesto concreto.",
      invertida:
        "O Mago invertido mostra poder pessoal bloqueado. Você se diminui ou espera permissão para agir.",
    },
  },
  2: {
    amor: {
      normal:
        "A Sacerdotisa aponta o que não foi dito. O silêncio entre vocês já carrega a resposta que a boca evita.",
      invertida:
        "A Sacerdotisa invertida mostra intuição ignorada ou segredo guardado. Você sente mais do que admite.",
    },
    trabalho: {
      normal:
        "A Sacerdotisa pede escuta fina. Há informação quieta no ambiente que vale mais do que o discurso oficial.",
      invertida:
        "A Sacerdotisa invertida mostra dado escondido ou feeling deixado de lado. Não assine nada no escuro.",
    },
    decisao_eu: {
      normal:
        "A Sacerdotisa pede pausa lúcida. A resposta já está no corpo; falta parar o barulho para ouvi-la.",
      invertida:
        "A Sacerdotisa invertida mostra você desconfiando da própria percepção. O recado interno está sendo abafado.",
    },
  },
  3: {
    amor: {
      normal:
        "A Imperatriz pede cuidado palpável: presença, tempo e calor. Promessa sozinha não alimenta este vínculo.",
      invertida:
        "A Imperatriz invertida mostra entrega demais ou afeto travado. Alguém cuida e não recebe o mesmo de volta.",
    },
    trabalho: {
      normal:
        "A Imperatriz fala de fertilidade prática: o que você nutre com constância pode crescer de verdade.",
      invertida:
        "A Imperatriz invertida mostra projeto mal nutrido ou esforço espalhado. Falta cuidar do que realmente rende.",
    },
    decisao_eu: {
      normal:
        "A Imperatriz pede que você se trate com o mesmo cuidado que oferece aos outros. Sem isso, a escolha sai torta.",
      invertida:
        "A Imperatriz invertida mostra esgotamento de quem dá demais. A decisão precisa incluir o seu próprio colo.",
    },
  },
  4: {
    amor: {
      normal:
        "O Imperador pede acordo claro, não controle. Amor aqui precisa de combinado, limite e postura.",
      invertida:
        "O Imperador invertido mostra rigidez ou falta de limite. Alguém aperta demais ou some da responsabilidade.",
    },
    trabalho: {
      normal:
        "O Imperador pede estrutura: regra, prazo e dono da tarefa. Sem isso, o esforço se perde no caminho.",
      invertida:
        "O Imperador invertido mostra chefia dura demais ou ausência de comando. O caixa sofre com os dois extremos.",
    },
    decisao_eu: {
      normal:
        "O Imperador pede que você assuma o comando da escolha. Ninguém vai bater o martelo no seu lugar.",
      invertida:
        "O Imperador invertido mostra controle excessivo ou medo de se posicionar. A decisão trava na autoridade interna.",
    },
  },
  5: {
    amor: {
      normal:
        "O Hierofante fala de compromisso e do peso do que é 'certo' aos olhos dos outros. Vale separar regra de desejo.",
      invertida:
        "O Hierofante invertido mostra regra velha ou pressão externa mandando na relação. O combinado já não serve.",
    },
    trabalho: {
      normal:
        "O Hierofante aponta método, mentoria e o jogo institucional. Há um caminho formal que ainda pode abrir porta.",
      invertida:
        "O Hierofante invertido mostra apego a um modelo antigo. Insistir na regra velha está custando movimento.",
    },
    decisao_eu: {
      normal:
        "O Hierofante pede que você olhe quais valores são seus e quais foram emprestados. A escolha muda com isso.",
      invertida:
        "O Hierofante invertido mostra você obedecendo expectativa alheia. A decisão verdadeira está sendo adiada por medo de julgamento.",
    },
  },
  6: {
    amor: {
      normal:
        "Os Enamorados dizem que isto é escolha, não destino cego. Os dois caminhos ainda estão abertos e pedem honestidade.",
      invertida:
        "Os Enamorados invertidos mostram indecisão ou desalinhamento. Querer e escolher não estão no mesmo lugar.",
    },
    trabalho: {
      normal:
        "Os Enamorados pedem uma escolha de rota. Continuar em cima do muro está custando tempo e dinheiro.",
      invertida:
        "Os Enamorados invertidos mostram proposta desalinhada com o que você realmente quer construir.",
    },
    decisao_eu: {
      normal:
        "Os Enamorados colocam o desejo na mesa. A decisão certa é a que você consegue sustentar depois, não a mais bonita.",
      invertida:
        "Os Enamorados invertidos mostram você dividido entre duas lealdades. Sem critério, a escolha vira fuga.",
    },
  },
  7: {
    amor: {
      normal:
        "O Carro pede movimento. Quem quer clareza neste vínculo precisa ir até a conversa, não esperar o outro adivinhar.",
      invertida:
        "O Carro invertido mostra direção sem freio ou estagnação. Há pressa demais ou nenhuma saída do lugar.",
    },
    trabalho: {
      normal:
        "O Carro aponta avanço com foco. Há tração real se você escolher uma direção e parar de puxar para todos os lados.",
      invertida:
        "O Carro invertido mostra esforço sem rumo ou atraso na execução. A máquina liga e não sai da garagem.",
    },
    decisao_eu: {
      normal:
        "O Carro pede que você pegue o volante. A encruzilhada se resolve com movimento dirigido, não com mais ruminação.",
      invertida:
        "O Carro invertido mostra vontade de avançar travada por medo ou pressa desordenada. Falta alinhar as rédeas.",
    },
  },
  8: {
    amor: {
      normal:
        "A Força pede pulso calmo. Ciúme e medo não se resolvem no grito; cedem quando alguém segura firme sem humilhar.",
      invertida:
        "A Força invertida mostra desgaste e dúvida de si. Você está gastando coragem para aguentar o que já pesa demais.",
    },
    trabalho: {
      normal:
        "A Força lembra que constância vence o rompante. O resultado vem de pressão firme, não de explosão.",
      invertida:
        "A Força invertida mostra cansaço e autocrítica. Você duvida da própria capacidade bem na hora de negociar.",
    },
    decisao_eu: {
      normal:
        "A Força pede domínio interno. A escolha se sustenta quando você segura o impulso sem se abandonar.",
      invertida:
        "A Força invertida mostra você brigando consigo. A trava não é falta de força; é força gasta no lugar errado.",
    },
  },
  9: {
    amor: {
      normal:
        "O Eremita pede espaço para entender. Solidão aqui serve para clarear, não para desaparecer da conversa.",
      invertida:
        "O Eremita invertido mostra isolamento defensivo. Alguém se fecha para não ter que dizer a verdade.",
    },
    trabalho: {
      normal:
        "O Eremita pede revisão quieta. Antes de acelerar, vale olhar o mapa com honestidade e cortar o ruído.",
      invertida:
        "O Eremita invertido mostra reclusão que virou fuga. Você se esconde do problema em vez de estudá-lo.",
    },
    decisao_eu: {
      normal:
        "O Eremita pede um tempo seu, sem plateia. A resposta aparece quando você para de pedir opinião demais.",
      invertida:
        "O Eremita invertido mostra isolamento que já não cura. Ficar sozinho virou jeito de não decidir.",
    },
  },
  10: {
    amor: {
      normal:
        "A Roda da Fortuna mostra o ciclo girando. O que estava parado entre vocês voltou a se mexer, para o bem ou para o corte.",
      invertida:
        "A Roda invertida mostra repetição teimosa. A mesma cena volta porque ninguém muda a própria resposta.",
    },
    trabalho: {
      normal:
        "A Roda marca virada de fase. Há movimento no tabuleiro; o ponto é não perder a janela por apego ao formato antigo.",
      invertida:
        "A Roda invertida mostra ciclo travado. Você gira no mesmo lugar e chama isso de esforço.",
    },
    decisao_eu: {
      normal:
        "A Roda lembra que o tempo anda. Adiar também é uma escolha, e ela tem custo.",
      invertida:
        "A Roda invertida mostra resistência à mudança. Você espera o ciclo mudar sozinho enquanto repete o mesmo gesto.",
    },
  },
  11: {
    amor: {
      normal:
        "A Justiça pede conversa reta. Sem meia verdade, o vínculo mostra se há equilíbrio ou só conta mal fechada.",
      invertida:
        "A Justiça invertida mostra desequilíbrio e verdade adiada. Alguém deve uma explicação e está empurrando.",
    },
    trabalho: {
      normal:
        "A Justiça pede conta clara: o que entra, o que sai, o que foi combinado. Sem número, a decisão vira achismo.",
      invertida:
        "A Justiça invertida mostra acordo torto ou cobrança injusta. Há algo fora de medida no combinado.",
    },
    decisao_eu: {
      normal:
        "A Justiça pede critério. Pese fato, custo e consequência, sem deixar o medo escrever o veredito.",
      invertida:
        "A Justiça invertida mostra você se julgando demais ou evitando o acerto de contas. A verdade está sendo adiada.",
    },
  },
  12: {
    amor: {
      normal:
        "O Enforcado pede outro ângulo. A história parece a mesma, mas muda quando você para de se sacrificar para mantê-la.",
      invertida:
        "O Enforcado invertido mostra espera inútil. Você está pendurado numa pausa que já não ensina nada.",
    },
    trabalho: {
      normal:
        "O Enforcado pede pausa estratégica. Às vezes o avanço vem de olhar o problema de cabeça para baixo.",
      invertida:
        "O Enforcado invertido mostra sacrifício sem retorno. Você está pagando um preço alto para manter o que não anda.",
    },
    decisao_eu: {
      normal:
        "O Enforcado pede suspensão lúcida, não fuga. Olhe a escolha de outro lado antes de se jogar.",
      invertida:
        "O Enforcado invertido mostra você travado numa espera que virou hábito. A pausa já passou do ponto.",
    },
  },
  13: {
    amor: {
      normal:
        "A Morte fecha um formato. Não é castigo: é o fim de um jeito antigo de se relacionar que já não cabe.",
      invertida:
        "A Morte invertida mostra apego ao que já acabou. Você segura a casca enquanto o miolo já foi embora.",
    },
    trabalho: {
      normal:
        "A Morte pede encerrar o que não rende. Cortar o morto libera caixa, tempo e atenção.",
      invertida:
        "A Morte invertida mostra você adiando um fim necessário. O ciclo velho continua cobrando juros.",
    },
    decisao_eu: {
      normal:
        "A Morte pede um corte limpo. A escolha nova só entra quando a porta velha fecha de verdade.",
      invertida:
        "A Morte invertida mostra resistência em encerrar. Você sabe que acabou e ainda negocia com o fantasma.",
    },
  },
  14: {
    amor: {
      normal:
        "A Temperança pede mistura lenta de dois ritmos. Funciona se ninguém forçar o passo do outro.",
      invertida:
        "A Temperança invertida mostra desequilíbrio e impaciência. Um acelera, o outro trava, e o meio some.",
    },
    trabalho: {
      normal:
        "A Temperança pede dosagem: nem largar tudo, nem se matar de trabalhar sem método.",
      invertida:
        "A Temperança invertida mostra excesso ou falta de ritmo. O caixa oscila porque a mão não mede.",
    },
    decisao_eu: {
      normal:
        "A Temperança pede meio-termo ativo. A escolha boa mistura desejo e limite, sem se anular.",
      invertida:
        "A Temperança invertida mostra você oscilando entre tudo ou nada. Falta uma medida possível para hoje.",
    },
  },
  15: {
    amor: {
      normal:
        "O Diabo mostra atração e corrente. Vale separar o que é desejo do que é hábito que prende.",
      invertida:
        "O Diabo invertido mostra apego já visível. O padrão tóxico está pronto para o corte, se você quiser ver.",
    },
    trabalho: {
      normal:
        "O Diabo aponta vício de rota: gasto, medo ou acordo que prende o caixa. Nomear isso já é metade do corte.",
      invertida:
        "O Diabo invertido mostra a corrente afrouxando. Dá para sair do padrão, desde que você pare de alimentá-lo.",
    },
    decisao_eu: {
      normal:
        "O Diabo mostra o que te segura por dentro. A escolha livre começa quando você admite o apego.",
      invertida:
        "O Diabo invertido mostra o padrão perdendo força. Ainda puxa, mas já não manda se você não obedecer.",
    },
  },
  16: {
    amor: {
      normal:
        "A Torre derruba o que era fachada. Dói e limpa. O que era falso não se sustenta depois dessa queda.",
      invertida:
        "A Torre invertida mostra ruptura adiada. A verdade já está rachando e você tenta segurar o prédio com as mãos.",
    },
    trabalho: {
      normal:
        "A Torre marca quebra de estrutura. O modelo atual não aguenta; o conserto começa pelo que caiu.",
      invertida:
        "A Torre invertida mostra crise empurrada com a barriga. Adiar o impacto só aumenta a conta.",
    },
    decisao_eu: {
      normal:
        "A Torre pede que você encare o que já não se sustenta. A escolha fica mais simples depois da queda.",
      invertida:
        "A Torre invertida mostra você adiando o inevitável. A rachadura já está visível.",
    },
  },
  17: {
    amor: {
      normal:
        "A Estrela traz esperança quieta. Depois do susto, ainda há espaço para curar sem se iludir.",
      invertida:
        "A Estrela invertida mostra desânimo e fé enfraquecida. Você parou de acreditar que merece um vínculo limpo.",
    },
    trabalho: {
      normal:
        "A Estrela aponta recuperação possível. Há um norte, mesmo que o resultado ainda não tenha chegado.",
      invertida:
        "A Estrela invertida mostra cansaço de esperar. A visão existe, mas a confiança no próprio rumo baixou.",
    },
    decisao_eu: {
      normal:
        "A Estrela devolve um fio de clareza. Dá para reorganizar a cabeça sem se cobrar milagre.",
      invertida:
        "A Estrela invertida mostra você apagando a própria luz. A trava também mora no desânimo.",
    },
  },
  18: {
    amor: {
      normal:
        "A Lua mostra névoa: medo, imaginação e coisa mal vista. Não decida este vínculo no escuro.",
      invertida:
        "A Lua invertida mostra a neblina começando a abrir. A ilusão perde força quando você nomeia o que viu.",
    },
    trabalho: {
      normal:
        "A Lua avisa contra decidir no achismo. Há dado incompleto, rumor ou medo distorcendo o caixa.",
      invertida:
        "A Lua invertida mostra a confusão cedendo. Ainda falta um número ou uma conversa para fechar o quadro.",
    },
    decisao_eu: {
      normal:
        "A Lua pede cuidado com a própria cabeça. Ansiedade pinta cenário que o fato ainda não confirmou.",
      invertida:
        "A Lua invertida mostra a névoa baixando. Dá para separar intuição de medo, se você for devagar.",
    },
  },
  19: {
    amor: {
      normal:
        "O Sol pede o que é bom à luz do dia. Vínculo saudável aparece sem esconderijo e sem jogo de sombra.",
      invertida:
        "O Sol invertido mostra clareza atrasada. A verdade existe, mas alguém segura o brilho por medo de ver.",
    },
    trabalho: {
      normal:
        "O Sol mostra o que funciona quando fica visível. Resultado pede exposição honesta do que você entrega.",
      invertida:
        "O Sol invertido mostra reconhecimento atrasado ou brilho contido. Você entrega e não aparece.",
    },
    decisao_eu: {
      normal:
        "O Sol simplifica. Quando a escolha fica clara, o corpo alivia e o próximo passo aparece.",
      invertida:
        "O Sol invertido mostra você adiando a própria clareza. A resposta já está perto e ainda é evitada.",
    },
  },
  20: {
    amor: {
      normal:
        "O Julgamento chama alguém a responder. Se houver perdão, ele precisa ser consciente, não automático.",
      invertida:
        "O Julgamento invertido mostra chamado ignorado ou culpa antiga. A conversa decisiva está sendo evitada.",
    },
    trabalho: {
      normal:
        "O Julgamento pede revisão honesta do que foi plantado. O resultado atual tem causa, não só azar.",
      invertida:
        "O Julgamento invertido mostra você fugindo do balanço. Sem olhar o histórico, o erro se repete.",
    },
    decisao_eu: {
      normal:
        "O Julgamento pede um acerto consigo. A escolha madura começa quando você para de se absolver no automático.",
      invertida:
        "O Julgamento invertido mostra culpa velha mandando na decisão. Você se pune em vez de escolher.",
    },
  },
  21: {
    amor: {
      normal:
        "O Mundo fecha o ciclo com peça no lugar. Esta história encontra um ponto de chegada, sem faltar conversa.",
      invertida:
        "O Mundo invertido mostra ciclo quase fechado faltando um ajuste. Falta um gesto para encerrar ou consolidar.",
    },
    trabalho: {
      normal:
        "O Mundo marca conclusão e colheita. O que foi bem feito pode fechar e abrir a próxima etapa.",
      invertida:
        "O Mundo invertido mostra trabalho quase pronto emperrado no detalhe final. Falta um ajuste, não um recomeço do zero.",
    },
    decisao_eu: {
      normal:
        "O Mundo pede integração. A escolha certa é a que fecha um ciclo e devolve você inteiro para o próximo.",
      invertida:
        "O Mundo invertido mostra você a um passo de fechar e ainda adiando o ponto final.",
    },
  },
};

export const INVERSION_NUANCE: Record<string, string> = {
  bloqueada:
    "Nesta tiragem ela vem bloqueada: a força da carta está travada e pede que você destrave o que ficou preso.",
  internalizada:
    "Nesta tiragem ela vem internalizada: o movimento acontece por dentro, antes de aparecer para os outros.",
  excesso:
    "Nesta tiragem ela vem em excesso ou falta: o eixo da carta está desregulado e pede ajuste de dose.",
  atraso:
    "Nesta tiragem ela vem atrasada: o que a carta anuncia ainda não chegou no tempo que você queria.",
  resistencia:
    "Nesta tiragem ela vem como resistência: há teimosia em manter o formato antigo.",
};
