export const FORBIDDEN_PHRASES = [
  "o universo conspira",
  "energias cósmicas",
  "vibrações elevadas",
  "alinhe seus chakras",
  "lembre-se que isso é apenas um entretenimento",
  "se preferir não continuar",
  "como uma inteligência",
  "desculpe se",
  "ele vai voltar em 3 dias",
  "você vai ficar rico",
  "ele está te traindo com certeza",
] as const;

export const PLACEHOLDER_RE = /\{\{|\}\}|undefined|NaN/;

export function findForbidden(text: string): string[] {
  const lower = text.toLowerCase();
  return FORBIDDEN_PHRASES.filter((phrase) => lower.includes(phrase));
}
