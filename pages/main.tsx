import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TarotGame } from "../src/components/tarot-game";
import { assetUrl } from "../src/lib/asset-url";
import "../src/styles.css";

document.documentElement.style.setProperty(
  "--card-back",
  `url("${assetUrl("leitura/card-back.jpg")}")`,
);

const root = document.getElementById("root");
if (!root) {
  throw new Error("Elemento #root não encontrado.");
}

createRoot(root).render(
  <StrictMode>
    <TarotGame />
  </StrictMode>,
);
