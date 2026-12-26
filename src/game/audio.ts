let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  return ctx;
}

export async function unlockAudio(): Promise<void> {
  const audio = context();
  if (audio && audio.state === "suspended") {
    await audio.resume().catch(() => undefined);
  }
}

export function playTone(kind: "click" | "flip" | "reveal", enabled: boolean): void {
  if (!enabled) return;
  const audio = context();
  if (!audio) return;
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.connect(gain);
  gain.connect(audio.destination);

  if (kind === "click") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.start(now);
    osc.stop(now + 0.13);
    return;
  }

  if (kind === "flip") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.3);
    return;
  }

  osc.type = "sine";
  osc.frequency.setValueAtTime(330, now);
  osc.frequency.exponentialRampToValueAtTime(660, now + 0.35);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
  osc.start(now);
  osc.stop(now + 0.52);
}

export function playSample(src: string, enabled: boolean, volume = 0.4, loop = false): HTMLAudioElement | null {
  if (!enabled) return null;
  const audio = new Audio(src);
  audio.volume = volume;
  audio.loop = loop;
  void audio.play().catch(() => undefined);
  return audio;
}
