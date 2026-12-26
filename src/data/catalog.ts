export const POSITIONS = ["Situation", "Between you", "The way forward"] as const;

export const INTROS = [
  "Come closer. I will open three cards. The situation, what sits between you, and the way forward.",
  "Sit. The deck already set aside a spread that is only yours. I will read it one card at a time.",
  "Look at me. This is not a lucky draw. It is a three-step map of your love.",
  "Come in. I shuffle with relationship, desire, and truth in mind. Then I explain each card.",
  "Stay with me a moment. Three cards. Where you are, what is stuck, and where this can go.",
  "I can feel the weight of this question. Let me draw the map slowly, and I will tell you.",
  "No rush. The first card is now. The second is the middle. The third is what to do with it.",
  "Enough. I will read the love as it is, not as you hope it will be.",
];

export const SHUFFLES = [
  "Let me shuffle slowly. The cards need to recognize you.",
  "I mix the deck with care. The right reading rises on its own.",
  "While I move the cards, think of the person. Do not ask for an ending. Ask for the truth.",
  "The deck opened. Now I place them on the table, one by one.",
];

export const OUTROS = [
  "That is the map. Three cards, one order. The rest is not magic. It is what you do with it.",
  "The reading is closed. Keep the situation, the middle, and the way forward. If you need to, talk to them today.",
  "Do not ask the deck to decide for you. It showed the ground. The step is yours.",
  "Look at the three together. None of them cancels the others. The love here is the sum of them.",
  "I am done. If it stung, it touched something true. Go back to the middle card.",
  "It is on the table. Situation, what is between you, and the way forward. Sit again when you want another spread.",
  "This combination did not come up by chance. Take the third card's advice into real life.",
  "That is all. The deck has spoken. Now it is a conversation between people, not cards.",
];

export type Arcana = {
  n: number;
  numeral: string;
  name: string;
  keywords: string;
  line: string;
  glyph: string;
};

