import { useEffect, useRef } from "react";
import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import { ArticleContent, ArticleHeading2, ArticleHeading3, SiteLink } from "@/components/ArticleContent";
import { Accordion } from "@/components/Accordion";
import { Carousel, Panel } from "@/components/system";
import { Body, StatRow } from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/call-out-the-elephant-in-the-room")({
  head: () => ({
    meta: [
      { title: "Call Out the Elephant in the Room" },
      {
        name: "description",
        content:
          "Between Us: a face-to-face iOS prototype that lets two people answer privately, then see what each person wants and can offer in the same situation.",
      },
    ],
  }),
  component: ArticleComponent,
});

const M = "/articles/";

/** A phone screenshot: portrait, so it is sized by height, not stretched to the column. */
const Phone = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
  <figure className="m-0 flex flex-col items-center gap-related">
    <img
      src={src}
      alt={alt}
      draggable={false}
      className="max-h-[28rem] w-auto rounded-xl border border-border"
    />
    <figcaption className="text-center text-xs leading-4 text-muted-foreground">
      {caption}
    </figcaption>
  </figure>
);

const steps = [
  {
    id: "scene",
    title: "Set the scene",
    text: "AI turns one person’s concern into a concrete situation both can respond to.",
    src: M + "between-us-given-context.jpg",
    alt: "Between Us scenario screen: a concrete weekly situation generated from one person’s concern",
    caption: "A concrete situation, written from one person’s concern.",
  },
  {
    id: "answer",
    title: "Answer privately",
    text: "On opposite halves of the phone, one person chooses what they’d like to receive and the other chooses what they could offer.",
    src: M + "between-us-compare-options.jpg",
    alt: "Between Us split screen: the top half is upside down so it reads right-side-up for the person across the table",
    caption: "The two halves face opposite directions.",
  },
  {
    id: "reveal",
    title: "Reveal together",
    text: "Once both commit, the app shows their answers side by side.",
    src: M + "between-us-reveal-gap.jpg",
    alt: "Between Us reveal screen: both answers side by side, with no score",
    caption: "The reveal: two answers side by side.",
  },
];

