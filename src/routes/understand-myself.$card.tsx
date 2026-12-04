import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

// See grow-myself.$card.tsx for how this works. Currently only resolves to
// "Qiyu as Human" (QIYU_AS_HUMAN_CARD in quadrantCards.ts) — reflection's
// own journal entries aren't individually deep-linkable (see
// cardsForQuadrantTab in QuadrantSection.tsx).
export const Route = createFileRoute("/understand-myself/$card")({
  component: Index,
});
