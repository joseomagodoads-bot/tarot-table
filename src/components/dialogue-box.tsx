import { useEffect, useState } from "react";

type DialogueBoxProps = {
  speaker?: string;
  text: string;
  hint?: string;
  onAdvance?: () => void;
  advanceLabel?: string;
  locked?: boolean;
};

export function DialogueBox({
  speaker = "Taróloga",
  text,
  hint,
  onAdvance,
  advanceLabel = "Continuar",
  locked = false,
}: DialogueBoxProps) {
  const [visible, setVisible] = useState(0);
  const done = visible >= text.length;

  useEffect(() => {
    setVisible(0);
  }, [text]);

  useEffect(() => {
    if (done) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(text.length);
      return;
    }
    const timer = window.setInterval(() => {
      setVisible((current) => {
        if (current >= text.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 18);
    return () => window.clearInterval(timer);
  }, [done, text]);

  function handleClick() {
    if (!done) {
      setVisible(text.length);
      return;
    }
    if (!locked) onAdvance?.();
  }

  return (
    <section className="dialogue" aria-live="polite">
      <button type="button" className="dialogue-hit" onClick={handleClick}>
        <p className="who">{speaker}</p>
        <p className="line">
          {text.slice(0, visible)}
          {!done && <span className="caret" aria-hidden="true" />}
        </p>
        {hint && <p className="hint">{hint}</p>}
      </button>
      {done && onAdvance && !locked && (
        <button type="button" className="ghost-btn" onClick={onAdvance}>
          {advanceLabel}
        </button>
      )}
    </section>
  );
}
