import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

const PROFILES = [
  "amor_indefinido",
  "ex_reconciliacao",
  "relacionamento_atual",
  "dinheiro_carreira",
  "decisao_encruzilhada",
  "autoconhecimento_bloqueio",
] as const;

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;

const SHOT_DIR = join(process.cwd(), "artifacts", "e2e");

async function skipTypewriter(page: Page) {
  await page.getByTestId("dialogue").click({ position: { x: 24, y: 24 } });
}

async function waitChoices(page: Page, testId: string) {
  await skipTypewriter(page);
  await expect(page.getByTestId(testId)).toBeVisible({ timeout: 8000 });
}

async function assertNoPageScroll(page: Page) {
  const overflow = await page.evaluate(() => {
    return {
      scrollHeight: document.documentElement.scrollHeight,
      innerHeight: window.innerHeight,
      bodyScroll: document.body.scrollHeight,
    };
  });
  expect(overflow.scrollHeight).toBeLessThanOrEqual(overflow.innerHeight + 2);
}

async function assertNoOverlap(page: Page) {
  const overlap = await page.evaluate(() => {
    const dialogue = document.querySelector("[data-testid=dialogue]")?.getBoundingClientRect();
    const slots = [...document.querySelectorAll("[data-testid^=slot-]")].map((node) =>
      node.getBoundingClientRect(),
    );
    if (!dialogue || slots.length === 0) return false;
    return slots.some(
      (slot) =>
        slot.bottom > dialogue.top + 8 &&
        slot.top < dialogue.bottom &&
        slot.right > dialogue.left &&
        slot.left < dialogue.right,
    );
  });
  expect(overlap).toBe(false);
}

async function playProfile(
  page: Page,
  profileId: (typeof PROFILES)[number],
  viewportName: string,
  capture: boolean,
) {
  const consoleErrors: string[] = [];
  const missing: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("response", (response) => {
    if (response.status() === 404) missing.push(response.url());
  });

  await page.goto("/?semente=42");
  await expect(page.getByTestId("tarot-game")).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator("input")).toHaveCount(0);
  await assertNoPageScroll(page);

  await skipTypewriter(page);
  await expect(page.getByTestId("sit-down")).toBeVisible();
  if (capture) {
    await page.screenshot({
      path: join(SHOT_DIR, `${viewportName}-intro.png`),
      fullPage: false,
    });
  }

  await page.getByTestId("sit-down").click();
  await waitChoices(page, "theme-choices");
  await page.getByTestId(`theme-${profileId}`).click();

  for (let q = 1; q <= 4; q++) {
    await waitChoices(page, "question-choices");
    if (capture && q === 1) {
      await page.screenshot({
        path: join(SHOT_DIR, `${viewportName}-pergunta.png`),
        fullPage: false,
      });
    }
    await page.getByTestId("question-choices").locator("button").first().click();
  }

  await expect(page.getByTestId("shuffle-deck")).toBeVisible({ timeout: 5000 });
  await skipTypewriter(page);
  if (capture) {
    await page.screenshot({
      path: join(SHOT_DIR, `${viewportName}-embaralhamento.png`),
      fullPage: false,
    });
  }

  await expect(page.getByTestId("card-fan")).toBeVisible({ timeout: 6000 });
  await skipTypewriter(page);
  if (capture) {
    await page.screenshot({
      path: join(SHOT_DIR, `${viewportName}-escolha.png`),
      fullPage: false,
    });
  }
  await page.getByTestId("fan-card-0").click();
  await page.getByTestId("fan-card-3").click();
  await page.getByTestId("fan-card-7").click();

  await expect(page.getByTestId("card-slots")).toBeVisible();
  await skipTypewriter(page);
  await expect(page.getByTestId("continue-reading")).toBeVisible();
  await page.waitForTimeout(850);
  await assertNoOverlap(page);
  if (capture) {
    await page.screenshot({
      path: join(SHOT_DIR, `${viewportName}-revelacao.png`),
      fullPage: false,
    });
  }
  await page.getByTestId("continue-reading").click();
  await skipTypewriter(page);
  await page.getByTestId("continue-reading").click();
  await skipTypewriter(page);
  await page.getByTestId("continue-reading").click();
  await skipTypewriter(page);
  await expect(page.getByTestId("new-reading")).toBeVisible();
  await assertNoPageScroll(page);
  await assertNoOverlap(page);
  if (capture) {
    await page.screenshot({
      path: join(SHOT_DIR, `${viewportName}-sintese.png`),
      fullPage: false,
    });
  }

  expect(consoleErrors, consoleErrors.join("\n")).toEqual([]);
  expect(missing, missing.join("\n")).toEqual([]);
}

test.beforeAll(() => {
  mkdirSync(SHOT_DIR, { recursive: true });
});

for (const viewport of VIEWPORTS) {
  for (const [index, profileId] of PROFILES.entries()) {
    test(`${viewport.name} percorre ${profileId}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await playProfile(
        page,
        profileId,
        viewport.name,
        index === 0 || viewport.name === "mobile" && index === 0,
      );
    });
  }
}
