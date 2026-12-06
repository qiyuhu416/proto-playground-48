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
  ProblemQuestion,
} from "@/components/ArticleContent";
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

const outcomes = [
  {
    id: "scenario",
    title: "Turn an abstract feeling into something we can both answer",
    text: "I built an AI-assisted flow that starts with “What’s on your mind?” The model turns that context into a concrete weekly scenario we can both react to. For example, one person has several deadlines and is unsure how late they’ll need to work. Saved local scenarios make it possible to try the interaction without waiting for a model response.",
    visual: (
      <div className="grid grid-cols-2 gap-paragraph">
        <Phone
          src={M + "between-us-LLM-starting-point.jpg"}
          alt="Between Us starting screen: a “What’s on your mind?” prompt"
          caption="Starting point: a blank “What’s on your mind?” prompt."
        />
        <Phone
          src={M + "between-us-given-context.jpg"}
          alt="Between Us scenario screen: a concrete weekly situation generated from the prompt"
          caption="The model turns it into a concrete weekly scenario."
        />
      </div>
    ),
  },
  {
    id: "choose",
    title: "Give both people space to choose",
    text: "I designed a split-screen interaction for two people sitting across from each other. One half of the screen rotates so both people can read their side. One person picks what they’d feel good receiving. The other picks what they could realistically do. Each answer stays hidden until both people have committed.",
    visual: (
      <Phone
        src={M + "between-us-compare-options.jpg"}
        alt="Between Us split screen: the top half is upside down so it reads right-side-up for the person across the table"
        caption="The two halves face opposite directions."
      />
    ),
  },
  {
    id: "reveal",
    title: "Reveal the gap in plain language",
    text: "In the prototype example, I chose “Name the next update.” My partner chose “Respond after Qiyu asks.” Seeing both choices together gave us a specific thing to talk about. I wanted to know when I’d hear from him. He was prepared to respond when I reached out. The reveal ends with the two answers side by side. We take it from there.",
    visual: (
      <Phone
        src={M + "between-us-reveal-gap.jpg"}
        alt="Between Us reveal screen: both answers side by side, with no score"
        caption="The reveal: two answers side by side."
      />
    ),
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        title={ARTICLE_META["call-out-the-elephant-in-the-room"].title}
        meta="Between Us · Independent iOS prototype · 2026"
        heroContent={
          <img
            src={M + "between-us-reveal-gap.jpg"}
            alt="Between Us reveal screen: what one person would feel good receiving next to what the other could realistically do"
            draggable={false}
            className="max-h-[80%] w-auto rounded-2xl border border-border shadow-sm"
          />
        }
      />

      <ArticleContent>
        <ProblemQuestion>
          Could I build something that lets two people say what they want in the same situation
          before either person hears the other’s answer?
        </ProblemQuestion>

        <ContextBox
          summary={
            <>
              <p>
                I designed and built Between Us as a personal iOS experiment, then tried it with my
                partner. I wanted to understand what “feeling connected” meant in a specific moment,
                especially during a busy week. The prototype put a concrete situation in front of us
                and gave us each a turn to say what felt realistic from our side.
              </p>
              <p className="mb-0 text-sm italic text-muted-foreground">
                The version shown here starts with one person’s context and supports both people in
                the split-screen interaction. A separate starting flow for the second person is
                still open.
              </p>
            </>
          }
        />

        <ArticleHeading2 id={sectionId("What are we both quietly assuming?")}>
          What are we both quietly assuming?
        </ArticleHeading2>
        <p>
          One person has a week full of deadlines and doesn’t know when they’ll be free. The other
          would feel more connected if they knew when to expect an update. Both can go through the
          week thinking their expectations are obvious.
        </p>
        <p>I kept coming back to this question from my own relationship.</p>

        <StatRow
          stats={[
            { n: "2", label: "people, each answering from their own perspective" },
            { n: "1", label: "phone, with two halves facing opposite directions" },
            { n: "1", label: "shared scenario, with both answers shown together" },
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

        <ArticleHeading2 id={sectionId("Individual Outcomes")}>Individual Outcomes</ArticleHeading2>
        <Carousel
          label="Individual outcomes"
          slides={outcomes.map((o) => ({
            id: o.id,
            content: (
              <Panel kind="card" className="flex flex-col gap-6 text-base leading-7">
                <p className="m-0 text-lg font-semibold leading-7 text-foreground">{o.title}</p>
                <p className="m-0 text-muted-foreground">{o.text}</p>
                {o.visual}
              </Panel>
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
              stage: "Question design",
              title: "What does “connection” mean on a Tuesday?",
              children: (
                <>
                  <Body>
                    “Do you feel connected?” gives each person a lot to interpret. A situation with
                    a deadline, an uncertain schedule, and a choice about when to check in gives us
                    something we can picture.
                  </Body>
                  <Body>
                    It also makes the model’s framing visible. I can see which part of my concern
                    made it into the scenario and ask whether that’s the situation I actually wanted
                    us to talk about.
                  </Body>
                </>
              ),
            },
            {
              stage: "Interaction design",
              title: "Whose answer am I giving?",
              children: (
                <>
                  <Body>
                    An early version asked one person to guess what the other would choose. In the
                    version shown here, both people speak for themselves.
                  </Body>
                  <Body>
                    I wanted to hear what my partner could offer and give him room to say it before
                    he saw my preference. The hidden choices and shared reveal made that possible on
                    a single phone.
                  </Body>
                </>
              ),
            },
            {
              stage: "Facilitation",
              title: "What should happen after the reveal?",
              children: (
                <>
                  <Body>
                    I stopped the interaction at two plain-language answers. In our own use, that
                    was enough to start a conversation about expectations we’d been carrying
                    quietly.
                  </Body>
                  <Body>
                    I’d be interested in trying an optional next step where both people suggest one
                    small thing they could try that week.
                  </Body>
                </>
              ),
            },
          ]}
        />

        <ArticleHeading2 id={sectionId("Things I'm still thinking about")}>
          Things I'm still thinking about
        </ArticleHeading2>
        <ArticleHeading3>Whose version of the situation does AI start with?</ArticleHeading3>
        <p>
          The first person to describe a tension gets to frame it. The AI can make that description
          sound neutral while still carrying forward the first person’s assumptions. If both people
          could start with their own account, what would the model keep, and what would each person
          want to correct?
        </p>
        <ArticleHeading3>What happens when the phone goes away?</ArticleHeading3>
        <p>
          For me, the interesting question comes after the reveal. A week later, do we have a
          clearer sense of what the other person needs? Do we bring up a mismatch earlier next time?
          I’d want to learn whether this interaction changes how we talk when the prototype is out
          of the room.
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
