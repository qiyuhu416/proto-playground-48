import { createFileRoute } from "@tanstack/react-router";

// One reflection note's own link (e.g.
// /understand-myself/reflection-notes/list/academic-vs-industry-prototypes) —
// one segment deeper than reflection-notes.list.tsx. Renders the same Index
// page; QuadrantSection's deep-link effect reads the note id off the URL and
// opens that note's modal. See grow-myself.$card.tsx for the shared mechanism.
export const Route = createFileRoute("/_landing/understand-myself/reflection-notes/list/$note")({});
