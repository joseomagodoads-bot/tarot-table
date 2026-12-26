import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Locator, type Page } from "@playwright/test";

const PROFILES = [
  "amor_indefinido",
  "ex_reconciliacao",
  "relacionamento_atual",
  "dinheiro_carreira",
  "decisao_encruzilhada",
  "autoconhecimento_bloqueio",
] as const;

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, hasTouch: false },
  { name: "mobile", width: 390, height: 844, hasTouch: true },
] as const;

const SHOT_DIR = join(process.cwd(), "artifacts", "e2e");

test.beforeAll(() => {
  mkdirSync(SHOT_DIR, { recursive: true });
});

test.beforeEach(async ({ page }) => {
  // O navegador de CI pode não ter vozes instaladas. Cada frase passa pelo
  // fluxo de eventos da aplicação, incluindo cancelamento e repetição.
  await page.addInitScript(() => {
    const spoken: string[] = [];
    let generation = 0;
    class Utterance {
      text: string;
      lang = "";
      voice?: SpeechSynthesisVoice;
      onstart?: () => void;
      onend?: () => void;
      constructor(text: string) {
        this.text = text;
      }
    }
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      value: Utterance,
    });
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        spoken,
        selected: [] as string[],
        getVoices: () => [
          { lang: "en-US", name: "English", default: true },
          { lang: "pt-BR", name: "Luciana", localService: true },
          { lang: "pt-BR", name: "Camila Premium", localService: true },
          { lang: "pt-BR", name: "Fernanda Natural", localService: false },
        ],
        cancel() {
          generation++;
        },
        speak(line: Utterance) {
          const current = generation;
          this.selected.push(line.voice?.name ?? "");
          spoken.push(line.lang + " " + line.text);
          line.onstart?.();
          queueMicrotask(() => {
            if (current === generation) line.onend?.();
          });
        },
      },
    });
  });
});

async function spokenLines(page: Page) {
  return page.evaluate(
    () =>
      (window.speechSynthesis as SpeechSynthesis & { spoken: string[] }).spoken,
  );
}

async function onScreen(locator: Locator) {
  await expect(locator).toBeVisible();
  await expect(locator).toBeInViewport({ ratio: 0.95 });
}

async function assertNoPageScroll(page: Page) {
  const overflow = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight - innerHeight,
    width: document.documentElement.scrollWidth - innerWidth,
  }));
  expect(overflow.height).toBeLessThanOrEqual(2);
  expect(overflow.width).toBeLessThanOrEqual(2);
}

