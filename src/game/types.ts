export type Element = "fogo" | "agua" | "ar" | "terra";
export type Polarity = "ativa" | "receptiva" | "limiar";
export type Energy = "acao" | "introspeccao" | "transformacao";
export type ThemeId = "amor" | "trabalho" | "decisao" | "energia";
export type Orientation = "normal" | "invertida";

export type ThemeCopy = {
  upright: string;
  reversed: string;
};

export type Arcana = {
  n: number;
  numeral: string;
  name: string;
  nameEn: string;
  archetype: string;
  element: Element;
  polarity: Polarity;
  energy: Energy;
  keywords: string[];
  upright: string;
  reversed: string;
  themes: Record<ThemeId, ThemeCopy>;
};

export type ThemePosition = {
  id: string;
  label: string;
  hint: string;
};

export type Theme = {
  id: ThemeId;
  label: string;
  prompt: string;
  positions: [ThemePosition, ThemePosition, ThemePosition];
};

export type DrawnCard = {
  card: number;
  reversed: boolean;
};

export type ShuffledDeck = {
  seed: number;
  order: number[];
  reversed: boolean[];
};

export type CardReading = {
  card: number;
  name: string;
  numeral: string;
  reversed: boolean;
  orientation: Orientation;
  positionId: string;
  positionLabel: string;
  keywords: string[];
  speech: string;
};

export type Synergy = {
  id: string;
  title: string;
  speech: string;
};

export type Reading = {
  theme: ThemeId;
  themeLabel: string;
  cards: [CardReading, CardReading, CardReading];
  synergies: Synergy[];
  synthesis: {
    title: string;
    speech: string;
  };
};

export type GamePhase =
  | "intro"
  | "tema"
  | "embaralhamento"
  | "escolha"
  | "revelacao"
  | "sintese"
  | "nova_tiragem";