/** The future version, left to right: A <-> AI <-> B, and A <-> B talking through the gap directly. */
const ThirdPerspective = () => (
  <figure className="my-block m-0">
    <svg
      viewBox="0 0 520 190"
      role="img"
      aria-label="Person A and Person B each share their account with the AI, which compares accounts and checks evidence. A and B also talk through the gap directly."
      className="mx-auto w-full max-w-2xl text-foreground"
    >
      <defs>
        <marker
          id="tp-end"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path
            d="M1 1 L9 5 L1 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        markerStart="url(#tp-end)"
        markerEnd="url(#tp-end)"
      >
        <line
          x1="78"
          y1="60"
          x2="182"
          y2="60"
          markerStart="url(#tp-end)"
          markerEnd="url(#tp-end)"
        />
        <line
          x1="338"
          y1="60"
          x2="442"
          y2="60"
          markerStart="url(#tp-end)"
          markerEnd="url(#tp-end)"
        />
        <path
          d="M44 82 C 44 150, 476 150, 476 82"
          markerStart="url(#tp-end)"
          markerEnd="url(#tp-end)"
        />
      </g>
      <g fill="currentColor" textAnchor="middle" fontSize="13">
        <text x="44" y="64" fontWeight="600">
          Person A
        </text>
        <text x="260" y="56" fontWeight="600">
          AI
        </text>
        <text x="260" y="72" fontSize="10" opacity="0.65">
          compares accounts and checks evidence
        </text>
        <text x="476" y="64" fontWeight="600">
          Person B
        </text>
        <text x="130" y="48" fontSize="10" opacity="0.65">
          Shares their account
        </text>
        <text x="390" y="48" fontSize="10" opacity="0.65">
          Shares their account
        </text>
        <text x="260" y="148" fontSize="10" opacity="0.65">
          Talk through the gap
        </text>
      </g>
    </svg>
  </figure>
);

/** The opening visual: the demo video, held on its 0:31 frame while the hero is small, then playing from 0:00 with a play bar (muted, looped) once it grows. */
const POSTER_TIME = 31;
function HeroVideo({ progress }: { progress: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const playing = progress > 0.25;
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      v.currentTime = 0; // play from the beginning, not from the 0:31 still
      void v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = POSTER_TIME;
    }
  }, [playing]);
  return (
    <video
      ref={ref}
      src={M + "between-us-demo.mp4"}
      muted
      loop
      controls={playing} // the play bar appears once the video starts playing
      controlsList="nodownload"
      playsInline
      preload="auto"
      onLoadedMetadata={(e) => {
        if (!playing) e.currentTarget.currentTime = POSTER_TIME;
      }}
      aria-label="Demo of the Between Us prototype"
      className="max-h-[80%] w-auto rounded-2xl border border-border shadow-sm"
    />
  );
}

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        question={{
          text: "Could I build something that lets two people say what they want in the same situation before either person hears the other’s answer?",
        }}
        title={ARTICLE_META["call-out-the-elephant-in-the-room"].title}
        meta="Between Us · Independent iOS prototype · 2026"
        heroContent={(progress) => <HeroVideo progress={progress} />}
      />

      <ArticleContent>
        <ArticleHeading2 id={sectionId("What are we both quietly assuming?")}>
          What are we both quietly assuming?
        </ArticleHeading2>
        <p>
          I wanted him to tell me when I’d hear from him again. He was happy to reply if I asked.
          Somehow I thought what I wanted was obvious.
        </p>
        <p>
          So I built a tiny iOS prototype and tried it with him. What would happen if we both had to
          say what we meant before we saw each other’s answers?
        </p>

        <StatRow
          stats={[
            { n: "2", label: "people" },
            { n: "1", label: "phone" },
            { n: "1", label: "shared scenario" },
          ]}
        />

        <video
          src={M + "between-us-demo.mp4"}
          className="my-block mx-auto block max-h-[32rem] w-auto rounded-xl border border-border"
          controls
          controlsList="nodownload"
          playsInline
          aria-label="Demo of the Between Us prototype"
        />

        <ArticleHeading2 id={sectionId("How it works")}>How it works</ArticleHeading2>
        <Carousel
          label="How it works"
          slides={steps.map((st, i) => ({
            id: st.id,
            content: (
              <Panel kind="card" className="flex flex-col gap-6 text-base leading-7">
                <p className="m-0 text-lg font-semibold leading-7 text-foreground">
                  {i + 1}. {st.title}
                </p>
                <p className="m-0 text-muted-foreground">{st.text}</p>
                <Phone src={st.src} alt={st.alt} caption={st.caption} />
              </Panel>
            ),
          }))}
        />
        <Panel kind="callout" className="mt-block flex flex-col gap-2 text-base leading-7">
          <p className="m-0">
            <span className="text-muted-foreground">I’d like:</span>{" "}
            <span className="font-semibold">“Name the next update.”</span>
          </p>
          <p className="m-0">
            <span className="text-muted-foreground">He could offer:</span>{" "}
            <span className="font-semibold">“Respond after Qiyu asks.”</span>
          </p>
        </Panel>

        <ArticleHeading2 id={sectionId("Challenges & Solutions")}>
          Challenges & Solutions
        </ArticleHeading2>
        <Accordion
          keepMounted
          items={[
            {
              title: "Are we solving the right problem?",
              children: (
                <Body>
                  Seeing our answers together made me wonder what I’d been trying to solve. Did we
                  just need to say what we expected out loud? Or did we actually want different
                  things? The prototype helped me ask that question. We still had to figure out what
                  to do with the answer.
                </Body>
              ),
            },
            {
              title: "What if only one of us wants to analyze it?",
              children: (
                <>
                  <Body>
                    I like turning things into scenarios and choices. I literally built an app to do
                    it. But would the person across from me want to talk about our relationship that
                    way?
                  </Body>
                  <Body>
                    I could test whether the split screen worked. If only one of us wanted to use
                    it, what would I actually learn about whether it helped us understand each
                    other? Would it even make sense to build it for two people?
                  </Body>
                </>
              ),
            },
          ]}
        />

        <ArticleHeading2 id={sectionId("Things I'm still thinking about")}>
          Things I'm still thinking about
        </ArticleHeading2>
        <ArticleHeading3>Could AI offer a third perspective?</ArticleHeading3>
        <p>
          I’m still curious what AI could do in the middle, if both people actually wanted it
          there. Say I remember agreeing on Friday and the text says Saturday. I’d want AI to tell
          me I got that part wrong and show me the text. How I felt about it is still mine to
          explain.
        </p>
        <ThirdPerspective />
        <ArticleHeading3>What can I figure out on my own?</ArticleHeading3>
        <p>
          I was still curious about what I might be missing, so I built{" "}
          <SiteLink href="/grow-myself/cut-to-the-chase">Cut to the Chase</SiteLink> for myself. I let my “rational self” and “irrational self” talk to each other. Sometimes I
          just want to hear what I’m telling myself and ask, wait, why am I so sure?
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
