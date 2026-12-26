# Mesa de Tarot

Jogo de cartas em português para celular e computador. Você escolhe um dos seis temas, responde a quatro perguntas e toca no baralho para embaralhar. Há onze cartas no leque e três posições na mesa.

## Como jogar

1. Toque em uma carta ou arraste-a para cima. Ela fica de costas na mesa.
2. Toque na carta colocada para virá-la. A leitura aparece junto da ilustração. Toque na imagem para ampliá-la.
3. Escolha a próxima carta quando quiser. Uma carta aberta pode ser revista a qualquer momento.
4. Depois da terceira carta, abra a síntese. Você pode rever as três interpretações ou iniciar uma nova tiragem.

As teclas Tab, Enter e Espaço também permitem jogar. O botão de ondas controla a voz e o alto-falante controla os efeitos. Na abertura, toque em **Testar voz** para ouvir uma amostra. Se o navegador oferecer várias vozes em português, selecione uma delas para ouvir a diferença. A escolha vale durante a sessão. O jogo prioriza as vozes brasileiras identificadas como naturais ou aprimoradas. O timbre depende das vozes disponíveis no aparelho. Se faltar uma voz compatível, a leitura segue em texto.

Quando a voz informa a posição das palavras, o jogo narra o parágrafo de uma vez e acompanha cada frase com um destaque. Nos outros aparelhos, a narração segue frase a frase. O convite para puxar a primeira carta espera o fim do embaralhamento. Avançar ou ocultar a página interrompe a fala em andamento.

As 22 cartas saem na posição normal, inclusive na ampliação e na revisão. Em O Enforcado, a figura pendurada pelo pé faz parte da ilustração.

Os quatro efeitos de cartas e sino estão em `public/leitura/sfx/`. O jogo não reproduz os vídeos antigos de fundo.

## Motor

A leitura é determinística. O tema, as quatro respostas, a semente opcional (`/?semente=42`) e as posições tocadas até cada virada definem o resultado. `readNextCard` só calcula as cartas efetivamente viradas. A síntese só é gerada após a terceira. A mudança no sorteio pode produzir outras cartas para sementes de versões anteriores.

## Desenvolvimento

Use Node 22 atualizado ou mais recente. Execute `npm ci` e `npm run dev` e abra [localhost:8080](http://localhost:8080).

- `npm test` verifica os 486 caminhos com duas sementes, as combinações de cartas e a integridade de cada etapa.
- `npm run typecheck` verifica os tipos.
- `npm run test:e2e` percorre os seis temas no computador e no celular com uma voz de teste e verifica arraste e revisão. Para os testes de navegador instale o Chromium com `npx playwright install chromium`.
- `npm run build:pages` gera `dist-pages/` com a base `/tarot-table/`. Em seguida, `npm run test:pages` verifica o jogo e os arquivos nessa subpasta.

O fluxo em `.github/workflows/pages.yml` tenta publicar os envios para `main`. A publicação depende de o GitHub Pages estar habilitado para GitHub Actions nas configurações do repositório.
