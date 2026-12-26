import { DECK } from "./deck";
import { fnv1a32, mulberry32 } from "./prng";
import type {
  AnswerIds,
  DrawnCard,
  FanIndices,
  MajorArcanaMeta,
  Orientacao,
  PlayerStateVector,
  ProfileId,
} from "./types";

export function drawDeterministicSpread(params: {
  profileId: string;
  answerIds: AnswerIds;
  pickedFanIndices: FanIndices;
  vector: Pick<PlayerStateVector, "tensao" | "agencia" | "clareza" | "cardBoosts">;
  seedInput?: string | number;
  deck?: MajorArcanaMeta[];
}): DrawnCard[] {
  const deck = params.deck ?? DECK;
  const seedKey = [
    params.profileId,
    params.answerIds.join("|"),
    params.pickedFanIndices.join(","),
    String(params.seedInput ?? "padrao"),
  ].join("::");

  const rng = mulberry32(fnv1a32(seedKey));
  const chosen: DrawnCard[] = [];
  const usedIds = new Set<number>();
  let reversedCount = 0;

  for (let slot = 0; slot < 3; slot++) {
    const candidates = deck.filter((card) => !usedIds.has(card.id));
    const tensionLocked =
      slot === 2 &&
      chosen[0].card.polaridade === "tensao" &&
      chosen[1].card.polaridade === "tensao";

    const scored = candidates.map((card) => {
      let weight = 1.0;
      if (card.affinities.includes(params.profileId as ProfileId)) weight += 2.2;
      weight += (params.vector.cardBoosts[card.id] ?? 0) * 1.4;

      if (slot === 0 && params.vector.tensao >= 3 && card.polaridade === "tensao") {
        weight += 1.2;
      }
      if (
        slot === 1 &&
        params.vector.clareza <= -2 &&
        (card.id === 18 || card.id === 2 || card.id === 12)
      ) {
        weight += 1.1;
      }
      if (
        slot === 2 &&
        params.vector.agencia >= 2 &&
        (card.polaridade === "abertura" || card.polaridade === "estrutura")
      ) {
        weight += 1.5;
      }
      if (tensionLocked && card.polaridade !== "tensao") weight += 3.0;

      const weightedScore = weight * (0.55 + rng() * 0.9);
      return { card, weight: weightedScore };
    });

    scored.sort((a, b) => b.weight - a.weight);
    const topPool = scored.slice(0, 8);
    const total = topPool.reduce((acc, item) => acc + item.weight, 0);
    let pick = rng() * total;
    let selected = topPool[0].card;
    for (const item of topPool) {
      pick -= item.weight;
      if (pick <= 0) {
        selected = item.card;
        break;
      }
    }

    const revProb = Math.min(
      0.42,
      Math.max(
        0.18,
        0.26 + params.vector.tensao * 0.03 - params.vector.clareza * 0.02,
      ),
    );
    const orientacao: Orientacao =
      reversedCount < 2 && rng() < revProb ? "invertida" : "normal";
    if (orientacao === "invertida") reversedCount += 1;

    usedIds.add(selected.id);
    chosen.push({ card: selected, orientacao });
  }

  return chosen;
}
