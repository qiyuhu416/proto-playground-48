import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import { ArticleContent, ArticleHeading2, ArticleHeading3, ContextBox } from "@/components/ArticleContent";
import { Accordion } from "@/components/Accordion";
import { Carousel, Panel } from "@/components/system";
import { Body, StatRow } from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/how-robots-join-the-conversation")({
  head: () => ({
    meta: [
      { title: "How Robots Join the Conversation" },
      {
        name: "description",
        content:
          "Two Cornell human–robot interaction projects on how artificial agents take part in human communication: urgency in a virtual agent's commands, and the timing of robot sounds in groups.",
      },
    ],
  }),
  component: ArticleComponent,
});

const outcomes = [
  {
    id: "urgency",
    title: "How can we study what makes an instruction sound urgent?",
    text: "I reviewed research on linguistic and affective speech cues, then iteratively revised a Unity escape room that provided an experimental setting for studying emotional responses to a virtual agent's commands. I independently manipulated speech stimuli in Praat and built a survey with embedded recordings to pretest how urgent different versions sounded.",
  },
  {
    id: "timing",
    title: "How can we see where a robot sound fits into a conversation?",
    text: "I independently analyzed video from Wizard-of-Oz human–robot interactions, annotating verbal and nonverbal behavior at 0.1-second resolution. I brought my observations to biweekly research sessions, led discussions about the analysis method, and worked with the team to interpret how expressive sounds fit into small-group interactions. I drafted the video analysis methods section of the team's manuscript.",
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      {/* TODO: hero visual. Use an original schematic or cleared project imagery:
          left, a virtual agent gives an instruction in an escape room; right, a robot makes a brief sound in a group. */}
      <ArticleHeader
        title={ARTICLE_META["how-robots-join-the-conversation"].title}
        meta="Cornell University · Human–Robot Interaction · February 2022–May 2023"
      />

      <ArticleContent>
        <ArticleHeading2 id={sectionId("What makes an agent's contribution make sense in the moment?")}>
          What makes an agent's contribution make sense in the moment?
        </ArticleHeading2>
        <p>
          I studied two ways artificial agents take part in human communication. In one study, I
          analyzed when a robot made a sound in a group. In the other, I prototyped and pretested
          how a virtual agent could communicate urgency.
        </p>
        <p>
          Imagine you're in an escape room and a virtual agent tells you to do something. How do
          you decide whether it needs your attention right now? Now imagine a group is talking and
          a robot makes a short sound. How do you know whether it's acknowledging someone, trying
          to take a turn, or doing something else?
        </p>
        <p>
          These were two separate projects at Cornell. One gave me a way to vary a message and ask
          how urgent it sounded. The other gave me a way to slow down a group interaction and look
          at what was happening when the robot made a sound.
        </p>

        <StatRow
          stats={[
            { n: "2", label: "Cornell research projects" },
            { n: "0.1s", label: "Resolution of video annotation" },
            { n: "1", label: "Unity escape-room environment" },
          ]}
        />

        <ContextBox
          summary={
            <p>
              I was an undergraduate research assistant in two Cornell labs. At the Communication
              and Collaboration Technologies Lab, I worked with Prof. Susan Fussell and Dr. Jieun
              Kim on linguistic and acoustic cues in agent communication. At the Robots in Groups
              Lab, I worked with Prof. Malte Jung and Dr. Hannah Pelikan on the sequential timing
              of expressive robot behavior.
            </p>
          }
        />

        <ArticleHeading2 id={sectionId("Individual Outcomes")}>Individual Outcomes</ArticleHeading2>
        {/* TODO: visuals. Slide 1: escape-room screenshot beside two versions of a cleared audio stimulus (a waveform or illustration).
            Slide 2: a short timeline with rows for human speech, visible behavior and robot sound (illustrative sequence or cleared excerpt). */}
        <Carousel
          label="Individual outcomes"
          slides={outcomes.map((o) => ({
            id: o.id,
            content: (
              <Panel kind="card" className="flex flex-col gap-6 text-base leading-7">
                <p className="m-0 text-lg font-semibold leading-7 text-foreground">{o.title}</p>
                <p className="m-0 text-muted-foreground">{o.text}</p>
              </Panel>
            ),
          }))}
        />

        <ArticleHeading2 id={sectionId("Challenges & Solutions")}>Challenges & Solutions</ArticleHeading2>
        <Accordion
          keepMounted
          items={[
            {
              stage: "Study design",
              title: "What exactly makes a command feel urgent?",
              children: (
                <>
                  <Body>
                    Wording and delivery can both change how a command feels. If I changed them at
                    once, how would I know which cue people were responding to?
                  </Body>
                  <Body>
                    The project gave me two places to work on that question. In Unity, I could
                    revise the environment where the command would be heard. In Praat and the
                    pretest survey, I could work directly with the recordings and ask how urgent
                    the variations sounded.
                  </Body>
                </>
              ),
            },
            {
              stage: "Video analysis",
              title: "How much happens in a second?",
              children: (
                <>
                  <Body>
                    A robot sound can be short enough to miss on a first watch. To interpret it, I
                    needed to see what people were saying and doing immediately around it.
                  </Body>
                  <Body>
                    Working at 0.1-second resolution let me line up speech, visible behavior, and
                    the robot's sound, then look at how the interaction continued. In our biweekly
                    sessions, I could bring in a specific moment and discuss what in the sequence
                    supported an interpretation.
                  </Body>
                </>
              ),
            },
          ]}
        />

        <ArticleHeading2 id={sectionId("Things I'm still thinking about")}>
          Things I'm still thinking about
        </ArticleHeading2>
        <ArticleHeading3>When is it worth interrupting?</ArticleHeading3>
        <p>
          An agent might have something timely to say while a person is already speaking or doing
          something else. I'm interested in how people make those decisions with one another. How
          do we signal that something can wait? When does a small sound give someone enough
          information to keep going? And when is the most helpful thing to do simply to wait?
        </p>
        <p>
          I think about this now when I prototype conversational AI. Sometimes I start with the
          wording of a response. These projects give me another place to start. What is the person
          already doing, and what would a response do to that moment?
        </p>

        <p className="mt-section text-sm italic text-muted-foreground">
          Related manuscript: Pelikan, H., Fu, J., Hou, T. Y., Hu, Q., &amp; Jung, M. Minimal Sound
          for Maximum Interaction: Sequential Timing of Expressive Robot Behavior. Manuscript under
          revision for ACM Transactions on Human-Robot Interaction.
        </p>

        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
