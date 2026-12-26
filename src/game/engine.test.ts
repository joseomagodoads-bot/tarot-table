import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DECK, getCard } from "../data/catalog.ts";
import { THEMES } from "../data/themes.ts";
import { composeReading } from "./reading-engine.ts";
import { shuffleDeck } from "./shuffle.ts";
import {
  createInitialState,
  reduceGame,
  type GameEvent,
  type GameState,
} from "./state-machine.ts";

function play(state: GameState, events: GameEvent[]): GameState {
  return events.reduce((current, event) => reduceGame(current, event), state);
}

describe("baralho", () => {
  it("contém os 22 Arcanos Maiores com índices únicos de 0 a 21", () => {
    assert.equal(DECK.length, 22);
    const ids = DECK.map((card) => card.n);
    assert.deepEqual(ids, [...Array(22).keys()]);
    assert.equal(new Set(DECK.map((card) => card.name)).size, 22);
  });

  it("cada carta tem metadados ricos e interpretações por tema", () => {
    for (const card of DECK) {
      assert.ok(card.name.length > 0);
      assert.ok(card.numeral.length > 0);
      assert.ok(card.archetype.length > 0);
      assert.ok(["fogo", "agua", "ar", "terra"].includes(card.element));
      assert.ok(["ativa", "receptiva", "limiar"].includes(card.polarity));
      assert.ok(["acao", "introspeccao", "transformacao"].includes(card.energy));
      assert.ok(card.keywords.length >= 3);
      assert.ok(card.upright.length > 40);
      assert.ok(card.reversed.length > 40);
      for (const theme of THEMES) {
        assert.ok(card.themes[theme.id].upright.length > 40);
        assert.ok(card.themes[theme.id].reversed.length > 40);
      }
      assert.equal(getCard(card.n).name, card.name);
    }
  });
});

describe("embaralhamento", () => {
  it("é determinístico para a mesma semente", () => {
    const a = shuffleDeck(20261226);
    const b = shuffleDeck(20261226);
    assert.deepEqual(a, b);
  });

  it("muda a ordem quando a semente muda", () => {
    const a = shuffleDeck(1);
    const b = shuffleDeck(2);
    assert.notDeepEqual(
      a.order,
      b.order,
    );
  });

  it("devolve uma permutação completa do baralho com orientação por carta", () => {
    const shuffled = shuffleDeck(99);
    assert.equal(shuffled.order.length, 22);
    assert.deepEqual([...shuffled.order].sort((x, y) => x - y), [...Array(22).keys()]);
    assert.equal(shuffled.reversed.length, 22);
    assert.ok(shuffled.reversed.every((flag) => typeof flag === "boolean"));
  });
});

