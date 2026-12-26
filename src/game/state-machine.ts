import type { DrawnCard, GamePhase, Reading, ShuffledDeck, ThemeId } from "./types.ts";
import { composeReading } from "./reading-engine.ts";
import { mixSeed } from "./rng.ts";
import { orientationOf, shuffleDeck } from "./shuffle.ts";

export type GameState = {
  phase: GamePhase;
  seed: number;
  theme: ThemeId | null;
  deck: ShuffledDeck;
  picks: DrawnCard[];
  revealIndex: number;
  reading: Reading | null;
};

export type GameEvent =
  | { type: "COMECAR" }
  | { type: "ESCOLHER_TEMA"; theme: ThemeId }
  | { type: "EMBARALHAMENTO_CONCLUIDO" }
  | { type: "PUXAR_CARTA"; card: number }
  | { type: "REVELAR_PROXIMA" }
  | { type: "NOVA_TIRAGEM" }
  | { type: "REINICIAR" };

const THEME_SALT: Record<ThemeId, number> = {
  amor: 11,
  trabalho: 23,
  decisao: 37,
  energia: 53,
};

function emptyDeck(seed: number): ShuffledDeck {
  return { seed, order: [], reversed: [] };
}

export function createInitialState(seed: number): GameState {
  return {
    phase: "intro",
    seed,
    theme: null,
    deck: emptyDeck(seed),
    picks: [],
    revealIndex: 0,
    reading: null,
  };
}

export function reduceGame(state: GameState, event: GameEvent): GameState {
  switch (event.type) {
    case "COMECAR": {
      if (state.phase !== "intro" && state.phase !== "nova_tiragem") return state;
      return { ...state, phase: "tema" };
    }
    case "ESCOLHER_TEMA": {
      if (state.phase !== "tema") return state;
      const seed = mixSeed(state.seed, THEME_SALT[event.theme]);
      return {
        ...state,
        phase: "embaralhamento",
        theme: event.theme,
        deck: shuffleDeck(seed),
        picks: [],
        revealIndex: 0,
        reading: null,
      };
    }
    case "EMBARALHAMENTO_CONCLUIDO": {
      if (state.phase !== "embaralhamento") return state;
      return { ...state, phase: "escolha" };
    }
    case "PUXAR_CARTA": {
      if (state.phase !== "escolha") return state;
      if (state.picks.some((pick) => pick.card === event.card)) return state;
      if (!state.deck.order.includes(event.card)) return state;
      if (state.picks.length >= 3) return state;
      const picks = [
        ...state.picks,
        { card: event.card, reversed: orientationOf(state.deck, event.card) },
      ];
      if (picks.length < 3 || !state.theme) {
        return { ...state, picks };
      }
      return {
        ...state,
        picks,
        phase: "revelacao",
        revealIndex: 0,
        reading: composeReading({ theme: state.theme, picks }),
      };
    }
    case "REVELAR_PROXIMA": {
      if (state.phase !== "revelacao") return state;
      const revealIndex = Math.min(3, state.revealIndex + 1);
      if (revealIndex >= 3) {
        return { ...state, revealIndex: 3, phase: "sintese" };
      }
      return { ...state, revealIndex };
    }
    case "NOVA_TIRAGEM": {
      if (state.phase !== "sintese" && state.phase !== "nova_tiragem") return state;
      const seed = mixSeed(state.seed, 97 + state.picks.reduce((sum, pick) => sum + pick.card, 0));
      return {
        ...createInitialState(seed),
        phase: "tema",
      };
    }
    case "REINICIAR": {
      return createInitialState(mixSeed(state.seed, 131));
    }
    default:
      return state;
  }
}
