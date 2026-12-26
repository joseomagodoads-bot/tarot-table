import { useEffect, useMemo, useRef, useState } from "react";
import { sceneLine, shuffleAside } from "@/data/dialogue";
import { THEMES, getTheme } from "@/data/themes";
import { playSample, playTone, unlockAudio } from "@/game/audio";
import { createInitialState, reduceGame, type GameEvent, type GameState } from "@/game/state-machine";
import type { ThemeId } from "@/game/types";
import { assetUrl } from "@/lib/asset-url";
import { DialogueBox } from "./dialogue-box";
import { TarotCard } from "./tarot-card";

type Portrait = "look" | "speak" | "smile" | "down" | "scene";

function portraitFor(phase: GameState["phase"], speaking: boolean): Portrait {
  if (phase === "intro") return "scene";
  if (phase === "embaralhamento") return "down";
  if (phase === "sintese") return "smile";
  if (speaking) return "speak";
  return "look";
}

function portraitSrc(portrait: Portrait): string {
  if (portrait === "scene") return assetUrl("leitura/scene.jpg");
  if (portrait === "speak") return assetUrl("leitura/face-speak.jpg");
  if (portrait === "smile") return assetUrl("leitura/face-smile.jpg");
  if (portrait === "down") return assetUrl("leitura/face-down.jpg");
  return assetUrl("leitura/face-look.jpg");
}

if (typeof document !== "undefined") {
  document.documentElement.style.setProperty(
    "--card-back",
    `url("${assetUrl("leitura/card-back.jpg")}")`,
  );
}

function readSeed(): number {
  if (typeof window === "undefined") return 20261226;
  const raw = new URLSearchParams(window.location.search).get("semente");
  const parsed = raw ? Number(raw) : NaN;
  if (Number.isFinite(parsed) && parsed > 0) return parsed >>> 0;
  return (Date.now() ^ 0x9e3779b9) >>> 0;
}

