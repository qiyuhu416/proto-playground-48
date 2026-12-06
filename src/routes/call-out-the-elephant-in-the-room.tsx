import { useEffect, useRef } from "react";
import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ArticleHeading3,
  SiteLink,
} from "@/components/ArticleContent";
import { Accordion } from "@/components/Accordion";
import { SketchArrow, SketchArrow2, handFont, inkProps, sketchEllipse } from "@/components/Sketch";
import { Carousel, Panel, CarouselCard, ZoomableImg } from "@/components/system";
import { Body } from "@/components/AiCaringVisuals";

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
    <ZoomableImg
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
    id: "entry",
    title: "Bring a concern",
    text: "One person types what is on their mind, and says who they are.",
    src: M + "between-us-1-entry.jpg",
    alt: "Between Us entry screen: “What’s on your mind?” with a typed concern and the name of who is writing",
    caption: "Start from one person’s own words.",
  },
  {
    id: "what-ai-knows",
    title: "See what AI knows",
    text: "AI keeps short notes on each person to build concrete comparisons. Nothing is a diagnosis, and each note can be confirmed or edited.",
    src: M + "between-us-2-what-ai-knows.jpg",
    alt: "Between Us “What AI knows” screen: a suggested way to communicate and moments that work, each with Confirmed by me and Edit",
    caption: "Saved preferences, kept objective and open to editing.",
  },
  {
    id: "why",
    title: "See why this scenario",
    text: "Before anyone answers, the app shows what it brought in, which variables it is testing and which it holds fixed, and what it read.",
    src: M + "between-us-3-why-this-scenario.jpg",
    alt: "Between Us “Why this scenario” sheet: what you brought in, potential variables marked testing or controlled, and reading",
    caption: "Transparency on how the scenario was made.",
  },
  {
    id: "scene",
    title: "Set the scene",
    text: "AI turns one person’s concern into a concrete situation both can respond to.",
    src: M + "between-us-4-scenario.jpg",
    alt: "Between Us scenario screen: a concrete situation near the end of the workweek",
    caption: "A concrete situation, written from one person’s concern.",
  },
  {
    id: "answer",
    title: "Answer privately",
    text: "On opposite halves of the phone, one person chooses what they’d like to receive and the other chooses what they could offer.",
    src: M + "between-us-5-split-screen.jpg",
    alt: "Between Us split screen: the top half is upside down so it reads right-side-up for the person across the table",
    caption: "The two halves face opposite directions.",
  },
  {
    id: "reveal",
    title: "Surface the gap",
    text: "Once both commit, the app shows what one person would feel good with next to what the other could comfortably do.",
    src: M + "between-us-6-the-gap.jpg",
    alt: "Between Us “Here’s the gap” screen: what Qiyu would feel good with and what the other person could comfortably do",
    caption: "The gap, side by side, with no score.",
  },
];

/** The future version, sketched: A <-> AI <-> B, and A <-> B talking through the gap directly. */
const ThirdPerspective = () => (
  <figure className="my-block m-0">
    <svg
      viewBox="0 0 560 230"
      role="img"
      aria-label="Person A and Person B each share their account with the AI, which compares accounts and checks evidence. A and B also talk through the gap directly."
      className="mx-auto w-full max-w-2xl text-foreground"
      {...inkProps}
    >
      <path d={sketchEllipse(70, 76, 52, 38, 3)} />
      <path d={sketchEllipse(280, 76, 56, 42, 5)} />
      <path d={sketchEllipse(490, 76, 52, 38, 8)} />
      <SketchArrow from={[126, 66]} to={[218, 66]} bend={-5} />
      <SketchArrow from={[218, 88]} to={[126, 88]} bend={-5} />
      <SketchArrow from={[342, 66]} to={[434, 66]} bend={-5} />
      <SketchArrow from={[434, 88]} to={[342, 88]} bend={-5} />
      <SketchArrow2 from={[90, 128]} to={[470, 128]} bend={96} />
      <g fill="currentColor" stroke="none" textAnchor="middle" fontFamily={handFont}>
        <text x="70" y="81" fontSize="14" fontWeight="600">
          Person A
        </text>
        <text x="280" y="81" fontSize="16" fontWeight="600">
          AI
        </text>
        <text x="490" y="81" fontSize="14" fontWeight="600">
          Person B
        </text>
        <g fontSize="11" opacity="0.7">
          <text x="172" y="46">
            shares their account
          </text>
          <text x="388" y="46">
            shares their account
          </text>
          <text x="280" y="140">
            compares accounts and checks evidence
          </text>
          <text x="280" y="212">
            talk through the gap
          </text>
        </g>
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
          text: "What unspoken expectations surface when AI gives two people the same scenario and they privately answer what they want and what they can offer?",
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
              <CarouselCard step={i + 1} title={st.title} text={st.text}>
                <Phone src={st.src} alt={st.alt} caption={st.caption} />
              </CarouselCard>
            ),
          }))}
        />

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
        <p>
          One thing to keep in mind: I tried this once, with one person. It showed me how the split
          screen felt to use, not whether it helps other pairs.
        </p>
        <ArticleHeading3>Could AI offer a third perspective?</ArticleHeading3>
        <p>
          I’m still curious what AI could do in the middle, if both people actually wanted it there.
          Say I remember agreeing on Friday and the text says Saturday. I’d want AI to tell me I got
          that part wrong and show me the text. How I felt about it is still mine to explain.
        </p>
        <ThirdPerspective />
        <ArticleHeading3>What can I figure out on my own?</ArticleHeading3>
        <p>
          I was still curious about what I might be missing, so I built{" "}
          <SiteLink href="/grow-myself/cut-to-the-chase">Cut to the Chase</SiteLink> for myself. I
          let my “rational self” and “irrational self” talk to each other. Sometimes I just want to
          hear what I’m telling myself and ask, wait, why am I so sure?
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
