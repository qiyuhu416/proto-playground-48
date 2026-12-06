import { ArticleLayout } from "@/components/ArticleLayout";
import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import { ArticleContent, ArticleHeading2, HighlightedText, ProcessSection, OutcomeSection, ContextBox, Bold } from "@/components/ArticleContent";

import { Carousel, CarouselCard, Eyebrow, Media, Panel, ZoomableImg } from "@/components/system";
export const Route = createFileRoute("/design-as-a-research-tool")({
  head: () => ({
    meta: [
      { title: "Qiyu x AI interaction" },
      {
        name: "description",
        content: "How design prototyping and physical systems revealed hidden user behaviors that surveys couldn't—and changed parking policy in Pittsburgh.",
      },
    ],
  }),
  component: CaseStudyComponent,
});

function CaseStudyComponent() {
  return (
    <ArticleLayout cover>
        <ArticleHeader
          question={{ text: "What do drivers notice, understand, and trust when deciding whether to use a smart loading zone?" }}
          title={ARTICLE_META["design-as-a-research-tool"].title}
          meta="Case Study"
          heroImage="/articles/design-research-hero.jpg"
          heroAlt="Smart Loading Zone interface research"
        />

        <ArticleContent>


          <ArticleHeading2 id={sectionId("Problem")}>Problem</ArticleHeading2>
          <ContextBox
            summary={
              <>
                <p>Pittsburgh's Smart Loading Zones (SLZ) were designed to improve parking efficiency and reduce delivery times. But adoption was stuck. Most drivers either didn't know about them or actively avoided them.</p>
              </>
            }
            team="Research team + stakeholders"
          />
          <Media
            className="my-block"
            src="/articles/design-research-2.png"
            alt="Map of Smart Loading Zone locations across Pittsburgh"
            caption={
              <>
                Smart Loading Zones across Pittsburgh. See{" "}
                <a href="https://www.automotus.ai/smart-loading-zones-pittsburgh" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
                  how the zones work
                </a>{" "}
                on the Automotus site.
              </>
            }
          />

          <p>
            The Parking Authority had questions that surveys couldn't answer:
          </p>
          <ul>
            <li>Why were drivers ignoring this service despite its benefits?</li>
            <li>What were the actual barriers to adoption?</li>
            <li>What would actually change driver behavior?</li>
          </ul>
          <div className="bg-muted/50 border-l-4 border-border-strong p-6 my-8 rounded">
            <p className="m-0">Traditional research would ask drivers: "Would you use SLZ?" They'd say yes. But observed behavior told a different story entirely.</p>
          </div>


          <OutcomeSection
            id={sectionId("Outcome")}
            title="Outcome: From Research to Policy"
            tabs={[
              {
                id: "service-model",
                title: "Service Model Changes",
                shortLabel: "Service Model",
                children: (
                  <>
                    <p>
                      The design research led to concrete changes in how Pittsburgh's SLZ operates:
                    </p>
                    <ul>
                      <li><Bold>Shifted from upfront payment to pay-after-exit</Bold> — Removing the barrier to trial</li>
                      <li><Bold>Text-based messaging system</Bold> — The fastest way to reach drivers already on the go</li>
                      <li><Bold>Redesigned signage</Bold> — Clearer, color-coded, immediately understandable</li>
                    </ul>
                    <Media
                      className="my-block"
                      src="/articles/slz-service-model.png"
                      alt="The existing SLZ flow compared with our design: text to the system, a reminder, a notice when free time ends, and a link to pay"
                      caption="The existing flow asks drivers to create an account and deposit money up front. Our design starts with a text, reminds them before free time ends, and sends a link to pay after they leave."
                    />
                  </>
                )
              },
              {
                id: "results",
                title: "Measurable Results",
                shortLabel: "Results",
                children: (
                  <>
                    <ul>
                      <li><Bold>SUS score of 90.3%</Bold> on the final service prototype (excellent usability threshold)</li>
                    </ul>

                    <Media
                      className="my-block"
                      src="/articles/slz-service-design.png"
                      alt="The final service: an informative sign, automated text messages during parking, and low-commitment payment through the browser"
                      caption="The final service: an informative sign, automated texts during parking, and low-commitment payment in the browser."
                    />
                  </>
                )
              }
            ]}
          />

          <ProcessSection
            id={sectionId("My Role & Process")}
            items={[
              {
                title: "Understand the Context",
                shortLabel: "Understand",
                children: (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                      <div>
                        <ZoomableImg
                          src="/articles/slz-survey-poster.png"
                          alt="Survey poster recruiting Pittsburgh SLZ study participants"
                          className="w-full rounded-xl border border-border object-cover"
                          style={{ height: "260px" }}
                        />
                        <p className="text-xs text-subtle-foreground mt-2 text-center">Survey Posters</p>
                      </div>
                      <div>
                        <ZoomableImg
                          src="/articles/slz-onsite-observation.png"
                          alt="Researchers conducting on-site observation at a Pittsburgh loading zone"
                          className="w-full rounded-xl border border-border object-cover"
                          style={{ height: "260px" }}
                        />
                        <p className="text-xs text-subtle-foreground mt-2 text-center">On-site Observation</p>
                      </div>
                      <div className="md:col-span-2">
                        <ZoomableImg
                          src="/articles/slz-intercept-interviews.png"
                          alt="Researchers conducting intercept interviews with drivers"
                          className="w-full rounded-xl border border-border object-cover"
                          style={{ height: "260px" }}
                        />
                        <p className="text-xs text-subtle-foreground mt-2 text-center">Intercept Interviews</p>
                      </div>
                    </div>

                    <ul>
                      <li><Bold>Desktop research</Bold> — Analyzing existing SLZ systems and competitive services</li>
                      <li><Bold>On-site observation</Bold> — 10+ hours watching how drivers actually use loading zones (not how we think they should)</li>
                      <li><Bold>Intercept interviews</Bold> — 15+ unscripted conversations with delivery drivers, service workers, and regular drivers at actual loading zones</li>
                    </ul>

                    <p>
                      The intercept interviews were critical. We caught people in the moment, doing the actual task. They'd show us their phone (how they found spaces), their clipboard (how they tracked time), their frustrations with current apps—things they'd never mention in a formal survey.
                    </p>
                  </>
                )
              },
              {
                title: "Test Assumptions with Prototypes",
                shortLabel: "Test",
                children: (
                  <>
                    <p>
                      We built low-fidelity and high-fidelity prototypes of different service models:
                    </p>
                    <ul>
                      <li><Bold>Payment timing:</Bold> Upfront registration vs. pay-after-exit</li>
                      <li><Bold>Communication:</Bold> Web app vs. text-only vs. phone call</li>
                      <li><Bold>Eligibility signage:</Bold> Different visual designs for zone markers</li>
                    </ul>

                    <p>
                      Then we ran <Bold>speed dating sessions</Bold>—a rapid UX research method where drivers tested multiple concepts in quick succession. The approach tested intentionally unconventional, multimodal concepts without considering business constraints first. This technique enabled quick feedback gathering on multiple prototypes, revealing genuine reactions rather than hypothetical preferences.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                      <ZoomableImg src="/articles/slz-speeddating-1.png" alt="Speed dating concept storyboard 1" className="w-full rounded-xl border border-border" />
                      <ZoomableImg src="/articles/slz-speeddating-2.png" alt="Speed dating concept storyboard 2" className="w-full rounded-xl border border-border" />
                    </div>

                    <p className="text-sm font-semibold text-foreground mt-10 mb-4">Physical artifacts from speed dating</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
                      <div>
                        <ZoomableImg src="/articles/slz-kiosk-artifact.png" alt="Physical Kiosk prototype — get ticket, go on errands, scan upon return" className="w-full rounded-xl border border-border" />
                        <p className="text-xs text-subtle-foreground mt-2"><Bold>Physical Kiosk</Bold> — get ticket → go on their errands → scan ticket upon return</p>
                      </div>
                      <div>
                        <ZoomableImg src="/articles/slz-digital-artifact.png" alt="Digital Automated System — SMS onboarding and reminders during parking" className="w-full rounded-xl border border-border" />
                        <p className="text-xs text-subtle-foreground mt-2"><Bold>Digital Automated System</Bold> — receive onboarding instructions and reminders during parking</p>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-foreground mt-10 mb-4">Testing with physical artifacts</p>

                    <ZoomableImg src="/articles/slz-testing.png" alt="Testing physical kiosk prototype with drivers on the street" className="w-full rounded-xl border border-border my-4" />
                  </>
                )
              },
              {
                title: "Validate Findings",
                shortLabel: "Validate",
                children: (
                  <>
                    <ul>
                      <li><Bold>Think-aloud protocol</Bold> — Watching drivers interact with prototypes while verbalizing their thoughts</li>
                      <li><Bold>SUS (System Usability Scale) surveys</Bold> — Quantifying usability on a standard 0-100 scale</li>
                      <li><Bold>Behavioral metrics</Bold> — Tracking what drivers actually did, not just what they said they'd do</li>
                    </ul>

                    <ZoomableImg
                      src="https://cdn.prod.website-files.com/67c5d8790deeb0d30e1c5bad/67d9caafd2d752ef4ae57451_Frame%2093%20(1).png"
                      alt="Research methodology diagram"
                      className="w-full rounded-2xl my-8 border border-border"
                    />
                  </>
                )
              }
            ]}
          />

          <ArticleHeading2 id={sectionId("What Design Revealed")}>What Design Revealed</ArticleHeading2>

          <p>
            <Bold>Survey answer:</Bold> "Would you use Smart Loading Zones?" 78% said yes.
          </p>

          <p>
            <Bold>Design revealed:</Bold> The actual barriers to adoption that surveys miss.
          </p>

          <div className="space-y-6 my-8">
            <Panel kind="callout">
              <h4 className="font-semibold text-foreground mb-2">1. Awareness gap: 60%+ unaware</h4>
              <p className="text-sm text-muted-foreground mb-2">Drivers saw the purple curbs but didn't know what they meant. Signage clarity was the #1 issue.</p>
              <p className="text-xs text-subtle-foreground"><Bold>Design implication:</Bold> Information hierarchy and visibility became critical design requirements.</p>
            </Panel>

            <Panel kind="callout">
              <h4 className="font-semibold text-foreground mb-2">2. Confusion created workarounds: 95% used hazard lights</h4>
              <p className="text-sm text-muted-foreground mb-2">Drivers didn't understand the rules, so they defaulted to the universal signal: hazard lights. This meant they were avoiding the system, not using it.</p>
              <p className="text-xs text-subtle-foreground"><Bold>Design implication:</Bold> Rules must be immediately clear from the visual design alone.</p>
            </Panel>

            <Panel kind="callout">
              <h4 className="font-semibold text-foreground mb-2">3. Friction killed adoption: upfront commitment required</h4>
              <p className="text-sm text-muted-foreground mb-2">Drivers avoided unfamiliar services that required upfront registration or payment before they could test them.</p>
              <p className="text-xs text-subtle-foreground"><Bold>Design implication:</Bold> Service model must reduce activation friction—pay after, not before.</p>
            </Panel>
          </div>

          <blockquote>
            What surveys said drivers wanted ≠ what driver behavior actually required. Design prototypes bridged that gap.
          </blockquote>

          <ArticleHeading2 id={sectionId("Research Frameworks Used")}>Research Frameworks Used</ArticleHeading2>

          <p>Throughout the project, we built:</p>

          <ul>
            <li><Bold>Empathy maps</Bold> — For each driver type (delivery, service, commuter)</li>
            <li><Bold>Journey models</Bold> — Mapping the moment-by-moment decision making when approaching a loading zone</li>
            <li><Bold>Connection charts</Bold> — Showing how pain points linked to actual adoption barriers</li>
            <li><Bold>Success metrics framework</Bold> — Defining what "adoption" actually means behaviorally</li>
          </ul>

          <Carousel
            label="Research frameworks"
            slides={[
              {
                src: "https://cdn.prod.website-files.com/67c5d8790deeb0d30e1c5bad/67d9caafd2d752ef4ae5741f_empathy%20map.png",
                alt: "Empathy map visualization for driver types",
                caption: "Empathy maps for each driver type",
              },
              {
                src: "https://cdn.prod.website-files.com/67c5d8790deeb0d30e1c5bad/67d9caafd2d752ef4ae574b8_Frame%20194.png",
                alt: "Synthesis wall - organizing research insights",
                caption: "Synthesis wall: organizing research insights",
              },
              {
                src: "https://cdn.prod.website-files.com/67c5d8790deeb0d30e1c5bad/67d9caafd2d752ef4ae574cc_Frame%20195.png",
                alt: "Logical insight connections - linking findings to adoption barriers",
                caption: "Connection chart: linking findings to adoption barriers",
              },
              {
                src: "/articles/design-research-3.png",
                alt: "Policy impact and implementation roadmap",
                caption: "Policy impact and implementation roadmap",
              },
            ].map((item, i) => ({
              id: String(i),
              content: (
                <CarouselCard text={item.caption}>
                  <Media src={item.src} alt={item.alt} className="my-0" />
                </CarouselCard>
              ),
            }))}
          />

          <ArticleHeading2 id={sectionId("Why Design Was Essential")}>The Role of Paper Prototypes</ArticleHeading2>

          <p>
            Traditional research methods would have confirmed the obvious: drivers want efficient parking. But design as research revealed the non-obvious: <Bold>drivers will default to hazard lights rather than learn a new system if the system seems confusing.</Bold>
          </p>

          <p>
            This insight only emerged by watching people interact with prototypes in real time. A survey could never uncover that. An analytics dashboard wouldn't show the frustration and hesitation in a driver's face. Only design—the act of making something tangible and testable—revealed what actually mattered.
          </p>

          <div className="bg-muted/50 border-l-4 border-border-strong p-6 my-8 rounded">
            <Eyebrow as="div" className="mb-3">Design principle</Eyebrow>
            <p className="m-0"><Bold>Design is a research method because it forces clarity.</Bold> When you prototype something, you can't hide behind vague language. "Users want ease of use" is meaningless. But a prototype forces you to specify: Which button? What color? How much text on the sign? That specificity is where insights emerge.</p>
          </div>

          <p className="mt-12 text-sm text-muted-foreground">
            For the full project documentation, prototypes, and detailed research findings, visit the{" "}
            <a href="https://www.key-you-who.com/projects/design-as-a-research-tool" target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
              complete case study →
            </a>
          </p>

          {/* floating table-of-contents pill, same as the other case studies */}
        <DynamicIslandTOC visible />
      </ArticleContent>
      </ArticleLayout>
  );
}
