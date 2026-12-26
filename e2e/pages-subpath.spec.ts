import { expect, test } from "@playwright/test";

const BASE = "/tarot-table/";
const ASSETS = [
  "scene.jpg",
  "card-back.jpg",
  "face-look.jpg",
  "face-smile.jpg",
  "face-speak.jpg",
  ...["shuffle", "draw", "flip", "chime"].map((name) => `sfx/${name}.mp3`),
  ...Array.from({ length: 22 }, (_, id) => `cards/${id}.jpg`),
];

test("o jogo, as 22 cartas e os efeitos usam a base do GitHub Pages", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  for (const asset of ASSETS) {
    const path = `${BASE}leitura/${asset}`;
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const type = asset.endsWith(".mp3") ? "audio/mpeg" : "image/jpeg";
    expect(response.headers()["content-type"], path).toContain(type);
    expect((await response.body()).byteLength, path).toBeGreaterThan(0);
  }

  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.includes("/leitura/") && !path.startsWith(BASE)) errors.push(path);
    if (path.endsWith(".mp4")) errors.push(path);
  });

  await page.goto(`${BASE}?semente=42`);
  await expect(page.getByTestId("tarot-game")).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
  await page.getByTestId("sit-down").click();
  await page.getByTestId("theme-amor_indefinido").click();
  for (let i = 0; i < 4; i++) {
    await page
      .getByTestId("question-choices")
      .getByRole("button")
      .first()
      .click();
  }
  await page.getByTestId("shuffle-deck").click();
  for (const [slot, pick] of [1, 4, 8].entries()) {
    await page.getByTestId(`fan-card-${pick}`).click();
    await page.getByTestId(`slot-${slot}`).click();
    const card = page.getByTestId("reading-card");
    await expect(card).toHaveAttribute(
      "src",
      /^\/tarot-table\/leitura\/cards\/\d+\.jpg$/,
    );
    await expect
      .poll(() =>
        card.evaluate((img) => (img as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    await page.getByTestId("continue-reading").click();
  }
  await expect(page.getByTestId("new-reading")).toBeVisible();
  expect(errors, errors.join("\n")).toEqual([]);
});
