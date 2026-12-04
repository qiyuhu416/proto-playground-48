import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

// This used to be its own standalone dark-theme grid page — superseded by
// the quadrant-embedded Reflection Notes carousel (List tab). The route
// stays (it's an existing shared/bookmarked link) but now renders the same
// Index page as every other deep link; QuadrantSection's initial-jump
// effect special-cases this exact path to land on the "reflection" quadrant
// with its List tab active, instead of the Journal default.
export const Route = createFileRoute("/reflection-notes")({
  head: () => ({
    meta: [
      { title: "Reflection Notes — Qiyu x AI interaction" },
      {
        name: "description",
        content: "All reflection notes — dated thoughts, sketches, and observations on design and AI.",
      },
    ],
  }),
  component: Index,
});
