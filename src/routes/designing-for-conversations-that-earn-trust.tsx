import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import {
  ArticleContent,
  ArticleHeading2,
  ArticleHeading3,
  HighlightedText,
  ContextBox,
  Bold,
  ArticleLead,
  ExternalLink,
} from "@/components/ArticleContent";
import { Accordion } from "@/components/Accordion";
import { Carousel, Eyebrow, Panel } from "@/components/system";
import {
  ZoomImage,
  FigureRow,
  Insight,
  Body,
  StakeholderMap,
  StatRow,
  QuestionEvolution,
  RelationshipFlow,
  AffiliationGoals,
  TrustKinds,
  ParticipantsTable,
  DecisionTable,
  SayVsDo,
  RecallVsContext,
  StudyStructure,
  InterviewProtocol,
  AffinityFlow,
  TreeVsContext,
  ClusterComparison,
  Conversation,
  StoryboardComparison,
  Highlights,
} from "@/components/AiCaringVisuals";

export const Route = createFileRoute("/designing-for-conversations-that-earn-trust")({
  head: () => ({
    meta: [
      { title: "Qiyu x AI interaction" },
      {
        name: "description",
        content:
          "Research on designing AI for eldercare: building trust through conversational design across multiple stakeholders.",
      },
    ],
  }),
  component: ArticleComponent,
});

const A = "/articles/ai-caring/";

const outcomes = [
  {
    id: "framework",
    title: "How should AI communicate affiliation?",
    text: "A literature-informed conversational framework exploring how AI might act in someone's best interest while navigating conflicting human interests.",
    src: A + "fall-p09-literature-informed-framework.png",
    alt: "Literature-informed conversational framework",
    caption: "Team framework. My literature work fed into it; Mai built the final decision-tree spreadsheet.",
    flow: ["Acknowledge instruction", "Evaluate outcome", "Show affiliation", "Ask to reconfirm"],
  },
  {
    id: "authority",
    title: "When should AI change its affiliation?",
    text: "I mapped how decision-making authority may shift from older adults to caregivers as health conditions and care needs change.",
    src: A + "spring-p05-authority-shift-map.png",
    alt: "Authority shift map",
    caption: "Individual work: literature synthesis and conceptual mapping.",
  },
  {
    id: "study",
    title: "How might we measure the impact of affiliation change?",
    text: "I proposed a study design to explore how changes in AI affiliation might impact human-AI trust.",
    src: A + "spring-p09-proposed-trust-study.png",
    alt: "Proposed trust study design",
    caption: "Proposal, individual work. Not the implemented field study.",
  },
];

