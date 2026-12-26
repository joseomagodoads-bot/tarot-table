import type { ThemeGroup } from "./types";

type Pair = [normal: string, invertida: string];
type CardCopy = Record<ThemeGroup, { normal: string; invertida: string }> & {
  detail: string;
};

// A primeira carta chama a atenção para um detalhe da ilustração do baralho.
function arcano(
  detail: string,
  amor: Pair,
  trabalho: Pair,
  decisao: Pair,
): CardCopy {
  const textos = ([normal, invertida]: Pair) => ({ normal, invertida });
  return {
    detail,
    amor: textos(amor),
    trabalho: textos(trabalho),
    decisao_eu: textos(decisao),
  };
}

export const CARD_TEXTS: Record<number, CardCopy> = {
  0: arcano(
    "Olha o pé dele na beira do precipício. Você daria esse passo hoje?",
    [
      "O Louco me lembra a coragem de dizer que gosta de alguém.",
      "O Louco invertido me faz pensar na pressa de pular a primeira conversa.",
    ],
    [
      "O Louco abre espaço pra testar uma ideia que você ainda guarda só pra si.",
      "O Louco invertido pede que você calcule o custo de começar de novo.",
    ],
    [
      "O Louco te convida a experimentar algo que você nunca fez.",
      "O Louco invertido pergunta se a pressa de sair pesou mais que a vontade de ir.",
    ],
  ),
  1: arcano(
    "Repara nos objetos sobre a mesa. O que você já tem à mão?",
    [
      "O Mago te convida a dizer em voz alta o que você ensaiou tantas vezes.",
      "O Mago invertido pede atenção à distância entre a promessa e o gesto.",
    ],
    [
      "O Mago me faz pensar numa habilidade sua que já poderia virar trabalho.",
      "O Mago invertido aponta uma ideia que ficou tempo demais no papel.",
    ],
    [
      "O Mago te lembra que a primeira iniciativa pode ser sua.",
      "O Mago invertido me faz perguntar de quem você espera permissão.",
    ],
  ),
  2: arcano(
    "Repara nas duas colunas. Entre elas, um instante de silêncio pra se ouvir.",
    [
      "A Sacerdotisa me chama a atenção pro que vocês ainda evitam dizer.",
      "A Sacerdotisa invertida sugere que você deixou uma inquietação de lado.",
    ],
    [
      "A Sacerdotisa sugere ouvir primeiro quem conhece o trabalho por dentro.",
      "A Sacerdotisa invertida pede uma segunda leitura do que ficou mal explicado.",
    ],
    [
      "A Sacerdotisa pede um minuto longe das opiniões de todo mundo.",
      "A Sacerdotisa invertida pergunta por que você duvida tanto do que sentiu.",
    ],
  ),
  3: arcano(
    "Olha o trigo ao redor dela. O que tem crescido com o seu cuidado?",
    [
      "A Imperatriz fala de afeto que se percebe no tempo que um dedica ao outro.",
      "A Imperatriz invertida me faz olhar pra quem cuida de você também.",
    ],
    [
      "A Imperatriz pede atenção ao projeto que já deu os primeiros frutos.",
      "A Imperatriz invertida aponta o custo de cuidar de muitos projetos de uma vez.",
    ],
    [
      "A Imperatriz quer saber onde o seu bem-estar entra nessa escolha.",
      "A Imperatriz invertida sugere que sobrou pouco tempo pra você.",
    ],
  ),
  4: arcano(
    "Repara na mão que segura o cetro. Quem decide até onde ir?",
    [
      "O Imperador fala de um acordo que os dois consigam cumprir.",
      "O Imperador invertido pergunta se os dois têm a mesma liberdade de dizer não.",
    ],
    [
      "O Imperador pede que fique claro quem faz o quê e até quando.",
      "O Imperador invertido aponta uma responsabilidade que vive mudando de mãos.",
    ],
    [
      "O Imperador te chama a definir o limite que você quer respeitar.",
      "O Imperador invertido pergunta se você precisa controlar cada detalhe.",
    ],
  ),
  5: arcano(
    "Vê as chaves cruzadas? Que regra você aprendeu e nunca questionou?",
    [
      "O Hierofante pergunta o que compromisso significa pra cada um de vocês.",
      "O Hierofante invertido chama a atenção pras regras que vieram de fora da relação.",
    ],
    [
      "O Hierofante sugere ouvir quem já passou por uma fase parecida.",
      "O Hierofante invertido aponta um costume antigo que talvez já tenha perdido a função.",
    ],
    [
      "O Hierofante pede que você escolha um valor seu pra guiar essa decisão.",
      "O Hierofante invertido pergunta quanto pesa a opinião de quem te criou.",
    ],
  ),
  6: arcano(
    "Olha as mãos que se encontram. O que você escolheria por vontade própria?",
    [
      "Os Enamorados falam da escolha de estar junto que cada um precisa fazer.",
      "Os Enamorados invertidos sugerem uma diferença entre o que vocês querem agora.",
    ],
    [
      "Os Enamorados me fazem perguntar qual caminho combina com o trabalho que você quer fazer.",
      "Os Enamorados invertidos perguntam do que você teria de abrir mão nessa proposta.",
    ],
    [
      "Os Enamorados te convidam a imaginar a rotina que vem depois da escolha.",
      "Os Enamorados invertidos mostram como dói tentar atender a dois desejos opostos.",
    ],
  ),
  7: arcano(
    "Um cavalo claro, outro escuro. Pra onde você puxaria as rédeas?",
    [
      "O Carro sugere puxar conversa se houver abertura dos dois lados.",
      "O Carro invertido me faz perguntar se vocês estão seguindo no mesmo ritmo.",
    ],
    [
      "O Carro pede um objetivo só pra concentrar o esforço desta semana.",
      "O Carro invertido indica que suas tarefas podem estar puxando pra lados diferentes.",
    ],
    [
      "O Carro te convida a escolher uma direção e dar o primeiro passo.",
      "O Carro invertido pede uma pausa pra você conferir a direção que tomou.",
    ],
  ),
  8: arcano(
    "Vê como ela toca o leão? Dá pra ter firmeza com essa delicadeza.",
    [
      "A Força fala da coragem de dizer o que dói sem ferir de volta.",
      "A Força invertida pergunta até quando você consegue segurar tudo por dentro.",
    ],
    [
      "A Força fala de manter um ritmo que caiba até nos dias difíceis.",
      "A Força invertida sugere que o cansaço está pesando na avaliação do seu trabalho.",
    ],
    [
      "A Força te dá tempo pra sentir a vontade antes de agir.",
      "A Força invertida pede atenção ao jeito que você fala consigo quando erra.",
    ],
  ),
  9: arcano(
    "A lanterna clareia só um pedaço da trilha. O que já dá pra ver?",
    [
      "O Eremita sugere um tempo a sós pra entender o que você sente quando a pessoa se afasta.",
      "O Eremita invertido pergunta quando o silêncio começou a substituir a conversa.",
    ],
    [
      "O Eremita pede um momento sem interrupções pra rever onde o esforço se perde.",
      "O Eremita invertido me faz pensar no que você vem tentando resolver sem ajuda.",
    ],
    [
      "O Eremita convida você a ouvir a própria resposta antes de pedir outra opinião.",
      "O Eremita invertido pergunta se ficar a sós ainda ajuda a decidir.",
    ],
  ),
  10: arcano(
    "Segue o círculo com o olhar. Em que ponto você já esteve antes?",
    [
      "A Roda da Fortuna aponta uma mudança no jeito como vocês se procuram.",
      "A Roda da Fortuna invertida me lembra aquela conversa que sempre termina igual.",
    ],
    [
      "A Roda da Fortuna pede atenção ao que mudou no seu trabalho nos últimos meses.",
      "A Roda da Fortuna invertida sugere investigar por que o mesmo problema reaparece.",
    ],
    [
      "A Roda da Fortuna lembra que suas opções também mudam com o tempo.",
      "A Roda da Fortuna invertida chama atenção pra resposta que você repete por hábito.",
    ],
  ),
  11: arcano(
    "Olha os pratos da balança. O que colocaria de cada lado?",
    [
      "A Justiça pede que você compare o que cada um combinou com o que de fato fez.",
      "A Justiça invertida me faz perguntar quem acaba cedendo toda vez.",
    ],
    [
      "A Justiça pede uma comparação entre o combinado e o que você recebeu.",
      "A Justiça invertida sugere conferir com calma uma cobrança que te pareceu estranha.",
    ],
    [
      "A Justiça convida você a pesar as duas opções pelo mesmo critério.",
      "A Justiça invertida pergunta se você cobraria tanto de outra pessoa.",
    ],
  ),
  12: arcano(
    "Vê como ele se prende à árvore? De outro ângulo, o que você enxergaria?",
    [
      "O Enforcado pergunta do que você abriu mão pra manter essa história.",
      "O Enforcado invertido me faz pensar em quanto tempo você já passou esperando.",
    ],
    [
      "O Enforcado sugere olhar a tarefa pelos olhos de quem recebe seu trabalho.",
      "O Enforcado invertido pede que você repare nas horas extras que viraram rotina.",
    ],
    [
      "O Enforcado te convida a olhar a situação como se fosse de outra pessoa.",
      "O Enforcado invertido pergunta o que ainda falta saber pra sair da espera.",
    ],
  ),
  13: arcano(
    "Olha a luz no horizonte, atrás do cavalo. O que vem depois dessa fase?",
    [
      "A Morte fala do fim de uma fase. O jeito de vocês se relacionarem pode mudar.",
      "A Morte invertida pergunta o que você ainda tenta recuperar do começo dessa história.",
    ],
    [
      "A Morte sugere encerrar uma tarefa que já cumpriu sua função.",
      "A Morte invertida pergunta quanto tempo vai pra manter um projeto só pelo que já custou.",
    ],
    [
      "A Morte aqui é mudança. Alguma parte da rotina antiga talvez precise acabar.",
      "A Morte invertida fala da dificuldade de se despedir de algo que foi importante.",
    ],
  ),
  14: arcano(
    "Acompanha a água entre as taças. Onde cabe um pequeno ajuste?",
    [
      "A Temperança pergunta que ritmo deixaria vocês dois à vontade.",
      "A Temperança invertida sugere um desencontro entre o tempo de um e a urgência do outro.",
    ],
    [
      "A Temperança sugere uma mudança pequena que você consiga manter por uma semana.",
      "A Temperança invertida pede atenção à alternância entre sobrecarga e pausa forçada.",
    ],
    [
      "A Temperança me faz pensar numa terceira saída entre os dois extremos.",
      "A Temperança invertida pergunta o que acontece quando você tenta mudar tudo de uma vez.",
    ],
  ),
  15: arcano(
    "Repara na corrente entre as figuras. Que hábito te prende aqui?",
    [
      "O Diabo pergunta o que sobra entre vocês quando a intensidade passa.",
      "O Diabo invertido sugere que você já percebeu um apego que gostaria de soltar.",
    ],
    [
      "O Diabo chama atenção pra um compromisso que pode estar limitando suas escolhas.",
      "O Diabo invertido sugere rever uma obrigação que você vinha aceitando por hábito.",
    ],
    [
      "O Diabo te convida a reconhecer o que você tem medo de perder.",
      "O Diabo invertido mostra uma chance de responder de outro jeito a um velho impulso.",
    ],
  ),
  16: arcano(
    "Olha onde o raio bateu. O que ficou de pé depois do susto?",
    [
      "A Torre aponta o momento em que uma certeza sobre vocês começou a balançar.",
      "A Torre invertida pergunta qual assunto vocês evitam por medo do que pode mudar.",
    ],
    [
      "A Torre pede que você identifique o que deixou de funcionar no trabalho.",
      "A Torre invertida chama atenção pro problema que vem ficando pra depois.",
    ],
    [
      "A Torre pergunta o que muda na sua escolha se uma certeza cair por terra.",
      "A Torre invertida fala do esforço de manter tudo como era antes.",
    ],
  ),
  17: arcano(
    "Olha a água voltando ao rio. O que te ajuda a recuperar o fôlego?",
    [
      "A Estrela fala de confiança voltando aos poucos, nos pequenos gestos.",
      "A Estrela invertida pergunta como as decepções mudaram o que você espera do amor.",
    ],
    [
      "A Estrela sugere procurar um sinal pequeno de melhora que já dê pra medir.",
      "A Estrela invertida me faz perguntar quando você perdeu o entusiasmo por esse trabalho.",
    ],
    [
      "A Estrela te convida a lembrar um desejo que ainda faz sentido pra você.",
      "A Estrela invertida fala de como é difícil imaginar dias melhores quando bate o desânimo.",
    ],
  ),
  18: arcano(
    "Vê o reflexo na água? O que você viu de fato e o que imaginou depois?",
    [
      "A Lua pede cuidado ao tentar adivinhar o que a outra pessoa sente.",
      "A Lua invertida sugere que você começa a distinguir uma suspeita de um fato.",
    ],
    [
      "A Lua me faz perguntar que informação ainda falta nessa conta.",
      "A Lua invertida sugere voltar aos números agora que a primeira impressão passou.",
    ],
    [
      "A Lua fala do medo que cresce quando a gente tenta prever tudo.",
      "A Lua invertida sugere que já dá pra separar parte do receio daquilo que aconteceu.",
    ],
  ),
  19: arcano(
    "Olha os girassóis. O que você gostaria de ver à luz do dia?",
    [
      "O Sol fala da leveza de poder ser você na presença de alguém.",
      "O Sol invertido pergunta que parte boa dessa história ficou difícil de enxergar.",
    ],
    [
      "O Sol te convida a mostrar um resultado que costuma passar despercebido.",
      "O Sol invertido pergunta quem sabe o quanto você contribuiu pra esse resultado.",
    ],
    [
      "O Sol pede que você diga em voz alta qual opção te dá mais alegria.",
      "O Sol invertido pergunta o que torna tão difícil admitir o que você quer.",
    ],
  ),
  20: arcano(
    "Imagina o som da trombeta. O que você já ouviu e precisa levar a sério?",
    [
      "O Julgamento pede que cada um reconheça sua parte no que aconteceu.",
      "O Julgamento invertido pergunta se a culpa está decidindo por você.",
    ],
    [
      "O Julgamento te convida a rever uma decisão e o resultado que ela trouxe.",
      "O Julgamento invertido aponta uma lição antiga que talvez valha revisitar.",
    ],
    [
      "O Julgamento pede que você use o que aprendeu na última vez que escolheu.",
      "O Julgamento invertido questiona se um erro antigo ainda limita suas escolhas.",
    ],
  ),
  21: arcano(
    "Segue a coroa de folhas. O que falta pra esse círculo se fechar?",
    [
      "O Mundo sugere reconhecer o que vocês construíram até aqui e o que ainda querem viver.",
      "O Mundo invertido aponta uma conversa que ficou pela metade.",
    ],
    [
      "O Mundo pede que você dê um projeto por concluído e reconheça o resultado.",
      "O Mundo invertido sugere olhar o detalhe que vem atrasando a entrega.",
    ],
    [
      "O Mundo pergunta o que você quer levar dessa experiência pra próxima fase.",
      "O Mundo invertido me faz pensar na última pendência antes de virar a página.",
    ],
  ),
};

export const INVERSION_NUANCE: Record<string, string> = {
  bloqueada: "Que obstáculo você consegue nomear agora?",
  internalizada: "O que mudou por dentro antes de aparecer por fora?",
  excesso: "Onde você percebe que passou da medida?",
  atraso: "O que pode fazer enquanto espera?",
  resistencia: "De que hábito seria difícil se despedir?",
};
