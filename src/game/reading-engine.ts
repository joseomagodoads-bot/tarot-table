import { getCard } from "../data/catalog.ts";
import { getTheme } from "../data/themes.ts";
import type {
  Arcana,
  CardReading,
  DrawnCard,
  Element,
  Energy,
  Reading,
  Synergy,
  ThemeId,
} from "./types.ts";

const ELEMENT_LABEL: Record<Element, string> = {
  fogo: "fogo",
  agua: "água",
  ar: "ar",
  terra: "terra",
};

const ENERGY_LABEL: Record<Energy, string> = {
  acao: "ação",
  introspeccao: "introspecção",
  transformacao: "transformação",
};

function positionFrame(theme: ThemeId, positionLabel: string, card: Arcana, reversed: boolean): string {
  const face = reversed ? "invertida" : "de pé";
  return `${card.name} cai ${face} na posição ${positionLabel}.`;
}

function composeCardSpeech(
  card: Arcana,
  theme: ThemeId,
  positionLabel: string,
  positionHint: string,
  reversed: boolean,
): string {
  const themeCopy = reversed ? card.themes[theme].reversed : card.themes[theme].upright;
  const core = reversed ? card.reversed : card.upright;
  const keywords = card.keywords.slice(0, 3).join(", ");
  return [
    positionFrame(theme, positionLabel, card, reversed),
    `${positionHint}`,
    core,
    themeCopy,
    `Guarde estas palavras: ${keywords}. O arquétipo aqui é ${card.archetype}.`,
  ].join(" ");
}

function countBy<T extends string>(values: T[]): Record<T, number> {
  return values.reduce(
    (acc, value) => {
      acc[value] = (acc[value] ?? 0) + 1;
      return acc;
    },
    {} as Record<T, number>,
  );
}

function detectSynergies(cards: Arcana[], theme: ThemeId, picks: DrawnCard[]): Synergy[] {
  const synergies: Synergy[] = [];
  const elements = countBy(cards.map((card) => card.element));
  const energies = countBy(cards.map((card) => card.energy));
  const reversedCount = picks.filter((pick) => pick.reversed).length;
  const numbers = cards.map((card) => card.n);

  for (const element of ["fogo", "agua", "ar", "terra"] as Element[]) {
    if ((elements[element] ?? 0) === 3) {
      synergies.push({
        id: `elemento-${element}`,
        title: `Três cartas de ${ELEMENT_LABEL[element]}`,
        speech: `As três cartas respiram o mesmo elemento: ${ELEMENT_LABEL[element]}. Quando o baralho insiste num só clima, a leitura pede que você honre esse tom em vez de procurar o contrário.`,
      });
    }
  }

  const uniqueElements = new Set(cards.map((card) => card.element));
  if (uniqueElements.size === 3) {
    synergies.push({
      id: "elementos-mistos",
      title: "Elementos em conversa",
      speech:
        "Os elementos não se repetem. A tiragem mistura climas diferentes: há mais de uma verdade na mesa, e nenhuma delas cancela a outra.",
    });
  }

  if ((energies.acao ?? 0) >= 2) {
    synergies.push({
      id: "maioria-acao",
      title: "Maioria de ação",
      speech:
        "A maioria das cartas pede ação. Esperar demais agora esfria o recado; o baralho quer gesto, palavra ou passo concreto.",
    });
  }

  if ((energies.introspeccao ?? 0) >= 2) {
    synergies.push({
      id: "maioria-introspeccao",
      title: "Maioria de introspecção",
      speech:
        "A maioria das cartas pede introspecção. Forçar uma resposta externa agora embaralha o que ainda precisa ser escutado por dentro.",
    });
  }

  if ((energies.transformacao ?? 0) >= 2) {
    synergies.push({
      id: "maioria-transformacao",
      title: "Maioria de transformação",
      speech:
        "Há mais de uma carta de transformação. O ciclo não pede ajuste cosmético: pede passagem, mesmo que o nome da mudança ainda assuste.",
    });
  }

  if (reversedCount >= 2) {
    synergies.push({
      id: "maioria-invertida",
      title: "Cartas invertidas em maioria",
      speech:
        "Duas ou mais cartas vieram invertidas. O recado não está bloqueado: está pedindo revisão. Olhe o que foi adiado, invertido ou dito pela metade.",
    });
  }

  if (numbers.includes(6) && (theme === "amor" || theme === "decisao")) {
    synergies.push({
      id: "chave-enamorados",
      title: "Os Enamorados na mesa",
      speech:
        "Os Enamorados aparecem como carta-chave. Qualquer que seja o resto da tiragem, há uma escolha de valor no centro — não só um sentimento.",
    });
  }

  if (numbers.includes(16)) {
    synergies.push({
      id: "chave-torre",
      title: "A Torre na mesa",
      speech:
        "A Torre está na tiragem. Mesmo que as outras cartas sejam brandas, alguma verdade pede para cair. Não reconstrua a fachada antes de ver o chão.",
    });
  }

  if (numbers.includes(13) && numbers.includes(17)) {
    synergies.push({
      id: "morte-estrela",
      title: "Morte e Estrela",
      speech:
        "A Morte e A Estrela conversam. Um ciclo se despede, e logo depois há cura quieta. Não pule o luto, e não se esqueça da esperança.",
    });
  }

  if (numbers.includes(18) && numbers.includes(19)) {
    synergies.push({
      id: "lua-sol",
      title: "Lua e Sol",
      speech:
        "A Lua e O Sol aparecem juntos. A névoa e a clareza estão na mesma mesa: primeiro nomeie o medo, depois ande na luz.",
    });
  }

  if (numbers[0] === 0 && numbers[2] === 21) {
    synergies.push({
      id: "louco-mundo",
      title: "Do Louco ao Mundo",
      speech:
        "A primeira carta abre com O Louco e a última fecha com O Mundo. A tiragem desenha uma viagem inteira: do salto ao ciclo completo.",
    });
  }

  const first = cards[0];
  const last = cards[2];
  if (first.energy === "introspeccao" && last.energy === "acao") {
    synergies.push({
      id: "fluxo-escuta-acao",
      title: "Da escuta ao gesto",
      speech:
        "A leitura começa em introspecção e termina em ação. Primeiro entenda; depois mova. Inverter essa ordem enfraquece o recado.",
    });
  }
  if (first.energy === "acao" && last.energy === "introspeccao") {
    synergies.push({
      id: "fluxo-acao-escuta",
      title: "Do gesto à escuta",
      speech:
        "A leitura começa em ação e termina em introspecção. O impulso já aconteceu ou precisa acontecer; o fechamento pede pausa para integrar.",
    });
  }

  return synergies;
}

