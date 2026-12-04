import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./-IndexPage";

// Layout route: renders the landing page (matrix + the four quadrant views)
// ONCE for "/" and every quadrant deep link below it. Because these are all
// CHILDREN of this one layout, going from "/" to "/grow-myself" (or to
// "/grow-myself/some-card") changes the URL without unmounting the landing
// page, so its state and scroll survive. Child routes render nothing of their
// own; the landing page reads the URL (see QuadrantSection).
export const Route = createFileRoute("/_landing")({
  head: () => ({
    meta: [
      { title: "Qiyu Hu — AI Interaction Designer" },
      {
        name: "description",
        content:
          "Qiyu Hu's portfolio — prototypes and articles exploring human–AI interaction, design research, and the future of AI products.",
      },
      { property: "og:title", content: "Qiyu Hu — AI Interaction Designer" },
      {
        property: "og:description",
        content:
          "Prototypes and articles exploring human–AI interaction, design research, and the future of AI products.",
      },
      { property: "og:url", content: "https://key-you.com/" },
    ],
  }),
  component: Index,
});
