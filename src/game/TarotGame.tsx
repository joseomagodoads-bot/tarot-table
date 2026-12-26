import { useEffect, useRef, useState } from "react";
import { ASSETS, assetUrl } from "@/lib/tarot/assets";
import { PROFILES } from "@/lib/tarot/questions";
import { buildOpeningLine } from "@/lib/tarot/narrative";
import {
  buildVector,
  parseSeedFromSearch,
  readNextCard,
} from "@/lib/tarot/reading";
import type { AnswerIds, ProfileDef } from "@/lib/tarot/types";
import { Backs, CardArt, Table, ordinal } from "./Table";
import { Compass, Icon, Seal, themeIcons } from "./Arcana";
import { useTableAudio } from "./useTableAudio";
import { voiceKey } from "./narrator";
import "./game.css";

const themes = [
  "Um novo amor",
  "Reconciliação",
  "Vida a dois",
  "Trabalho e dinheiro",
  "Uma decisão difícil",
  "Bloqueios pessoais",
];
const welcome =
  "Pense no que trouxe você até aqui. Vamos abrir uma carta de cada vez.";
const prompt = "O que você quer entender hoje?";
const invitation = (index: number) =>
  [
    "Escolha sua primeira carta.",
    "Agora, puxe a segunda carta.",
    "Escolha a última carta da leitura.",
  ][index];

type Step =
  | "intro"
  | "themes"
  | "question"
  | "deck"
  | "shuffle"
  | "table"
  | "turn"
  | "reading"
  | "summary";
type Session = {
  step: Step;
  line: string;
  profile: ProfileDef;
  answers: string[];
  picks: number[];
  result: ReturnType<typeof readNextCard>;
  focus: number;
  reviewFrom?: "summary" | "table" | "turn";
};
const start: Session = {
  step: "intro",
  line: welcome,
  profile: PROFILES[0],
  answers: [],
  picks: [],
  focus: 0,
  result: { spread: [], cardReadings: [], finalSynthesis: "" },
};

function ReadingText({ text, active }: { text: string; active: string }) {
  const at = active ? text.indexOf(active) : -1;
  return (
    <p className="reading-text" aria-live="polite" data-testid="dialogue-line">
      {at === -1 ? (
        text
      ) : (
        <>
          {text.slice(0, at)}
          <span className="spoken">{active}</span>
          {text.slice(at + active.length)}
        </>
      )}
    </p>
  );
}

