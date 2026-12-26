import { mkdir, writeFile } from "node:fs/promises";
import { DECK, INTROS, OUTROS, SHUFFLES } from "../src/data/catalog.ts";

const key = process.env.XAI_API_KEY;
if (!key) {
  console.error("missing XAI_API_KEY");
  process.exit(1);
}

const jobs = [
  ...INTROS.map((text, i) => ({ file: `i${i}.mp3`, text })),
  ...SHUFFLES.map((text, i) => ({ file: `s${i}.mp3`, text })),
  ...OUTROS.map((text, i) => ({ file: `o${i}.mp3`, text })),
  ...DECK.map((card) => ({ file: `c${card.n}.mp3`, text: card.line })),
];

const dir = new URL("../public/leitura/voice/", import.meta.url);
await mkdir(dir, { recursive: true });

async function speak(text) {
  const res = await fetch("https://api.x.ai/v1/tts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text,
      voice_id: "eve",
      language: "en",
      speed: 0.92,
    }),
  });
  if (!res.ok) {
    throw new Error(`${res.status} ${await res.text()}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

let cursor = 0;
async function worker() {
  for (;;) {
    const index = cursor++;
    if (index >= jobs.length) return;
    const job = jobs[index];
    let last = "";
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const bytes = await speak(job.text);
        await writeFile(new URL(job.file, dir), bytes);
        console.log("ok", job.file, bytes.length);
        last = "";
        break;
      } catch (error) {
        last = error instanceof Error ? error.message : String(error);
        await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
      }
    }
    if (last) throw new Error(`${job.file} ${last}`);
  }
}

await Promise.all(Array.from({ length: 4 }, () => worker()));
console.log("voices", jobs.length);
