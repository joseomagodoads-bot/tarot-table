import type { GamePhase, ThemeId } from "../game/types.ts";
import { pickIndex } from "../game/rng.ts";

const INTRO = [
  "Sente-se. Eu embaralho, você escolhe, e eu leio uma carta de cada vez.",
  "A mesa já está posta. Quando quiser, a gente começa o ritual com calma.",
  "Olhe para mim. Isto não é sorteio apressado. É uma conversa em três cartas.",
];

const TEMA = [
  "Antes de eu misturar o baralho, me diga o que pesa. Amor, trabalho, decisão ou a energia geral.",
  "Toda leitura precisa de um norte. Escolha o tema, e eu embaralho com essa intenção.",
  "O baralho escuta melhor quando a pergunta tem chão. Qual é o seu tema agora?",
];

const EMBARALHAR = [
  "Deixe eu embaralhar devagar. As cartas precisam reconhecer a sua mão.",
  "Enquanto eu misturo o baralho, pense no tema. Não peça um final. Peça a verdade.",
  "O corte é seu por dentro. Eu só preparo o caminho para a sua escolha.",
];

const ESCOLHA = [
  "A fileira está aberta. Puxe três cartas, uma de cada vez. A primeira, a do meio e a do fechamento.",
  "Não escolha pela pressa. Deixe a mão ir até a carta que te chama.",
  "Três cartas. Sem espiar o futuro. Só o gesto de puxar.",
];

const REVELAR = [
  "Vamos virar a primeira. Respire. Eu leio o que ela mostra nesta posição.",
  "Agora a do meio. É aqui que muita gente desvia o olhar.",
  "A última. Depois dela, eu junto as três e fecho a mesa.",
];

const SINTESE = [
  "As três estão na mesa. Nenhuma cancela a outra. Vamos olhar o conjunto.",
  "A leitura fecha quando as cartas conversam entre si. Escute o mapa inteiro.",
  "Pronto. O baralho mostrou o chão. O passo continua sendo seu.",
];

const THEME_ACK: Record<ThemeId, string> = {
  amor: "Amor, então. Vou embaralhar com o vínculo, o desejo e a verdade no centro.",
  trabalho: "Trabalho e dinheiro. Vou ler o ofício, o obstáculo e o conselho sem rodeio.",
  decisao: "Decisão e caminho. Passado, presente e o passo que se abre.",
  energia: "Energia geral. Vamos ver a maré da sua vida, sem recortar um único assunto.",
};

export function sceneLine(phase: GamePhase, seed: number, extra?: { theme?: ThemeId; revealIndex?: number }): string {
  switch (phase) {
    case "intro":
      return INTRO[pickIndex(seed, INTRO.length)];
    case "tema":
      return TEMA[pickIndex(seed + 3, TEMA.length)];
    case "embaralhamento":
      return extra?.theme ? THEME_ACK[extra.theme] : EMBARALHAR[pickIndex(seed + 5, EMBARALHAR.length)];
    case "escolha":
      return ESCOLHA[pickIndex(seed + 7, ESCOLHA.length)];
    case "revelacao": {
      const index = extra?.revealIndex ?? 0;
      return REVELAR[Math.min(index, REVELAR.length - 1)];
    }
    case "sintese":
    case "nova_tiragem":
      return SINTESE[pickIndex(seed + 11, SINTESE.length)];
    default:
      return INTRO[0];
  }
}

export function shuffleAside(seed: number): string {
  return EMBARALHAR[pickIndex(seed + 19, EMBARALHAR.length)];
}
