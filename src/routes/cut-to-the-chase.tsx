import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ArticleHeading3,
  ArticleLead,
  ContextBox,
  ExternalLink,
  HighlightedText,
  SiteLink,
} from "@/components/ArticleContent";
import { Carousel, Panel } from "@/components/system";
import { StatRow, ZoomImage } from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/cut-to-the-chase")({
  head: () => ({
    meta: [
      { title: "Cut to the Chase" },
      {
        name: "description",
        content:
          "A personal AI OS built from five commands: what it is like to let AI help run my work and life, and what I want to keep for myself.",
      },
    ],
  }),
  component: ArticleComponent,
});

const C = "/articles/cut-to-the-chase/";

/** A Claude Code skill name (e.g. /note): monospace, so it reads as a command and not as a word. */
const Skill = ({ children }: { children: string }) => (
  <code className="whitespace-nowrap rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-foreground">
    {children}
  </code>
);

const commands = [
  {
    id: "morning",
    skill: "/morning",
    title: "what have I been circling?",
    text: "Each morning, it reads my notes and tells me what I keep coming back to, and what today is actually for.",
    src: C + "morning.png",
    alt: "The /morning page: what you've been circling, tomorrow's window, and a Roadmap tab",
    caption: "The morning page. Names are blurred.",
  },
  {
    id: "note",
    skill: "/note",
    title: "capture it without leaving the work",
    text: "A one-line capture from the terminal. The note is tagged and saved into my Obsidian vault under today's date.",
    src: C + "note-terminal.png",
    alt: "A /note command typed in the terminal while working",
    caption: "Capturing an edge case in the middle of a task. Names are blurred.",
  },
  {
    id: "prepare",
    skill: "/prepare",
    title: "walk into the meeting ready",
    text: "I ask it to prepare for a meeting. It looks at what I shipped and flagged recently, then drafts a goal, context and agenda for me to revise.",
    src: C + "prepare-terminal.png",
    alt: "A /prep command drafting a goal and context for tomorrow's meeting",
    caption: "A meeting prep draft. Names are blurred.",
  },
  {
    id: "debrief",
    skill: "/debrief",
    title: "what is the avoidance really about?",
    text: "After a meeting or a hard day, it asks questions instead of giving answers, and compares today's fear with the one I wrote this morning.",
    src: C + "debrief-chat.png",
    alt: "A debrief conversation: the AI asks whether the avoidance is about the prototype or about what it would force me to figure out",
    caption:
      "A /debrief exchange. The purple lines are the AI's questions; the white ones are mine.",
  },
  {
    id: "wrapup",
    skill: "/wrapup",
    title: "close the day",
    text: "At the end of a session it writes a summary and connects it back to earlier days, so the next morning starts from what actually happened.",
    src: C + "wrapup.png",
    alt: "A /wrapup session note with a summary and connections",
    caption: "A wrapup note, saved in Obsidian.",
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        question={{ text: "How might we connect work and life, so one does not drain the other?" }}
        title={ARTICLE_META["cut-to-the-chase"].title}
        meta="Personal AI OS · Independent · Strange Demo"
        heroContent={
          <img
            src={C + "mind-map-start.png"}
            alt="A mind map with “Me” in the centre, surrounded by work and life topics: leadership meetings, job hunting, networking, friends, my cat, exercise, dating, and “Who I wanna be?”"
            draggable={false}
            className="h-full w-full object-contain"
          />
        }
      />

      <ArticleContent>
        <ArticleHeading2 id={sectionId("Why am I here, doing what I am doing?")}>
          Why am I here, doing what I am doing?
        </ArticleHeading2>
        <p>
          My mind never stops. Work, friends, job hunting, exercise, my cat, and always one question
          underneath: who do I want to be?
        </p>
        <p>
          When I laid it all out, the topics did not sort cleanly into work and life. They pulled on
          each other. Learning, values and goals ran through both sides.
        </p>
        <ZoomImage
          src={C + "mind-map-goals.png"}
          alt="The mind map reorganised: learning, value and goal link topics across work and life"
          caption="My own mind map. Learning, value and goal connect topics across work and life."
        />

        <StatRow
          stats={[
            { n: "5", label: "commands I use every day" },
            { n: "1", label: "orchestrator that routes them" },
            { n: "1", label: "Obsidian vault as memory" },
          ]}
        />

        <ContextBox
          summary={
            <>
              <p>
                This is an independent project. I built a personal AI OS on top of Claude Code and
                an Obsidian vault, and used it myself for work and life. I presented it as “The
                unstoppable mind” at Strange Demo.
              </p>
              <p className="mb-0 text-sm italic text-muted-foreground">
                The screenshots are from my own vault. I blurred colleagues' names and internal tool
                names.
              </p>
            </>
          }
        />

        <ArticleHeading2 id={sectionId("Five commands")}>Five commands</ArticleHeading2>
        <p>
          Instead of one chat that knows everything, I gave the AI five jobs. Each one is a command
          I can type.
        </p>
        <Carousel
          label="The five commands"
          slides={commands.map((c) => ({
            id: c.id,
            content: (
              <Panel kind="card" className="flex flex-col gap-6 text-base leading-7">
                <p className="m-0 text-lg font-semibold leading-7 text-foreground">
                  <Skill>{c.skill}</Skill>
                  <span className="ml-2">{c.title}</span>
                </p>
                <p className="m-0 text-muted-foreground">{c.text}</p>
                <ZoomImage src={c.src} alt={c.alt} caption={c.caption} className="my-0" />
              </Panel>
            ),
          }))}
        />

        <ArticleHeading2 id={sectionId("How it works")}>How it works</ArticleHeading2>
        <p>
          Life and work both feed a single orchestrator file. It decides which skill, or sub-agent,
          handles the request, and each skill runs on the model that fits its job. Notes, my
          calendar and other tools come in through MCP connections to my vault.
        </p>
        <ZoomImage
          src={C + "architecture.png"}
          alt="Architecture: life and work feed orchestrator.md, which routes to five skills, each on a model (Sonnet, Haiku, Sonnet, Sonnet, Opus), producing LLM context and LLM output"
          caption={
            <>
              The architecture. Light jobs like <Skill>/note</Skill> run on Haiku; the end-of-day{" "}
              <Skill>/wrapup</Skill> runs on Opus.
            </>
          }
        />
        <p>
          It started with one project. Then I had two, each with its own context file, and a morning
          command that had to hold both.
        </p>
        <ZoomImage
          src={C + "iterations.png"}
          alt="Two projects, each with a context.md, feeding an orchestrator and a /morning summary"
          caption="Iteration: towards an OS for data flow, with one context file per project."
        />

        <ArticleHeading2 id={sectionId("What should the AI do, and what stays mine?")}>
          What should the AI do, and what stays mine?
        </ArticleHeading2>
        <ArticleLead>AI can do a lot. Do we want it to do everything?</ArticleLead>
        <ZoomImage
          src={C + "ai-capabilities.png"}
          alt="The 11 main generative AI use cases: generate content, translate, reason, generate code, summarize, rewrite, classify, extract information, answer questions, create images, audio and video, search and retrieve"
          caption={
            <>
              AI can already do all of this: the 11 main Gen AI use cases (
              <ExternalLink href="https://research.google/">Google Research</ExternalLink>).
            </>
          }
        />
        <p>
          I could have turned much more of that into commands. I chose not to. Next to my five,
          there are others I could have built, such as <Skill>/schedule</Skill>,{" "}
          <Skill>/plan</Skill>, <Skill>/analyze</Skill>, <Skill>/write</Skill> and{" "}
          <Skill>/reflect</Skill>.
        </p>
        <ZoomImage
          src={C + "skills-not-built.png"}
          alt="My five commands (morning, note, prepare, debrief, wrapup) in solid outlines, next to five I could have built but chose not to (schedule, plan, analyze, write, reflect) in dashed outlines"
          caption="Solid: the five commands I built. Dashed: skills I could have created, but chose not to."
        />
        <p>
          Most successful AI products are either{" "}
          <HighlightedText>easy inference with perfect performance</HighlightedText>, or{" "}
          <HighlightedText>hard inference with fair performance</HighlightedText>. My commands fall
          on both sides.
        </p>
        <ArticleHeading3>Easy inference: label the content</ArticleHeading3>
        <p>
          <Skill>/note</Skill> is the easy kind. Tagging a thought is simple, and it has to be
          right, so I can find it later.
        </p>
        <ZoomImage
          src={C + "label-content.png"}
          alt="A note's properties in Obsidian: person, date, type, domain, tags and connected notes, filled in automatically"
          caption={
            <>
              What <Skill>/note</Skill> adds to a note: person, date, type, domain, tags and links
              to related notes. The person's name is blurred.
            </>
          }
        />
        <ArticleHeading3>Hard inference: generate prompts</ArticleHeading3>
        <p>
          <Skill>/debrief</Skill> is the hard kind. Asking a good question about my own behaviour is
          never going to be perfect, but a fair one is enough to make me think.
        </p>
        <ZoomImage
          src={C + "debrief-prompts.png"}
          alt="A debrief handoff: context for Claude Code, a run order, and a generated prompt"
          caption="A debrief ends with a handoff and a generated prompt for the next piece of work."
        />
        <ArticleHeading3>Leave autonomy to humans</ArticleHeading3>
        <p>
          The line I keep coming back to is{" "}
          <HighlightedText>suggest, but do not summarize. Guide, but do not tell.</HighlightedText>{" "}
          My wrapup and morning notes point me to what to reread, so I update my own framework, not
          grade myself.
        </p>

        <ArticleHeading2 id={sectionId("Things I'm still thinking about")}>
          Things I'm still thinking about
        </ArticleHeading2>
        <ArticleHeading3>From designing products, to experiences, to life</ArticleHeading3>
        <p>
          I used to design products. Then experiences. Building this made me wonder whether the next
          thing to design is a life, and what it means for an AI to be a part of it.
        </p>
        <ArticleHeading3>Is the visualization format a mindset?</ArticleHeading3>
        <p>
          The same notes can show up as a daily page or as a roadmap of goals, projects and tasks.
          Each view makes me think differently about the same week.
        </p>
        <ZoomImage
          src={C + "roadmap.png"}
          alt="The Roadmap view of the morning page: goals, projects and tasks as a tree"
          caption="The roadmap view of the same morning page. Names are blurred."
        />
        <p className="mt-section text-sm italic text-muted-foreground">
          And in the end, human-human interaction is more fun. That is what{" "}
          <SiteLink href="/grow-myself/call-out-the-elephant-in-the-room">Between Us</SiteLink> is
          about: two people, one phone.
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
