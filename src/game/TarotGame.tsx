import { useEffect, useMemo, useRef, useState } from "react";
import { ASSETS, assetUrl } from "@/lib/tarot/assets";
import { PROFILES, getProfile } from "@/lib/tarot/questions";
import { parseSeedFromSearch, runReading } from "@/lib/tarot/reading";
import type {
  AnswerIds,
  FanIndices,
  ProfileId,
  ReadingResult,
} from "@/lib/tarot/types";
import "./game.css";

type Phase =
  | "INTRO"
  | "ESCOLHA_TEMA"
  | "ANAMNESE_P1"
  | "ANAMNESE_P2"
  | "ANAMNESE_P3"
  | "ANAMNESE_P4"
  | "EMBARALHAMENTO"
  | "ESCOLHA_MESA"
  | "REVELACAO_1"
  | "REVELACAO_2"
  | "REVELACAO_3"
  | "SINTESE_FINAL"
  | "NOVA_TIRAGEM";

type Clip = "talk" | "shuffle" | "deal" | "still";

const ANAMNESE: Phase[] = [
  "ANAMNESE_P1",
  "ANAMNESE_P2",
  "ANAMNESE_P3",
  "ANAMNESE_P4",
];

function useTypewriter(text: string, resetKey: string) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setShown("");
    setDone(false);
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (!text) {
      setDone(true);
      return;
    }
    let index = 0;
    timerRef.current = window.setInterval(() => {
      index += 1;
      setShown(text.slice(0, index));
      if (index >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDone(true);
      }
    }, 16);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [text, resetKey]);

  function complete() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setShown(text);
    setDone(true);
  }

  return { shown, done, complete };
}

