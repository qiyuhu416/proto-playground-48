import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

// A single project's own link within this quadrant (e.g.
// /grow-myself/ask-harsh-questions) — renders the same Index page; the
// $card segment is read directly off the URL by QuadrantSection's
// deep-link effect, not through this route's own params.
export const Route = createFileRoute("/grow-myself/$card")({
  component: Index,
});
