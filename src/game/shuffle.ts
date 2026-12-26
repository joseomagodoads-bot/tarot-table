import { DECK } from "../data/catalog.ts";
import type { ShuffledDeck } from "./types.ts";
import { mulberry32 } from "./rng.ts";

export function shuffleDeck(seed: number): ShuffledDeck {
  const rand = mulberry32(seed);
  const order = DECK.map((card) => card.n);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const current = order[i];
    order[i] = order[j];
    order[j] = current;
  }
  const reversed = DECK.map(() => rand() < 0.32);
  return { seed, order, reversed };
}

export function orientationOf(deck: ShuffledDeck, card: number): boolean {
  return deck.reversed[card] ?? false;
}
