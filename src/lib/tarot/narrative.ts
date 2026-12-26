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
    "isso tem ocupado seus pensamentos"
  );
}

export function buildOpeningLine(
  _profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  return `Pelo que você me contou, ${mirrorAt(vector, 0)}. Pensa nisso um instante.`;
}

export function buildShuffleLine(
  _profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  return vector.tensao >= 3
    ? "Respira um pouco. Quando quiser, puxa uma carta pra perto de você."
    : "Vamos abrir uma carta de cada vez. Qual delas chamou sua atenção primeiro?";
}

type Triplet = [string, string, string];

export function buildCardReading(
  drawn: DrawnCard,
  slotIndex: number,
  profile: ProfileDef,
  vector: PlayerStateVector,
  previous?: DrawnCard,
): string {
  const lead = profile.positions[slotIndex];
  const copy = CARD_TEXTS[drawn.card.id];
  const meaning = copy[profile.group][drawn.orientacao];

  if (!previous) return `${lead} ${meaning} ${copy.detail}`;
  if (slotIndex === 1) {
    const bridge = buildSynergyBridge(previous.card, drawn.card);
    return `${lead} ${meaning} ${bridge}`;
  }

  return `Você me disse que ${mirrorAt(vector, 1)}. ${lead} ${meaning}`;
}

// A última resposta escolhe um gesto que a pessoa pode experimentar por conta própria.
const actions: Record<ProfileId, Triplet> = {
  amor_indefinido: [
    "Repara se a pessoa te procura também nos dias em que não precisa de nada.",
    "Se quiser se aproximar, faz um convite simples. Dá tempo pra pessoa responder.",
    "Antes de abrir a conversa de novo, deixa o celular de lado e faz algo seu.",
  ],
  ex_reconciliacao: [
    "Antes de pensar em voltar, tenta lembrar de uma atitude que mudou de verdade.",
    "Lembra da última discussão? O que cada um pediu e o que ficou sem resposta?",
    "O que você adorava fazer antes dessa história? Separa um tempo pra isso.",
  ],
  relacionamento_atual: [
    "Pensa no último mês. Que gesto ainda te dá vontade de ficar?",
    "O que aconteceu de fato? Qual parte você ainda precisa esclarecer?",
    "Se der pra conversar, começa por um dia específico e conta como você se sentiu.",
  ],
  dinheiro_carreira: [
    "Pensa na semana passada. Onde você gastou mais tempo ou dinheiro do que esperava?",
    "O que teria que melhorar pra valer a pena ficar? Marca uma data pra conferir.",
    "O que mais deu resultado esta semana? Separa um tempo pra fazer isso de novo.",
  ],
  decisao_encruzilhada: [
    "Imagina mais seis meses do jeito que está. Do que você teria que abrir mão?",
    "Imagina um dia comum depois da mudança. O que você precisaria aprender?",
    "Do que você não abre mão? Qual das duas opções respeita isso?",
  ],
  autoconhecimento_bloqueio: [
    "Lembra da última vez que isso aconteceu? Em que momento dava pra agir diferente?",
    "Anota o que te preocupa e marca só o que depende de você hoje.",
    "Da próxima vez que isso acontecer, respira antes de responder como sempre.",
  ],
};

const motifs: Record<number, string> = {
  0: "a vontade de começar",
  1: "a iniciativa",
  2: "a intuição",
  3: "o cuidado",
  4: "os limites",
  5: "os seus valores",
  6: "a escolha",
  7: "o impulso de avançar",
  8: "a firmeza",
  9: "a necessidade de espaço",
  10: "a mudança de fase",
  11: "o equilíbrio",
  12: "a pausa",
  13: "o fim de uma fase",
  14: "a paciência",
  15: "o apego",
  16: "o imprevisto",
  17: "a esperança",
  18: "a incerteza",
  19: "a clareza",
  20: "o aprendizado",
  21: "a conclusão",
};

export function buildFinalSynthesis(
  spread: DrawnCard[],
  profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  const answer = profile.questions[3].options.findIndex(
    (option) => option.mirror === mirrorAt(vector, 3),
  );
  const action = actions[profile.id][answer] ?? actions[profile.id][0];
  const [first, second, third] = spread.map(({ card }) => motifs[card.id]);
  const lead =
    vector.clareza < 0
      ? "Olhando as três juntas, eu vejo"
      : vector.agencia >= 2
        ? "Pra dar esse passo, leva em conta"
        : "Eu vejo uma ligação entre";
  return `${lead} ${first}, ${second} e ${third}. ${action}`;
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
