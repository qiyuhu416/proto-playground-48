import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ArticleLead,
  ContextBox,
} from "@/components/ArticleContent";
import { Carousel, CarouselCard } from "@/components/system";
import { StatRow, ZoomImage } from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/events-at-apple")({
  head: () => ({
    meta: [
      { title: "Events I've Hosted @ Apple" },
      {
        name: "description",
        content:
          "Casual meetups I host at Apple where nobody has to prepare anything: show up, see what people are building and thinking about, and leave with something to steal.",
      },
    ],
  }),
  component: ArticleComponent,
});

const E = "/articles/";

const events = [
  {
    id: "vibe",
    title: "Vibe Coding & Designing",
    text: "An outdoor AP meetup for anyone using AI in design or dev. 22 people showed up.",
    src: E + "events-apple-1.jpg",
    alt: "The event page for the Vibe Coding & Designing meetup, an outdoor sitting area, Oct 9 2025",
    caption: "Oct 9, 2025. Informal and focused on conversation, not presentations.",
  },
  {
    id: "claude-code",
    title: "Claude Code Chat",
    text: "A 30-minute sync on what's new (agent teams, the AGUI concept), since things move so fast.",
    src: E + "events-apple-2.jpg",
    alt: "The event page for Claude Code Chat, a 30-minute online session, Mar 6 2026",
    caption: "Mar 6, 2026. No need to present or demo.",
  },
  {
    id: "show-and-tell",
    title: "Fun Projects Show and Tell",
    text: "Five-minute demos of whatever people vibe-coded for fun. It does not have to be work-related.",
    src: E + "events-apple-3.jpg",
    alt: "The event page for Fun Projects Show and Tell, over lunch, Apr 9 2026",
    caption: "Apr 9, 2026. Innovation is fun.",
  },
  {
    id: "where-ai",
    title: "Where to Use AI and Where to NOT",
    text: "An open chat on AI's limits and hallucinations, and when it actually helps versus when it just feels easier.",
    src: E + "events-apple-4.jpg",
    alt: "The event page for Where to Use AI and Where to NOT, an online session, May 8 2026",
    caption: "May 8, 2026. Open to anyone, in any domain.",
  },
  {
    id: "lunch",
    title: "What's New, Lunch @ Alves",
    text: "A teammate's idea for a recurring lunch to talk about what's new in the market, with no agenda.",
    src: E + "events-apple-5.jpg",
    alt: "The event page for What's New lunch at Alves, May 27 2026",
    caption: "May 27, 2026. Two goals: knowledge sharing and human-human interaction.",
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        question={{ text: "When we work, what are we really working on?" }}
        title={ARTICLE_META["events-at-apple"].title}
        meta="Community · Apple"
        heroContent={
          <img
            src={events[0].src}
            alt={events[0].alt}
            draggable={false}
            className="h-full w-full object-contain"
          />
        }
      />

      <ArticleContent>
        <ContextBox
          summary={
            <p>
              I host small, casual events at Apple. I like hosting them because nobody has to
              prepare anything. People just show up, see what others are building and thinking
              about lately, and leave with something to steal.
            </p>
          }
        />

        <StatRow stats={[{ n: "5", label: "formats I've run so far, from an outdoor meetup to a lunch" }]} />

        <ArticleHeading2 id={sectionId("Five formats")}>Five formats</ArticleHeading2>
        <ArticleLead>Each one removes a different piece of effort.</ArticleLead>
        <p>
          Some have a topic and some have none. Some are a short demo each, some are only a chat.
          They are the same idea in different sizes.
        </p>
        <Carousel
          label="Events I've hosted"
          slides={events.map((e) => ({
            id: e.id,
            content: (
              <CarouselCard title={e.title} text={e.text}>
                <ZoomImage src={e.src} alt={e.alt} caption={e.caption} className="my-0" />
              </CarouselCard>
            ),
          }))}
        />

        <ArticleHeading2 id={sectionId("What they have in common")}>What they have in common</ArticleHeading2>
        <p>
          Nobody has to prepare. Nobody has to present, unless they want to. Things move so fast
          that a short, regular conversation with other people who are building seems to be worth
          more than a polished talk.
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
