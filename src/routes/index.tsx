import { createFileRoute } from "@tanstack/react-router";
import { TarotGame } from "@/components/tarot-game";

export const Route = createFileRoute("/")({ component: TarotGame });
