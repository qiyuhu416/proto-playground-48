import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ArticleHeader } from "./-ArticleHeader";
import { ArticleRefCard } from "./-ArticleRefCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ArticleHeading3,
  OutcomeSection,
  ContextBox,
  ExternalLink,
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
// One frame ratio for every Exploration slide (= the cropped "Chat lives inside browsing" video),
// so all three slides are the same height. Other videos fit inside it without being cropped.
const SLIDE_RATIO = ((3456 / 2168) * 0.7) / 0.93;

const explorationTabs = [
  {
    id: "select-fill",
    title: "AI helps you form the question",
    subtitle: "Awareness & Expression",
    description: "What if users don't know what to ask, or how to express it?",
    src: "/articles/chatbot-select-fill.mp4",
    alt: "AI helps form the question exploration",
    type: "video" as const,
    animated: true,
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
    animated: true,
    // Hide the left 30% and the top 7%; the right and bottom stay fully visible. The frame is
    // the video's own ratio (3456x2168) x (1 - 0.3) / (1 - 0.07), so it hugs what is left.
    cropLeft: 0.3,
    cropTop: 0.07,
    aspectRatio: SLIDE_RATIO,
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
    animated: true,
    children: null,
  },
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
          aspectRatio={SLIDE_RATIO}
        />
        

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


        {/* 6 · Which parts don't have to exist */}
        <ArticleHeading2 id={sectionId("Which parts of this interaction don't have to exist?")}>
          Which parts of this interaction don't have to exist?
        </ArticleHeading2>

        <p>
          Every step carries hidden assumptions about what users know, what the system can do, and how they work together. Once those assumptions became visible, the design space became much bigger. Instead of redesigning the chatbot, I started questioning the necessity of each step in the interaction itself.
        </p>

        <Media
          src="/articles/task-assumptions.png"
          alt="Assumptions made at each step of the interaction"
          className="mb-8"
        />
        
        {/* 8 · What's next */}
        <ArticleHeading2 id={sectionId("So what's next after those concepts?")}>So what's next after those concepts?</ArticleHeading2>

        <p>
          Prototypes, in my opinion, serve two goals: to be turned into production or to produce knowledge. Those goals require different next steps.
        </p>

        {/* 9 · The two goals — my own sketch from the reflection notes ("Academic v.s. Industry") */}
        <Media
          src="/articles/reflection-16.jpg"
          alt="Hand-drawn sketch: a person builds a prototype that leads to knowledge, and a prototype that loops back to the user"
          caption="My sketch — Academic v.s. Industry, the role of prototypes in HCI. Top: the prototype exists to produce knowledge. Bottom: the prototype loops with its user on the way to production."
          className="mb-8"
        />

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


        {/* 13 · If the goal = knowledge */}
        <ArticleHeading3 id={sectionId("If the goal = knowledge")}>If the goal = knowledge</ArticleHeading3>

        <p>
          There is another design-thinking model I really like:{" "}
          <ExternalLink href="https://www.dubberly.com/articles/interactions-the-analysis-synthesis-bridge-model.html">
            analysis–synthesis
          </ExternalLink>
          . Research describes what “is” and distills it into a model; that model suggests a model of what “could be”, which gets manifested as something concrete you can react to.
        </p>

        <Media
          src="/articles/analysis-synthesis-bridge-model.png"
          alt="The analysis–synthesis bridge model: what “is” is distilled into a model of what “is”, which suggests a model of what “could be”, which manifests as what “could be”"
          caption={
            <>
              The analysis–synthesis bridge model,{" "}
              <ExternalLink href="https://www.dubberly.com/articles/interactions-the-analysis-synthesis-bridge-model.html">
                Dubberly Design Office
              </ExternalLink>
              .
            </>
          }
          className="mb-8"
        />

        <p>
          My three concepts were the “what could be.” Instead of looking at each one individually, I looked for common themes across them (uncertainty, user agency, recovery, task-fit interface), abstracted those into principles, and then diverged again:
        </p>

        <ol className="mb-8 list-decimal space-y-2 pl-6">
          <li>Make uncertainty visible.</li>
          <li>Preserve user agency.</li>
          <li>Design recovery as carefully as the happy path.</li>
          <li>Choose the interface based on the task.</li>
        </ol>

        <p>
          Those principles are the starting point for the next round of concepts.
        </p>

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
