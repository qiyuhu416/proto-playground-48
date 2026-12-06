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
} from "@/components/ArticleContent";
import { Carousel, CarouselCard, Note } from "@/components/system";
import { Body, ZoomImage } from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/hello-humans")({
  head: () => ({
    meta: [
      { title: "Break the Time Limit" },
      {
        name: "description",
        content:
          "Two low-tech experiments in async, anonymous human-to-human interaction, run in a shared space at Apple: a notebook on a stand, and a take-one-leave-one paper exchange.",
      },
    ],
  }),
  component: ArticleComponent,
});

const A = "/articles/";

const versions = [
  {
    id: "notebook",
    title: "v1 · A notebook on a stand",
    text: "An open notebook in a shared area. Sometimes I started with a prompt, sometimes I left the page blank. Pen and paper, no account.",
    src: A + "hello-humans-notebook.jpg",
    alt: "The Hello Humans notebook on a stand in a shared space",
    caption: "The notebook stand: no digital layer, no notifications, no record of who wrote what.",
  },
  {
    id: "exchange",
    title: "v2 · Take one, leave one",
    text: "An empty tissue box with sticky notes and a simple sign: take one, leave one.",
    src: A + "paper-exchange.jpg",
    alt: "The paper exchange: a tissue box with sticky notes and a take-one-leave-one sign",
    caption: "The paper exchange: an object that refills itself, if people take part.",
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        question={{ text: "If the barrier is only a pen and a page, will people talk to someone they will never meet?" }}
        title={ARTICLE_META["hello-humans"].title}
        meta="Non-software prototype · Apple"
        heroContent={
          <img
            src={A + "hello-humans-notebook.jpg"}
            alt="Hello Humans notebook prototype"
            draggable={false}
            className="h-full w-full object-cover"
          />
        }
      />

      <ArticleContent>
        <ContextBox
          summary={
            <>
              <p>
                I run these as small experiments in a shared space at Apple. They are not proper
                research: I watched what people did with each object and wrote down what I noticed.
              </p>
              <Note>Anonymous by design: nobody signs their notes, and I do not record who wrote what.</Note>
            </>
          }
        />

        <ArticleHeading2 id={sectionId("Two objects, one question")}>Actually it was more for fun</ArticleHeading2>
        <ArticleLead>
          Prototypes are a medium for testing something new, so they can take any format.
        </ArticleLead>
        <p>
          I wanted to know whether people would interact across time, without being in the same room
          at the same moment. So I made the lowest-tech objects I could, and left them out.
        </p>
        <Carousel
          label="The two prototypes"
          slides={versions.map((v) => ({
            id: v.id,
            content: (
              <CarouselCard title={v.title} text={v.text}>
                <ZoomImage src={v.src} alt={v.alt} caption={v.caption} className="my-0" />
              </CarouselCard>
            ),
          }))}
        />

        <ArticleHeading2 id={sectionId("Challenges & Solutions")}>What I tested and what happened</ArticleHeading2>
        <ArticleHeading3>How could async and anonymous human-human interactions feel?</ArticleHeading3>
        <p>
          The hypothesis was that if the barrier is low enough (pen, paper, no account), people will
          use it.
        </p>
        <Body>
          People wrote when there was a prompt. Without one, many treated the notebook as scratch
          paper, sometimes for code notes. Some of the notes were fun to read, some were jokes, some
          were genuine.
        </Body>
        <Body>
          It is good to make something organic, but it also needs a minimal instruction for what to
          do with it.
        </Body>

        <ArticleHeading2 id={sectionId("Things I'm still thinking about")}>
          Things I'm still thinking about
        </ArticleHeading2>
        <p>
          I thought I was doing this for fun, but it still produced real behaviour from real people.
          And most importantly, it makes work fun.
        </p>
        <p>
          What is the smallest instruction that keeps an object organic and still tells people what
          to do? And what would make leaving a note as easy as taking one?
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
