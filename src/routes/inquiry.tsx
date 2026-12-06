import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ContextBox,
  HighlightedText,
} from "@/components/ArticleContent";
import { Accordion } from "@/components/Accordion";
import { Carousel, Panel } from "@/components/system";
import { Body, StatRow, ZoomImage } from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/inquiry")({
  head: () => ({
    meta: [
      { title: "Inquiry" },
      {
        name: "description",
        content:
          "A macOS writing space where AI interviews me about my own words, and I decide what they mean.",
      },
    ],
  }),
  component: ArticleComponent,
});

const I = "/articles/inquiry/";

const rounds = [
  {
    id: "write",
    title: "Write anywhere",
    text: "A large free-write space with no form fields. AI review only starts when I ask for it.",
    src: I + "inquiry-3.jpg",
    alt: "The Inquiry writing space: a dated page titled “How to move forward” with several paragraphs of my own writing",
    caption: "The writing space, with my own text.",
  },
  {
    id: "review",
    title: "Questions land next to my words",
    text: "Green questions follow the passage they are about. What I type in answer shows in teal, so my writing, my answers and the AI's questions never blur together.",
    src: I + "inquiry-70.jpg",
    alt: "Round 1 AI review: green highlighted passages with questions after them, and a teal answer typed beside one question",
    caption: "Round 1: highlighted passages, a question after each, my answers in teal.",
  },
  {
    id: "answer",
    title: "Answer in my own format",
    text: "Single choice, multiple choice or free text, always with “Neither / challenge the premise” and “Other”, so I can reject the question itself.",
    src: I + "inquiry-choices.png",
    alt: "Review questions with checkbox and radio options, including “Neither / challenge the premise” and “Other: your own answer”",
    caption: "Checkboxes for “select any that apply”, radio buttons for one choice.",
  },
  {
    id: "footnote",
    title: "Answers become footnotes",
    text: "When a round closes, my answers collapse into sentences with a footnote. A footnote reopens the original round, where I can edit an answer and regenerate the rounds after it.",
    src: I + "inquiry-120.jpg",
    alt: "Round 2 review with the earlier answers turned into sentences with footnote links [2] and [3]",
    caption: "Round 2, with Round 1's answers as footnoted sentences.",
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        question={{
          text: "Can AI help me dig into what matters to me, while I stay the one who decides what my words mean?",
        }}
        title={ARTICLE_META["inquiry"].title}
        meta="Inquiry · macOS app · Independent · 2026"
        heroContent={
          <img
            src={I + "inquiry-poster.jpg"}
            alt="The Inquiry writing space during a review: green questions beside the passages they refer to"
            draggable={false}
            className="h-full w-full object-contain"
          />
        }
      />

      <ArticleContent>
        <ContextBox
          summary={
            <>
              <p>
                I built Inquiry, a native macOS writing space for iterative AI-facilitated
                self-inquiry, for myself. I wrote the process it follows and built the app in
                SwiftUI, using the official A2UI Swift runtime for the question cards.
              </p>
              <p className="mb-0 text-sm italic text-muted-foreground">
                The screenshots and video use a demo document of my own writing.
              </p>
            </>
          }
        />

        <ArticleHeading2 id={sectionId("Why chat doesn’t work for this")}>
          Why chat doesn’t work for this
        </ArticleHeading2>
        <p>
          I kept noticing that AI tools jump to conclusions about what I “really mean” way too fast.
          One message in, and it is already confidently handing my own motive back to me.
        </p>
        <p>
          What I actually need almost never shows up as one clean sentence. It shows up in repeated
          words, specific moments, choices I keep making, contradictions I don’t notice, and times I
          quietly change my mind.
        </p>
        <p>
          Asking “what do you really want?” gets an idealized answer. Announcing my “hidden motive”
          closes the investigation too early. And in a chat, my thinking is split across a dozen
          messages, so I can’t see how my understanding developed, or go back and revise something I
          said three messages ago.
        </p>

        <StatRow
          stats={[
            { n: "4", label: "response formats" },
            { n: "3", label: "demo languages" },
            { n: "0", label: "network requests in demo mode" },
          ]}
        />

        <ArticleHeading2 id={sectionId("A document, not a chat")}>
          A document, not a chat
        </ArticleHeading2>
        <p>
          So Inquiry is a document. I write wherever I want and revise whenever I want. The AI only
          steps in when I ask it to review. Its feedback appears right next to whatever it is about,
          so I can always trace what my own words triggered.
        </p>
        <video
          src={I + "inquiry-demo.mp4"}
          poster={I + "inquiry-poster.jpg"}
          className="my-block mx-auto block w-full rounded-xl border border-border"
          controls
          controlsList="nodownload"
          playsInline
          muted
          aria-label="Screen recording of Inquiry: a review round, answers, and footnotes"
        />

        <ArticleHeading2 id={sectionId("How a round works")}>How a round works</ArticleHeading2>
        <Carousel
          label="How a round works"
          slides={rounds.map((r, i) => ({
            id: r.id,
            content: (
              <Panel kind="card" className="flex flex-col gap-6 text-base leading-7">
                <p className="m-0 text-lg font-semibold leading-7 text-foreground">
                  {i + 1}. {r.title}
                </p>
                <p className="m-0 text-muted-foreground">{r.text}</p>
                <ZoomImage src={r.src} alt={r.alt} caption={r.caption} className="my-0" />
              </Panel>
            ),
          }))}
        />

        <ArticleHeading2 id={sectionId("An interviewer, not an oracle")}>
          An interviewer, not an oracle
        </ArticleHeading2>
        <p>
          I wrote the process the AI follows. It acts like a good qualitative interviewer: it
          notices patterns, connections and tensions I have actually written, then asks about the
          one that is most unresolved, instead of getting more confident about who I secretly am.
        </p>
        <p>
          It keeps three things apart: what I said or chose, what that might suggest, and what is
          still uncertain. Before each follow-up it shows a short comment on my previous answers, so
          I know why it is asking.
        </p>
        <Panel kind="callout" className="flex flex-col gap-3 text-base leading-7">
          <p className="m-0">
            <span className="text-muted-foreground">An appropriate reply:</span>{" "}
            <span className="font-semibold">
              “I can see multiple explanations. Which should we test, or what have I missed?”
            </span>
          </p>
          <p className="m-0">
            <span className="text-muted-foreground">An inappropriate reply:</span>{" "}
            <span className="font-semibold">“I’ve discovered your true need is social status.”</span>
          </p>
        </Panel>
        <p>
          The rule underneath is{" "}
          <HighlightedText>
            the AI supplies structure and questions, and I keep authority over what my own account
            means.
          </HighlightedText>
        </p>

        <ArticleHeading2 id={sectionId("Challenges & Solutions")}>
          Challenges & Solutions
        </ArticleHeading2>
        <Accordion
          keepMounted
          items={[
            {
              title: "How do I keep the AI’s words out of my own?",
              children: (
                <Body>
                  AI text and choice controls are display-only. They are excluded from my writing,
                  the word count, autosave and Markdown export. When a round closes, a choice
                  becomes a sentence in my own document, with the AI’s clarification in parentheses
                  and a footnote. Anything I typed stays exactly as I wrote it.
                </Body>
              ),
            },
            {
              title: "What if my first answer was not the final one?",
              children: (
                <Body>
                  Every earlier answer stays editable. A footnote reopens the original round, and I
                  can regenerate the rounds after it. The old version is kept, because understanding
                  yourself does not move in one direction.
                </Body>
              ),
            },
            {
              title: "How do I stop it from inventing patterns?",
              children: (
                <Body>
                  A claim of repetition needs at least two supported occurrences. A possible
                  contradiction needs both sides and their contexts. Generated observations are
                  checked against my current text, and ambiguous answers are clarified before they
                  count as evidence.
                </Body>
              ),
            },
          ]}
        />

        <ArticleHeading2 id={sectionId("Where it stops")}>Where it stops</ArticleHeading2>
        <p>
          Inquiry is not mind-reading, a clinical assessment, or a substitute for therapy. Demo mode
          shows labelled sample feedback and makes no network requests. When it is connected, my
          writing goes to the model I choose, and everything else stays in a local file on my Mac.
        </p>
        <p>
          The goal is a writing space where AI makes my own patterns easier to see, and every round
          leaves me with a better question to sit with, not a more confident answer about who I am.
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
