import { TextHighlighter } from "@/components/TextHighlighter"
import { Accordion } from "@/components/Accordion"
import { AnimatedTabs } from "@/components/AnimatedTabs"
import { ReactNode, useState } from "react"

import { Panel } from "@/components/system/Panel";
import { Media } from "@/components/system/Media";
import { Carousel } from "@/components/system/Carousel";
import { Eyebrow } from "@/components/system/Eyebrow";
interface ArticleContentProps {
  children: React.ReactNode
  /** Type scale + spacing tokens (see .type-v2 in styles.css). "v2" is the default; "v1" keeps the old values. */
  typeScale?: "v1" | "v2"
}

export const ArticleContent = ({ children, typeScale = "v2" }: ArticleContentProps) => {
  return (
    <div className="mx-auto px-6 md:px-8 py-12 md:py-16">
      <div
        className={`${typeScale === "v2" ? "type-v2 " : ""}mx-auto max-w-3xl text-lg leading-8 text-foreground [&>p]:mb-8 [&_strong]:bg-highlight [&_strong]:rounded-highlight [&_strong]:px-0.5 [&_strong]:font-medium [&_strong]:no-underline`}
      >
        {children}
      </div>
    </div>
  )
}

export const ArticleTitle = ({ children }: { children: React.ReactNode }) => (
  <h1 className="text-5xl md:text-5xl font-medium mb-12 tracking-tight text-foreground">
    {children}
  </h1>
)

export const ArticleParagraph = ({ children }: { children: React.ReactNode }) => (
  <p className="article-p whitespace-break-spaces mb-8 text-base md:text-lg leading-8">
    {children}
  </p>
)

export const ArticleHeading2 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <h2 id={id} className="article-h2 text-3xl font-medium mt-30 mb-8 tracking-tight text-foreground">
    {children}
  </h2>
)

export const ArticleHeading3 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <h3 id={id} className="article-h3 text-lg font-semibold mt-12 mb-6 text-foreground">
    {children}
  </h3>
)

/** Lead sentence that opens a block (proposed style: 20/28 medium). */
export const ArticleLead = ({ children }: { children: React.ReactNode }) => (
  <p className="article-lead mb-6 text-xl font-medium leading-7 text-foreground">{children}</p>
)

/** The one-line question every case study opens with, right after the hero: what problem are we solving. Context comes next. */
export const ProblemQuestion = ({ label = "Problem to solve", children }: { label?: string; children: React.ReactNode }) => (
  <div className="mb-block">
    <Eyebrow as="p" className="mb-tight">
      {label}
    </Eyebrow>
    <ArticleLead>{children}</ArticleLead>
  </div>
)

export const HighlightedText = ({ children }: { children: React.ReactNode }) => (
  <TextHighlighter
    triggerType="auto"
    direction="ltr"
    highlightColor="var(--highlight)"
    className="inline rounded-highlight px-0.5"
  >
    {children}
  </TextHighlighter>
)

/** Link to an external site: opens in a new tab, underlined, same hover as the other article links. */
export const ExternalLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline underline-offset-4 hover:text-muted-foreground"
  >
    {children}
  </a>
)

/** Link to another page of this site: same tab, underlined like the external links. Use a path such as "/grow-myself/cut-to-the-chase". */
export const SiteLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="underline underline-offset-4 hover:text-muted-foreground">
    {children}
  </a>
)

export const Bold = ({ children }: { children: React.ReactNode }) => (
  <span className="font-bold">{children}</span>
)

interface ContextBoxProps {
  summary: ReactNode;
  role?: string;
  duration?: string;
  team?: string;
}

export const ContextBox = ({ summary, role, duration, team }: ContextBoxProps) => (
  <Panel kind="context-box" className="my-8">
    <div className="context-summary mb-6 text-foreground">
      {summary}
    </div>
    {(role || duration || team) && (
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
        {role && <li><Bold>Role:</Bold> {role}</li>}
        {duration && <li><Bold>Duration:</Bold> {duration}</li>}
        {team && <li><Bold>Team:</Bold> {team}</li>}
      </ul>
    )}
  </Panel>
)

// ============================================================================
// SECTION-SPECIFIC COMPONENTS (WITH BUILT-IN PATTERNS)
// ============================================================================

interface ProcessSectionItem {
  title: string;
  shortLabel?: string;
  children: ReactNode;
}

interface ProcessSectionProps {
  id?: string;
  items: ProcessSectionItem[];
  variant?: "tabs" | "accordion";
}

export const ProcessSection = ({ id, items, variant = "accordion" }: ProcessSectionProps) => {
  if (variant === "accordion") {
    return (
      <>
        <ArticleHeading2 id={id}>My Role & Research Process</ArticleHeading2>
        <Accordion
          items={items.map((item) => ({
            title: item.title,
            children: item.children,
          }))}
        />
      </>
    );
  }

  const animatedTabs = items.map((item) => ({
    id: item.title,
    label: item.shortLabel || item.title,
    content: (
      <div className="space-y-4">
        <Bold>{item.title}</Bold>
        {item.children}
      </div>
    ),
  }));

  return (
    <>
      <ArticleHeading2 id={id}>My Role & Research Process</ArticleHeading2>
      <AnimatedTabs tabs={animatedTabs} defaultTab={items[0]?.title} />
    </>
  )
}

