import type { Elemento, MajorArcanaMeta } from "./types";

export const ICONIC_PAIRS: Record<string, string> = {
  "0-4":
    "O impulso livre bate de frente com a necessidade de estrutura. Um pede salto, o outro pede chão.",
  "0-13":
    "O encerramento limpo abre um salto genuíno para o novo. Soltar o velho é o que libera o passo.",
  "1-2":
    "Agir e observar precisam conversar. O que você já sabe por intuição agora pede movimento concreto.",
  "1-7":
    "Há execução rápida e foco total. A janela pede aceleração com direção, não pressa cega.",
  "2-18":
    "Há muito silêncio e entrelinha. Sua intuição está captando o que ninguém falou em voz alta.",
  "3-4":
    "Parceria ou construção sólida só se sustenta quando entrega e limite andam juntos.",
  "4-16":
    "O controle rígido está rachando. Segurar à força só aumenta o estrago.",
  "5-15":
    "Há conflito entre o que se espera de você e o desejo ou apego real que puxa por baixo.",
  "6-11":
    "A escolha afetiva ou de vida exige critério frio e honestidade total, sem romantizar o meio-termo.",
  "6-15":
    "Atração forte misturada com apego ou jogo de poder. Intensidade não é o mesmo que cuidado.",
  "6-18":
    "O vínculo está envolto em dúvida ou projeção. Clarifique antes de prometer qualquer coisa.",
  "7-12":
    "Há pé no acelerador com freio de mão puxado. Primeiro solte a trava, depois corra.",
  "8-16":
    "Você aguenta o tranco da verdade sem precisar explodir junto. Firmeza calma segura o impacto.",
  "9-17":
    "O retiro necessário traz cura silenciosa e visão limpa. O silêncio aqui trabalha a seu favor.",
  "9-19":
    "A resposta que você buscava no silêncio finalmente fica óbvia à luz do dia.",
  "10-13":
    "A virada de ciclo é inevitável. O velho não volta ao formato anterior.",
  "10-15":
    "O padrão repetitivo está em loop. Só quebra quando você muda a sua resposta habitual.",
  "11-16":
    "A verdade cai de uma vez para acertar as contas e encerrar o desequilíbrio.",
  "11-20":
    "Há acerto de contas maduro: colher exatamente o que foi plantado, sem maquiagem.",
  "12-13":
    "Acaba a espera passiva. Soltar o que estava pendurado libera o caminho.",
  "13-16":
    "Ruptura dupla: o que já estava condenado cai de vez para limpar o terreno.",
  "13-19":
    "Há alívio rápido depois do corte. O que parecia perda vira leveza.",
  "17-19":
    "Alinhamento raro de clareza, cura e abertura concreta. Dá para andar com os pés no chão.",
  "18-19":
    "Neblina e clareza na mesma mesa. Parte da história já está escancarada; falta parar de maquiar o resto.",
};

export const ELEMENT_PAIRS: Record<string, string> = {
  "fogo+ar":
    "O fogo e o ar aqui se alimentam — isso acelera a situação e pede decisão rápida.",
  "ar+fogo":
    "O fogo e o ar aqui se alimentam — isso acelera a situação e pede decisão rápida.",
  "agua+terra":
    "Água e terra se nutrem — existe base real para consolidar, desde que haja constância.",
  "terra+agua":
    "Água e terra se nutrem — existe base real para consolidar, desde que haja constância.",
  "fogo+agua":
    "Fogo e água fervem juntos — há atrito direto entre o que você sente e o impulso de agir.",
  "agua+fogo":
    "Fogo e água fervem juntos — há atrito direto entre o que você sente e o impulso de agir.",
  "ar+terra":
    "Ar e terra geram atrito — cabeça acelerada travando na hora de colocar no chão.",
  "terra+ar":
    "Ar e terra geram atrito — cabeça acelerada travando na hora de colocar no chão.",
  "fogo+fogo":
    "Dois fogos na mesa amplificam o impulso. Sem um limite claro, a chama come o próprio pavio.",
  "agua+agua":
    "Duas águas na mesa amplificam o sentimento. Sem margem, a emoção transborda e embaralha o juízo.",
  "ar+ar":
    "Dois ares na mesa amplificam o pensamento. A cabeça acelera e o corpo fica para trás.",
  "terra+terra":
    "Duas terras na mesa amplificam o concreto. O risco é endurecer demais e perder o movimento.",
  "fogo+terra":
    "Fogo e terra pedem obra: o impulso só vira resultado se ganhar forma e prazo.",
  "terra+fogo":
    "Fogo e terra pedem obra: o impulso só vira resultado se ganhar forma e prazo.",
  "agua+ar":
    "Água e ar misturam sentimento e palavra. O que não for dito com clareza vira névoa.",
  "ar+agua":
    "Água e ar misturam sentimento e palavra. O que não for dito com clareza vira névoa.",
};

export function pairKey(a: number, b: number): string {
  return `${Math.min(a, b)}-${Math.max(a, b)}`;
}

export function buildSynergyBridge(
  cardA: MajorArcanaMeta,
  cardB: MajorArcanaMeta,
): string {
  const iconic = ICONIC_PAIRS[pairKey(cardA.id, cardB.id)];
  if (iconic) return iconic;
  const key = `${cardA.elemento}+${cardB.elemento}`;
  const elemental = ELEMENT_PAIRS[key];
  if (elemental) return elemental;
  return `As cartas ${cardA.nome} e ${cardB.nome} se puxam e pedem leitura conjunta, não isolada.`;
}

export function dominantElement(elements: Elemento[]): Elemento {
  const counts: Record<Elemento, number> = { fogo: 0, agua: 0, ar: 0, terra: 0 };
  for (const element of elements) counts[element] += 1;
  return (Object.entries(counts) as Array<[Elemento, number]>).sort(
    (a, b) => b[1] - a[1],
  )[0][0];
}