export function TarotGame() {
  const [phase, setPhase] = useState<Phase>("INTRO");
  const [profileId, setProfileId] = useState<ProfileId | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [reading, setReading] = useState<ReadingResult | null>(null);
  const [revealed, setRevealed] = useState(0);
  const [clip, setClip] = useState<Clip>("still");
  const talkRef = useRef<HTMLVideoElement | null>(null);
  const shuffleRef = useRef<HTMLVideoElement | null>(null);
  const dealRef = useRef<HTMLVideoElement | null>(null);
  const seed = useMemo(
    () =>
      typeof window === "undefined"
        ? undefined
        : parseSeedFromSearch(window.location.search),
    [],
  );

  const profile = profileId ? getProfile(profileId) : null;
  const questionIndex = ANAMNESE.indexOf(phase);
  const question = profile && questionIndex >= 0 ? profile.questions[questionIndex] : null;

  const line = useMemo(() => {
    if (phase === "INTRO") {
      return "Senta. Eu leio três cartas, uma de cada vez. Primeiro me diz o que te trouxe até esta mesa.";
    }
    if (phase === "ESCOLHA_TEMA") {
      return "Qual história você quer colocar na mesa agora?";
    }
    if (question) return question.prompt;
    if (phase === "EMBARALHAMENTO") {
      return reading?.openingLine ?? reading?.shuffleLine ?? "Vou embaralhar.";
    }
    if (phase === "ESCOLHA_MESA") {
      return "O leque está aberto. Escolhe três cartas, uma por uma. A mão também lê.";
    }
    if (phase === "REVELACAO_1") return reading?.cardReadings[0] ?? "";
    if (phase === "REVELACAO_2") return reading?.cardReadings[1] ?? "";
    if (phase === "REVELACAO_3") return reading?.cardReadings[2] ?? "";
    if (phase === "SINTESE_FINAL" || phase === "NOVA_TIRAGEM") {
      return reading?.finalSynthesis ?? "";
    }
    return "";
  }, [phase, question, reading]);

  const type = useTypewriter(line, `${phase}-${answers.join(".")}-${revealed}`);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        type.complete();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [type]);

  useEffect(() => {
    const nodes: Record<Exclude<Clip, "still">, HTMLVideoElement | null> = {
      talk: talkRef.current,
      shuffle: shuffleRef.current,
      deal: dealRef.current,
    };
    (Object.keys(nodes) as Array<Exclude<Clip, "still">>).forEach((key) => {
      const node = nodes[key];
      if (!node) return;
      node.muted = true;
      if (clip === key) {
        if (key !== "talk") node.currentTime = 0;
        node.loop = key !== "deal";
        void node.play().catch(() => undefined);
      } else {
        node.pause();
      }
    });
  }, [clip]);

  useEffect(() => {
    if (phase !== "EMBARALHAMENTO") return;
    setClip("shuffle");
    const timer = window.setTimeout(() => {
      setPhase("ESCOLHA_MESA");
      setClip("talk");
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function resetAll() {
    setPhase("ESCOLHA_TEMA");
    setProfileId(null);
    setAnswers([]);
    setPicked([]);
    setReading(null);
    setRevealed(0);
    setClip("talk");
  }

  function chooseTheme(id: ProfileId) {
    setProfileId(id);
    setAnswers([]);
    setPicked([]);
    setReading(null);
    setRevealed(0);
    setPhase("ANAMNESE_P1");
    setClip("talk");
  }

  function chooseAnswer(optionId: string) {
    const nextAnswers = [...answers, optionId];
    setAnswers(nextAnswers);
    if (nextAnswers.length < 4) {
      setPhase(ANAMNESE[nextAnswers.length]);
      return;
    }
    if (!profileId) return;
    const result = runReading({
      profileId,
      answerIds: nextAnswers as unknown as AnswerIds,
      pickedFanIndices: [0, 1, 2],
      seedInput: seed,
    });
    setReading({ ...result, openingLine: result.openingLine });
    setPhase("EMBARALHAMENTO");
  }

  function pickFan(index: number) {
    if (phase !== "ESCOLHA_MESA" || picked.includes(index) || picked.length >= 3) {
      return;
    }
    const next = [...picked, index];
    setPicked(next);
    if (next.length === 3 && profileId) {
      const result = runReading({
        profileId,
        answerIds: answers as unknown as AnswerIds,
        pickedFanIndices: next as unknown as FanIndices,
        seedInput: seed,
      });
      setReading(result);
      setRevealed(0);
      setPhase("REVELACAO_1");
      setClip("deal");
    }
  }

  function advanceReveal() {
    if (!type.done) {
      type.complete();
      return;
    }
    if (phase === "REVELACAO_1") {
      setRevealed(1);
      setPhase("REVELACAO_2");
      setClip("deal");
      return;
    }
    if (phase === "REVELACAO_2") {
      setRevealed(2);
      setPhase("REVELACAO_3");
      setClip("deal");
      return;
    }
    if (phase === "REVELACAO_3") {
      setRevealed(3);
      setPhase("SINTESE_FINAL");
      setClip("talk");
    }
  }

  useEffect(() => {
    if (phase === "REVELACAO_1") setRevealed(1);
    if (phase === "REVELACAO_2") setRevealed(2);
    if (phase === "REVELACAO_3") setRevealed(3);
  }, [phase]);

  const showFan = phase === "ESCOLHA_MESA";
  const showSlots =
    phase === "REVELACAO_1" ||
    phase === "REVELACAO_2" ||
    phase === "REVELACAO_3" ||
    phase === "SINTESE_FINAL" ||
    phase === "NOVA_TIRAGEM";
  const showShuffle = phase === "EMBARALHAMENTO";
  const focusSlot =
    phase === "REVELACAO_1" ? 0 : phase === "REVELACAO_2" ? 1 : phase === "REVELACAO_3" ? 2 : -1;

  const showChoices =
    type.done &&
    (phase === "ESCOLHA_TEMA" ||
      phase === "ANAMNESE_P1" ||
      phase === "ANAMNESE_P2" ||
      phase === "ANAMNESE_P3" ||
      phase === "ANAMNESE_P4");

  return (
    <main
      className="game"
      data-phase={phase}
      data-testid="tarot-game"
      onClick={() => {
        if (!type.done) type.complete();
      }}
    >
      <img
        className={clip === "still" || phase === "INTRO" ? "stage-still on" : "stage-still"}
        src={assetUrl(ASSETS.scene)}
        alt=""
      />
      <video
        ref={talkRef}
        className={clip === "talk" ? "stage-video on" : "stage-video"}
        src={assetUrl(ASSETS.talk)}
        poster={assetUrl(ASSETS.scene)}
        muted
        playsInline
        preload="auto"
      />
      <video
        ref={shuffleRef}
        className={clip === "shuffle" ? "stage-video on" : "stage-video"}
        src={assetUrl(ASSETS.shuffle)}
        muted
        playsInline
        preload="auto"
      />
      <video
        ref={dealRef}
        className={clip === "deal" ? "stage-video on" : "stage-video"}
        src={assetUrl(ASSETS.deal)}
        muted
        playsInline
        preload="auto"
      />
      <div className="candle-glow" />

      <div className="hud">
        <button
          type="button"
          aria-label="Reiniciar tiragem"
          data-testid="reset-reading"
          onClick={(event) => {
            event.stopPropagation();
            resetAll();
          }}
        >
          ↺
        </button>
      </div>

      <section
        className={showFan ? "table-layer interactive" : "table-layer"}
        data-testid="table-layer"
      >
        {showShuffle && (
          <div className="shuffle-deck" data-testid="shuffle-deck" aria-hidden="true">
            <span style={{ backgroundImage: `url(${assetUrl(ASSETS.cardBack)})` }} />
            <span style={{ backgroundImage: `url(${assetUrl(ASSETS.cardBack)})` }} />
            <span style={{ backgroundImage: `url(${assetUrl(ASSETS.cardBack)})` }} />
          </div>
        )}

        {showFan && (
          <div className="fan" data-testid="card-fan">
            {Array.from({ length: 11 }, (_, index) => (
              <button
                key={index}
                type="button"
                className={picked.includes(index) ? "fan-card picked" : "fan-card"}
                style={{ ["--fan-i" as string]: index }}
                data-testid={`fan-card-${index}`}
                aria-label={`Carta ${index + 1} do leque`}
                onClick={(event) => {
                  event.stopPropagation();
                  pickFan(index);
                }}
              >
                <img src={assetUrl(ASSETS.cardBack)} alt="" />
              </button>
            ))}
          </div>
        )}

        {showSlots && reading && profile && (
          <div className="slots" data-testid="card-slots">
            {reading.spread.map((item, index) => {
              const isRevealed = index < revealed;
              const focus = focusSlot === index;
              return (
                <figure
                  key={`${item.card.id}-${index}`}
                  className={
                    focus ? "slot focus" : revealed > 0 && !focus && phase !== "SINTESE_FINAL"
                      ? "slot dim"
                      : "slot"
                  }
                  data-testid={`slot-${index}`}
                >
                  <div className="slot-card">
                    <div
                      className={
                        isRevealed
                          ? item.orientacao === "invertida"
                            ? "flip revealed reversed"
                            : "flip revealed"
                          : "flip"
                      }
                    >
                      <div className="flip-face back">
                        <img src={assetUrl(ASSETS.cardBack)} alt="" />
                      </div>
                      <div className="flip-face front">
                        <img
                          src={assetUrl(ASSETS.card(item.card.id))}
                          alt={item.card.nome}
                        />
                      </div>
                    </div>
                  </div>
                  <figcaption className="slot-label">
                    {profile.positions[index]}
                    {isRevealed
                      ? ` · ${item.card.nome}${item.orientacao === "invertida" ? " invertida" : ""}`
                      : ""}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </section>

      <section className="dialogue" data-testid="dialogue" aria-live="polite">
        <p className="who">A taróloga</p>
        <p className="line" data-testid="dialogue-line">
          {type.shown}
        </p>

        {phase === "INTRO" && type.done && (
          <button
            type="button"
            className="continue"
            data-testid="sit-down"
            onClick={(event) => {
              event.stopPropagation();
              setPhase("ESCOLHA_TEMA");
              setClip("talk");
            }}
          >
            Sentar à mesa
          </button>
        )}

        {showChoices && phase === "ESCOLHA_TEMA" && (
          <div className="choices themes" data-testid="theme-choices">
            {PROFILES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="choice"
                data-testid={`theme-${item.id}`}
                onClick={(event) => {
                  event.stopPropagation();
                  chooseTheme(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {showChoices && question && (
          <div className="choices" data-testid="question-choices">
            {question.options.map((option) => (
              <button
                key={option.id}
                type="button"
                className="choice"
                data-testid={`option-${option.id}`}
                onClick={(event) => {
                  event.stopPropagation();
                  chooseAnswer(option.id);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {phase === "ESCOLHA_MESA" && (
          <p className="hint" data-testid="pick-hint">
            {picked.length}/3 cartas escolhidas
          </p>
        )}

        {(phase === "REVELACAO_1" ||
          phase === "REVELACAO_2" ||
          phase === "REVELACAO_3") &&
          type.done && (
            <button
              type="button"
              className="continue"
              data-testid="continue-reading"
              onClick={(event) => {
                event.stopPropagation();
                advanceReveal();
              }}
            >
              {phase === "REVELACAO_3" ? "Ver a síntese" : "Próxima carta"}
            </button>
          )}

        {phase === "SINTESE_FINAL" && type.done && (
          <button
            type="button"
            className="continue"
            data-testid="new-reading"
            onClick={(event) => {
              event.stopPropagation();
              setPhase("NOVA_TIRAGEM");
              resetAll();
            }}
          >
            Nova tiragem
          </button>
        )}
      </section>
    </main>
  );
}
