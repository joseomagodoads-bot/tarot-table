#!/usr/bin/env node
/**
 * As vozes antigas em inglês não fazem parte do ritual atual.
 * A Mesa de Tarot conduz a leitura com diálogo determinístico em pt-BR,
 * sem chamadas a modelo de linguagem ou TTS em tempo de execução.
 */
console.error(
  "generate-voice.mjs está desativado: o jogo não usa voz gerada nem IA para montar a leitura.",
);
process.exit(1);
