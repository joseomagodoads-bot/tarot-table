import { drawDeterministicSpread } from "./engine";
import { buildCardReading, buildFinalSynthesis, composeNarrative } from "./narrative";
import { getProfile } from "./questions";
import type {
  AnswerIds,
  CardBoosts,
  FanIndices,
  PlayerStateVector,
  ProfileId,
  ReadingResult,
} from "./types";

export function buildVector(
  profileId: ProfileId,
  answerIds: AnswerIds,
): PlayerStateVector {
  const profile = getProfile(profileId);
  if (answerIds.length !== profile.questions.length) {
    throw new RangeError("Responda às quatro perguntas antes de tirar as cartas.");
  }
  const options = profile.questions.map((question, index) => {
    const option = question.options.find((item) => item.id === answerIds[index]);
    if (!option) throw new RangeError(`Resposta inválida para a pergunta ${index + 1}.`);
    return option;
  });
  const cardBoosts: CardBoosts = {};
  let tensao = 0;
  let agencia = 0;
  let clareza = 0;
  const mirrorPhrases: string[] = [];
  let subperfil = "";
  let eixoDor = "";

  for (const option of options) {
    tensao += option.tensao;
    agencia += option.agencia;
    clareza += option.clareza;
    mirrorPhrases.push(option.mirror);
    if (option.subperfil) subperfil = option.subperfil;
    if (option.eixoDor) eixoDor = option.eixoDor;
    for (const [cardId, boost] of Object.entries(option.cardBoosts)) {
      const id = Number(cardId);
      cardBoosts[id] = (cardBoosts[id] ?? 0) + boost;
    }
  }

  return { tensao, agencia, clareza, subperfil, eixoDor, cardBoosts, mirrorPhrases };
}

type ReadingInput = {
  profileId: ProfileId;
  answerIds: AnswerIds;
  seedInput?: string | number;
};

function draw(params: ReadingInput & { pickedFanIndices: number[] }) {
  const profile = getProfile(params.profileId);
  const vector = buildVector(params.profileId, params.answerIds);
  const spread = drawDeterministicSpread({ ...params, vector });
  return { profile, vector, spread };
}

/** Recebe o histórico de toques em ordem, incluindo a carta recém-virada. */
export function readNextCard(params: ReadingInput & { pickedFanIndices: number[] }) {
  const picks = params.pickedFanIndices;
  if (new Set(picks).size !== picks.length) {
    throw new RangeError("Esta carta já saiu do leque.");
  }
  const { profile, vector, spread } = draw(params);
  return {
    spread,
    cardReadings: spread.map((card, index) =>
      buildCardReading(card, index, profile, vector, spread[index - 1]),
    ),
    finalSynthesis: spread.length === 3 ? buildFinalSynthesis(spread, profile, vector) : "",
  };
}

export function runReading(
  params: ReadingInput & { pickedFanIndices: FanIndices },
): ReadingResult {
  const { profile, vector, spread } = draw(params);
  const narrative = composeNarrative({ profile, vector, spread });
  const reversedCount = spread.filter((item) => item.orientacao === "invertida").length;

  return {
    profileId: params.profileId,
    answerIds: params.answerIds,
    pickedFanIndices: params.pickedFanIndices,
    seedInput: String(params.seedInput ?? "padrao"),
    vector,
    openingLine: narrative.openingLine,
    shuffleLine: narrative.shuffleLine,
    positions: profile.positions,
    spread,
    cardReadings: narrative.cardReadings,
    finalSynthesis: narrative.finalSynthesis,
    reversedCount,
  };
}

export function readingFingerprint(result: ReadingResult): string {
  return JSON.stringify({
    cards: result.spread.map((item) => [item.card.id, item.orientacao]),
    openingLine: result.openingLine,
    shuffleLine: result.shuffleLine,
    cardReadings: result.cardReadings,
    finalSynthesis: result.finalSynthesis,
  });
}

export function parseSeedFromSearch(search: string): string | undefined {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const seed = params.get("semente");
  return seed && seed.trim() ? seed.trim() : undefined;
}
