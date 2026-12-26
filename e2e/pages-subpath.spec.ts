import { expect, test } from "@playwright/test";

const ASSETS = [
  "/tarot-table/",
  "/tarot-table/leitura/scene.jpg",
  "/tarot-table/leitura/card-back.jpg",
  "/tarot-table/leitura/talk.mp4",
  "/tarot-table/leitura/shuffle.mp4",
  "/tarot-table/leitura/deal.mp4",
  "/tarot-table/leitura/face-speak.jpg",
  ...Array.from({ length: 22 }, (_, id) => `/tarot-table/leitura/cards/${id}.jpg`),
];

test("dist-pages serve o jogo e os assets sob /tarot-table/", async ({ page, request }) => {
  const failures: string[] = [];
  for (const path of ASSETS) {
    const response = await request.get(`http://127.0.0.1:4177${path}`);
    if (response.status() !== 200) {
      failures.push(`${path} -> ${response.status()}`);
    }
  }
  expect(failures, failures.join("\n")).toEqual([]);

  const missing: string[] = [];
  const consoleErrors: string[] = [];
  page.on("response", (response) => {
    if (response.status() === 404) missing.push(response.url());
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("http://127.0.0.1:4177/tarot-table/?semente=42");
  await expect(page.getByTestId("tarot-game")).toBeVisible();
  await page.getByTestId("dialogue").click({ position: { x: 20, y: 20 } });
  await page.getByTestId("sit-down").click();
  await page.getByTestId("dialogue").click({ position: { x: 20, y: 20 } });
  await page.getByTestId("theme-amor_indefinido").click();
  for (let i = 0; i < 4; i++) {
    await page.getByTestId("dialogue").click({ position: { x: 20, y: 20 } });
    await expect(page.getByTestId("question-choices")).toBeVisible();
    await page.getByTestId("question-choices").locator("button").first().click();
  }
  await expect(page.getByTestId("card-fan")).toBeVisible({ timeout: 6000 });
  await page.getByTestId("fan-card-1").click();
  await page.getByTestId("fan-card-4").click();
  await page.getByTestId("fan-card-8").click();
  await expect(page.getByTestId("slot-0").locator("img").nth(1)).toBeVisible();
  const src = await page.getByTestId("slot-0").locator(".flip-face.front img").getAttribute("src");
  expect(src ?? "").toContain("/tarot-table/leitura/cards/");
  expect(missing, missing.join("\n")).toEqual([]);
  expect(consoleErrors, consoleErrors.join("\n")).toEqual([]);
});
