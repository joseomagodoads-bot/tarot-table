import { useLayoutEffect, useRef, type PointerEvent } from "react";
import { ASSETS, assetUrl } from "@/lib/tarot/assets";
import { FAN_SIZE } from "@/lib/tarot/engine";
import type { DrawnCard } from "@/lib/tarot/types";

const back = assetUrl(ASSETS.cardBack);
const numbers = ["I", "II", "III"];
export const ordinal = ["primeira", "segunda", "terceira"];

export function CardArt({
  item,
  focus = false,
}: {
  item: DrawnCard;
  focus?: boolean;
}) {
  const upside = item.orientacao === "invertida";
  return (
    <img
      className={upside ? "art inverted" : "art"}
      draggable={false}
      data-testid={focus ? "reading-card" : undefined}
      src={assetUrl(ASSETS.card(item.card.id))}
      alt={item.card.nome + (upside ? ", carta invertida" : "")}
    />
  );
}

export function Backs({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <img className="art" key={i} draggable={false} alt="" src={back} />
      ))}
    </>
  );
}

type TableProps = {
  picks: number[];
  spread: DrawnCard[];
  positions: string[];
  summary: boolean;
  pick: (index: number) => void;
  flip: () => void;
  inspect: (index: number) => void;
};

type Hand = {
  id: number;
  x: number;
  y: number;
  moved: boolean;
};

export function Table({
  picks,
  spread,
  positions,
  summary,
  pick,
  flip,
  inspect,
}: TableProps) {
  const covered = picks.length > spread.length;
  const hand = useRef<Hand | null>(null);
  const from = useRef<DOMRect | null>(null);
  const target = useRef<HTMLButtonElement>(null);
  const cancelClick = useRef(false);

  useLayoutEffect(() => {
    const source = from.current;
    const end = target.current;
    if (!source || !end || !covered) return;
    from.current = null;
    end.focus({ preventScroll: true });
    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
      !end.animate
    )
      return;
    const rect = end.getBoundingClientRect();
    const x = source.left - rect.left + (source.width - rect.width) / 2;
    const y = source.top - rect.top + (source.height - rect.height) / 2;
    end.querySelector("img")?.animate(
      [
        {
          transform:
            "translate(" +
            x +
            "px," +
            y +
            "px) scale(" +
            source.width / rect.width +
            ") rotate(-6deg)",
        },
        {
          transform:
            "translate(" +
            x * 0.28 +
            "px," +
            (y * 0.25 - 15) +
            "px) scale(1.07) rotate(3deg)",
          offset: 0.65,
        },
        { transform: "translate(0,0) scale(1)" },
      ],
      { duration: 440, easing: "cubic-bezier(.18,.7,.2,1)" },
    );
  }, [covered]);

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || hand.current || covered)
      return;
    cancelClick.current = false;
    hand.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
    };
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      hand.current = null; // The ordinary click is still available.
    }
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const state = hand.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved && Math.hypot(dx, dy) < 12) return;
    state.moved = true;
    const button = event.currentTarget;
    button.classList.add("held");
    button.style.transform =
      "translate3d(" +
      dx +
      "px," +
      dy +
      "px,0) rotate(" +
      Math.max(-14, Math.min(14, dx * 0.09)) +
      "deg) scale(1.16)";
    target.current?.classList.toggle("over", dy <= -20);
  }
  function finish(
    event: PointerEvent<HTMLButtonElement>,
    index: number,
    aborted = false,
  ) {
    const state = hand.current;
    if (!state || state.id !== event.pointerId) return;
    hand.current = null;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    target.current?.classList.remove("over");
    button.classList.remove("held");
    button.style.removeProperty("transform");
    const rise = state.y - event.clientY;
    const near = Math.hypot(state.x - event.clientX, rise) < 20;
    // Touch browsers may omit click even for a small finger movement.
    // A click from a keyboard or assistive device is handled separately.
    const tap = event.pointerType === "touch" && near;
    cancelClick.current = aborted || tap || (state.moved && !near);
    if (!aborted && (tap || rise >= 20)) {
      from.current = rect;
      pick(index);
    }
  }
  return (
    <div
      className={summary ? "table spread-end" : "table"}
      data-testid="table-layer"
    >
      <div className="positions" data-testid="card-slots">
        {numbers.map((num, i) => {
          const item = spread[i];
          const current = !summary && i === spread.length;
          const waiting = current && covered;
          return (
            <div key={i} className="position">
              <button
                type="button"
                data-testid={"slot-" + i}
                ref={current ? target : undefined}
                className={
                  "place" +
                  (current ? " next" : "") +
                  (waiting ? " turn" : "") +
                  (item ? " dealt" : "")
                }
                aria-label={
                  waiting
                    ? "Virar a " + ordinal[i] + " carta"
                    : item
                      ? "Rever " + item.card.nome
                      : positions[i]
                }
                disabled={!item && !waiting}
                onClick={() => (waiting ? flip() : item && inspect(i))}
              >
                {item ? (
                  <CardArt item={item} />
                ) : waiting ? (
                  <Backs count={1} />
                ) : (
                  <span>{num}</span>
                )}
              </button>
              <span className="position-name">
                {waiting
                  ? "Toque para virar"
                  : item
                    ? item.card.nome
                    : positions[i]}
              </span>
            </div>
          );
        })}
      </div>
      {!summary && (
        <div
          className={covered ? "hand resting" : "hand"}
          data-testid="card-fan"
        >
          {Array.from({ length: FAN_SIZE }, (_, i) => {
            const offset = i - 5;
            const mobileOffset = i < 6 ? i - 2.5 : i - 8;
            const style = {
              ["--d-angle" as string]: offset * 3.1 + "deg",
              ["--d-curve" as string]: offset * offset * 0.12 + "em",
              ["--m-angle" as string]: mobileOffset * 3 + "deg",
              ["--m-curve" as string]:
                mobileOffset * mobileOffset * 0.105 + "em",
            };
            return picks.includes(i) ? (
              <span className="fan-gap" key={i} />
            ) : (
              <button
                type="button"
                key={i}
                disabled={covered}
                style={style}
                className="fan-card"
                data-testid={"fan-card-" + i}
                aria-label={"Puxar a carta " + (i + 1) + " do leque"}
                onPointerDown={start}
                onPointerMove={move}
                onPointerCancel={(event) => finish(event, i, true)}
                onLostPointerCapture={(event) => finish(event, i, true)}
                onPointerUp={(event) => finish(event, i)}
                onClick={(event) => {
                  if (event.detail > 0 && cancelClick.current) return;
                  from.current = event.currentTarget.getBoundingClientRect();
                  pick(i);
                }}
              >
                <Backs count={1} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
