import { createFileRoute } from "@tanstack/react-router";

// "Conceptual Models"' List view specifically — one level deeper than
// understand-myself.$card.tsx can reach (that one only matches a single
// segment after "/understand-myself/"). See grow-myself.$card.tsx for how
// the shared Index-reuse mechanism works.
export const Route = createFileRoute("/_landing/understand-myself/reflection-notes/list")({});