for (const { name, width, height, hasTouch } of VIEWPORTS) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, hasTouch });

    for (const [index, profileId] of PROFILES.entries()) {
      test(`tira e revisita três cartas em ${profileId}`, async ({ page }) => {
        const byId = (id: string) => page.getByTestId(id);
        const press = (id: string) =>
          hasTouch ? byId(id).tap() : byId(id).click();
        const capture = async (stage: string) => {
          if (index === 0) {
            await page.screenshot({
              path: join(SHOT_DIR, `${name}-${stage}.png`),
            });
          }
        };
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (msg) => {
          if (msg.type() === "error") errors.push(msg.text());
        });
        page.on("response", (response) => {
          if (response.status() >= 400) errors.push(response.url());
        });

        await page.goto("/?semente=42");
        await expect(byId("tarot-game")).toBeVisible();
        await expect(page.locator("video, form, input")).toHaveCount(0);
        await onScreen(byId("sit-down"));
        await assertNoPageScroll(page);
        await capture("intro");
        await press("sit-down");
        await expect(byId("theme-choices")).toBeVisible();
        await expect(byId("voice-toggle")).toHaveAttribute(
          "aria-pressed",
          "true",
        );
        await onScreen(byId(`theme-${profileId}`));
        await press(`theme-${profileId}`);

        for (let q = 0; q < 4; q++) {
          const choices = byId("question-choices").getByRole("button");
          await expect(choices).toHaveCount(3);
          const answer = choices.nth((index + q) % 3);
          await onScreen(answer);
          if (q === 0) await capture("pergunta");
          if (hasTouch) await answer.tap();
          else await answer.click();
        }

        await onScreen(byId("shuffle-deck"));
        await expect(byId("card-fan")).toBeHidden();
        await capture("embaralhamento");
        await press("shuffle-deck");
        const readings: { src: string; text: string }[] = [];
        for (const [slot, pick] of [0, 5, 10].entries()) {
          await expect(byId("card-fan")).toBeVisible({ timeout: 8000 });
          await expect(page.getByTestId(/^fan-card-\d+$/)).toHaveCount(
            11 - slot,
          );
          await expect(byId("new-reading")).toBeHidden();
          if (slot === 0) await capture("escolha");
          await press(`fan-card-${pick}`);
          await expect(byId(`fan-card-${pick}`)).toBeHidden();
          await expect(byId("fan-card-6")).toBeDisabled();
          await expect(byId(`slot-${slot}`)).toBeEnabled();
          await onScreen(byId(`slot-${slot}`));
          await expect(byId("reading-card")).toBeHidden();
          const beforeFlip = (await spokenLines(page)).length;
          await press(`slot-${slot}`);
          const card = byId("reading-card");
          await onScreen(card);
          await expect(card).not.toHaveClass(/inverted/);
          await expect(card).not.toHaveAttribute("alt", /invertid/i);
          await expect(byId("dialogue-line")).not.toHaveText(/invertid[ao]/i);
          await expect(card).toHaveAttribute(
            "src",
            /^\/leitura\/cards\/\d+\.jpg$/,
          );
          await expect
            .poll(() =>
              card.evaluate((img) => (img as HTMLImageElement).naturalWidth),
            )
            .toBeGreaterThan(0);
          const line = byId("dialogue-line");
          await expect(line).toHaveText(/\S/);
          await onScreen(byId("continue-reading"));
          await assertNoPageScroll(page);
          const src = (await card.getAttribute("src"))!;
          const text = (await line.textContent())!;
          readings.push({ src, text });

          if (slot === 0) {
            await capture("revelacao");
            await expect
              .poll(async () => (await spokenLines(page)).length)
              .toBeGreaterThan(beforeFlip);
            const first = (await spokenLines(page)).slice(beforeFlip);
            expect(
              first.every((sentence) => sentence.startsWith("pt-BR ")),
            ).toBe(true);
            await press("replay-voice");
            await expect
              .poll(async () =>
                (await spokenLines(page)).slice(beforeFlip + first.length),
              )
              .toEqual(first);
            await expect(card).toHaveAttribute("src", src);
            await expect(line).toHaveText(text);
          }
          await press("continue-reading");
        }

        expect(new Set(readings.map((item) => item.src)).size).toBe(3);
        await onScreen(byId("new-reading"));
        await assertNoPageScroll(page);
        await capture("sintese");
        for (const slot of [2, 0, 1]) {
          await onScreen(byId(`slot-${slot}`));
          await press(`slot-${slot}`);
          await expect(byId("reading-card")).toHaveAttribute(
            "src",
            readings[slot].src,
          );
          await expect(byId("dialogue-line")).toHaveText(readings[slot].text);
          await press("continue-reading");
          await onScreen(byId("new-reading"));
        }
        await press("new-reading");
        await expect(byId("theme-choices")).toBeVisible();
        await expect(byId("reading-card")).toBeHidden();
        expect(errors, errors.join("\n")).toEqual([]);
      });
    }
  });
}

