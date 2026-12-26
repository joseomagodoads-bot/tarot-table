import type { Elemento, MajorArcanaMeta } from "./types";

export const ICONIC_PAIRS: Record<string, string> = {
  "0-4": "Que limite te daria segurança pra tentar algo novo?",
  "0-13": "O que precisa terminar pra esse começo ter espaço?",
  "1-2": "O que você já sabe, mas ainda não disse em voz alta?",
  "1-7": "Qual ideia você consegue testar ainda hoje?",
  "2-18": "O que vale perguntar antes de tirar conclusões do silêncio?",
  "3-4": "Que limite ajudaria você a continuar cuidando disso?",
  "4-16": "O que daria pra mudar antes de chegar ao limite?",
  "5-15": "Quanto dessa vontade é sua e quanto é obrigação?",
  "6-11": "Qual escolha continuaria justa se os papéis se invertessem?",
  "6-15": "Se você pudesse escolher sem medo de perder, o que faria?",
  "6-18": "Que dúvida precisaria esclarecer antes de dizer sim?",
  "7-12": "O que você ganharia se esperasse um pouco antes de agir?",
  "8-16": "Como você pode se proteger sem reagir no impulso?",
  "9-17": "Que esperança volta quando você tem um tempo a sós?",
  "9-19": "O que ficou mais claro depois de um tempo em silêncio?",
  "10-13": "Que parte dessa história você prefere não repetir?",
  "10-15": "Em que momento você costuma ceder ao mesmo impulso?",
  "11-16": "Que acordo já precisa ser revisto?",
  "11-20": "Que parte do que aconteceu cabe a você reparar?",
  "12-13": "O que você deixaria de esperar se encerrasse essa fase?",
  "13-16": "O que você quer preservar mesmo que muita coisa mude?",
  "13-19": "O que fica mais leve quando você imagina o fim dessa fase?",
  "17-19": "Que pequena melhora você consegue reconhecer hoje?",
  "18-19": "Qual fato mudou a primeira impressão que você teve?",
};

export function pairKey(a: number, b: number): string {
  return `${Math.min(a, b)}-${Math.max(a, b)}`;
}

const impulso = "Antes de agir, como você explicaria o que quer em uma frase?";
const cuidado = "Que gesto faria você se sentir mais à vontade agora?";
const pausa = "Se a emoção baixar um pouco, você ainda vai querer agir assim?";
const pratica = "Como testar essa ideia sem ter que decidir tudo hoje?";
const ritmo = "Qual passo cabe de verdade na sua semana?";
const conversa = "Se pudesse falar sem receio, o que você diria?";

export const ELEMENT_PAIRS: Record<string, string> = {
  "fogo+ar": impulso,
  "ar+fogo": impulso,
  "agua+terra": cuidado,
  "terra+agua": cuidado,
  "fogo+agua": pausa,
  "agua+fogo": pausa,
  "ar+terra": pratica,
  "terra+ar": pratica,
  "fogo+fogo": "O que ainda faria sentido amanhã, passada a empolgação?",
  "agua+agua": "Qual dos sentimentos está falando mais alto agora?",
  "ar+ar": "Que dúvida você conseguiria resolver com uma pergunta direta?",
  "terra+terra": "O que na sua rotina ainda funciona e merece ficar?",
  "fogo+terra": ritmo,
  "terra+fogo": ritmo,
  "agua+ar": conversa,
  "ar+agua": conversa,
};

export function buildSynergyBridge(
  cardA: MajorArcanaMeta,
  cardB: MajorArcanaMeta,
): string {
  return (
    ICONIC_PAIRS[pairKey(cardA.id, cardB.id)] ??
    ELEMENT_PAIRS[`${cardA.elemento}+${cardB.elemento}`]
  );
}

export function dominantElement(elements: Elemento[]): Elemento {
  const counts: Record<Elemento, number> = {
    fogo: 0,
    agua: 0,
    ar: 0,
    terra: 0,
  };
  for (const element of elements) counts[element] += 1;
  return (Object.entries(counts) as Array<[Elemento, number]>).sort(
    (a, b) => b[1] - a[1],
  )[0][0];
}
