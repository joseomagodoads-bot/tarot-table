import { assetUrl } from "@/lib/asset-url";

type TarotCardProps = {
  card?: number;
  faceUp?: boolean;
  reversed?: boolean;
  selected?: boolean;
  dimmed?: boolean;
  label?: string;
  size?: "fan" | "slot" | "hero";
  onClick?: () => void;
  disabled?: boolean;
};

export function TarotCard({
  card,
  faceUp = false,
  reversed = false,
  selected = false,
  dimmed = false,
  label,
  size = "slot",
  onClick,
  disabled = false,
}: TarotCardProps) {
  const className = [
    "tarot-card",
    `size-${size}`,
    faceUp ? "is-up" : "is-down",
    selected ? "is-selected" : "",
    dimmed ? "is-dimmed" : "",
    reversed && faceUp ? "is-reversed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="tarot-card-inner">
        <span className="tarot-face back">
          <img src={assetUrl("leitura/card-back.jpg")} alt="" />
        </span>
        <span className="tarot-face front">
          {typeof card === "number" ? (
            <img src={assetUrl(`leitura/cards/${card}.jpg`)} alt="" />
          ) : (
            <img src={assetUrl("leitura/card-back.jpg")} alt="" />
          )}
        </span>
      </span>
      {label && <span className="tarot-label">{label}</span>}
    </>
  );

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick} disabled={disabled}>
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}
