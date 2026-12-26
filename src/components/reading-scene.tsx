import { useEffect, useRef, useState } from "react";
import {
  DECK,
  INTROS,
  OUTROS,
  PLAN_COUNT,
  PLANS,
  SHUFFLES,
  type Plan,
} from "@/data/catalog";

type Clip = "talk" | "shuffle" | "deal";

type Beat = {
  line: string;
  audio: string;
  clip: Clip;
  revealed: number;
};

function makeBeats(plan: Plan): Beat[] {
  const drawn = plan.cards.map((index) => DECK[index]);
  return [
    {
      line: INTROS[plan.intro],
      audio: `/leitura/voice/i${plan.intro}.mp3`,
      clip: "talk",
      revealed: 0,
    },
    {
      line: SHUFFLES[plan.shuffle],
      audio: `/leitura/voice/s${plan.shuffle}.mp3`,
      clip: "shuffle",
      revealed: 0,
    },
    ...drawn.map((card, index) => ({
      line: card.line,
      audio: `/leitura/voice/c${card.n}.mp3`,
      clip: "deal" as const,
      revealed: index + 1,
    })),
    {
      line: OUTROS[plan.outro],
      audio: `/leitura/voice/o${plan.outro}.mp3`,
      clip: "talk",
      revealed: 3,
    },
  ];
}

export function ReadingScene() {
  const [phase, setPhase] = useState<"invite" | "run" | "end">("invite");
  const [beatIndex, setBeatIndex] = useState(0);
  const [planId, setPlanId] = useState(0);
  const [beats, setBeats] = useState<Beat[]>(() => makeBeats(PLANS[0]));
  const [clip, setClip] = useState<Clip>("talk");
  const beatsRef = useRef(beats);
  const beatRef = useRef(0);
  const lastPlan = useRef(-1);
  const voiceRef = useRef<HTMLAudioElement | null>(null);
  const shuffleSfxRef = useRef<HTMLAudioElement | null>(null);
  const talkRef = useRef<HTMLVideoElement | null>(null);
  const shuffleRef = useRef<HTMLVideoElement | null>(null);
  const dealRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const deal = dealRef.current;
    if (!deal) return;
    const onEnd = () => {
      const current = beatsRef.current[beatRef.current];
      if (current?.clip === "deal") showClip("talk");
    };
    deal.addEventListener("ended", onEnd);
    return () => {
      deal.removeEventListener("ended", onEnd);
      voiceRef.current?.pause();
      shuffleSfxRef.current?.pause();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function showClip(next: Clip) {
    const nodes: Record<Clip, HTMLVideoElement | null> = {
      talk: talkRef.current,
      shuffle: shuffleRef.current,
      deal: dealRef.current,
    };
    setClip(next);
    (Object.keys(nodes) as Clip[]).forEach((key) => {
      const node = nodes[key];
      if (!node) return;
      if (key === next) {
        if (key !== "talk") node.currentTime = 0;
        node.loop = key !== "deal";
        void node.play().catch(() => undefined);
      } else {
        node.pause();
      }
    });
  }

  function stopShuffle() {
    const sfx = shuffleSfxRef.current;
    if (!sfx) return;
    sfx.pause();
    sfx.currentTime = 0;
  }

  function startShuffle() {
    const sfx = shuffleSfxRef.current ?? new Audio("/leitura/sfx-shuffle.mp3");
    shuffleSfxRef.current = sfx;
    sfx.loop = true;
    sfx.volume = 0.28;
    sfx.currentTime = 0;
    void sfx.play().catch(() => undefined);
  }

  function placeCard() {
    const tap = new Audio("/leitura/sfx-place.mp3");
    tap.volume = 0.55;
    void tap.play().catch(() => undefined);
  }

  function playBeat(index: number) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const sequence = beatsRef.current;
    const current = sequence[index];
    const previous = index === 0 ? 0 : sequence[index - 1].revealed;
    beatRef.current = index;
    setBeatIndex(index);
    setPhase("run");
    showClip(current.clip);
    if (current.clip === "shuffle") startShuffle();
    else stopShuffle();
    if (current.revealed > previous) placeCard();

    const voice = voiceRef.current ?? new Audio();
    voiceRef.current = voice;
    voice.onended = null;
    let moved = false;
    const advance = () => {
      if (moved) return;
      moved = true;
      if (index < sequence.length - 1) playBeat(index + 1);
      else {
        stopShuffle();
        showClip("talk");
        setPhase("end");
      }
    };
    voice.src = current.audio;
    voice.onended = advance;
    void voice.play().catch(() => {
      timerRef.current = window.setTimeout(() => {
        void voice.play().catch(advance);
      }, 180);
    });
  }

  function sit() {
    let next = Math.floor(Math.random() * PLAN_COUNT);
    if (next === lastPlan.current) next = (next + 1) % PLAN_COUNT;
    lastPlan.current = next;
    const sequence = makeBeats(PLANS[next]);
    beatsRef.current = sequence;
    setBeats(sequence);
    setPlanId(next);
    playBeat(0);
  }

  const current = beats[beatIndex];
  const revealed = phase === "invite" ? 0 : current.revealed;
  const drawn = PLANS[planId].cards.map((index) => DECK[index]);
  const line =
    phase === "invite"
      ? "Sit down. She shuffles, deals the cards, and reads them out loud."
      : current.line;

  return (
    <main className="scene">
      <section className="portrait" aria-hidden="true">
        <img className={phase === "invite" ? "stage-still on" : "stage-still"} src="/leitura/scene.jpg" alt="" />
        <video
          ref={talkRef}
          className={phase !== "invite" && clip === "talk" ? "stage-video on" : "stage-video"}
          src="/leitura/talk.mp4"
          poster="/leitura/scene.jpg"
          muted
          playsInline
          preload="auto"
        />
        <video
          ref={shuffleRef}
          className={phase !== "invite" && clip === "shuffle" ? "stage-video on" : "stage-video"}
          src="/leitura/shuffle.mp4"
          muted
          playsInline
          preload="auto"
        />
        <video
          ref={dealRef}
          className={phase !== "invite" && clip === "deal" ? "stage-video on" : "stage-video"}
          src="/leitura/deal.mp4"
          muted
          playsInline
          preload="auto"
        />
        <div className="spread">
          {drawn.map((card, index) => (
            <figure key={`${planId}-${card.n}`} className={index < revealed ? "landed" : "hidden-card"}>
              {index < revealed && (
                <>
                  <img src={`/leitura/cards/${card.n}.jpg`} alt="" />
                  <figcaption>{card.name}</figcaption>
                </>
              )}
            </figure>
          ))}
        </div>
      </section>

      <section className="dock" aria-live="polite">
        <p className="who">She</p>
        <p className="line" key={`${phase}-${planId}-${beatIndex}`}>
          {line}
        </p>
        {phase !== "run" && (
          <button type="button" onClick={sit}>
            {phase === "invite" ? "Sit at the table" : "Another reading"}
          </button>
        )}
      </section>
    </main>
  );
}
