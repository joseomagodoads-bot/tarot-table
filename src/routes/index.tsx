import { createFileRoute } from "@tanstack/react-router";
import { ReadingScene } from "@/components/reading-scene";

export const Route = createFileRoute("/")({ component: ReadingScene });
