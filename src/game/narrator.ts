// Different browsers put the quality tier in the display name or only in the URI.
export function voiceKey(voice: SpeechSynthesisVoice) {
  return [voice.lang, voice.name, voice.voiceURI].join("|");
}

function rank(voice: SpeechSynthesisVoice) {
  const tag = voiceKey(voice)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  let quality = 0;
  if (/premium|neural|natural|multilingual|siri/.test(tag)) quality = 5;
  else if (
    /enhanced|aprimorad|melhorad|alta qualidade|high.quality|otimizad/.test(tag)
  )
    quality = 4;
  else if (/compact|espeak|mbrola|eloquence|festival|pico|legacy/.test(tag))
    quality = -1;
  else if (/google|online|network/.test(tag)) quality = 2;
  const brazilian = /^pt[-_]br\b/i.test(voice.lang);
  const narrator =
    /luciana|francisca|thalita|camila|fernanda|maria|vitoria|female|mariana|leticia|isabela|yasmin|beatriz|bruna|giovanna|heloisa|helena|fabiana/.test(
      tag,
    );
  return (
    (brazilian ? 1000 : 0) +
    quality * 100 +
    (narrator ? 15 : 0) +
    (voice.default ? 1 : 0)
  );
}

export function portugueseVoices(voices: SpeechSynthesisVoice[]) {
  const unique = new Map<string, SpeechSynthesisVoice>();
  for (const voice of voices) {
    if (/^pt([-_]|$)/i.test(voice.lang)) unique.set(voiceKey(voice), voice);
  }
  return [...unique.values()].sort((a, b) => rank(b) - rank(a));
}
