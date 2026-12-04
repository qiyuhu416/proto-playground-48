import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

// See grow-myself.$card.tsx for how this works.
export const Route = createFileRoute("/inspire-others/$card")({
  component: Index,
});