interface OutcomeTab {
  id: string;
  title: string;
  shortLabel?: string;
  subtitle?: string;
  description?: string;
  src?: string;
  alt?: string;
  type?: "image" | "video";
  /** autoplay + loop + muted (reads like an animated screenshot) */
  animated?: boolean;
  /** cut this fraction off the left edge; 0.3 hides the left 30% (see Media) */
  cropLeft?: number;
  /** same for the top edge; 0.05 hides the top 5% */
  cropTop?: number;
  /** this slide's own frame ratio, overriding the section's `aspectRatio` */
  aspectRatio?: number | string;
  children: ReactNode;
}

interface OutcomeSectionProps {
  id?: string;
  tabs: OutcomeTab[];
  title?: string;
  /** carousel (default) — slides that scroll past the column; tabs — only for the AI Caring case study */
  variant?: "carousel" | "tabs";
  aspectRatio?: number | string;
}

export const OutcomeSection = ({ id, tabs, title = "Outcome", variant = "carousel", aspectRatio }: OutcomeSectionProps) => {
  if (variant === "carousel") {
    const slides = tabs.map((tab) => {
      const caption = (
        <>
          {/* two lines: title · subtitle, then the description */}
          <span className="block">
            <Bold>{tab.title}</Bold>
            {tab.subtitle && <span className="text-muted-foreground"> · {tab.subtitle}</span>}
          </span>
          {tab.description && <span className="block">{tab.description}</span>}
        </>
      );
      return {
        id: tab.id,
        content: tab.src ? (
          <>
            <Media
              src={tab.src}
              alt={tab.alt || tab.title}
              type={tab.type}
              animated={tab.animated}
              cropLeft={tab.cropLeft}
              cropTop={tab.cropTop}
              aspectRatio={tab.aspectRatio ?? aspectRatio}
              caption={caption}
            />
            {tab.children && <div className="mt-6 space-y-6 text-base leading-7">{tab.children}</div>}
          </>
        ) : (
          // text-only slide: same width as a media slide, content in a card
          <Panel kind="card">
            <div className="space-y-6 text-base leading-7">
              <Bold>{tab.title}</Bold>
              {tab.subtitle && <p className="text-sm text-muted-foreground">{tab.subtitle}</p>}
              {tab.description && <p>{tab.description}</p>}
              {tab.children}
            </div>
          </Panel>
        ),
      };
    });

    return (
      <>
        <ArticleHeading2 id={id}>{title}</ArticleHeading2>
        <Carousel slides={slides} label={title} />
      </>
    );
  }

  const animatedTabs = tabs.map((tab) => ({
    id: tab.id,
    label: tab.shortLabel || tab.title,
    content: (
      <div className="space-y-6">
        {tab.src && (
          <div className="flex justify-center">
            <img
              src={tab.src}
              alt={tab.alt || tab.title}
              className="max-w-full h-auto rounded-lg"
              style={{
                aspectRatio: aspectRatio ? `${aspectRatio}` : "auto",
                objectFit: "cover",
              }}
            />
          </div>
        )}
        <div className="space-y-4">
          <div>
            <Bold>{tab.title}</Bold>
            {tab.subtitle && <p className="text-sm text-muted-foreground mt-1">{tab.subtitle}</p>}
          </div>
          {tab.description && <p>{tab.description}</p>}
          {tab.children}
        </div>
      </div>
    ),
  }));

  return (
    <>
      <ArticleHeading2 id={id}>{title}</ArticleHeading2>
      <AnimatedTabs tabs={animatedTabs} defaultTab={tabs[0]?.id} />
    </>
  )
}

// Usage example:
// <ArticleContent>
//   <ContextBox
//     summary={<p>Brief summary of what this project was and why it was special, pulled from full Context section.</p>}
//     role="UX Designer, owned all research and design"
//     duration="4 months"
//     team="1 senior designer, 1 UI designer, 1 engineer"
//   />
//
//   <ArticleHeading2 id={sectionId("Context")}>Context</ArticleHeading2>
//   <p>Full context introduction paragraphs with detailed background...</p>
//
//   <DynamicIslandTOC />
//
//   <OutcomeSection
//     id={sectionId("Outcome")}
//     tabs={[
//       { id: "result1", title: "First Result", children: <p>...</p> },
//       { id: "result2", title: "Second Result", children: <p>...</p> },
//     ]}
//   />
//
//   <ProcessSection
//     id={sectionId("Process")}
//     items={[
//       { title: "1. Research", children: <p>...</p> },
//       { title: "2. Design", children: <p>...</p> },
//       { title: "3. Testing", children: <p>...</p> },
//     ]}
//   />
// </ArticleContent>
