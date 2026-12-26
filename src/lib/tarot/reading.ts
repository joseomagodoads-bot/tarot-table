import { drawDeterministicSpread } from "./engine";
import { composeNarrative } from "./narrative";
import { findOption, getProfile } from "./questions";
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
  const options = answerIds.map((id) => findOption(profile, id));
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

export function runReading(params: {
  profileId: ProfileId;
  answerIds: AnswerIds;
  pickedFanIndices: FanIndices;
  seedInput?: string | number;
}): ReadingResult {
  const profile = getProfile(params.profileId);
  const vector = buildVector(params.profileId, params.answerIds);
  const spread = drawDeterministicSpread({
    profileId: params.profileId,
    answerIds: params.answerIds,
    pickedFanIndices: params.pickedFanIndices,
    vector,
    seedInput: params.seedInput,
  });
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
