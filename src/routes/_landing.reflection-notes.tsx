import { createFileRoute } from "@tanstack/react-router";

// This used to be its own standalone dark-theme grid page — superseded by
// the quadrant-embedded Conceptual Models carousel (List tab). The route
// stays (it's an existing shared/bookmarked link) but now renders the same
// Index page as every other deep link; QuadrantSection's initial-jump
// effect special-cases this exact path to land on the "reflection" quadrant
// with its List tab active, instead of the Journal default.
export const Route = createFileRoute("/_landing/reflection-notes")({
  head: () => ({
    meta: [
      { title: "Conceptual Models — Qiyu x AI interaction" },
      {
        name: "description",
        content: "All conceptual models — dated thoughts, sketches, and observations on design and AI.",
      },
    ],
  }),
});
