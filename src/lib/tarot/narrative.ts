import { CARD_TEXTS, INVERSION_NUANCE } from "./card-texts";
import { buildSynergyBridge, dominantElement } from "./synergies";
import type {
  DrawnCard,
  PlayerStateVector,
  ProfileDef,
  ThemeGroup,
} from "./types";

function mirrorAt(vector: PlayerStateVector, index: number): string {
  return vector.mirrorPhrases[index] ?? vector.mirrorPhrases[0] ?? "o que você trouxe";
}

export function buildOpeningLine(
  profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  const first = mirrorAt(vector, 0);
  const second = mirrorAt(vector, 1);
  return `Entendi. Você chegou aqui carregando ${first} e ${second}. Vou embaralhar focando exatamente nisso, no tema de ${profile.label.toLowerCase()}.`;
}

export function buildShuffleLine(
  _profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  if (vector.tensao >= 3) {
    return "Vou embaralhar com calma e firmeza. A mesa pede verdade, não pressa. Quando o leque abrir, escolha três cartas com a mão, sem pensar demais.";
  }
  return "Vou embaralhar com curiosidade aberta. Deixa a mão escolher três cartas no leque. O que sair, a gente lê junto, uma de cada vez.";
}

function positionLead(profile: ProfileDef, slotIndex: number, mirror: string): string {
  const position = profile.positions[slotIndex];
  if (slotIndex === 0) {
    return `Na posição "${position}", eu olho ${mirror}.`;
  }
  if (slotIndex === 1) {
    return `Agora, em "${position}", entra ${mirror}.`;
  }
  return `Por fim, em "${position}", o que você pediu foi ${mirror}.`;
}

export function buildCardReading(
  drawn: DrawnCard,
  slotIndex: number,
  profile: ProfileDef,
  vector: PlayerStateVector,
  previous?: DrawnCard,
): string {
  const group: ThemeGroup = profile.group;
  const copy = CARD_TEXTS[drawn.card.id][group];
  const core = drawn.orientacao === "invertida" ? copy.invertida : copy.normal;
  const mirrorIndex = slotIndex === 2 ? 3 : slotIndex;
  const lead = positionLead(profile, slotIndex, mirrorAt(vector, mirrorIndex));
  const orientationLabel =
    drawn.orientacao === "invertida"
      ? `${drawn.card.nome} invertida`
      : drawn.card.nome;
  const nuance =
    drawn.orientacao === "invertida"
      ? ` ${INVERSION_NUANCE[drawn.card.modoInversao]}`
      : "";
  const synergy = previous
    ? ` ${buildSynergyBridge(previous.card, drawn.card)}`
    : "";
  return `${lead} ${orientationLabel}: ${core}${nuance}${synergy}`;
}

function polarityBalance(spread: DrawnCard[]): string {
  const counts = { abertura: 0, tensao: 0, transicao: 0, estrutura: 0 };
  for (const item of spread) counts[item.card.polaridade] += 1;
  if (counts.abertura >= 2) {
    return "A trinca pende para abertura: há janela favorável, desde que você não desperdice o movimento.";
  }
  if (counts.tensao >= 2) {
    return "A trinca pende para tensão: é hora de corte, proteção e verdade dita sem rodeio.";
  }
  return "A trinca está mista: a transição está sob o seu controle, se você parar de terceirizar o próximo passo.";
}

function elementNote(spread: DrawnCard[]): string {
  const element = dominantElement(spread.map((item) => item.card.elemento));
  const labels = {
    fogo: "O fogo domina a mesa e pede ação com limite.",
    agua: "A água domina a mesa e pede honestidade emocional sem se afogar nela.",
    ar: "O ar domina a mesa e pede palavra clara, não mais ruminação.",
    terra: "A terra domina a mesa e pede gesto concreto, prazo e chão.",
  };
  return labels[element];
}

function practicalMove(vector: PlayerStateVector, profile: ProfileDef): string {
  if (vector.agencia <= -2) {
    return `Movimento prático: pare de esperar o outro ou o tempo resolver. Hoje, escolha um gesto pequeno e seu no tema de ${profile.label.toLowerCase()}, e cumpra.`;
  }
  if (vector.agencia >= 2) {
    return "Movimento prático: faça o corte limpo que você já ensaiou, sem impulso cego. Uma conversa ou uma decisão, uma só, e sustente por sete dias.";
  }
  return "Movimento prático: nos próximos sete dias, faça um teste concreto ou uma conversa direta. Use o resultado para desempatar, não a ansiedade da madrugada.";
}

export function buildFinalSynthesis(
  spread: DrawnCard[],
  profile: ProfileDef,
  vector: PlayerStateVector,
): string {
  const third = spread[2];
  const thirdName =
    third.orientacao === "invertida"
      ? `${third.card.nome} invertida`
      : third.card.nome;
  const wanted = mirrorAt(vector, 3);
  const act1 = `${polarityBalance(spread)} ${elementNote(spread)}`;
  const act2 = `Verdade central: você pediu ${wanted}. A terceira carta, ${thirdName}, na posição "${profile.positions[2]}", responde sem enfeite: o próximo capítulo depende da postura que você assume agora, não de um sinal mágico.`;
  const act3 = practicalMove(vector, profile);
  return `${act1} ${act2} ${act3}`;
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
