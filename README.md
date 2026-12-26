# Mesa de Tarot

Jogo cinematográfico de tarot em tela cheia, em português do Brasil. A leitura é 100% determinística: perguntas, cartas escolhidas no leque e uma semente opcional (`/?semente=42`) definem as três cartas e o texto. Nada é gerado por modelo enquanto a tiragem roda.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:8080. O jogo começa em silêncio.

## GitHub Pages

```bash
npm run build:pages
```

A saída fica em `dist-pages/` com base `/tarot-table/`. O workflow `.github/workflows/pages.yml` publica no push da `main`.

## Testes

```bash
npm test
npm run typecheck
npm run test:e2e
npm run build
npm run build:pages
```

`npm test` percorre os 486 caminhos da árvore de perguntas, confere determinismo, espelhamento das respostas e a auditoria de áudio/IA.
