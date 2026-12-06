import { createFileRoute } from "@tanstack/react-router";
import { DynamicIslandTOC } from "@/components/DynamicIslandTOC";
import { ArticleHeader } from "./-ArticleHeader";
import { ARTICLE_META, sectionId } from "./-articleMeta";
import { ArticleRefCard } from "./-ArticleRefCard";
import { HELLO_HUMANS } from "./-helloHumansData";
import { ArticleContent, ArticleHeading2, HighlightedText } from "@/components/ArticleContent";

import { Eyebrow, Panel, ZoomableImg } from "@/components/system";
export const Route = createFileRoute("/what-do-prototypes-prototype")({
  head: () => ({
    meta: [
      { title: "Qiyu x AI interaction" },
      {
        name: "description",
        content: "Prototyping as a research mindset, and designing to elicit errors rather than hide them.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://key-you.com/what-do-prototypes-prototype" },
    ],
  }),
  component: ArticleComponent,
});

function ArticleComponent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <ArticleHeader
          title={ARTICLE_META["what-do-prototypes-prototype"].title}
          meta="Implementation"
          heroImage="/articles/prototype-triangle-thumb.svg"
          heroAlt="What do prototypes prototype"
        />


        <ArticleContent>
          {/* ── SECTION 1 ── */}
          <ArticleHeading2 id={sectionId("Prototype = Research mindset")}>Prototype = Research mindset</ArticleHeading2>

          <p>
            The word "prototype" might have been automatically associated with a digital phone frame where people can click around. But we could actually expand the scope here: as creation itself becomes easier, prototypes can be any form of experiments used to test "what to create."
          </p>

          <p>
            But prototyping = research. It is essentially a mindset to test what to design. Prototypes can be anything that serves those goals:
          </p>

          <ul className="list-disc pl-5 space-y-1">
            <li>explore more directions</li>
            <li>test more interactions</li>
            <li>simulate more edge cases</li>
            <li>communicate ideas that used to be too expensive to build</li>
            <li>much more</li>
          </ul>

          <div className="not-prose my-10">
            <Panel kind="callout" className="flex flex-col items-center gap-4">
              <ZoomableImg
                src="/articles/prototype-triangle.png"
                alt="Figure 1. A model of what prototypes prototype — Role, Implementation, Look and feel"
                className="w-full max-w-md mx-auto rounded-lg border border-border"
              />
              <p className="text-xs text-subtle-foreground text-center">
                Figure 1 from Stephanie Houde and Charles Hill. 1997.{" "}
                <a href="https://hci.stanford.edu/courses/cs247/2012/readings/WhatDoPrototypesPrototype.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-muted-foreground">
                  What do prototypes prototype?
                </a>{" "}
                In Handbook of Human-Computer Interaction (2nd ed.), Elsevier, 367–381.
              </p>
            </Panel>
          </div>

          {/* Category sections — image then text */}
          <div className="not-prose space-y-16 my-10">

            {/* Look & Feel */}
            <div>
              <h3 id="look-and-feel" className="text-lg font-semibold text-foreground mb-6">Look & Feel</h3>
              <ArticleRefCard slug="reimagining-the-chatbot" category="Implementation" meta="Collection · Design system" fromSlug="what-do-prototypes-prototype" />
              <p className="text-base text-foreground leading-[1.75] mt-6">Prototypes that test how something <em>feels</em> to interact with—motion, tone, visual language. Does it feel right? Does it feel trustworthy? You can't answer this with a spec doc.</p>

              <div className="space-y-3 mt-6">
                <a href="/ai-ai-interaction" className="group flex items-center justify-between rounded-xl border border-border px-5 py-4 hover:shadow-md transition-shadow">
                  <div>
                    <p className="font-semibold text-foreground text-sm">AI–AI Interaction</p>
                    <p className="text-xs text-subtle-foreground mt-0.5">When two AI agents communicate, what happens? Invisible communication made visible.</p>
                  </div>
                  <span className="text-subtle-foreground group-hover:text-foreground transition-colors text-sm ml-4">→</span>
                </a>
                <a href="/always-here" className="group flex items-center justify-between rounded-xl border border-border px-5 py-4 hover:shadow-md transition-shadow">
                  <div>
                    <p className="font-semibold text-foreground text-sm">I Am Always Here—Just Let Me Know</p>
                    <p className="text-xs text-subtle-foreground mt-0.5">What if the AI didn't wait to be asked? Exploring proactive presence.</p>
                  </div>
                  <span className="text-subtle-foreground group-hover:text-foreground transition-colors text-sm ml-4">→</span>
                </a>
                <a href="/knowledge-graph-visualization" className="group flex items-center justify-between rounded-xl border border-border px-5 py-4 hover:shadow-md transition-shadow">
                  <div>
                    <p className="font-semibold text-foreground text-sm">Knowledge Graph Visualization</p>
                    <p className="text-xs text-subtle-foreground mt-0.5">Making AI reasoning visible, tangible, and navigable.</p>
                  </div>
                  <span className="text-subtle-foreground group-hover:text-foreground transition-colors text-sm ml-4">→</span>
                </a>
              </div>
            </div>

            {/* Implementation */}
            <div>
              <h3 id="implementation" className="text-lg font-semibold text-foreground mb-6">Implementation</h3>
              <ArticleRefCard slug="a2ui-generative" category="Look & Feel" meta="Research · AI" fromSlug="what-do-prototypes-prototype" />
              <p className="text-base text-foreground leading-[1.75] mt-6">Prototypes that test whether it actually <em>works</em>—the underlying logic, the data flow, the edge cases. These expose what can't be assumed and what the tech genuinely can and can't do.</p>
            </div>

            {/* Role */}
            <div>
              <h3 id="role" className="text-lg font-semibold text-foreground mb-6">Role</h3>
              <ArticleRefCard slug="designing-for-conversations-that-earn-trust" category="Role" meta="Research · Design" fromSlug="what-do-prototypes-prototype" />
              <p className="text-base text-foreground leading-[1.75] mt-6">Prototypes that test what role the AI <em>plays</em>—is it a tool, a collaborator, or a caregiver? When AI supports elder care, it can't just be accurate. It has to be present, patient, and human in the ways that matter most.</p>

              <Panel kind="callout" className="mt-6">
                <p className="text-sm font-semibold text-foreground mb-1">A specific case: Audio AI — built to elicit errors</p>
                <p className="text-sm text-muted-foreground">The goal wasn't to prove AI works. It was to surface what could go wrong before it actually goes wrong—designing around errors, not hiding them.</p>
                <a href="/designing-for-conversations-that-earn-trust" className="text-xs text-subtle-foreground hover:text-foreground transition-colors mt-2 block">See example: Conversations that earn trust →</a>
              </Panel>
            </div>

          </div>

          {/* ── SECTION 2 ── */}
          <ArticleHeading2 id={sectionId("Prototypers for prototyping")}>Prototypers for prototyping</ArticleHeading2>

          <p>
            Over time, I've noticed I build three distinct types. To <HighlightedText>explore "what-if"s</HighlightedText> — to wonder, haha, and expand the solution space before narrowing it. To <HighlightedText>explain the prototype</HighlightedText> — to get feedback, and see how others interpret what you've built. And to <HighlightedText>let others prototype</HighlightedText> — handing over a foundation others can build on, so the prototype becomes a tool for more prototyping.
          </p>

          <div className="not-prose my-8">
            <ArticleRefCard slug="proactive" category="Implementation" meta="Research · Testing" fromSlug="what-do-prototypes-prototype" />
          </div>

          {/* ── SECTION 3 ── */}
          <ArticleHeading2 id={sectionId("Not all prototypes need to be software")}>Not all prototypes need to be software</ArticleHeading2>

          <p>
            The best prototypes often aren't software at all. They're spaces, conversations, sketches, and stories.
          </p>

          <div className="not-prose space-y-3 my-8">
            {[
              {
                title: "Office space",
                description: HELLO_HUMANS.shortDescription,
                href: HELLO_HUMANS.href,
                image: HELLO_HUMANS.image,
              },
              {
                title: "Role haha",
                description: "Engineer = the LLM, Manager = the User. Assign roles, simulate the system, reveal assumptions instantly.",
                href: null,
                image: null,
              },
              {
                title: "Paper prototyping",
                description: "When testing the interaction. Cheap, fast, disposable. Perfect for testing flow without commitment.",
                href: null,
                image: null,
              },
              {
                title: "Storyboarding",
                description: "When testing the concept. Show the emotion and context, not the interface.",
                href: "/physical-ai",
                image: "/articles/physical-ai-thumb.png",
              },
            ].map((item) => {
              const Tag = item.href ? "a" : "div";
              const props = item.href ? { href: item.href } : {};
              return (
                <div key={item.title} className="relative group">
                  {/* Hover image preview */}
                  {item.image && (
                    <div className="absolute bottom-full left-0 mb-2 w-52 rounded-xl overflow-hidden shadow-xl ring-1 ring-border opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-200 pointer-events-none z-20">
                      <img src={item.image} alt={item.title} className="w-full h-36 object-cover" />
                    </div>
                  )}
                  <Tag
                    {...(props as any)}
                    className={`flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 w-full ${item.href ? "hover:border-border-strong hover:shadow-sm transition-all" : ""}`}
                  >
                    <div>
                      <p className="font-semibold text-foreground text-base">{item.title}</p>
                      <p className="text-sm text-subtle-foreground mt-0.5">{item.description}</p>
                    </div>
                    {item.href && (
                      <span className="text-subtle-foreground group-hover:text-muted-foreground transition-colors shrink-0 text-lg">→</span>
                    )}
                  </Tag>
                </div>
              );
            })}
          </div>


        </ArticleContent>

        <div className="mt-20 border-t border-border pt-10 max-w-3xl mx-auto px-6">
          <Eyebrow as="div" className="mb-6">Related reading</Eyebrow>
          <ul className="space-y-3 text-sm text-muted-foreground">
<li><a href="/claude-code-research" className="font-medium hover:underline">My story with Claude Code</a> — How AI can amplify thinking</li>
          </ul>
        </div>
      </article>
    </div>
  );
}
