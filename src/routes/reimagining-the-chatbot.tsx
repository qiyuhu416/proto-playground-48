import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ArticleHeader } from "./-ArticleHeader";
import { ArticleRefCard } from "./-ArticleRefCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ArticleHeading3,
  Bold,
  OutcomeSection,
  ContextBox,
} from "@/components/ArticleContent";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { Eyebrow, Media, Panel } from "@/components/system";

export const Route = createFileRoute("/reimagining-the-chatbot")({
  head: () => ({
    meta: [
      { title: "Qiyu x AI interaction" },
      {
        name: "description",
        content: "Exploring how prompts reshape design workflows—generative design meets human intent.",
      },
    ],
  }),
  component: CollectionComponent,
});

// The three prototypes (visual showcase): header = title, body = description.
const explorationTabs = [
  {
    id: "select-fill",
    title: "AI helps you form the question",
    subtitle: "Awareness & Expression",
    description: "What if users don't know what to ask, or how to express it?",
    src: "/articles/chatbot-select-fill.mp4",
    alt: "AI helps form the question exploration",
    type: "video" as const,
    children: null,
  },
  {
    id: "browsing",
    title: "Chat lives inside browsing",
    subtitle: "Contextual Awareness",
    description: "Why ask users to reconstruct context that already exists in their interactions?",
    src: "/articles/chatbot-always-here.mp4",
    alt: "Chat inside browsing exploration",
    type: "video" as const,
    children: null,
  },
  {
    id: "ai-asks",
    title: "AI asks for you",
    subtitle: "Comprehension",
    description: "Users don't always know what they don't understand. So why not have AI ask on their behalf?",
    src: "/articles/ai-ai-interaction.mp4",
    alt: "AI asks for you exploration",
    type: "video" as const,
    children: null,
  },
];

// The three prototypes, with the assumption each one challenges (used by the analysis–synthesis diagram).
const assumptionToPrototype = [
  { assumption: "Humans know what to ask", alternative: "AI helps form the question" },
  { assumption: "Humans explicitly provide context", alternative: "Chat lives inside browsing" },
  { assumption: "Humans know what they don't understand", alternative: "AI asks for you" },
];

function CollectionComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        title={ARTICLE_META["reimagining-the-chatbot"].title}
        meta="Collection · Design System"
        heroImage="/articles/chatbot-thumb.png"
        heroAlt="Reimagining the chatbot"
      />

      <ArticleContent>

        {/* 1 · Context — the cover + this box are one section */}
        <ContextBox
          summary={
            <>
              <p>Inspired by my work as an AI prototyper at Apple, I created a collection of personal explorations questioning the assumptions behind our current human-AI interactions.</p>
              <p>Due to NDA, the prototypes shown here are my independent explorations, not internal Apple work.</p>
            </>
          }
        />

        {/* 2 · Visual showcase — the three existing prototypes */}
        <OutcomeSection
          id={sectionId("Explorations")}
          title="Explorations"
          tabs={explorationTabs}
          aspectRatio={1.78}
        />

        {/* 3 · Individual v.s. team contribution — side by side, scope clearly separated */}
        <ArticleHeading2 id={sectionId("Individual v.s. Team Contribution")}>Individual v.s. Team Contribution</ArticleHeading2>

        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <Panel kind="card">
            <Eyebrow as="p" className="mb-3">Individual — This collection</Eyebrow>
            <p className="m-0 text-base leading-7 text-foreground">
              Problem framing, conceptual modeling, interaction design, functional prototyping, and exploratory research.
            </p>
          </Panel>
          <Panel kind="context-box">
            <Eyebrow as="p" className="mb-3">Team — At Apple</Eyebrow>
            <p className="m-0 text-base leading-7 text-foreground">
              Cross-functional exploration of future AI experiences, collaborating across research, design, and engineering.
            </p>
          </Panel>
        </div>

        {/* 4 · Where the box is */}
        <ArticleHeading2 id={sectionId("The first step of thinking outside the box is to realize where the box is.")}>
          The first step of thinking outside the box is to realize where the box is.
        </ArticleHeading2>

        <p>
          There is a cool model called task analysis that helped me break down a seemingly mundane chatbot interaction into smaller steps. I realized how many assumptions were hidden in this flow.
        </p>

        {/* 5 · Task analysis + assumptions: each step paired with its assumption */}
        <Media
          src="/articles/task-analysis-flow.png"
          alt="Six-step task analysis flow for asking a question"
          caption="A user's interaction with a chatbot involves six distinct steps—each with its own friction points and assumptions."
          className="mb-8"
        />

        <Media
          src="/articles/task-assumptions.png"
          alt="Assumptions made at each step of the interaction"
          className="mb-8"
        />

        {/* 6 · Which parts don't have to exist */}
        <ArticleHeading2 id={sectionId("Which parts of this interaction don't have to exist?")}>
          Which parts of this interaction don't have to exist?
        </ArticleHeading2>

        <p>
          Every step carries hidden assumptions about what users know, what the system can do, and how they work together. Once those assumptions became visible, the design space became much bigger. Instead of redesigning the chatbot, I started questioning the necessity of each step in the interaction itself.
        </p>

        {/* 8 · What's next */}
        <ArticleHeading2 id={sectionId("So what's next after those concepts?")}>So what's next after those concepts?</ArticleHeading2>

        <p>
          Prototypes, in my opinion, serve two goals: to be turned into production or to produce knowledge. Those goals require different next steps.
        </p>

        {/* 9 · The two directions */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Panel kind="card" className="w-full max-w-xs p-4 text-center">
            <Eyebrow as="p">Prototype</Eyebrow>
          </Panel>
          <ArrowDown className="size-5 text-subtle-foreground" aria-hidden />
          <div className="grid w-full gap-3 md:grid-cols-2">
            <Panel kind="context-box" className="p-4">
              <Eyebrow as="p" className="mb-1">Production</Eyebrow>
              <p className="m-0 text-base font-bold leading-6 text-foreground">Understand the determining factors</p>
            </Panel>
            <Panel kind="context-box" className="p-4">
              <Eyebrow as="p" className="mb-1">Knowledge</Eyebrow>
              <p className="m-0 text-base font-bold leading-6 text-foreground">Derive reusable principles</p>
            </Panel>
          </div>
        </div>

        {/* 10 · If the goal = production */}
        <ArticleHeading3 id={sectionId("If the goal = production")}>If the goal = production</ArticleHeading3>

        <p>
          Instead of asking whether proactive AI is helpful or intrusive, I wanted to understand what factors determine to what extent it feels proactive v.s. intrusive.
        </p>

        <p>
          I built a Wizard of Oz prototype using Claude Code, allowing the researcher to manipulate different aspects of AI proactivity.
        </p>

        {/* 11 · The existing Wizard of Oz prototype: control panel ↔ user-facing interaction */}
        <div className="mb-6 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
          <Panel kind="card" className="p-4">
            <Eyebrow as="p" className="mb-1">Researcher side</Eyebrow>
            <p className="m-0 text-base leading-6 text-foreground">Manipulate the determining factors.</p>
          </Panel>
          <ArrowRight className="hidden size-5 self-center text-subtle-foreground md:block" aria-hidden />
          <Panel kind="card" className="p-4">
            <Eyebrow as="p" className="mb-1">User side</Eyebrow>
            <p className="m-0 text-base leading-6 text-foreground">Experience different levels of AI intervention.</p>
          </Panel>
        </div>

        <div className="mb-8">
          <ArticleRefCard slug="proactive" category="Implementation" meta="Wizard of Oz prototype" fromSlug="reimagining-the-chatbot" />
        </div>

        {/* 12 · The implication */}
        <ArticleHeading3 id={sectionId("The implication — Take a step back")}>The implication — Take a step back</ArticleHeading3>

        <p>
          Instead of exploring more proactive interactions, I decided to first explore better ways of collecting contextual information.
        </p>

        <p>
          Maybe the question isn't how proactive AI should be, but <Bold>what AI needs to know before being proactive.</Bold>
        </p>

        {/* 13 · If the goal = knowledge */}
        <ArticleHeading3 id={sectionId("If the goal = knowledge")}>If the goal = knowledge</ArticleHeading3>

        <p>
          There is another design-thinking model I really like: <Bold>analysis–synthesis.</Bold>
        </p>

        <p>
          Instead of looking at each concept individually, I looked for common themes across them, abstracted those themes into principles, and then diverged again.
        </p>

        {/* 14 · Analysis → synthesis (no existing illustration, so a simple one) */}
        <div className="mb-8 flex flex-col gap-3">
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <Panel kind="card" className="p-4">
              <Eyebrow as="p" className="mb-2">Concepts</Eyebrow>
              <ul className="m-0 list-none space-y-1 p-0 text-base leading-6 text-foreground">
                {assumptionToPrototype.map((r) => (
                  <li key={r.alternative}>{r.alternative}</li>
                ))}
              </ul>
            </Panel>
            <ArrowRight className="hidden size-5 self-center text-subtle-foreground md:block" aria-hidden />
            <Panel kind="context-box" className="p-4">
              <Eyebrow as="p" className="mb-2">Common themes</Eyebrow>
              <ul className="m-0 list-none space-y-1 p-0 text-base leading-6 text-foreground">
                <li>Uncertainty</li>
                <li>User agency</li>
                <li>Recovery</li>
                <li>Task-fit interface</li>
              </ul>
            </Panel>
            <ArrowRight className="hidden size-5 self-center text-subtle-foreground md:block" aria-hidden />
            <Panel kind="card" className="p-4">
              <Eyebrow as="p" className="mb-2">Principles</Eyebrow>
              <ul className="m-0 list-none space-y-1 p-0 text-base leading-6 text-foreground">
                <li>Make uncertainty visible</li>
                <li>Preserve user agency</li>
                <li>Design recovery as carefully as the happy path</li>
                <li>Choose the interface based on the task</li>
              </ul>
            </Panel>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ArrowDown className="size-4" aria-hidden />
            <span>Diverge again: new concepts from the principles</span>
          </div>
        </div>

        {/* 15 · Closing */}
        <ArticleHeading2 id={sectionId("Maybe the chatbot is just one of many possible solutions.")}>
          Maybe the chatbot is just one of many possible solutions.
        </ArticleHeading2>

        <p>
          What I find interesting about prototyping is not just seeing what a future interaction could look like, but also discovering questions I didn't know to ask before building it.
        </p>

        <p>
          As AI becomes more capable, which parts of human-AI interaction should we keep, and which only exist because of the limitations of today's technology?
        </p>

        {/* floating table-of-contents pill, same as the other case studies */}
        <DynamicIslandTOC visible />
      </ArticleContent>
    </ArticleLayout>
  );
}
