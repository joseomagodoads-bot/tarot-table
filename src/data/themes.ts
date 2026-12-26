import type { Theme, ThemeId } from "../game/types.ts";

export const THEMES: Theme[] = [
  {
    id: "amor",
    label: "Amor",
    prompt: "O que o coração precisa ver com clareza agora.",
    positions: [
      {
        id: "situacao",
        label: "Situação",
        hint: "Onde o vínculo está de verdade.",
      },
      {
        id: "entre",
        label: "Entre vocês",
        hint: "O que circula, o que trava, o que pede nome.",
      },
      {
        id: "caminho",
        label: "Caminho",
        hint: "O gesto que o amor pede em seguida.",
      },
    ],
  },
  {
    id: "trabalho",
    label: "Trabalho e dinheiro",
    prompt: "O mapa do ofício, do recurso e da troca.",
    positions: [
      {
        id: "situacao",
        label: "Situação",
        hint: "O terreno atual do trabalho e do dinheiro.",
      },
      {
        id: "obstaculo",
        label: "Obstáculo",
        hint: "O que impede o fluxo de andar.",
      },
      {
        id: "conselho",
        label: "Conselho",
        hint: "A postura mais lúcida daqui para frente.",
      },
    ],
  },
  {
    id: "decisao",
    label: "Decisão e caminho",
    prompt: "Quando há uma encruzilhada e o passo ainda não foi dado.",
    positions: [
      {
        id: "passado",
        label: "Passado",
        hint: "O que trouxe você até esta porta.",
      },
      {
        id: "presente",
        label: "Presente",
        hint: "O ponto exato em que a escolha respira.",
      },
      {
        id: "futuro",
        label: "Futuro",
        hint: "A direção que se abre se o passo for consciente.",
      },
    ],
  },
  {
    id: "energia",
    label: "Energia geral",
    prompt: "O clima da sua vida agora, sem recortar um único tema.",
    positions: [
      {
        id: "passado",
        label: "Passado",
        hint: "A maré que ainda ecoa.",
      },
      {
        id: "presente",
        label: "Presente",
        hint: "O que está vivo neste instante.",
      },
      {
        id: "futuro",
        label: "Futuro",
        hint: "O movimento que já se anuncia.",
      },
    ],
  },
];

export function getTheme(id: ThemeId): Theme {
  const theme = THEMES.find((item) => item.id === id);
  if (!theme) {
    throw new Error(`Tema desconhecido: ${id}`);
  }
  return theme;
}