export function TarotGame() {
  const [state, setState] = useState<GameState>(() => createInitialState(20261226));
  const [soundOn, setSoundOn] = useState(true);
  const [dialogue, setDialogue] = useState(() => sceneLine("intro", 20261226));
  const [awaitingFlip, setAwaitingFlip] = useState(false);
  const [shuffleTick, setShuffleTick] = useState(0);
  const shuffleAudio = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const seed = readSeed();
    setState(createInitialState(seed));
    setDialogue(sceneLine("intro", seed));
  }, []);

  const theme = state.theme ? getTheme(state.theme) : null;
  const portrait = portraitFor(state.phase, true);
  const showShuffleVideo = state.phase === "embaralhamento";
  const showTalkVideo = state.phase === "intro" || state.phase === "tema" || state.phase === "revelacao" || state.phase === "sintese";

  const fanCards = useMemo(() => state.deck.order, [state.deck.order]);

  function dispatch(event: GameEvent) {
    setState((current) => reduceGame(current, event));
  }

  function stopShuffleSound() {
    if (!shuffleAudio.current) return;
    shuffleAudio.current.pause();
    shuffleAudio.current.currentTime = 0;
    shuffleAudio.current = null;
  }

  useEffect(() => {
    return () => stopShuffleSound();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => undefined);
  }, [showShuffleVideo, showTalkVideo, state.phase]);

  useEffect(() => {
    if (state.phase !== "embaralhamento") {
      stopShuffleSound();
      return;
    }
    setDialogue(shuffleAside(state.seed));
    setShuffleTick(0);
    shuffleAudio.current = playSample(assetUrl("leitura/sfx-shuffle.mp3"), soundOn, 0.28, true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 400 : 2800;
    const tick = window.setInterval(() => setShuffleTick((value) => value + 1), 180);
    const done = window.setTimeout(() => {
      window.clearInterval(tick);
      stopShuffleSound();
      dispatch({ type: "EMBARALHAMENTO_CONCLUIDO" });
    }, duration);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(done);
      stopShuffleSound();
    };
  }, [state.phase, state.seed, soundOn]);

  useEffect(() => {
    if (state.phase === "escolha") {
      setDialogue(sceneLine("escolha", state.seed));
    }
    if (state.phase === "revelacao") {
      setAwaitingFlip(true);
      setDialogue(sceneLine("revelacao", state.seed, { revealIndex: state.revealIndex }));
    }
    if (state.phase === "sintese" && state.reading) {
      setDialogue(state.reading.synthesis.speech);
    }
    if (state.phase === "tema") {
      setDialogue(sceneLine("tema", state.seed));
    }
  }, [state.phase, state.revealIndex, state.reading, state.seed]);

  async function startRitual() {
    await unlockAudio();
    playTone("click", soundOn);
    dispatch({ type: "COMECAR" });
  }

  function chooseTheme(themeId: ThemeId) {
    playTone("click", soundOn);
    dispatch({ type: "ESCOLHER_TEMA", theme: themeId });
  }

  function pickCard(card: number) {
    if (state.picks.some((pick) => pick.card === card) || state.picks.length >= 3) return;
    playSample(assetUrl("leitura/sfx-place.mp3"), soundOn, 0.5);
    playTone("click", soundOn);
    dispatch({ type: "PUXAR_CARTA", card });
  }

  function revealCurrent() {
    if (state.phase !== "revelacao" || !state.reading || !awaitingFlip) return;
    playTone("flip", soundOn);
    playSample(assetUrl("leitura/sfx-place.mp3"), soundOn, 0.45);
    setAwaitingFlip(false);
    setDialogue(state.reading.cards[state.revealIndex].speech);
  }

  function afterCardSpeech() {
    if (state.phase !== "revelacao" || awaitingFlip) return;
    playTone("click", soundOn);
    dispatch({ type: "REVELAR_PROXIMA" });
  }

  function newReading() {
    playTone("reveal", soundOn);
    dispatch({ type: "NOVA_TIRAGEM" });
  }

  function restart() {
    stopShuffleSound();
    playTone("click", soundOn);
    dispatch({ type: "REINICIAR" });
    setAwaitingFlip(false);
    setDialogue(sceneLine("intro", state.seed));
  }

  const pickedIds = new Set(state.picks.map((pick) => pick.card));
  const revealedCount = state.phase === "sintese" ? 3 : state.phase === "revelacao" ? (awaitingFlip ? state.revealIndex : state.revealIndex + 1) : 0;

  return (
    <main className="game" data-phase={state.phase}>
      <header className="topbar">
        <div>
          <p className="eyebrow">Mesa de Tarot</p>
          <h1>Leitura em três cartas</h1>
        </div>
        <div className="top-actions">
          <button type="button" className="icon-btn" onClick={() => setSoundOn((value) => !value)} aria-pressed={soundOn}>
            {soundOn ? "Som ligado" : "Som desligado"}
          </button>
          <button type="button" className="icon-btn" onClick={restart}>
            Recomeçar
          </button>
        </div>
      </header>

      <div className="stage">
        <section className="reader" aria-label="Taróloga">
          {showShuffleVideo ? (
            <video
              ref={videoRef}
              className="reader-media"
              src={assetUrl("leitura/shuffle.mp4")}
              poster={assetUrl("leitura/face-down.jpg")}
              muted
              playsInline
              loop
            />
          ) : showTalkVideo ? (
            <video
              ref={videoRef}
              className="reader-media"
              src={assetUrl("leitura/talk.mp4")}
              poster={portraitSrc(portrait)}
              muted
              playsInline
              loop
            />
          ) : (
            <img className="reader-media" src={portraitSrc(portrait)} alt="A taróloga à mesa, sob a luz das velas" />
          )}
          <div className="reader-veil" />
        </section>

        <section className="table" aria-label="Mesa">
          <div className="table-glow" />
          {theme && (
            <p className="theme-chip">
              {theme.label}
              <span>{theme.positions.map((position) => position.label).join(" · ")}</span>
            </p>
          )}

          {(state.phase === "intro" || state.phase === "tema") && (
            <div className="idle-deck" aria-hidden="true">
              {Array.from({ length: 7 }, (_, index) => (
                <span key={index} className="idle-card" style={{ ["--i" as string]: index }} />
              ))}
            </div>
          )}

          {state.phase === "embaralhamento" && (
            <div className="shuffle-stage" aria-live="polite">
              <div className={`shuffle-hands ${shuffleTick % 2 === 0 ? "cut-a" : "cut-b"}`}>
                <div className="shuffle-pile left">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={`l-${index}`} className="shuffle-card" style={{ ["--i" as string]: index }} />
                  ))}
                </div>
                <div className="shuffle-pile right">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={`r-${index}`} className="shuffle-card" style={{ ["--i" as string]: index }} />
                  ))}
                </div>
              </div>
              <p>Embaralhando o baralho…</p>
            </div>
          )}

          {state.phase === "escolha" && (
            <>
              <div className="slots">
                {[0, 1, 2].map((index) => {
                  const pick = state.picks[index];
                  return (
                    <div key={index} className="slot">
                      <p>{theme?.positions[index].label}</p>
                      {pick ? (
                        <TarotCard card={pick.card} faceUp={false} size="slot" />
                      ) : (
                        <div className="slot-empty">{index + 1}</div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="fan" role="list">
                {fanCards.map((card) => {
                  const taken = pickedIds.has(card);
                  return (
                    <div key={card} className="fan-item">
                      <TarotCard
                        card={card}
                        faceUp={false}
                        size="fan"
                        dimmed={taken}
                        selected={taken}
                        disabled={taken || state.picks.length >= 3}
                        onClick={() => pickCard(card)}
                      />
                    </div>
                  );
                })}
              </div>
              <p className="pick-count">Cartas escolhidas: {state.picks.length} de 3</p>
            </>
          )}

          {(state.phase === "revelacao" || state.phase === "sintese") && state.reading && (
            <div className="reveal-board">
              {state.reading.cards.map((card, index) => {
                const faceUp = index < revealedCount;
                const current = state.phase === "revelacao" && index === state.revealIndex && awaitingFlip;
                return (
                  <div key={card.card} className={`reveal-slot ${current ? "is-current" : ""}`}>
                    <p>{card.positionLabel}</p>
                    <TarotCard
                      card={card.card}
                      faceUp={faceUp}
                      reversed={card.reversed}
                      size={state.phase === "sintese" ? "slot" : current ? "hero" : "slot"}
                      onClick={current ? revealCurrent : undefined}
                    />
                    {faceUp && (
                      <div className="card-meta">
                        <strong>
                          {card.numeral} · {card.name}
                        </strong>
                        <span>{card.reversed ? "Invertida" : "Normal"}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {state.phase === "sintese" && state.reading && (
            <div className="synthesis-panel">
              <h2>{state.reading.synthesis.title}</h2>
              {state.reading.synergies.length > 0 && (
                <ul>
                  {state.reading.synergies.map((item) => (
                    <li key={item.id}>{item.title}</li>
                  ))}
                </ul>
              )}
              <button type="button" className="primary-btn" onClick={newReading}>
                Nova tiragem
              </button>
            </div>
          )}
        </section>
      </div>

      <footer className="dock">
        {state.phase === "intro" && (
          <>
            <DialogueBox text={dialogue} hint="Toque na fala para acelerar." locked />
            <button type="button" className="primary-btn" onClick={() => void startRitual()}>
              Sentar à mesa
            </button>
          </>
        )}

        {state.phase === "tema" && (
          <>
            <DialogueBox text={dialogue} hint="Escolha o tema da leitura." locked />
            <div className="theme-grid">
              {THEMES.map((item) => (
                <button key={item.id} type="button" className="theme-btn" onClick={() => chooseTheme(item.id)}>
                  <strong>{item.label}</strong>
                  <span>{item.prompt}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {state.phase === "embaralhamento" && (
          <DialogueBox text={dialogue} hint="O baralho está sendo misturado." locked />
        )}

        {state.phase === "escolha" && (
          <DialogueBox
            text={dialogue}
            hint={`Puxe ${3 - state.picks.length} carta${3 - state.picks.length === 1 ? "" : "s"} na fileira.`}
            locked
          />
        )}

        {state.phase === "revelacao" && (
          <DialogueBox
            text={dialogue}
            hint={awaitingFlip ? "Toque na carta em destaque para virá-la." : "Toque para seguir à próxima carta."}
            onAdvance={awaitingFlip ? revealCurrent : afterCardSpeech}
            advanceLabel={awaitingFlip ? "Virar a carta" : state.revealIndex === 2 ? "Ver a síntese" : "Próxima carta"}
          />
        )}

        {state.phase === "sintese" && (
          <DialogueBox text={dialogue} hint="A mesa está fechada. Você pode pedir outra leitura." locked />
        )}
      </footer>
    </main>
  );
}
