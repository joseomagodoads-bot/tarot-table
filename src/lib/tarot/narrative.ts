import { CARD_TEXTS } from "./card-texts";
import { buildSynergyBridge } from "./synergies";
import type {
  DrawnCard,
  PlayerStateVector,
  ProfileDef,
  ProfileId,
} from "./types";

function mirrorAt(vector: PlayerStateVector, index: number): string {
  return (
    vector.mirrorPhrases[index] ??
    vector.mirrorPhrases[0] ??
    "o que você trouxe"
  );
}

export function buildOpeningLine(
  _profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  return `Antes de embaralhar, lembra do que você me contou sobre ${mirrorAt(vector, 0)}.`;
}

export function buildShuffleLine(
  _profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  return vector.tensao >= 3
    ? "Respira um pouco. Quando sentir que é a hora, puxe uma carta pra perto de você."
    : "Vamos abrir uma carta de cada vez. Qual delas chamou sua atenção primeiro?";
}

// Completa o título de cada posição como uma frase que pode ser lida em voz alta.
type Triplet = [string, string, string];

const endings: Record<ProfileId, Triplet> = {
  amor_indefinido: [" entre vocês?", " dessa história?", " agora?"],
  ex_reconciliacao: ["?", "?", " depende de vocês dois."],
  relacionamento_atual: [
    " pode estar aqui.",
    " entre vocês?",
    " essa relação?",
  ],
  dinheiro_carreira: [
    "?",
    " merece uma segunda olhada.",
    " pode começar hoje.",
  ],
  decisao_encruzilhada: [
    " aparece aqui.",
    " está no que ele permite.",
    " vem por último.",
  ],
  autoconhecimento_bloqueio: [
    " merece atenção.",
    " fica mais visível agora.",
    " pode ser pequeno.",
  ],
};

export function buildCardReading(
  drawn: DrawnCard,
  slotIndex: number,
  profile: ProfileDef,
  vector: PlayerStateVector,
  previous?: DrawnCard,
): string {
  const lead = profile.positions[slotIndex] + endings[profile.id][slotIndex];
  const copy = CARD_TEXTS[drawn.card.id];
  const meaning = copy[profile.group][drawn.orientacao];

  if (!previous) return `${lead} ${meaning} ${copy.detail}`;
  if (slotIndex === 1) {
    const bridge = buildSynergyBridge(previous.card, drawn.card);
    return `${lead} ${meaning} ${bridge}`;
  }

  return `Você mencionou ${mirrorAt(vector, 1)}. ${lead} ${meaning}`;
}

// A última resposta escolhe um gesto que a pessoa pode experimentar por conta própria.
const actions: Record<ProfileId, Triplet> = {
  amor_indefinido: [
    "Repara em quem te procura também nos dias comuns, sem precisar de um favor.",
    "Se quiser se aproximar, faça um convite simples. Dê espaço pra pessoa responder.",
    "Antes de abrir a conversa de novo, deixa o celular de lado e faz algo seu.",
  ],
  ex_reconciliacao: [
    "Antes de pensar em voltar, procure uma mudança que você consiga descrever com um exemplo.",
    "Lembra da última discussão? Anote o que cada um pediu e o que ficou sem resposta.",
    "Escolha uma coisa de que você gostava antes dessa história. Reserve um tempo pra ela.",
  ],
  relacionamento_atual: [
    "Pense no último mês. Que gesto de cada um ainda faz você querer ficar?",
    "Anote o que aconteceu e depois o que você entendeu daquilo. Onde ficou uma dúvida?",
    "Se houver espaço pra conversar, comece por um episódio e diga como você se sentiu.",
  ],
  dinheiro_carreira: [
    "Revise a última semana. Onde foram parar as horas e o dinheiro que você não viu passar?",
    "Escolha um sinal de melhora que dê pra medir e marque uma data pra rever sua escolha.",
    "Qual tarefa trouxe o resultado mais claro esta semana? Reserve tempo pra repetir o teste.",
  ],
  decisao_encruzilhada: [
    "Imagina mais seis meses do jeito que está. Do que você teria que abrir mão?",
    "Descreva um dia comum depois da mudança. O que você precisaria aprender pra viver esse dia?",
    "Se pudesse preservar uma coisa só, o que seria? Compare as duas opções por esse critério.",
  ],
  autoconhecimento_bloqueio: [
    "Pense na última vez que isso aconteceu. Em que momento você poderia ter agido de outro jeito?",
    "Anote o que te preocupa e marque só aquilo que depende de você hoje.",
    "Na próxima vez que perceber esse padrão, faça uma pausa antes de repetir a mesma resposta.",
  ],
};

// O sentido de cada imagem muda quando ela sai invertida.
const motifs: Record<number, [string, string]> = {
  0: ["a vontade de começar", "a pressa"],
  1: ["a iniciativa", "a hesitação"],
  2: ["a intuição", "a dúvida sobre o que você sente"],
  3: ["o cuidado", "o desgaste de dar demais"],
  4: ["os limites", "o excesso de controle"],
  5: ["os seus valores", "as expectativas dos outros"],
  6: ["a escolha", "a indecisão"],
  7: ["o impulso de avançar", "a falta de direção"],
  8: ["a firmeza", "o cansaço"],
  9: ["a necessidade de espaço", "o isolamento"],
  10: ["a mudança de fase", "a repetição"],
  11: ["o equilíbrio", "a cobrança injusta"],
  12: ["a pausa", "a espera que se prolonga"],
  13: ["o fim de uma fase", "a dificuldade de se despedir"],
  14: ["a paciência", "os extremos"],
  15: ["o apego", "a chance de se libertar"],
  16: ["a quebra de uma certeza", "o medo da mudança"],
  17: ["a esperança", "o desânimo"],
  18: ["a incerteza", "a dúvida que começa a se desfazer"],
  19: ["a clareza", "o que ainda falta enxergar"],
  20: ["o aprendizado", "a culpa"],
  21: ["a conclusão", "a última pendência"],
};

function motif(item: DrawnCard) {
  return motifs[item.card.id][item.orientacao === "invertida" ? 1 : 0];
}

export function buildFinalSynthesis(
  spread: DrawnCard[],
  profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  const answer = profile.questions[3].options.findIndex(
    (option) => option.mirror === mirrorAt(vector, 3),
  );
  const action = actions[profile.id][answer] ?? actions[profile.id][0];
  const [first, second, third] = spread;
  if (vector.clareza < 0) {
    return `Você reconhece ${motif(first)} e ${motif(second)} nessa história? A última carta também destaca ${motif(third)}. ${action}`;
  }
  if (vector.agencia >= 2) {
    return `Entre ${motif(first)} e ${motif(second)}, a última carta me convida a olhar de perto ${motif(third)}. ${action}`;
  }
  return `Quando junto ${motif(first)} e ${motif(second)}, entendo por que a última carta destaca ${motif(third)}. ${action}`;
}

export function composeNarrative(params: {
  profile: ProfileDef;
  vector: PlayerStateVector;
  spread: DrawnCard[];
}): {
  openingLine: string;
  shuffleLine: string;
  cardReadings: [string, string, string];
  finalSynthesis: string;
} {
  const { profile, vector, spread } = params;
  return {
    openingLine: buildOpeningLine(profile, vector),
    shuffleLine: buildShuffleLine(profile, vector),
    cardReadings: [
      buildCardReading(spread[0], 0, profile, vector),
      buildCardReading(spread[1], 1, profile, vector, spread[0]),
      buildCardReading(spread[2], 2, profile, vector, spread[1]),
    ],
    finalSynthesis: buildFinalSynthesis(spread, profile, vector),
  };
}
