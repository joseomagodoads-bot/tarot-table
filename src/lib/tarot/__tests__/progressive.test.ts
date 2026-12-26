import assert from "node:assert/strict";
import { it } from "vitest";
import { FAN_SIZE } from "../engine";
import { enumeratePaths } from "../questions";
import { readNextCard, runReading } from "../reading";
import type { FanIndices } from "../types";

const paths = enumeratePaths();

it("preserva cartas, orientações e falas nos 486 caminhos até a síntese", () => {
  const positions: FanIndices = [10, 0, 6];
  assert.equal(paths.length, 486);
  for (const { profileId, answerIds } of paths) {
    for (const seedInput of [42, "99"]) {
      const input = { profileId, answerIds, seedInput };
      const full = runReading({ ...input, pickedFanIndices: positions });
      for (const count of [1, 2, 3]) {
        const pickedFanIndices = positions.slice(0, count);
        const turn = readNextCard({ ...input, pickedFanIndices });
        assert.deepEqual(turn.spread, full.spread.slice(0, count));
        assert.ok(turn.spread.every((item) => item.orientacao === "normal"));
        assert.doesNotMatch([...turn.cardReadings, turn.finalSynthesis].join(" "), /\binvertid[ao]s?\b/i);
        assert.deepEqual(turn.cardReadings, full.cardReadings.slice(0, count));
        assert.equal(turn.finalSynthesis, count === 3 ? full.finalSynthesis : "");
        assert.equal(new Set(turn.spread.map((item) => item.card.id)).size, count);
      }
    }
  }
});

it("cada carta disponível no turno leva a um arcano distinto", () => {
  for (const prefix of [[], [1], [1, 9]]) {
    const ids = new Set<number>();
    for (let index = 0; index < FAN_SIZE; index++) {
      if (prefix.includes(index)) continue;
      const reading = readNextCard({
        ...paths[17],
        pickedFanIndices: [...prefix, index],
      });
      ids.add(reading.spread[prefix.length].card.id);
    }
    assert.equal(ids.size, FAN_SIZE - prefix.length);
  }
});

it("rejeita posições inválidas, repetições e respostas fora de ordem", () => {
  const input = paths[0];
  for (const picks of [[], [1, 1], [0, 1, 0], [-1], [11], [0.5], [NaN], [0, 1, 2, 3]]) {
    assert.throws(() => readNextCard({ ...input, pickedFanIndices: picks }), RangeError);
  }
  const [a, b, c, d] = input.answerIds;
  assert.throws(
    () => readNextCard({ ...input, answerIds: [b, a, c, d], pickedFanIndices: [0] }),
    RangeError,
  );
});
