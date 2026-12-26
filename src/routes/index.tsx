import { createFileRoute } from "@tanstack/react-router";
import { TarotGame } from "@/game/TarotGame";

export const Route = createFileRoute("/")({ component: TarotGame });
