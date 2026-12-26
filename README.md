# Mesa de Tarot

Jogo interativo de tarot em português do Brasil. A taróloga conduz o ritual: escolhe o tema, embaralha, abre o leque, revela cada carta e fecha a síntese. Nenhuma fala ou interpretação é gerada por IA em tempo de execução.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:8080. Para repetir a mesma ordem de embaralhamento, use `?semente=42`.

## GitHub Pages

```bash
npm run build:pages
```

O site estático sai em `dist-pages/` com base `/tarot-table/`. Depois do merge na `main`, o workflow publica em https://joseomagodoads-bot.github.io/tarot-table/.

## O ritual

1. Introdução
2. Escolha do tema: Amor, Trabalho e dinheiro, Decisão e caminho, Energia geral
3. Embaralhamento determinístico a partir da semente
4. Escolha tátil de três cartas no leque
5. Revelação carta por carta, com posição e orientação
6. Síntese da tiragem e nova leitura

## Motor determinístico

| Caminho | Função |
| --- | --- |
| `src/data/catalog.ts` | 22 Arcanos Maiores com arquétipo, elemento, polaridade, energia, palavras-chave e interpretações por tema |
| `src/data/themes.ts` | Temas e posições da tiragem |
| `src/data/dialogue.ts` | Falas da taróloga por cena |
| `src/game/shuffle.ts` | Embaralhamento e orientação com semente |
| `src/game/reading-engine.ts` | Composição da leitura: carta + posição + tema + sinergias |
| `src/game/state-machine.ts` | Máquina de estados do ritual |
| `src/components/tarot-game.tsx` | Mesa, taróloga, leque, revelação e síntese |

A mesma semente, o mesmo tema e as mesmas cartas produzem sempre a mesma leitura.

## Testes

```bash
npm test
npm run typecheck
```

## Assets

Os retratos, vídeos, verso, pinturas dos arcanos e efeitos de som continuam em `public/leitura`. As vozes antigas em inglês não entram mais no ritual; a presença da taróloga agora é conduzida por diálogo em texto, com efeito de digitação.