export function TarotGame() {
  const [session, setSession] = useState(start);
  const { step, profile, answers, picks, result, focus, line, reviewFrom } =
    session;
  const { spread, cardReadings, finalSynthesis } = result;
  const audio = useTableAudio();
  const zoom = useRef<HTMLDialogElement>(null);
  const board = step === "table" || step === "turn";
  const conversation =
    step === "intro" || step === "themes" || step === "question";
  const current = spread[focus];
  const face =
    step === "intro"
      ? ASSETS.scene
      : step === "themes"
        ? ASSETS.faceSmile
        : ASSETS.faceLook;
  const speech =
    step === "deck" ? line + " Toque no baralho para embaralhar." : line;
  const question = profile.questions[answers.length];
  const readingTitle = current?.card.nome;
  const tell = useRef(audio.tell);

  useEffect(() => {
    tell.current = audio.tell;
  }, [audio.tell]);

  useEffect(() => {
    if (step !== "shuffle") return;
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    const timeout = window.setTimeout(
      () => {
        setSession((prev) =>
          prev.step === "shuffle"
            ? { ...prev, step: "table", line: invitation(0) }
            : prev,
        );
        tell.current(invitation(0));
      },
      reduced ? 150 : 1320,
    );
    return () => window.clearTimeout(timeout);
  }, [step]);
  function go(
    changes: Partial<Session> & { step: Step; line: string },
    say = changes.line,
  ) {
    setSession({ ...session, ...changes });
    audio.tell(say);
  }
  function reset() {
    audio.stopEffects();
    go({ ...start, step: "themes", line: prompt });
  }
  function choose(profile: ProfileDef) {
    go({
      step: "question",
      profile,
      answers: [],
      line: profile.questions[0].prompt,
    });
  }
  function answer(id: string) {
    const next = [...answers, id];
    if (next.length < 4) {
      go({
        step: "question",
        answers: next,
        line: profile.questions[next.length].prompt,
      });
      return;
    }
    const opening = buildOpeningLine(
      profile,
      buildVector(profile.id, next as AnswerIds),
    );
    go(
      { step: "deck", answers: next, line: opening },
      opening + " Toque no baralho para embaralhar.",
    );
  }
  function back() {
    if (step === "themes") return go(start, "");
    if (!answers.length) return reset();
    const prior = answers.slice(0, -1);
    go({
      step: "question",
      answers: prior,
      line: profile.questions[prior.length].prompt,
    });
  }
  function shuffle() {
    audio.play("shuffle");
    go({ step: "shuffle", line: "" });
  }
  function pick(index: number) {
    if (step !== "table" || picks.includes(index) || picks.length >= 3) return;
    audio.play("draw");
    go({
      step: "turn",
      picks: [...picks, index],
      line: "Toque na carta para virar.",
    });
  }
  function flip() {
    if (step !== "turn" || picks.length !== spread.length + 1) return;
    const next = readNextCard({
      profileId: profile.id,
      answerIds: answers as AnswerIds,
      pickedFanIndices: picks,
      seedInput: parseSeedFromSearch(window.location.search),
    });
    const index = picks.length - 1;
    audio.play("flip");
    go({
      step: "reading",
      result: next,
      focus: index,
      line: next.cardReadings[index],
      reviewFrom: undefined,
    });
  }
  function inspect(index: number) {
    if (!spread[index] || (!board && step !== "summary")) return;
    go({
      step: "reading",
      focus: index,
      line: cardReadings[index],
      reviewFrom:
        step === "summary" ? "summary" : step === "turn" ? "turn" : "table",
    });
  }
  function advance() {
    if (reviewFrom === "turn")
      return go({
        step: "turn",
        reviewFrom: undefined,
        line: "Toque na carta para virar.",
      });
    if (spread.length === 3) {
      go({ step: "summary", reviewFrom: undefined, line: finalSynthesis });
      return;
    }
    go({
      step: "table",
      reviewFrom: undefined,
      line: invitation(spread.length),
    });
  }
  const goLabel = reviewFrom
    ? "Voltar à mesa"
    : spread.length === 3
      ? "Ver a leitura completa"
      : "Escolher a " + ordinal[spread.length] + " carta";
  const toggleVoice = audio.voice ? "Desativar narração" : "Ativar narração";
  const toggleSound = audio.sound ? "Desativar efeitos" : "Ativar efeitos";
  const replay = (
    <button
      className="round replay"
      type="button"
      data-testid="replay-voice"
      onClick={() =>
        audio.voice ? audio.tell(speech) : audio.toggleVoice(speech)
      }
      title="Ouvir de novo"
      aria-label="Ouvir de novo"
    >
      <Icon name="replay" />
    </button>
  );

  return (
    <main
      className={"tarot " + (conversation ? "salon" : "cloth")}
      data-phase={step}
      data-testid="tarot-game"
    >
      {conversation ? (
        <div className="reader" aria-hidden="true">
          <img key={face} src={assetUrl(face)} alt="" />
        </div>
      ) : (
        <Compass />
      )}
      <div className="dust" aria-hidden="true" />
      <header className="controls">
        {step === "intro" ? (
          <span />
        ) : (
          <div className="brand">
            {["themes", "question", "deck"].includes(step) ? (
              <button
                type="button"
                className="round"
                onClick={back}
                aria-label="Voltar"
              >
                <Icon name="back" />
              </button>
            ) : (
              <Seal />
            )}
            <span>Mesa de Tarot</span>
          </div>
        )}
        <div className="settings">
          <button
            type="button"
            className={"round " + (audio.speaking ? "listening" : "")}
            aria-label={toggleVoice}
            title={toggleVoice}
            aria-pressed={audio.voice}
            data-testid="voice-toggle"
            onClick={() => audio.toggleVoice(speech)}
          >
            <Icon name={audio.voice ? "voice" : "silent"} />
          </button>
          <button
            type="button"
            className="round"
            aria-pressed={audio.sound}
            aria-label={toggleSound}
            title={toggleSound}
            data-testid="sound-toggle"
            onClick={audio.toggleSound}
          >
            <Icon name={audio.sound ? "sound" : "mute"} />
          </button>
          {step !== "intro" && step !== "themes" && (
            <button
              type="button"
              className="round"
              aria-label="Reiniciar tiragem"
              title="Reiniciar tiragem"
              data-testid="reset-reading"
              onClick={reset}
            >
              <Icon name="reset" />
            </button>
          )}
        </div>
      </header>
      {audio.warning && (
        <div className="voice-warning" role="status">
          {audio.warning}
        </div>
      )}
      {step === "intro" && (
        <section className="intro salon-copy" data-testid="dialogue">
          <div className="title-art">
            <Compass />
            <div className="teaser">
              <Backs />
            </div>
          </div>
          <div className="eyebrow framed">
            <i />
            Três arcanos
            <i />
          </div>
          <h1>
            Mesa <em>de</em> Tarot
          </h1>
          <p className="invitation" data-testid="dialogue-line">
            {welcome}
          </p>
          <button
            className="gold"
            type="button"
            data-testid="sit-down"
            onClick={reset}
          >
            Sentar à mesa
          </button>
          <div className="voice-options">
            <button
              type="button"
              className="start-voice"
              aria-pressed={audio.voice}
              onClick={() => audio.toggleVoice(welcome)}
            >
              <Icon name={audio.voice ? "voice" : "silent"} />
              {audio.voice ? "Com narração" : "Sem narração"}
            </button>
            {audio.voice && (
              <>
                {audio.choices.length > 1 && (
                  <select
                    aria-label="Escolher voz da leitura"
                    value={voiceKey(audio.selected)}
                    onChange={(e) => audio.chooseVoice(e.target.value, welcome)}
                  >
                    {audio.choices.map((voice) => (
                      <option key={voiceKey(voice)} value={voiceKey(voice)}>
                        {voice.name}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  className="start-voice"
                  type="button"
                  aria-label="Testar voz"
                  title="Testar voz"
                  onClick={() => audio.tell(welcome)}
                >
                  <Icon name="replay" />
                  {audio.choices.length <= 1 && "Testar voz"}
                </button>
              </>
            )}
          </div>
        </section>
      )}
      {(step === "themes" || step === "question") && (
        <section
          className="conversation salon-copy"
          data-testid="dialogue"
          key={profile.id + answers.length + step}
        >
          <div className="dialogue-heading">
            <p className="eyebrow">
              {step === "themes"
                ? "A taróloga"
                : themes[PROFILES.indexOf(profile)]}
            </p>
            {replay}
          </div>
          <h2 data-testid="dialogue-line" aria-live="polite">
            {line}
          </h2>
          {step === "themes" ? (
            <div className="themes" data-testid="theme-choices">
              {PROFILES.map((p, i) => (
                <button
                  className="choice"
                  key={p.id}
                  type="button"
                  data-testid={"theme-" + p.id}
                  title={p.label}
                  onClick={() => choose(p)}
                >
                  <Icon name={themeIcons[i]} />
                  {themes[i]}
                </button>
              ))}
            </div>
          ) : (
            <>
              <div
                className="progress"
                aria-label={"Pergunta " + (answers.length + 1) + " de 4"}
              >
                {profile.questions.map((q, i) => (
                  <i key={q.id} className={i <= answers.length ? "lit" : ""} />
                ))}
                <span>{answers.length + 1} / 4</span>
              </div>
              <div className="options" data-testid="question-choices">
                {question.options.map((option) => (
                  <button
                    className="choice"
                    key={option.id}
                    type="button"
                    data-testid={"option-" + option.id}
                    onClick={() => answer(option.id)}
                  >
                    <i />
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      )}
      {(step === "deck" || step === "shuffle") && (
        <section className="deck-stage" data-testid="dialogue">
          <p className="eyebrow framed">
            <i />
            Sua tiragem
            <i />
          </p>
          <p className="opening" data-testid="dialogue-line" aria-live="polite">
            {step === "shuffle" ? "Embaralhando…" : line}
          </p>
          <button
            type="button"
            className="deck"
            data-testid="shuffle-deck"
            aria-label="Embaralhar as cartas"
            disabled={step === "shuffle"}
            onClick={shuffle}
          >
            <span className="stack">
              <Backs count={8} />
            </span>
            <span className="eyebrow">
              {step === "shuffle" ? "" : "Toque para embaralhar"}
            </span>
          </button>
        </section>
      )}
      {board && (
        <section className="board">
          <div className="instructions" data-testid="dialogue">
            <p className="eyebrow framed">
              <i />
              Carta {spread.length + 1} de 3<i />
            </p>
            <h2 data-testid="dialogue-line" aria-live="polite">
              {line}
            </h2>
            <p className="small" data-testid="pick-hint">
              {step === "turn"
                ? profile.positions[spread.length]
                : "Toque ou arraste para cima"}
            </p>
          </div>
          <Table
            picks={picks}
            spread={spread}
            positions={profile.positions}
            summary={false}
            pick={pick}
            flip={flip}
            inspect={inspect}
          />
        </section>
      )}
      {step === "reading" && current && (
        <section className="reading">
          <button
            className={"turn-card" + (reviewFrom ? " revisiting" : "")}
            onClick={() => zoom.current?.showModal()}
            type="button"
            aria-label={"Ampliar " + readingTitle}
          >
            <div
              className="flipper"
              onAnimationEnd={(e) => {
                if (e.animationName === "unveil" && !reviewFrom)
                  audio.play("chime");
              }}
            >
              <div className="reverse">
                <Backs count={1} />
              </div>
              <div className="front">
                <CardArt item={current} focus />
              </div>
            </div>
          </button>
          <div className="interpretation" data-testid="dialogue">
            <div className="dialogue-heading">
              <span className="eyebrow">Carta {focus + 1} de 3</span>
              {replay}
            </div>
            <h2>{readingTitle}</h2>
            <ReadingText text={line} active={audio.activeLine} />
            <button
              className="gold"
              type="button"
              data-testid="continue-reading"
              onClick={advance}
            >
              {goLabel}
            </button>
          </div>
          <dialog
            ref={zoom}
            className="magnify"
            aria-label={"Detalhes de " + readingTitle}
            onClick={() => zoom.current?.close()}
          >
            <CardArt item={current} />
            <button type="button" className="round" aria-label="Fechar">
              <Icon name="close" />
            </button>
          </dialog>
        </section>
      )}
      {step === "summary" && (
        <section className="summary" data-testid="dialogue">
          <div className="eyebrow framed">
            <i />
            Sua leitura
            <i />
          </div>
          <Table
            picks={picks}
            spread={spread}
            positions={profile.positions}
            summary
            pick={pick}
            flip={flip}
            inspect={inspect}
          />
          <p className="review-hint">
            Toque em uma carta para rever a leitura.
          </p>
          <div className="conclusion">
            <div className="dialogue-heading">
              <h2>As três cartas</h2>
              {replay}
            </div>
            <ReadingText text={line} active={audio.activeLine} />
          </div>
          <button
            className="gold"
            type="button"
            data-testid="new-reading"
            onClick={reset}
          >
            Nova tiragem
          </button>
        </section>
      )}
      {!conversation && step !== "summary" && (
        <div
          className={"guide" + (audio.speaking ? " speaking" : "")}
          aria-hidden="true"
        >
          <img
            src={assetUrl(audio.speaking ? ASSETS.faceSpeak : ASSETS.faceLook)}
            alt=""
          />
          <span>
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      )}
    </main>
  );
}
