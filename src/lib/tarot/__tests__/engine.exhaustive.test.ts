import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DECK } from "../deck";
import { findForbidden, PLACEHOLDER_RE } from "../forbidden";
import { enumeratePaths, PROFILES } from "../questions";
import { readingFingerprint, runReading } from "../reading";
import { buildSynergyBridge, ELEMENT_PAIRS, ICONIC_PAIRS, pairKey } from "../synergies";
import type { FanIndices, ProfileId } from "../types";

const FAN: FanIndices = [0, 4, 8];
const ROOT = join(process.cwd());

function assertCleanText(label: string, text: string, min = 60) {
  expect(text, `${label} vazio`).toBeTruthy();
  expect(text.length, `${label} curto demais: ${text}`).toBeGreaterThan(min);
  expect(PLACEHOLDER_RE.test(text), `${label} tem placeholder: ${text}`).toBe(false);
  expect(findForbidden(text), `${label} tem clichê: ${text}`).toEqual([]);
}

function walkFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

describe("árvore de 486 caminhos", () => {
  const paths = enumeratePaths();

  it("tem exatamente 486 caminhos únicos (6 × 3^4)", () => {
    expect(paths).toHaveLength(486);
    expect(new Set(paths.map((path) => path.answerIds.join("|"))).size).toBe(486);
    expect(PROFILES).toHaveLength(6);
    expect(PROFILES.every((profile) => profile.questions.length === 4)).toBe(true);
    expect(
      PROFILES.every((profile) =>
        profile.questions.every((question) => question.options.length === 3),
      ),
    ).toBe(true);
  });

  it("valida os 486 caminhos com sementes 42 e 99", () => {
    for (const path of paths) {
      for (const seed of ["42", "99"] as const) {
        const result = runReading({
          profileId: path.profileId,
          answerIds: path.answerIds,
          pickedFanIndices: FAN,
          seedInput: seed,
        });
        const again = runReading({
          profileId: path.profileId,
          answerIds: path.answerIds,
          pickedFanIndices: FAN,
          seedInput: seed,
        });

        expect(readingFingerprint(result)).toBe(readingFingerprint(again));

        const ids = result.spread.map((item) => item.card.id);
        expect(new Set(ids).size).toBe(3);
        expect(ids.every((id) => id >= 0 && id <= 21)).toBe(true);
        expect(result.reversedCount).toBe(0);
        expect(result.spread.every((item) => item.orientacao === "normal")).toBe(true);

        assertCleanText("openingLine", result.openingLine);
        assertCleanText("shuffleLine", result.shuffleLine);
        assertCleanText("card 1", result.cardReadings[0]);
        assertCleanText("card 2", result.cardReadings[1]);
        assertCleanText("card 3", result.cardReadings[2]);
        assertCleanText("sintese", result.finalSynthesis, 80);

        expect(result.cardReadings[0]).not.toBe(result.cardReadings[1]);
        expect(result.cardReadings[1]).not.toBe(result.cardReadings[2]);
        expect(result.cardReadings[0]).not.toBe(result.cardReadings[2]);

        expect(result.positions).toHaveLength(3);
        expect(result.positions.every((position) => position.length > 8)).toBe(true);
        for (const position of result.positions) {
          const haystack = `${result.cardReadings.join(" ")} ${result.finalSynthesis}`;
          expect(haystack.includes(position)).toBe(true);
        }

        const blob = [
          result.openingLine,
          result.shuffleLine,
          ...result.cardReadings,
          result.finalSynthesis,
        ].join(" ");
        const mirrored = result.vector.mirrorPhrases.filter((phrase) =>
          blob.includes(phrase),
        );
        expect(
          mirrored.length,
          `espelhamento insuficiente em ${path.answerIds.join(",")}: ${mirrored.join(" | ")}`,
        ).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe("reprodutibilidade e variedade", () => {
  it("mesma entrada produz saída idêntica", () => {
    const path = enumeratePaths()[17];
    const a = runReading({
      profileId: path.profileId,
      answerIds: path.answerIds,
      pickedFanIndices: [1, 5, 9],
      seedInput: 42,
    });
    const b = runReading({
      profileId: path.profileId,
      answerIds: path.answerIds,
      pickedFanIndices: [1, 5, 9],
      seedInput: 42,
    });
    expect(readingFingerprint(a)).toBe(readingFingerprint(b));
  });

  it("mudar qualquer resposta altera o resultado", () => {
    const path = enumeratePaths()[0];
    const base = runReading({
      profileId: path.profileId,
      answerIds: path.answerIds,
      pickedFanIndices: FAN,
      seedInput: 42,
    });
    const profile = PROFILES.find((item) => item.id === path.profileId)!;
    for (let q = 0; q < 4; q++) {
      const mutated = [...path.answerIds] as typeof path.answerIds;
      const current = profile.questions[q].options.findIndex(
        (option) => option.id === mutated[q],
      );
      mutated[q] = profile.questions[q].options[(current + 1) % 3].id;
      const next = runReading({
        profileId: path.profileId,
        answerIds: mutated,
        pickedFanIndices: FAN,
        seedInput: 42,
      });
      expect(readingFingerprint(next)).not.toBe(readingFingerprint(base));
    }
  });

  it("mudar qualquer carta clicada no leque altera o resultado", () => {
    const path = enumeratePaths()[10];
    const base = runReading({
      profileId: path.profileId,
      answerIds: path.answerIds,
      pickedFanIndices: [0, 1, 2],
      seedInput: 42,
    });
    const variants: FanIndices[] = [
      [3, 1, 2],
      [0, 4, 2],
      [0, 1, 5],
    ];
    for (const fan of variants) {
      const next = runReading({
        profileId: path.profileId,
        answerIds: path.answerIds,
        pickedFanIndices: fan,
        seedInput: 42,
      });
      expect(readingFingerprint(next)).not.toBe(readingFingerprint(base));
    }
  });

  it("Monte Carlo: 600 tiragens alcançam os 22 arcanos sem monopólio", () => {
    const seen = new Set<number>();
    for (const profile of PROFILES) {
      const counts = new Map<number, number>();
      for (let seed = 1; seed <= 100; seed++) {
        const path = enumeratePaths().find((item) => item.profileId === profile.id)!;
        const result = runReading({
          profileId: profile.id as ProfileId,
          answerIds: path.answerIds,
          pickedFanIndices: [
            seed % 11,
            (seed * 3) % 11,
            (seed * 7) % 11,
          ] as FanIndices,
          seedInput: seed,
        });
        const uniqueFan = new Set(result.pickedFanIndices);
        if (uniqueFan.size < 3) {
          // keep going; fan uniqueness is a UI concern
        }
        for (const item of result.spread) {
          seen.add(item.card.id);
          counts.set(item.card.id, (counts.get(item.card.id) ?? 0) + 1);
        }
        expect(result.reversedCount).toBe(0);
      }
      const total = 300;
      for (const [id, count] of counts) {
        expect(
          count / total,
          `carta ${id} monopolizou o perfil ${profile.id}`,
        ).toBeLessThanOrEqual(0.35);
      }
    }
    expect(seen.size).toBe(22);
    for (let id = 0; id <= 21; id++) expect(seen.has(id)).toBe(true);
  });
});

describe("sinergias e elementos", () => {
  it("cobre os 24 pares icônicos nas duas ordens", () => {
    const keys = Object.keys(ICONIC_PAIRS);
    expect(keys).toHaveLength(24);
    for (const key of keys) {
      const [a, b] = key.split("-").map(Number);
      const direct = buildSynergyBridge(DECK[a], DECK[b]);
      const inverse = buildSynergyBridge(DECK[b], DECK[a]);
      expect(direct).toBe(ICONIC_PAIRS[key]);
      expect(inverse).toBe(ICONIC_PAIRS[key]);
      expect(pairKey(a, b)).toBe(key);
    }
  });

  it("cobre os pares elementares", () => {
    const samples: Array<[number, number]> = [
      [0, 4],
      [3, 2],
      [4, 2],
      [0, 3],
      [4, 16],
      [2, 18],
      [0, 1],
      [3, 5],
    ];
    for (const [a, b] of samples) {
      const text = buildSynergyBridge(DECK[a], DECK[b]);
      expect(text.length).toBeGreaterThan(20);
    }
    expect(Object.keys(ELEMENT_PAIRS).length).toBeGreaterThanOrEqual(10);
  });
});

describe("assets e auditoria estática", () => {
  it("preserva cartas, verso e cena no disco", () => {
    expect(existsSync(join(ROOT, "public/leitura/scene.jpg"))).toBe(true);
    expect(existsSync(join(ROOT, "public/leitura/card-back.jpg"))).toBe(true);
    for (let id = 0; id <= 21; id++) {
      expect(existsSync(join(ROOT, `public/leitura/cards/${id}.jpg`))).toBe(true);
    }
    for (const cue of ["shuffle", "draw", "flip", "chime"]) {
      expect(statSync(join(ROOT, "public/leitura/sfx/" + cue + ".mp3")).size).toBeGreaterThan(1000);
    }
    expect(existsSync(join(ROOT, "public/leitura/talk.mp4"))).toBe(true);
    expect(existsSync(join(ROOT, "public/leitura/shuffle.mp4"))).toBe(true);
    expect(existsSync(join(ROOT, "public/leitura/deal.mp4"))).toBe(true);
  });

  it("mantém os efeitos gravados e evita chamadas de IA e osciladores no jogo", () => {
    const files = walkFiles(join(ROOT, "src")).filter(
      (file) =>
        /\.(ts|tsx|js|jsx|css)$/.test(file) && !file.includes("/__tests__/"),
    );
    const banned = [
      "AudioContext",
      "createOscillator",
      "webkitAudioContext",
      "createBufferSource",
    ];
    const ai = [
      "openai",
      "anthropic",
      "api.x.ai",
      "chat/completions",
      "generateText",
    ];
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const token of banned) {
        expect(text.includes(token), `${file} contém ${token}`).toBe(false);
      }
      if (file.includes("/lib/tarot/") || file.includes("/game/")) {
        for (const token of ai) {
          expect(text.toLowerCase().includes(token), `${file} contém ${token}`).toBe(
            false,
          );
        }
      }
    }
  });
});

