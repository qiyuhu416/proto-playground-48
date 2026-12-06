/** Convert a section label to a URL-safe id */
export function sectionId(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export const ARTICLE_META: Record<string, { title: string; thumbnail?: string; thumbnailSize?: "xs" | "small" | "medium"; sections?: string[] }> = {
  "what-do-prototypes-prototype": {
    title: "What Do Prototypes Prototype?",
    thumbnail: "/articles/prototype-triangle-thumb.svg",
    thumbnailSize: "medium",
    sections: ["Prototype = Research mindset", "Prototypers for prototyping", "Not all prototypes need to be software"],
  },
  "ai-ai-interaction": {
    title: "AI–AI Interaction",
  },
  "designing-next-gen-ai-products": {
    title: "Designing Next-Gen AI Products",
    thumbnail: "/articles/trust-thumb.png",
    thumbnailSize: "medium",
    sections: ["Designing the relationship", "Designing the feeling", "Where to NOT use AI", "Three core lessons"],
  },
  "cut-to-the-chase": {
    title: "Rational Self vs. Irrational Self",
    sections: ["Why am I here, doing what I am doing?", "Five commands", "How it works", "What should the AI do, and what stays mine?", "Things I'm still thinking about"],
  },
  "hello-humans": {
    title: "Break the Time Limit",
    sections: ["Two objects, one question", "What I tested and what happened", "Things I'm still thinking about"],
  },
  "events-at-apple": {
    title: "Events I've Hosted @ Apple",
    sections: ["Five formats", "What they have in common"],
  },
  "inquiry": {
    title: "Ask Harsh Questions",
    sections: ["Why chat doesn’t work for this", "A document, not a chat", "How a round works", "An interviewer, not an oracle", "Challenges & Solutions", "Where it stops"],
  },
  "call-out-the-elephant-in-the-room": {
    title: "Call Out the Elephant in the Room",
    sections: ["What are we both quietly assuming?", "How it works", "Challenges & Solutions", "Things I'm still thinking about"],
  },
  "how-robots-join-the-conversation": {
    title: "Timing and Tone in Agent Communication",
    sections: ["Individual Outcomes", "Challenges & Solutions", "Things I'm still thinking about"],
  },
  "reimagining-the-chatbot": {
    title: "A Chatbot Beyond the Chat Box?",
    thumbnail: "/articles/chatbot-thumb.png",
    sections: ["Explorations", "Individual v.s. Team Contribution", "Where the Box Is", "Which Parts Don't Have to Exist", "What's Next After Those Concepts", "If the Goal = Production", "If the Goal = Knowledge", "One of Many Possible Solutions"],
  },
  "product-launch-from-0-1": {
    title: "Building Community Through Food",
    thumbnail: "/articles/product-launch-thumb.png",
  },
  "contextual-ai-assistance": {
    title: "Contextual AI Assistance",
  },
  "knowledge-graph-visualization": {
    title: "What If Knowledge Graph Is User-Facing?",
  },
  "google-cloud": {
    title: "AI-Assisted Browsing",
    thumbnail: "/articles/google-cloud-hero.png",
    sections: ["The Challenge", "Problem Statement", "Research Questions", "The Deliverables: 0→1 Prototypes", "Research Methodology", "Key Insights", "Impact & Outcomes", "Key Learnings"],
  },
  "a2ui-generative": {
    title: "A2UI & Generative UI",
    thumbnail: "/articles/a2ui-thumb.svg",
    thumbnailSize: "small",
    sections: ["What is A2UI?", "Exploring from Use Cases", "Interaction Patterns", "Research References", "The Big Question"],
  },
  "design-as-a-research-tool": {
    title: "Service Design for Smart Loading Zones",
    thumbnail: "/articles/design-as-research-tool-thumb.png",
    sections: ["The Challenge", "Methodology: Design as Discovery", "What Design Revealed", "Outcome: From Research to Policy", "Research Frameworks Used", "Why Design Was Essential"],
  },
  "physical-ai": {
    title: "Multimodal Sensing from Hospital to Lab",
    thumbnail: "/articles/physical-ai-thumb.png",
    sections: ["The Challenge: Human Error in Phlebotomy", "Why AI?", "Mapping AI to Error: Short-term vs. Long-term", "The System: Hardware & Design", "The User Flow: 8-Step Collection Journey", "Team & Collaboration", "Key Takeaway"],
  },
  "claude-code-research": {
    title: "My Story with Claude Code",
    thumbnail: "/articles/claude-code-thumb.png",
    thumbnailSize: "small" as const,
    sections: ["What AI can't do", "Don't be AI's agent"],
  },
  "designing-for-conversations-that-earn-trust": {
    title: "AI Affiliation in Eldercare",
    thumbnail: "/articles/conversation-trust-icon.svg",
    thumbnailSize: "small",
    sections: ["Human-human-human-AI interaction", "Research Outcomes", "How being on someone's side became studyable", "What I did in the field", "What changed in my thinking", "From question to knowledge", "Things I'm still thinking about"],
  },
  "proactive": {
    title: "Proactive",
    thumbnail: "/articles/proactive-thumb.svg",
    thumbnailSize: "small",
    sections: ["A prototype for prototyping", "The demo", "Variables as questions", "The takeaway"],
  },
  "personalization": {
    title: "Personalization",
    thumbnail: "/articles/personalization-thumb.svg",
    thumbnailSize: "xs",
    sections: ["So, what makes person a person?", "Person & personalization", "Humanity-centered Design"],
  },
  "making-design-fun": {
    title: "Making Design Fun",
    sections: ["The philosophy: friction-free creation", "Curiosity, not FOMO", "The experiments", "One block of prompts", "What makes design playful", "Why this matters"],
  },
  "always-here": {
    title: "I Am Always Here—Just Let Me Know",
  },
};