export const DECK: Arcana[] = [
  {
    n: 0,
    numeral: "0",
    name: "The Fool",
    keywords: "a start without a net",
    line: "The Fool. Love wants a beginning without a safety net. You hold back because you are afraid of looking reckless.",
    glyph: "M32 12a4 4 0 1 1 .1 0M32 20v14M24 28l8 6 8-8M26 52l6-12 6 12",
  },
  {
    n: 1,
    numeral: "I",
    name: "The Magician",
    keywords: "use what you already have",
    line: "The Magician. You already have the words. What is missing is using them, instead of waiting for a perfect sign.",
    glyph: "M32 8v40M18 22h28M22 14l10 8 10-8M20 48h24",
  },
  {
    n: 2,
    numeral: "II",
    name: "The High Priestess",
    keywords: "what was never said",
    line: "The High Priestess. Something is being kept. The silence between you already says what the mouth avoids.",
    glyph: "M40 18a10 10 0 1 0 0 20 8 8 0 1 1 0-20M18 50h28",
  },
  {
    n: 3,
    numeral: "III",
    name: "The Empress",
    keywords: "care you can touch",
    line: "The Empress. Affection is asking for real care. Presence, warmth, time. Not only a promise.",
    glyph: "M32 46c0-12 10-16 10-26a10 10 0 0 0-20 0c0 10 10 14 10 26M20 48h24",
  },
  {
    n: 4,
    numeral: "IV",
    name: "The Emperor",
    keywords: "an agreement, not control",
    line: "The Emperor. Someone is holding too tight. Love here needs an agreement, not control.",
    glyph: "M16 26h32v22H16zM22 26l10-12 10 12M24 36h16M24 42h10",
  },
  {
    n: 5,
    numeral: "V",
    name: "The Hierophant",
    keywords: "commitment",
    line: "The Hierophant. This relationship has reached commitment. It may be a serious ask, or other people's opinions weighing on you.",
    glyph: "M32 10v28M22 20h20M18 44c6-6 22-6 28 0M24 50h16",
  },
  {
    n: 6,
    numeral: "VI",
    name: "The Lovers",
    keywords: "a choice, not fate",
    line: "The Lovers. This is not blind fate. It is a choice. Both paths are still open.",
    glyph: "M18 46V28c0-8 6-12 14-12s14 4 14 12v18M32 16v30M22 46h20",
  },
  {
    n: 7,
    numeral: "VII",
    name: "The Chariot",
    keywords: "go to them",
    line: "The Chariot. Stop waiting. Whoever wants this love has to go to the person and speak plainly.",
    glyph: "M14 34h36l-4 12H18zM22 34V22h20v12M32 22v24",
  },
  {
    n: 8,
    numeral: "VIII",
    name: "Strength",
    keywords: "a calm grip",
    line: "Strength. Jealousy and fear are not beaten by shouting. They give way to calm, held firmly.",
    glyph: "M20 32c0-8 8-14 12-14s12 6 12 14-8 14-12 14-12-6-12-14M32 18c6 4 10 8 10 14M22 46c6-4 14-4 20 0",
  },
  {
    n: 9,
    numeral: "IX",
    name: "The Hermit",
    keywords: "room to understand",
    line: "The Hermit. One of you needs room. Here, solitude is for understanding. Not for disappearing.",
    glyph: "M32 10l6 8h-12zM32 18v22M26 50l6-10 6 10M40 24h8l-4 8",
  },
  {
    n: 10,
    numeral: "X",
    name: "Wheel of Fortune",
    keywords: "the cycle turned",
    line: "Wheel of Fortune. The cycle turned. What was stuck between you is moving again.",
    glyph: "M32 12a20 20 0 1 1-0.1 0M32 20a12 12 0 1 0 .1 0M32 8v8M32 48v8M12 32h8M44 32h8",
  },
  {
    n: 11,
    numeral: "XI",
    name: "Justice",
    keywords: "a straight conversation",
    line: "Justice. The conversation has to be straight. No half-truth. Balance asks for honesty.",
    glyph: "M32 12v36M18 20h28M18 20l-6 12h12zM46 20l-6 12h12zM26 50h12",
  },
  {
    n: 12,
    numeral: "XII",
    name: "The Hanged Man",
    keywords: "another way of looking",
    line: "The Hanged Man. What is stuck is the way you look at it. The same story, seen from another angle, changes.",
    glyph: "M18 14h28M32 14v10M32 24a8 8 0 1 1-0.1 0M24 48l8-10 8 10",
  },
  {
    n: 13,
    numeral: "XIII",
    name: "Death",
    keywords: "the end of a form",
    line: "Death. A chapter closes. It is not a punishment. It is the end of an old way of loving.",
    glyph: "M12 40h40M16 40c4-14 28-14 32 0M32 16v14M26 18h12",
  },
  {
    n: 14,
    numeral: "XIV",
    name: "Temperance",
    keywords: "two rhythms",
    line: "Temperance. Your rhythms are different. It works if you mix them slowly, without forcing the pace.",
    glyph: "M16 22h12v16H16zM36 30h12v16H36zM28 26c8 4 8 12 0 16",
  },
  {
    n: 15,
    numeral: "XV",
    name: "The Devil",
    keywords: "desire and a chain",
    line: "The Devil. There is attraction, and there is a chain. See what is desire, and what is a habit that holds you.",
    glyph: "M22 18h20v14H22zM20 32h24v8H20zM24 40v8M40 40v8M18 22l-6-8M46 22l6-8",
  },
  {
    n: 16,
    numeral: "XVI",
    name: "The Tower",
    keywords: "a truth that falls",
    line: "The Tower. A truth is going to fall all at once. It hurts, and it clears what was false.",
    glyph: "M24 50V18l8-8 8 8v32M18 28l28 16M20 16l6 8",
  },
  {
    n: 17,
    numeral: "XVII",
    name: "The Star",
    keywords: "quiet hope",
    line: "The Star. After the shock, a quiet hope remains. The love can still heal.",
    glyph: "M32 8l3 12 12 3-12 3-3 12-3-12-12-3 12-3zM18 48h28",
  },
  {
    n: 18,
    numeral: "XVIII",
    name: "The Moon",
    keywords: "do not decide in the dark",
    line: "The Moon. There is fog. Fear, imagination, something you cannot see. Do not decide this love in the dark.",
    glyph: "M38 14a14 14 0 1 0 0 24 11 11 0 1 1 0-24M22 48c4-6 16-6 20 0M28 50c2-3 6-3 8 0",
  },
  {
    n: 19,
    numeral: "XIX",
    name: "The Sun",
    keywords: "in the open",
    line: "The Sun. Clarity. What is good shows in the light. A meeting with nowhere to hide.",
    glyph: "M32 20a10 10 0 1 1-0.1 0M32 6v6M32 46v6M12 32h6M46 32h6M16 16l4 4M44 44l4 4M44 16l-4 4M16 48l4-4",
  },
  {
    n: 20,
    numeral: "XX",
    name: "Judgement",
    keywords: "answer for real",
    line: "Judgement. Someone is being called to answer. If forgiveness comes, it has to be conscious.",
    glyph: "M32 8c8 6 8 14 0 18-8-4-8-12 0-18M24 28h16v16H24zM28 50h8M20 36h-6M44 36h6",
  },
  {
    n: 21,
    numeral: "XXI",
    name: "The World",
    keywords: "a closed cycle",
    line: "The World. The cycle closes cleanly. This relationship finds its place, with no piece missing.",
    glyph: "M32 10a18 22 0 1 1-0.1 0M32 18a10 14 0 1 0 .1 0M32 14v28",
  },
];

export type Plan = {
  cards: [number, number, number];
  intro: number;
  shuffle: number;
  outro: number;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const PLAN_COUNT = 400;

export const PLANS: Plan[] = (() => {
  const rand = mulberry32(20261226);
  const seen = new Set<string>();
  const plans: Plan[] = [];
  const size = DECK.length;
  while (plans.length < PLAN_COUNT) {
    const a = Math.floor(rand() * size);
    const b = Math.floor(rand() * size);
    const c = Math.floor(rand() * size);
    if (a === b || a === c || b === c) continue;
    const key = `${a}.${b}.${c}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const id = plans.length;
    plans.push({
      cards: [a, b, c],
      intro: id % INTROS.length,
      shuffle: id % SHUFFLES.length,
      outro: id % OUTROS.length,
    });
  }
  return plans;
})();