function ArticleComponent() {
  return (
    <ArticleLayout cover>
      <ArticleHeader
        title={ARTICLE_META["designing-for-conversations-that-earn-trust"].title}
        meta="Bot for Multi-Stakeholder Eldercare"
        heroContent={<StakeholderMap bare />}
      />

      <ArticleContent>
        {/* 01 · Research problem — title, content and image as one block */}
        <ArticleHeading2 id={sectionId("Human-human-human-AI interaction")}>
          Human-human-human-AI interaction
        </ArticleHeading2>
        <p>
          An older adult might not want to tell their caregiver everything, while that same
          information could be important to their care.
        </p>
        <p>
          If a bot enters this dynamic—and potentially knows information from all sides—
          <HighlightedText>who should it be affiliated with?</HighlightedText> And should that
          affiliation change as the older adult's health condition changes?
        </p>
        <p>
          If the bot is a messenger, we might expect it to follow instructions. But if the bot is a
          consultant, we might expect it to exercise more judgment. Before designing how AI should
          talk, maybe we need to figure out what relationship we want it to have with humans.
        </p>
        <ZoomImage
          src={A + "fall-p04-bot-roles.png"}
          alt="Bot roles: different affiliation goals and levels of autonomy"
          caption="Different affiliation goals and levels of autonomy."
          imageClassName="max-w-[60%]"
        />
        <div className="mb-block">
          <Eyebrow as="p" className="mb-tight">
            Research question
          </Eyebrow>
          <ArticleLead>
            How do affiliation behaviors impact users' trust, satisfaction, and willingness to use
            the bot?
          </ArticleLead>
        </div>

        {/* TODO: verify the interview count before featuring it. This page said 15+ here but "10+" in the field-research accordion.
        <StatRow
          stats={[
            { n: "8", label: "Month" },
            { n: "10+", label: "Storyboards" },
            { n: "15+", label: "Older adults interviewed" },
          ]}
        />
        */}

        {/* 02 · Context */}
        <ContextBox
          summary={
            <>
              <p>
                This was a research project at the{" "}
                <ExternalLink href="https://ai-caring.org/">AI-CARING Institute</ExternalLink>,
                where I worked under the guidance of{" "}
                <ExternalLink href="https://hcii.cmu.edu/people/john-zimmerman">
                  Prof. John Zimmerman
                </ExternalLink>{" "}
                and{" "}
                <ExternalLink href="https://www.maileechang.com/">Dr. Mai Lee Chang</ExternalLink>.
              </p>
              <p>
                As an independent researcher, I worked with Dr. Chang and the team from research question formation
                and theoretical exploration to study design, field research, and qualitative
                analysis.
              </p>
              <p className="mb-0 text-sm italic text-muted-foreground">
                The research remains unpublished. The examples below come from my desktop research,
                conceptual explorations, and personal reflections rather than confidential
                participant data.
              </p>
            </>
          }
        />
        {/* 03 · Research outcomes */}
        <ArticleHeading2 id={sectionId("Research Outcomes")}>Individual Outcomes</ArticleHeading2>
        <Carousel
          label="Research outcomes"
          slides={outcomes.map((o) => ({
            id: o.id,
            content: (
              <Panel kind="card" className="flex flex-col gap-6 text-base leading-7">
                <p className="m-0 text-lg font-semibold leading-7 text-foreground">{o.title}</p>
                <p className="m-0 text-muted-foreground">{o.text}</p>
                <ZoomImage src={o.src} alt={o.alt} caption={o.caption} className="my-0" />
                {o.flow && (
                  <p className="m-0 text-sm text-muted-foreground">{o.flow.join(" → ")}</p>
                )}
              </Panel>
            ),
          }))}
        />

        <Eyebrow as="p" className="mb-tight mt-block">
          At a glance
        </Eyebrow>
        <Highlights
          rows={[
            { highlight: "Research question formation", evidence: "Evolution from defining affiliation to investigating its impact" },
            { highlight: "Literature synthesis", evidence: "Six affiliation goals and the authority shift map" },
            { highlight: "Operationalization", evidence: "Literature-informed conversational framework" },
            { highlight: "Experimental reasoning", evidence: "Problems when flipping the independent variable" },
            { highlight: "Field research", evidence: "Storyboard speed dating and interviews" },
            { highlight: "Research philosophy", evidence: "Humans don't really work like decision trees" },
          ]}
        />

        {/* 04 · How "being on someone's side" became studyable */}
        <ArticleHeading2 id={sectionId("How being on someone's side became studyable")}>
          How “being on someone's side” became studyable
        </ArticleHeading2>
        <ArticleLead>
          The idea was too broad to study. We needed specific bot behaviors we could vary.
        </ArticleLead>
        <p>Through literature review, I explored six possible goals of affiliation.</p>
        <AffiliationGoals />
        <p>
          Defining affiliation as “doing what is moral” opened up even more questions. It was
          difficult to translate into concrete conversational behaviors. So we built a
          literature-informed conversational framework (above): acknowledge the instruction,
          evaluate the outcome, show affiliation, ask to reconfirm.
        </p>
        <p>
          Along the way, the research question moved from understanding what affiliation is to
          understanding what it does:
        </p>
        <QuestionEvolution />

        {/* 05 · What we did in the field */}
        <ArticleHeading2 id={sectionId("What we did in the field")}>What we did in the field</ArticleHeading2>
        <p>
          Each scenario became a storyboard at two levels of bot involvement, so people could react
          to what the bot does, not to the idea of a bot.
        </p>
        <StoryboardComparison
          scenario={
            <>
              <span className="font-semibold">Scenario:</span> an older adult had a fall.{" "}
              <span className="font-semibold">Question:</span> should the bot tell their kids?
            </>
          }
          levels={[
            { label: "Lower involvement", text: "The bot checks with the older adult first, then lets them decide who to tell." },
            { label: "Higher involvement", text: "The bot tells the kids on the older adult's behalf and explains why." },
          ]}
        />
        <p>
          I took turns with Mai interviewing older adults at a senior center. Each session combined
          personal stories, storyboard speed dating and a short survey. The proposed trust study
          above is a proposal, not part of this fieldwork.
        </p>
        <InterviewProtocol />

        {/* 06 · What changed in my thinking — the payoff */}
        <ArticleHeading2 id={sectionId("What changed in my thinking")}>What changed in my thinking</ArticleHeading2>
        <ArticleLead>Humans don't really work like decision trees.</ArticleLead>
        <TreeVsContext />
        <p>
          As a researcher, I thought my job was to find common themes and turn them into a decision
          tree. But every human story had nuance.
        </p>
        <p>
          Maybe the more interesting research question is not how to find more comprehensive rules,
          but how AI might understand what makes an interaction appropriate for{" "}
          <HighlightedText>this particular human, in this particular moment.</HighlightedText>
        </p>
        <p>And some human factors should stay human.</p>

        {/* 04 · From question to knowledge */}
        <ArticleHeading2 id={sectionId("From question to knowledge")}>
          Challenges & Solutions
        </ArticleHeading2>
        <Accordion
          keepMounted
          items={[
            {
              stage: "Question Formation",
              title: "Literature Review & Stakeholder Mapping",
              children: (
                <>
                  <Insight>Care coordination breaks down because of the system.</Insight>
                  <Body>
                    Before this project, what I knew about eldercare mostly came from personal
                    experience. Through literature review, I realized that breakdowns in care
                    coordination don't necessarily come from individual human errors. Sometimes they
                    come from the system itself.
                  </Body>
                  <FigureRow>
                    <ZoomImage
                      src={A + "spring-p05-caregiver-pain-points.png"}
                      alt="Caregiver needs and pain points"
                      caption="My literature-based mapping of caregiver needs and pain points."
                    />
                    <ZoomImage
                      src={A + "spring-p06-care-coordination-blueprint.png"}
                      alt="Care coordination service blueprint"
                      caption="Care coordination service blueprint — relationships between stakeholders, information and activities."
                    />
                  </FigureRow>

                  <Insight>A framework helps us diverge. But when should we converge?</Insight>
                  <Body>
                    I found that having a framework helped us brainstorm more comprehensively—for
                    example, by exploring scenarios first and then possible interactions within each
                    scenario. But being comprehensive and making progress are not always the same
                    thing. Brainstorming also needs convergence in time.
                  </Body>
                  <ZoomImage
                    src={A + "spring-p03-brainstorming-affinity-map.png"}
                    alt="Collaborative brainstorming map"
                    caption="Collaborative brainstorming, not participant-data analysis."
                  />
                </>
              ),
            },
            {
              stage: "Theoretical Grounding",
              title: "Conceptual Modeling",
              children: (
                <>
                  <Insight>Understanding one human relationship helps us design HCI better.</Insight>
                  <Body>
                    When exploring when AI should shift its affiliation from older adults to
                    caregivers, I looked into literature about how relationships between older
                    adults and their children change across ages and marital statuses. Sometimes
                    understanding one type of human relationship helps us design another.
                  </Body>
                  <RelationshipFlow />
                  <p className="m-0 text-xs text-muted-foreground">
                    See the authority shift map in Research Outcomes above.
                  </p>

                  <Insight>Do we necessarily want AI to behave like humans?</Insight>
                  <Body>
                    When humans experience tension with someone they are affiliated with, they may
                    laugh it off or avoid conflict because they are afraid of losing that
                    affiliation. But do we necessarily want AI to behave the same way?
                  </Body>
                  <ZoomImage
                    src={A + "fall-p03-affiliation-behavior-synthesis.png"}
                    alt="Scenario-dependent affiliation behaviors"
                    caption="My visual synthesis of scenario-dependent affiliation behaviors from psychology and social interaction literature."
                    className="my-6"
                  />
                  <ZoomImage
                    src={A + "fall-p03-literature-review.png"}
                    alt="Literature review notes"
                    caption="Supporting artifact: literature review."
                    className="my-6"
                  />

                  <Insight>Exclusive v.s. non-exclusive affiliation goals.</Insight>
                  <Body>
                    Through literature review, I explored six possible goals of affiliation.
                    Initially, I thought these six aspects were mutually exclusive. Then I started
                    wondering whether some of them actually encompassed others.
                  </Body>
                  <AffiliationGoals />
                  <ZoomImage
                    src={A + "fall-p07-affiliation-goals-model.png"}
                    alt="Relationships between goals of affiliation"
                    caption="My attempt to understand relationships between different goals of affiliation."
                    className="my-6"
                  />

                  <Insight>
                    A concept can be theoretically interesting but too broad to operationalize.
                  </Insight>
                  <Body>
                    Defining affiliation as “doing what is moral” opened up even more questions. It
                    was difficult to translate into concrete conversational behaviors.
                  </Body>
                  <Body>
                    We eventually narrowed our working definition to{" "}
                    <HighlightedText>
                      affiliation = acting in the best interest of the individual the bot is
                      affiliated with.
                    </HighlightedText>{" "}
                    This gave us a more concrete starting point for developing conversational
                    behaviors, like the framework in Research Outcomes.
                  </Body>

                  <Insight>Does changing affiliation mean we have to explicitly tell the human?</Insight>
                  <Body>
                    As an older adult's memory worsens, AI might need to change its affiliation. But
                    changing how AI acts and communicating that change are two different design
                    questions. Eugina and I explored implicit and explicit ways of communicating
                    affiliation changes.
                  </Body>
                  <FigureRow>
                    <ZoomImage
                      src={A + "spring-p07-explicit-implicit-affiliation.png"}
                      alt="Implicit and explicit affiliation change"
                    />
                    <ZoomImage
                      src={A + "spring-p08-memory-impairment-scenarios.png"}
                      alt="Memory impairment scenarios"
                    />
                  </FigureRow>
                  <p className="m-0 text-sm text-muted-foreground">
                    Collaborative exploration with Eugina across different memory conditions — note
                    the contrast between them.
                  </p>
                </>
              ),
            },
            {
              stage: "Research Design",
              title: "Narrowing the scope & storyboarding as the medium",
              children: (
                <>
                  <Insight>Whose definition of “appropriate behavior” am I using?</Insight>
                  <Body>
                    I initially created five scenarios and drafted decision trees based on my
                    understanding of affiliation behaviors. They helped with group brainstorming,
                    but I realized that many of my decisions were still based on my own assumptions.
                    That was why we needed to go back to the literature.
                  </Body>
                  <FigureRow>
                    <ZoomImage
                      src={A + "fall-p05-scenario-variables.png"}
                      alt="Scenario variables"
                    />
                    <ZoomImage
                      src={A + "fall-p06-scenarios-by-urgency.png"}
                      alt="Scenarios organized by urgency"
                    />
                  </FigureRow>
                  <Body>
                    We needed scenarios that were realistic enough for humans to relate to, but
                    controlled enough for us to understand what was influencing their responses.
                    Adding more contextual variables doesn't necessarily make a study better.
                  </Body>
                  <ZoomImage
                    src={A + "fall-p08-comparison-variables.png"}
                    alt="Comparison variables across conditions"
                    caption="Variable selection and consistent procedures across conditions."
                  />

                  <Insight>Are we measuring what we think we are measuring?</Insight>
                  <Body>
                    When we changed who the bot was affiliated with, the decision tree we had
                    drafted no longer applied. This made me question whether we had defined “trust”
                    precisely enough.
                  </Body>
                  <ZoomImage
                    src={A + "fall-p09-impact-tree.png"}
                    alt="Impact tree of bot behaviors"
                    caption="Exploration of short- and long-term consequences of different bot behaviors."
                  />
                  <TrustKinds />
                  <Body>
                    If the bot's response doesn't feel genuine, would participants trust it less
                    because of its affiliation behavior, or simply because it sounds like a machine?
                    I started thinking about what else might influence the variable we were trying
                    to measure.
                  </Body>
                  <Panel kind="callout" className="mb-block">
                    <p className="m-0 text-base leading-7">
                      <span className="font-semibold">Potential confounding factor:</span> perceived
                      genuineness of the bot's response.{" "}
                      <span className="text-muted-foreground">
                        A proposed consideration for the study design in Research Outcomes, not an
                        observed result.
                      </span>
                    </p>
                  </Panel>

                  <Insight>Why storyboards as the medium?</Insight>
                  <Body>
                    Inspired by Prof. John Zimmerman's work on{" "}
                    <ExternalLink href="https://dl.acm.org/doi/10.1145/1240624.1240704">
                      Research through Design
                    </ExternalLink>
                    , we used
                    storyboards to move the conversation away from “What should the chatbot screen
                    look like?” toward “What role should the bot play here?”
                  </Body>
                  <StudyStructure />
                </>
              ),
            },
            {
              stage: "Research Conduct",
              title: "Mixed-Method Field Research",
              children: (
                <>
                  <Insight>Talking to real humans @ Vintage Center was my favorite part.</Insight>
                  <Body>
                    I got a badge that said “special visitor,” an assigned room at the senior
                    center, and took turns with Mai interviewing 10+ older adults.
                  </Body>
                  <InterviewProtocol />

                  <Insight>Humans just... don't follow the research protocol.</Insight>
                  <Body>
                    You can design the research method perfectly, and then humans just... don't
                    follow it. But those “side topics” were also why I loved HCI research. I felt a
                    little like a journalist trying to enter another person's world.
                  </Body>
                  <Body>
                    Sometimes what I hadn't thought to ask about was just as interesting as the
                    question I came in with.
                  </Body>
                </>
              ),
            },
            {
              stage: "Analysis",
              title: "Affinity Clustering & Qualitative Synthesis",
              children: (
                <>
                  <Insight>Finding common themes v.s. understanding individual humans.</Insight>
                  <Body>
                    After the interviews, Mai, another co-author, and I affinity-clustered
                    participant responses to look for patterns across scenarios.
                  </Body>
                  <AffinityFlow />
                  <Body>
                    Finding common themes was one thing. Understanding what those themes meant in
                    the context of someone's life was another. This is something I still think
                    about.
                  </Body>
                </>
              ),
            },
          ]}
        />

        {/* 05 · Things I'm still thinking about */}
        <ArticleHeading2 id={sectionId("Things I'm still thinking about")}>
          Things I'm still thinking about
        </ArticleHeading2>

        {/* TODO: rework later — two open-question blocks ("Who should we actually study?" and "What people say they would do v.s. what they actually do.")
        <ArticleHeading3>Who should we actually study?</ArticleHeading3>
        <p>
          We considered participant groups based on their closeness to the research problem,
          availability, and what we could learn from them. Depending on who we talked to, the
          interview format and questions would also need to change.
        </p>
        <ParticipantsTable />

        <ArticleHeading3>What people say they would do v.s. what they actually do.</ArticleHeading3>
        <p>
          When studying older adults with memory loss, even the way we collect qualitative data
          needs to be reconsidered. Inspired by Prof. <ExternalLink href="https://nikmartelaro.com/">Nik Martelaro</ExternalLink>'s work, I explored how
          technologies already embedded in people's daily lives, such as messaging apps, might
          support data collection.
        </p>
        */}

        <ArticleHeading3>Limitations in HCI research by human researchers</ArticleHeading3>
        <p>
          After the interviews, we (<ExternalLink href="https://www.maileechang.com/">Mai Lee</ExternalLink>, another co-author, and I) affinity-clustered
          participants' responses to look for patterns across scenarios.
        </p>
        <p>
          About a year later, I was reflecting on this analysis with Mai Lee @Apple Park, Cupertino:
        </p>
        <Conversation
          turns={[
            {
              who: "Me",
              side: "left",
              text: "Affinity clustering was such a common method I was taught in school for qualitative research. But could it be biased? It's so manual, there is so much data—what if there were some really good insights we all overlooked?",
            },
            {
              who: "Mai Lee",
              side: "right",
              text: "Yes that every research method has limitations, so understanding those constraints is important.",
            },
          ]}
        />
        <p>
          Mai Lee also reminded me that affinity clustering was just a tool to help us humans
          debrief, notice patterns, and point toward new directions.
        </p>
        <p>
          Now in year of 2026, I see AI as a research tool. I even saw that FigJam has an AI
          clustering feature.
        </p>
        <p>
          But that conversation with Mai Lee made me think{" "}
          <HighlightedText>
            maybe the point of affinity clustering isn't the cluster itself. Maybe the point is the
            conversation humans have while clustering.
          </HighlightedText>
        </p>
        <p>
          If AI can cluster 500 sticky notes in seconds, that was great but I don't necessarily want
          it to skip the part where researchers argue, remember something a participant said,
          question a theme, and realize, "wait, maybe this means something else."
        </p>

        <p>
          <Bold>Research about humans:</Bold> Designing human-AI interaction still starts with
          understanding human-human interaction.
        </p>
        <p>
          <Bold>Research by humans:</Bold> Maybe AI can help us see what we overlooked, but humans
          do the meaning-making.
        </p>
        <p>Humans are interesting.</p>

        {/* floating table-of-contents pill; only H2/H3 of this article (accordion sub-titles are h4, skipped) */}
        <DynamicIslandTOC visible selector=".type-v2 h2, .type-v2 h3, .type-v2 h4" />
      </ArticleContent>
    </ArticleLayout>
  );
}
