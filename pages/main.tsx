import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TarotGame } from "../src/game/TarotGame";

const root = document.getElementById("root");
if (!root) {
  throw new Error("root ausente");
}

createRoot(root).render(
  <StrictMode>
    <TarotGame />
  </StrictMode>,
);

// Never make the first screen wait for an external font provider.
const fonts = document.getElementById(
  "display-fonts",
) as HTMLLinkElement | null;
if (fonts) fonts.media = "all";
