import { memo } from "react";

const glyphs = {
  voice: "M3 10v4M7 6v12M12 3v18M17 7v10M21 10v4",
  silent: "M3 3l18 18M4 11v3M8 12v6M12 16v5M12 3v4M17 6v6M21 10v4",
  sound: "M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8M19 5q7 7 0 14",
  mute: "M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5",
  reset: "M4 11a8 8 0 1 1 2 7M4 5v6h6",
  replay: "M3 12a9 9 0 1 1 3 6.6M3 6v6h5m2-4v8l6-4z",
  back: "M15 5l-7 7 7 7",
  close: "M5 5l14 14M19 5 5 19",
  heart: "M12 21c-1-1-9-7-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5-8 11-9 12z",
  moon: "M20 15A9 9 0 1 1 9 3a9 9 0 0 0 11 12ZM17 3v6m-3-3h6",
  rings:
    "M15 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0m6 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0",
  coin: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6l4 6-4 6-4-6Z",
  compass: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM17 7l-3 7-7 3 3-7Z",
  star: "M12 2c0 7 3 10 10 10-7 0-10 3-10 10 0-7-3-10-10-10 7 0 10-3 10-10ZM5 5l2 2m10 10 2 2m-2-12 2-2M5 19l2-2",
};
export const themeIcons = [
  "heart",
  "moon",
  "rings",
  "coin",
  "compass",
  "star",
] as const;
export function Icon({ name }: { name: keyof typeof glyphs }) {
  return (
    <svg
      width="22"
      height="22"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={glyphs[name]} />
    </svg>
  );
}

export function Seal() {
  return (
    <svg
      className="seal"
      aria-hidden="true"
      viewBox="-40 -40 80 80"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.15"
    >
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + i * 11.25 + ")"}
          d={i % 4 === 0 ? "M0 -25V-39" : i % 2 ? "M0 -26V-29" : "M0 -25V-33"}
        />
      ))}
      <circle r="22" />
      <path d="M-21 0Q0-21 21 0Q0 21-21 0Z" />
      <circle r="9" />
      <path
        d="M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export const Compass = memo(function Compass() {
  return (
    <svg
      className="zodiac"
      viewBox="-320 -320 640 640"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
    >
      {[214, 220, 261, 266, 293, 299].map((r) => (
        <circle r={r} key={r} />
      ))}
      <circle r="211" strokeDasharray="2 7" />
      <circle r="284" strokeWidth="5" strokeDasharray="1 4" />
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} transform={"rotate(" + i * 15 + ")"}>
          <path d="M-15-219 0-256 15-219M0-218V-240M0-263V-275M0-294V-306" />
          {i % 2 === 0 ? (
            <path d="M0-317 4-298 0-284-4-298ZM-10-299H10M0-206 -14-159 0-88 14-159ZM0-197V-140" />
          ) : (
            <circle cy="-299" r="3" />
          )}
          <circle cy="-246" r="2" fill="currentColor" />
          <path d="M-61-230Q-34-197 0-218Q34-197 61-230" />
        </g>
      ))}
      <path d="M0-217 153 153-217 0 153-153 0 217-153-153 217 0-153 153Z" />
    </svg>
  );
});
