export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\//, "")}`;
}

export const ASSETS = {
  scene: "leitura/scene.jpg",
  cardBack: "leitura/card-back.jpg",
  faceSpeak: "leitura/face-speak.jpg",
  faceLook: "leitura/face-look.jpg",
  faceSmile: "leitura/face-smile.jpg",
  faceDown: "leitura/face-down.jpg",
  talk: "leitura/talk.mp4",
  shuffle: "leitura/shuffle.mp4",
  deal: "leitura/deal.mp4",
  card: (id: number) => `leitura/cards/${id}.jpg`,
} as const;