describe("motor de leitura", () => {
  const picks = [
    { card: 6, reversed: false },
    { card: 16, reversed: true },
    { card: 17, reversed: false },
  ] as const;

  it("é determinístico: mesmas cartas, tema e posições geram o mesmo texto", () => {
    const a = composeReading({ theme: "amor", picks: [...picks] });
    const b = composeReading({ theme: "amor", picks: [...picks] });
    assert.deepEqual(a, b);
  });

  it("muda a leitura quando o tema muda", () => {
    const love = composeReading({ theme: "amor", picks: [...picks] });
    const work = composeReading({ theme: "trabalho", picks: [...picks] });
    assert.notEqual(love.cards[0].speech, work.cards[0].speech);
    assert.notEqual(love.synthesis.speech, work.synthesis.speech);
  });

  it("distingue carta normal e invertida", () => {
    const upright = composeReading({
      theme: "energia",
      picks: [
        { card: 0, reversed: false },
        { card: 1, reversed: false },
        { card: 2, reversed: false },
      ],
    });
    const reversed = composeReading({
      theme: "energia",
      picks: [
        { card: 0, reversed: true },
        { card: 1, reversed: false },
        { card: 2, reversed: false },
      ],
    });
    assert.notEqual(upright.cards[0].speech, reversed.cards[0].speech);
    assert.equal(reversed.cards[0].orientation, "invertida");
  });

  it("nomeia as três cartas e as posições do tema na síntese", () => {
    const reading = composeReading({ theme: "decisao", picks: [...picks] });
    const names = picks.map((pick) => getCard(pick.card).name);
    for (const name of names) {
      assert.match(reading.synthesis.speech, new RegExp(name));
    }
    for (const position of THEMES.find((theme) => theme.id === "decisao")!.positions) {
      assert.match(reading.synthesis.speech, new RegExp(position.label));
    }
    assert.equal(reading.cards.length, 3);
    assert.ok(reading.cards.every((card) => card.speech.length > 80));
    assert.ok(reading.synthesis.speech.length > 120);
  });

  it("detecta sinergia quando as três cartas compartilham o mesmo elemento", () => {
    const fire = composeReading({
      theme: "energia",
      picks: [
        { card: 4, reversed: false },
        { card: 8, reversed: false },
        { card: 19, reversed: false },
      ],
    });
    assert.ok(fire.synergies.some((item) => item.id === "elemento-fogo"));
    assert.match(fire.synthesis.speech, /fogo/i);
  });

  it("detecta maioria de cartas de ação versus introspecção", () => {
    const action = composeReading({
      theme: "trabalho",
      picks: [
        { card: 1, reversed: false },
        { card: 7, reversed: false },
        { card: 4, reversed: false },
      ],
    });
    assert.ok(action.synergies.some((item) => item.id === "maioria-acao"));
  });
});

describe("máquina de estados", () => {
  it("percorre o ritual completo até a síntese e a nova tiragem", () => {
    let state = createInitialState(42);
    assert.equal(state.phase, "intro");

    state = play(state, [{ type: "COMECAR" }]);
    assert.equal(state.phase, "tema");

    state = play(state, [{ type: "ESCOLHER_TEMA", theme: "amor" }]);
    assert.equal(state.phase, "embaralhamento");
    assert.equal(state.theme, "amor");
    assert.equal(state.deck.order.length, 22);

    state = play(state, [{ type: "EMBARALHAMENTO_CONCLUIDO" }]);
    assert.equal(state.phase, "escolha");

    const first = state.deck.order[0];
    const second = state.deck.order[3];
    const third = state.deck.order[7];
    state = play(state, [
      { type: "PUXAR_CARTA", card: first },
      { type: "PUXAR_CARTA", card: second },
      { type: "PUXAR_CARTA", card: third },
    ]);
    assert.equal(state.phase, "revelacao");
    assert.equal(state.picks.length, 3);
    assert.equal(state.revealIndex, 0);
    assert.ok(state.reading);

    state = play(state, [
      { type: "REVELAR_PROXIMA" },
      { type: "REVELAR_PROXIMA" },
      { type: "REVELAR_PROXIMA" },
    ]);
    assert.equal(state.phase, "sintese");
    assert.equal(state.revealIndex, 3);

    state = play(state, [{ type: "NOVA_TIRAGEM" }]);
    assert.equal(state.phase, "tema");
    assert.equal(state.picks.length, 0);
    assert.equal(state.reading, null);
  });

  it("ignora puxar a mesma carta duas vezes e não avança sem três cartas", () => {
    let state = play(createInitialState(7), [
      { type: "COMECAR" },
      { type: "ESCOLHER_TEMA", theme: "trabalho" },
      { type: "EMBARALHAMENTO_CONCLUIDO" },
    ]);
    const card = state.deck.order[2];
    state = reduceGame(state, { type: "PUXAR_CARTA", card });
    state = reduceGame(state, { type: "PUXAR_CARTA", card });
    assert.equal(state.picks.length, 1);
    assert.equal(state.phase, "escolha");
  });

  it("reinicia o ritual a partir de qualquer fase jogável", () => {
    let state = play(createInitialState(3), [
      { type: "COMECAR" },
      { type: "ESCOLHER_TEMA", theme: "energia" },
    ]);
    state = reduceGame(state, { type: "REINICIAR" });
    assert.equal(state.phase, "intro");
    assert.equal(state.theme, null);
    assert.equal(state.picks.length, 0);
  });
});
