import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/tarot/assets";

type Cue = "shuffle" | "draw" | "flip" | "chime";

// An embedded browser may expose a media API but reject individual calls.
function optionalMedia<T>(operation: () => T): T | undefined {
  try {
    return operation();
  } catch {
    return undefined;
  }
}

function preferredVoice(voices: SpeechSynthesisVoice[]) {
  const score = (v: SpeechSynthesisVoice) =>
    (/^pt[-_]BR/i.test(v.lang) ? 100 : 0) +
    (/luciana|francisca|thalita|camila|fernanda|maria|vitoria|vitória|female/i.test(
      v.name,
    )
      ? 30
      : 0) +
    (/neural|natural|premium|aprimorada|enhanced/i.test(v.name) ? 12 : 0) +
    (v.localService ? 4 : 0) +
    (v.default ? 1 : 0);
  return voices
    .filter((v) => /^pt([-_]|$)/i.test(v.lang))
    .sort((a, b) => score(b) - score(a))[0];
}

// Each phrase is short enough for mobile engines. Keep the utterance alive until
// the engine finishes, and invalidate every pending callback on a new action.
export function useTableAudio() {
  const [voice, setVoice] = useState(true);
  const [sound, setSound] = useState(true);
  const [activeLine, setActiveLine] = useState("");
  const [warning, setWarning] = useState("");
  const ticket = useRef(0);
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const clips = useRef(new Map<Cue, HTMLAudioElement>());
  const watchdog = useRef<number | undefined>(undefined);
  const hide = useRef<number | undefined>(undefined);

  function silence() {
    ticket.current++;
    window.clearTimeout(watchdog.current);
    if (current.current) {
      current.current = null;
      optionalMedia(() => window.speechSynthesis?.cancel());
    }
    setActiveLine("");
  }

  function stopEffects() {
    clips.current.forEach((audio) => optionalMedia(() => audio.pause()));
  }

  useEffect(() => {
    optionalMedia(() => window.speechSynthesis?.getVoices());
    // Preload the four short cues once, ready for the first user gesture.
    for (const cue of ["shuffle", "draw", "flip", "chime"] as const) {
      if (clips.current.has(cue)) continue;
      const clip = optionalMedia(
        () => new Audio(assetUrl("leitura/sfx/" + cue + ".mp3")),
      );
      if (clip) clips.current.set(cue, clip);
    }
    function background() {
      if (document.hidden) {
        silence();
        stopEffects();
      }
    }
    document.addEventListener("visibilitychange", background);
    return () => {
      document.removeEventListener("visibilitychange", background);
      window.clearTimeout(hide.current);
      silence();
      stopEffects();
    };
  }, []);

  function tell(text: string, enabled = voice) {
    silence();
    setWarning("");
    if (!text || !enabled || document.hidden) return;
    const id = ticket.current;
    function unavailable() {
      if (ticket.current !== id) return;
      silence();
      setVoice(false);
      setWarning(
        "Voz indisponível neste navegador. A leitura continua em texto.",
      );
      window.clearTimeout(hide.current);
      hide.current = window.setTimeout(() => setWarning(""), 4500);
    }
    const synth = optionalMedia(() => window.speechSynthesis);
    if (!synth || !window.SpeechSynthesisUtterance) return unavailable();
    const voices = optionalMedia(() => synth.getVoices());
    if (!voices) return unavailable();
    const selected = preferredVoice(voices);
    if (voices.length && !selected) return unavailable();
    const lines = text.trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text];
    const next = () => {
      if (id !== ticket.current) return;
      window.clearTimeout(watchdog.current);
      const line = lines.shift()?.trim();
      if (!line) {
        current.current = null;
        setActiveLine("");
        return;
      }
      try {
        const utterance = new SpeechSynthesisUtterance(line);
        current.current = utterance;
        utterance.lang = selected?.lang || "pt-BR";
        if (selected) utterance.voice = selected;
        utterance.rate = 0.98;
        utterance.pitch = 0.98;
        utterance.onstart = () => {
          if (ticket.current !== id || current.current !== utterance) return;
          window.clearTimeout(watchdog.current);
          // Some engines never fire onend after an interruption.
          watchdog.current = window.setTimeout(
            unavailable,
            Math.max(10000, line.length * 180),
          );
          setActiveLine(line);
        };
        utterance.onend = () => {
          if (current.current === utterance) next();
        };
        utterance.onerror = () => {
          if (current.current === utterance) unavailable();
        };
        watchdog.current = window.setTimeout(unavailable, 5000);
        if (synth.paused) synth.resume();
        synth.speak(utterance);
      } catch {
        unavailable();
      }
    };
    next();
  }

  function play(cue: Cue, enabled = sound) {
    if (!enabled || document.hidden) return;
    const clip = clips.current.get(cue);
    if (!clip) return;
    optionalMedia(() => {
      clip.volume = cue === "chime" ? 0.3 : 0.58;
    });
    if (clip.readyState > 0)
      optionalMedia(() => {
        clip.currentTime = 0;
      });
    const playing = optionalMedia(() => clip.play());
    void playing?.catch(() => {
      /* A blocked sound must not block a turn. */
    });
  }

  function toggleVoice(line: string) {
    setVoice(!voice);
    tell(line, !voice);
  }
  function toggleSound() {
    if (sound) stopEffects();
    else play("chime", true);
    setSound(!sound);
  }
  return {
    voice,
    sound,
    speaking: !!activeLine,
    activeLine,
    warning,
    tell,
    play,
    stopEffects,
    toggleVoice,
    toggleSound,
  };
}
