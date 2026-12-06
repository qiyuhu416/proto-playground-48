import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";

import { Eyebrow, Media } from "@/components/system";
import { ArticleLayout } from "@/components/ArticleLayout";
function BackButton() {
  return (
    <a href="/" className="xl:hidden inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
      <ArrowLeft className="h-4 w-4" />
      Back
    </a>
  );
}

export const Route = createFileRoute("/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: formatTitle(params.slug) },
      {
        name: "description",
        content: "An interactive prototype exploring UI interactions and design concepts.",
      },
    ],
  }),
  component: PrototypeComponent,
});

const PROTOTYPES: Record<string, { title: string; category: string; description: string; mediaType: "video" | "image"; media: string }> = {
  "hand-gesture-interactions": {
    title: "Hand gesture interactions",
    category: "Look & Feel",
    description: "Exploring how gesture recognition can make AI feel more natural and human.",
    mediaType: "video",
    media: "/articles/hand-gesture.mp4",
  },
  "ai-ai-interaction": {
    title: "AI–AI interaction",
    category: "Look & Feel",
    description: "Visualizing how two AI agents communicate and resolve differences in real-time.",
    mediaType: "video",
    media: "/articles/ai-ai-interaction.mp4",
  },
  "select-fill-with-prompts": {
    title: "Select & fill with prompts",
    category: "Implementation",
    description: "Generative design workflow—select a region, describe intent, watch it fill intelligently.",
    mediaType: "video",
    media: "/articles/chatbot-select-fill.mp4",
  },
  "contextual-ai-assistance": {
    title: "Contextual AI assistance",
    category: "Implementation",
    description: "How context shapes what an AI suggests—the difference between generic and genius.",
    mediaType: "image",
    media: "",
  },
  "always-here": {
    title: "I Am Always Here—Just Let Me Know",
    category: "Look & Feel",
    description: "What if the AI didn't wait to be asked? Exploring proactive presence and reducing the cognitive load of knowing what to ask.",
    mediaType: "video",
    media: "/articles/chatbot-always-here.mp4",
  },
  "knowledge-graph-visualization": {
    title: "What if knowledge graph is user-facing?",
    category: "Look & Feel",
    description: "Turning abstract AI reasoning into tangible, navigable visual structures.",
    mediaType: "video",
    media: "/articles/chatbot-knowledge-graph.mp4",
  },
  "ai-push-back-affordances": {
    title: "AI push-back affordances",
    category: "Look & Feel",
    description: "Designing moments where AI respectfully disagrees, explains why, and invites collaboration.",
    mediaType: "image",
    media: "/articles/ai-push-back.png",
  },
  "birthday-card": {
    title: "Birthday card",
    category: "Vibe-coding",
    description: "A small moment of delight. The joy is in the details, the unexpected animation, the gesture that makes you smile.",
    mediaType: "video",
    media: "/articles/birthday-card.mp4",
  },
  "palo-alto-moment": {
    title: "Palo Alto moment",
    category: "Vibe-coding",
    description: "A location-based concept. What happens when design meets place? Exploring how context shapes interaction.",
    mediaType: "video",
    media: "/articles/palo-alto.mp4",
  },
  "voice-interaction": {
    title: "Voice interaction",
    category: "Vibe-coding",
    description: "Beyond screens. Exploring how voice can become an interface—natural, conversational, human.",
    mediaType: "video",
    media: "/articles/voice.mp4",
  },
};

function formatTitle(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function PrototypeComponent() {
  const { slug } = Route.useParams();
  const proto = PROTOTYPES[slug];

  if (!proto) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Not found</h1>
          <a href="/" className="text-primary hover:underline">
            Back to portfolio
          </a>
        </div>
      </div>
    );
  }

  return (
    <ArticleLayout>
        <DynamicIslandTOC />


        <div className="mb-8">
          <Eyebrow>{proto.category}</Eyebrow>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-foreground">{proto.title}</h1>
          <p className="mt-4 text-base text-muted-foreground">{proto.description}</p>
        </div>

        <Media
          width="wide"
          type={proto.mediaType === "video" ? "video" : "image"}
          animated={proto.mediaType === "video"}
          src={proto.mediaType === "video" ? `${proto.media}#t=0.001` : proto.media}
          alt={proto.title}
        />

        <div className="mt-12 max-w-2xl">
          <h2 id="about" className="text-2xl font-semibold text-foreground mb-4">About this prototype</h2>
          <p className="text-muted-foreground mb-4">
            This is an interactive exploration of a design concept. The prototype above demonstrates the
            interaction, animation, and user experience of the idea in motion.
          </p>
          <p className="text-muted-foreground mb-4">
            The design decisions shown here are informed by research into how users interact with AI, what
            makes interactions feel natural, and how to communicate system capabilities clearly.
          </p>

          <h2 id="insights" className="text-lg font-semibold text-foreground mt-8 mb-3">Key design insights</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Gesture recognition makes AI interactions feel more intuitive</li>
            <li>• Clear feedback loops reduce uncertainty in human-AI collaboration</li>
            <li>• Visual representation of AI reasoning builds trust and understanding</li>
            <li>• Respectful disagreement preserves human agency in the workflow</li>
          </ul>
        </div>
    </ArticleLayout>
  );
}
