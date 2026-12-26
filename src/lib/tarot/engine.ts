import { DECK } from "./deck";
import { fnv1a32, mulberry32 } from "./prng";
import type {
  AnswerIds,
  DrawnCard,
  MajorArcanaMeta,
  Orientacao,
  PlayerStateVector,
  ProfileId,
} from "./types";

export const FAN_SIZE = 11;

export function drawDeterministicSpread(params: {
  profileId: string;
  answerIds: AnswerIds;
  pickedFanIndices: readonly number[];
  vector: Pick<PlayerStateVector, "tensao" | "agencia" | "clareza" | "cardBoosts">;
  seedInput?: string | number;
  deck?: MajorArcanaMeta[];
}): DrawnCard[] {
  const deck = params.deck ?? DECK;
  if (params.pickedFanIndices.length < 1 || params.pickedFanIndices.length > 3) {
    throw new RangeError("Escolha de uma a três cartas.");
  }
  const seedKey = [
    params.profileId,
    params.answerIds.join("|"),
    String(params.seedInput ?? "padrao"),
  ].join("::");

  const chosen: DrawnCard[] = [];
  const usedIds = new Set<number>();
  let reversedCount = 0;

  for (const [slot, fanIndex] of params.pickedFanIndices.entries()) {
    if (!Number.isInteger(fanIndex) || fanIndex < 0 || fanIndex >= FAN_SIZE) {
      throw new RangeError("Posição inválida no leque.");
    }
    // Apenas escolhas anteriores podem influenciar a mesa deste turno.
    const prefix = params.pickedFanIndices.slice(0, slot).join(",");
    const rng = mulberry32(fnv1a32(`${seedKey}::${prefix}`));
    const candidates = deck.filter((card) => !usedIds.has(card.id));
    if (!candidates.length) throw new RangeError("Baralho insuficiente para a tiragem.");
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
    // Cada posição aponta para um arcano diferente. Embaralhar os melhores
    // escores evita que a posição da esquerda receba sempre o de maior peso.
    const fan = scored.slice(0, FAN_SIZE);
    for (let i = fan.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [fan[i], fan[j]] = [fan[j], fan[i]];
    }
    const selected = fan[fanIndex % fan.length].card;

    const revProb = Math.min(
      0.42,
      Math.max(
        0.18,
        0.26 + params.vector.tensao * 0.03 - params.vector.clareza * 0.02,
      ),
    );
    const orientationRoll = mulberry32(fnv1a32(`${seedKey}::${prefix}::${fanIndex}`))();
    const orientacao: Orientacao =
      reversedCount < 2 && orientationRoll < revProb ? "invertida" : "normal";
    if (orientacao === "invertida") reversedCount += 1;

    usedIds.add(selected.id);
    chosen.push({ card: selected, orientacao });
  }

  return chosen;
}
