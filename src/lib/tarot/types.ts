export type Elemento = "fogo" | "agua" | "ar" | "terra";
export type Polaridade = "abertura" | "tensao" | "transicao" | "estrutura";
export type Orientacao = "normal" | "invertida";
export type ModoInversao =
  | "bloqueada"
  | "internalizada"
  | "excesso"
  | "atraso"
  | "resistencia";

export type ProfileId =
  | "amor_indefinido"
  | "ex_reconciliacao"
  | "relacionamento_atual"
  | "dinheiro_carreira"
  | "decisao_encruzilhada"
  | "autoconhecimento_bloqueio";

export type ThemeGroup = "amor" | "trabalho" | "decisao_eu";

export type MajorArcanaMeta = {
  id: number;
  nome: string;
  numeral: string;
  elemento: Elemento;
  polaridade: Polaridade;
  modoInversao: ModoInversao;
  affinities: ProfileId[];
};

export type CardBoosts = Record<number, number>;

export type PlayerStateVector = {
  tensao: number;
  agencia: number;
  clareza: number;
  subperfil: string;
  eixoDor: string;
  cardBoosts: CardBoosts;
  mirrorPhrases: string[];
};

export type QuestionOption = {
  id: string;
  label: string;
  subperfil?: string;
  eixoDor?: string;
  tensao: number;
  agencia: number;
  clareza: number;
  cardBoosts: CardBoosts;
  mirror: string;
};

export type Question = {
  id: string;
  prompt: string;
  options: [QuestionOption, QuestionOption, QuestionOption];
};

export type ProfileDef = {
  id: ProfileId;
  label: string;
  group: ThemeGroup;
  subperfis: [string, string, string];
  positions: [string, string, string];
  questions: [Question, Question, Question, Question];
};

export type DrawnCard = {
  card: MajorArcanaMeta;
  orientacao: Orientacao;
};

export type AnswerIds = [string, string, string, string];
export type FanIndices = [number, number, number];

export type ReadingResult = {
  profileId: ProfileId;
  answerIds: AnswerIds;
  pickedFanIndices: FanIndices;
  seedInput: string;
  vector: PlayerStateVector;
  openingLine: string;
  shuffleLine: string;
  positions: [string, string, string];
  spread: DrawnCard[];
  cardReadings: [string, string, string];
  finalSynthesis: string;
  reversedCount: number;
};