function composeSynthesis(
  themeLabel: string,
  cards: CardReading[],
  synergies: Synergy[],
  drawn: Arcana[],
): { title: string; speech: string } {
  const [a, b, c] = cards;
  const names = cards.map((card) => card.name).join(", ");
  const positions = cards
    .map((card) => `${card.positionLabel}: ${card.name}${card.reversed ? " invertida" : ""}`)
    .join(". ");
  const energyLine = drawn
    .map((card) => ENERGY_LABEL[card.energy])
    .join(", ");
  const synergyText =
    synergies.length > 0
      ? synergies.map((item) => item.speech).join(" ")
      : "As cartas não gritam uma única lei. Elas pedem que você leia o conjunto, sem transformar uma carta isolada em sentença.";

  const speech = [
    `A tiragem de ${themeLabel} está completa: ${names}.`,
    positions + ".",
    `Na primeira posição, ${a.name} abre o mapa. No meio, ${b.name} mostra o nó ou o pulso. No fechamento, ${c.name} aponta o tom do próximo passo.`,
    `As energias desta mesa são ${energyLine}.`,
    synergyText,
    "Nenhuma carta cancela a outra. O que você faz com o conjunto importa mais do que o medo de uma figura isolada.",
  ].join(" ");

  return {
    title: `Síntese · ${themeLabel}`,
    speech,
  };
}

export function composeReading(input: { theme: ThemeId; picks: DrawnCard[] }): Reading {
  if (input.picks.length !== 3) {
    throw new Error("A leitura precisa de exatamente três cartas.");
  }
  const unique = new Set(input.picks.map((pick) => pick.card));
  if (unique.size !== 3) {
    throw new Error("As três cartas da leitura precisam ser distintas.");
  }

  const theme = getTheme(input.theme);
  const drawn = input.picks.map((pick) => getCard(pick.card));
  const cards = input.picks.map((pick, index) => {
    const card = drawn[index];
    const position = theme.positions[index];
    const reversed = pick.reversed;
    return {
      card: card.n,
      name: card.name,
      numeral: card.numeral,
      reversed,
      orientation: reversed ? "invertida" : "normal",
      positionId: position.id,
      positionLabel: position.label,
      keywords: card.keywords,
      speech: composeCardSpeech(card, theme.id, position.label, position.hint, reversed),
    };
  }) as [CardReading, CardReading, CardReading];

  const synergies = detectSynergies(drawn, theme.id, input.picks);
  return {
    theme: theme.id,
    themeLabel: theme.label,
    cards,
    synergies,
    synthesis: composeSynthesis(theme.label, cards, synergies, drawn),
  };
}
