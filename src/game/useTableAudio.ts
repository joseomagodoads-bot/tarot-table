import { useEffect, useRef, useState } from "react";
import { portugueseVoices, voiceKey } from "./narrator";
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

// Each phrase is short enough for mobile engines. Keep the utterance alive until
// the engine finishes, and invalidate every pending callback on a new action.
export function useTableAudio() {
  const [voice, setVoice] = useState(true);
  const [sound, setSound] = useState(true);
  const [activeLine, setActiveLine] = useState("");
  const [warning, setWarning] = useState("");
  const [choices, setChoices] = useState<SpeechSynthesisVoice[]>([]);
  const selectedKey = useRef("");
  const wordTiming = useRef(new Set<string>());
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
    const synth = optionalMedia(() => window.speechSynthesis);
    function refresh() {
      const all = optionalMedia(() => synth?.getVoices());
      if (all) setChoices(portugueseVoices(all));
    }
    refresh();
    optionalMedia(() => synth?.addEventListener("voiceschanged", refresh));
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
      optionalMedia(() => synth?.removeEventListener("voiceschanged", refresh));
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
    const available = portugueseVoices(voices);
    const selected =
      available.find((v) => voiceKey(v) === selectedKey.current) ??
      available[0];
    if (voices.length && !selected) return unavailable();
    const key = selected ? voiceKey(selected) : "";
    const phrases = (
      text.trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text]
    ).map((line) => line.trim());
    // A voice that actually reports word positions can carry its intonation
    // across sentences. Other engines need separate utterances for sync.
    const continuous = key && wordTiming.current.has(key) && text.length <= 220;
    const lines = continuous ? [text] : [...phrases];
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
        // Keep the native timbre, including phrasing and question intonation.
        utterance.rate = 0.96;
        utterance.onstart = () => {
          if (ticket.current !== id || current.current !== utterance) return;
          window.clearTimeout(watchdog.current);
          // Some engines never fire onend after an interruption.
          watchdog.current = window.setTimeout(
            unavailable,
            Math.max(10000, line.length * 180),
          );
          setActiveLine(continuous ? phrases[0] : line);
        };
        let highlighted = 0;
        let start = 0;
        utterance.onboundary = (event) => {
          if (id !== ticket.current || current.current !== utterance) return;
          if (event.name !== "word" || event.charIndex <= 0) return;
          if (key) wordTiming.current.add(key);
          if (!continuous) return;
          while (
            highlighted + 1 < phrases.length &&
            event.charIndex >= start + phrases[highlighted].length
          ) {
            start += phrases[highlighted].length + 1;
            highlighted++;
            setActiveLine(phrases[highlighted]);
          }
        };
        utterance.onend = () => {
          if (current.current !== utterance) return;
          if (continuous && highlighted + 1 < phrases.length)
            wordTiming.current.delete(key);
          next();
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

  function chooseVoice(key: string, preview: string) {
    selectedKey.current = key;
    setVoice(true);
    tell(preview, true);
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
    choices,
    chooseVoice,
    selected:
      choices.find((v) => voiceKey(v) === selectedKey.current) ?? choices[0],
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