test("silenciar a voz é independente dos efeitos e reiniciar limpa a tiragem", async ({
  page,
}) => {
  await page.goto("/?semente=42");
  await page.getByTestId("sit-down").click();
  const voice = page.getByTestId("voice-toggle");
  const sound = page.getByTestId("sound-toggle");
  await voice.click();
  await expect(voice).toHaveAttribute("aria-pressed", "false");
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  const muted = await spokenLines(page);
  await page.getByTestId("theme-amor_indefinido").click();
  await expect(page.getByTestId("question-choices")).toBeVisible();
  expect(await spokenLines(page)).toEqual(muted);
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await voice.click();
  await expect(voice).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(async () => (await spokenLines(page)).length)
    .toBeGreaterThan(muted.length);
  for (let i = 0; i < 4; i++) {
    await page
      .getByTestId("question-choices")
      .getByRole("button")
      .first()
      .click();
  }
  await page.getByTestId("shuffle-deck").click();
  const card = page.getByTestId("fan-card-3");
  await card.hover();
  const box = await card.boundingBox();
  if (!box) throw new Error("A carta não está no leque");
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y - 60, { steps: 8 });
  await page.mouse.up();
  await expect(card).toBeHidden();
  await expect(page.getByTestId("slot-0")).toBeEnabled();
  await page.getByTestId("reset-reading").click();
  await expect(page.getByTestId("theme-choices")).toBeVisible();
  await expect(page.getByTestId("card-fan")).toBeHidden();
  await expect(page.getByTestId("reading-card")).toBeHidden();
});
test("bloqueio de áudio e toque curto não interrompem a tiragem", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/?semente=42");
  const byId = (id: string) => page.getByTestId(id);
  await byId("sit-down").click();
  await byId("theme-amor_indefinido").click();
  for (let i = 0; i < 4; i++)
    await byId("question-choices").getByRole("button").first().click();

  await page.evaluate(() => {
    const blocked = () => {
      throw new DOMException("Áudio bloqueado", "NotAllowedError");
    };
    window.speechSynthesis.getVoices = blocked;
    HTMLMediaElement.prototype.play = blocked;
    HTMLMediaElement.prototype.pause = blocked;
  });
  await byId("shuffle-deck").click();
  const card = byId("fan-card-4");
  await onScreen(card);
  // Synthetic pointer events do not register a native active pointer.
  await card.evaluate((el) => {
    el.setPointerCapture = () => {};
  });
  const touch = {
    pointerId: 2,
    pointerType: "touch",
    isPrimary: true,
    button: 0,
    clientX: 100,
  };
  await card.dispatchEvent("pointerdown", { ...touch, clientY: 530 });
  await card.dispatchEvent("pointermove", { ...touch, clientY: 516 });
  await card.dispatchEvent("pointerup", { ...touch, clientY: 516 });
  await byId("slot-0").click();
  await onScreen(byId("continue-reading"));
  await byId("continue-reading").click();
  await expect(byId("fan-card-4")).toHaveCount(0);
  await expect(byId("fan-card-2")).toBeEnabled();
  await byId("reset-reading").click();
  await expect(byId("theme-choices")).toBeVisible();
});

test("prévia usa a melhor voz disponível e respeita a escolha ao jogar", async ({
  page,
}) => {
  await page.goto("/");
  const voices = page.getByLabel("Escolher voz da leitura");
  await expect(voices).toBeVisible();
  await page.getByRole("button", { name: "Testar voz" }).click();
  const lastVoice = () =>
    page.evaluate(() =>
      (
        window.speechSynthesis as SpeechSynthesis & { selected: string[] }
      ).selected.at(-1),
    );
  expect(await lastVoice()).toBe("Camila Premium");
  await voices.selectOption({ label: "Fernanda Natural" });
  expect(await lastVoice()).toBe("Fernanda Natural");
  await page.getByTestId("sit-down").click();
  expect(await lastVoice()).toBe("Fernanda Natural");
  await page.getByTestId("theme-amor_indefinido").click();
  for (let i = 0; i < 4; i++) {
    await page
      .getByTestId("question-choices")
      .getByRole("button")
      .first()
      .click();
  }
  const before = await spokenLines(page);
  await page.getByTestId("shuffle-deck").click();
  await expect(page.getByTestId("tarot-game")).toHaveAttribute(
    "data-phase",
    "shuffle",
  );
  expect(await spokenLines(page)).toEqual(before);
  await expect(page.getByTestId("card-fan")).toBeVisible();
  await expect
    .poll(async () => (await spokenLines(page)).at(-1))
    .toBe("pt-BR Escolha sua primeira carta.");
  expect(await lastVoice()).toBe("Fernanda Natural");
});
