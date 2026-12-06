import {
  SketchArrow,
  SketchArrowDown,
  SketchBox,
  handFont,
  inkProps,
  sketchEllipse,
  sketchRect,
} from "@/components/Sketch";
import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowDown, X } from "lucide-react";
import { Panel, Eyebrow, Lightbox } from "@/components/system";
import { cn } from "@/lib/utils";
import { AccordionSubtitle } from "@/components/Accordion";

/**
 * Visuals for the AI-CARING case study.
 * Original research artifacts live in /articles/ai-caring/ (click to zoom).
 * Anything marked "illustrative" is synthetic — it is NOT research data.
 */

// Emphasis uses design-system tokens only: bg-accent (soft warm tint) and
// bg-primary / text-primary-foreground (the one accent). No raw colours.
const EMPH = "bg-accent border-border-strong";

/* ---------- zoomable artifact ---------- */

export const ZoomImage = ({
  src,
  alt,
  caption,
  className,
  imageClassName,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  className?: string;
  /** size the picture itself (e.g. "max-w-[60%]") without changing its frame */
  imageClassName?: string;
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <figure className={cn("my-block", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Zoom: ${alt}`}
        className="flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg border border-border bg-card p-4 outline-none md:p-6 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable={false}
          className={cn("mx-auto block h-auto max-h-[60vh] w-full object-contain", imageClassName)}
        />
      </button>
      {caption && (
        <figcaption className="mt-related text-sm leading-5 text-muted-foreground">
          {caption}
        </figcaption>
      )}
      {open && <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
    </figure>
  );
};

/** Two or more artifacts side by side (stacks on mobile). */
export const FigureRow = ({ children }: { children: ReactNode }) => (
  <div className="my-block grid items-start gap-paragraph md:grid-cols-2 [&>figure]:my-0 [&_button]:aspect-[3/2]">
    {children}
  </div>
);

/* ---------- text helpers ---------- */

/** Insight header inside an accordion */
export const Insight = ({ children }: { children: ReactNode }) => (
  <AccordionSubtitle>{children}</AccordionSubtitle>
);

export const Body = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p
    className={cn("mb-paragraph text-base leading-[26px] md:text-lg md:leading-[30px]", className)}
  >
    {children}
  </p>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-full border border-border bg-card px-2 py-0.5 text-xs text-muted-foreground">
    {children}
  </span>
);

const Box = ({
  children,
  className,
  hl,
}: {
  children: ReactNode;
  className?: string;
  hl?: boolean;
}) => (
  <div
    className={cn(
      "rounded-md border border-border bg-card px-3 py-2 text-center text-sm leading-5 text-foreground",
      hl && EMPH,
      className,
    )}
  >
    {children}
  </div>
);

const Arrow = () => (
  <>
    <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground md:block" />
    <ArrowDown className="h-4 w-4 shrink-0 text-muted-foreground md:hidden" />
  </>
);

export const Illustrative = ({
  children = "Illustrative — not research data.",
}: {
  children?: ReactNode;
}) => <p className="m-0 mt-related text-xs italic text-subtle-foreground">{children}</p>;

/** Small pill that separates proposed / exploratory ideas from the implemented study */
/* ---------- 02 · research problem ---------- */

const NODES = [
  {
    label: "Older adult",
    sub: "may not want to share everything",
    x: 50,
    y: 12,
    who: "older" as const,
  },
  { label: "Caregiver", sub: "may need to know", x: 86, y: 80, who: "caregiver" as const },
  {
    label: "Care professional",
    sub: "needs the full picture",
    x: 14,
    y: 80,
    who: "professional" as const,
  },
];

/**
 * A person drawn the minimal way: a circle for the head and one arc for the shoulders, thin
 * ink line, no fill. One small mark tells the caregiver (a bun) and the care professional (a collar) apart; the older adult is the plain drawing.
 */
const PersonAvatar = ({ who }: { who: "older" | "caregiver" | "professional" }) => (
  <svg
    viewBox="0 0 48 48"
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-16 w-16 shrink-0 text-foreground"
  >
    <circle cx="24" cy="19" r="7" />
    <path d="M10 42c0-8 6-12 14-12s14 4 14 12" />
    {who === "caregiver" && <circle cx="24" cy="9" r="2.5" />}
    {who === "professional" && <path d="M20 31l4 5 4-5" />}
  </svg>
);

/** A line from (x1,y1) to (x2,y2), pulled in at both ends by a fraction of its length so it stops short of the drawings. */
const trim = (x1: number, y1: number, x2: number, y2: number, a: number, b: number) => ({
  x1: x1 + (x2 - x1) * a,
  y1: y1 + (y2 - y1) * a,
  x2: x2 - (x2 - x1) * b,
  y2: y2 - (y2 - y1) * b,
});

export const StakeholderMap = ({ bare = false }: { bare?: boolean }) => {
  const Frame = bare ? HeroFrame : MapPanel;
  return (
    <Frame>
      <div
        className={cn("relative mx-auto aspect-[16/11] w-full", bare ? "max-w-3xl" : "max-w-xl")}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {NODES.map((n) => (
            <line
              key={n.label}
              {...trim(50, 52, n.x, n.y, 0.2, n.who === "older" ? 0.45 : 0.2)}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 3"
              className="text-muted-foreground"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {NODES.map((n, i) => {
            const m = NODES[(i + 1) % NODES.length];
            return (
              <line
                key={`c${i}`}
                {...trim(n.x, n.y, m.x, m.y, 0.17, 0.17)}
                strokeWidth="1"
                className="text-primary"
                stroke="currentColor"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {NODES.map((n) => (
          <div
            key={n.label}
            className="absolute flex w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 px-2 py-1 text-center"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <PersonAvatar who={n.who} />
            <span className="block text-sm font-semibold">{n.label}</span>
            <span className="block text-xs leading-4 text-muted-foreground">{n.sub}</span>
          </div>
        ))}
        <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-[1.5px] border-foreground bg-background text-center text-sm font-semibold text-foreground">
            AI
            <br />
            ???
          </div>
        </div>
      </div>
      <p className="m-0 mt-4 text-center text-xs text-muted-foreground">
        <span className="mr-1 inline-block h-[2px] w-5 align-middle bg-primary" />
        potentially conflicting interests · illustrative
      </p>
    </Frame>
  );
};

const HeroFrame = ({ children }: { children: ReactNode }) => (
  <div className="w-full min-w-[44rem] max-w-3xl shrink-0 px-6">{children}</div>
);
const MapPanel = ({ children }: { children: ReactNode }) => (
  <Panel kind="callout" className="my-block">
    {children}
  </Panel>
);

export const StatRow = ({ stats }: { stats: { n: string; label: string }[] }) => (
  <div
    className="my-block grid divide-x divide-border text-center"
    style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
  >
    {stats.map((s) => (
      <div key={s.label} className="px-2">
        <div className=" text-5xl font-medium tracking-tight text-foreground">{s.n}</div>
        <div className="mt-2 text-sm leading-5 text-muted-foreground">{s.label}</div>
      </div>
    ))}
  </div>
);

/* ---------- 04 · accordion 01 ---------- */

const EVOLUTION = [
  {
    when: "Fall",
    q: "What does affiliation mean, and how is it presented in the agent's behavior?",
  },
  {
    when: "Fall, revised",
    q: "How do affiliation behaviors impact users' trust, satisfaction, and willingness to use the bot?",
  },
  {
    when: "Spring",
    q: "How might changes in affiliation affect human-AI trust as older adults' care needs change?",
  },
];

export const QuestionEvolution = () => (
  <div className="my-block flex flex-col items-center gap-2">
    {EVOLUTION.map((e, i) => (
      <div key={e.when} className="flex w-full flex-col items-center gap-2">
        <SketchBox emphasis={i === EVOLUTION.length - 1} seed={i + 2} className="w-full">
          <p className="m-0 mb-1 text-xs font-semibold leading-4 text-muted-foreground">{e.when}</p>
          <p className="m-0 text-base leading-6">{e.q}</p>
        </SketchBox>
        {i < EVOLUTION.length - 1 && <SketchArrowDown />}
      </div>
    ))}
  </div>
);

/* ---------- accordion 02 ---------- */

export const RelationshipFlow = () => (
  <div className="my-block flex flex-col items-stretch gap-3 md:flex-row md:items-center">
    <Panel kind="card" className="flex-1">
      <Eyebrow as="p" className="mb-1">
        Human–human
      </Eyebrow>
      <p className="m-0 text-sm leading-5">
        Family dynamics and decision-making authority across ages and marital statuses
      </p>
    </Panel>
    <Arrow />
    <Panel kind="card" className={cn("flex-1", EMPH)}>
      <Eyebrow as="p" className="mb-1">
        Human–AI
      </Eyebrow>
      <p className="m-0 text-sm leading-5">Potential changes in the bot's affiliation</p>
    </Panel>
  </div>
);

const GOALS = [
  "Instructions",
  "Expressed intentions",
  "Revealed preferences",
  "Informed preferences",
  "Interests",
  "Moral values",
];

export const AffiliationGoals = () => (
  <div className="my-block grid grid-cols-2 gap-2">
    {GOALS.map((g, i) => (
      <div
        key={g}
        className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm leading-5"
      >
        <span className="mr-2 text-xs text-muted-foreground">0{i + 1}</span>
        {g}
      </div>
    ))}
  </div>
);

/* ---------- accordion 03 ---------- */

const TRUST = [
  "Trust that AI protects my privacy",
  "Trust that AI acts in my best interest",
  "Trust that AI respects my preferences",
];

export const TrustKinds = () => (
  <div className="my-block">
    <div className="grid gap-2 md:grid-cols-2">
      {TRUST.map((t) => (
        <Box key={t} className="text-left">
          {t}
        </Box>
      ))}
    </div>
    <p className="m-0 mt-related text-xs italic text-muted-foreground">
      These don't necessarily lead to the same expectations of AI behavior.
    </p>
  </div>
);

export const ParticipantsTable = () => (
  <div className="my-block overflow-x-auto rounded-xl border border-border">
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="bg-muted/50">
          <th className="px-4 py-3 font-semibold">Potential participants</th>
          <th className="px-4 py-3 font-semibold text-muted-foreground">Perspective</th>
        </tr>
      </thead>
      <tbody>
        {[
          ["Older adults and their children", "Experiences closest to intended users"],
          ["Parents and married children", "Relevant family relationship dynamics"],
          ["Healthcare professionals", "Professional perspectives on care"],
        ].map(([a, b]) => (
          <tr key={a} className="border-t border-border">
            <td className="px-4 py-3">{a}</td>
            <td className="px-4 py-3 text-muted-foreground">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ROWS = [
  { pref: "Wants privacy", health: "Recovering", dist: "Nearby", out: "Tell gradually" },
  { pref: "Wants privacy", health: "Declining", dist: "Far away", out: "Tell immediately" },
  { pref: "Wants transparency", health: "Any status", dist: "Any", out: "Tell + explain" },
  { pref: "Unclear preference", health: "Critical", dist: "Any", out: "Tell + support" },
];

export const DecisionTable = () => (
  <div className="my-block">
    <p className="mb-related text-base">
      <span className="font-semibold">Scenario:</span> an older adult had a fall.{" "}
      <span className="font-semibold">Question:</span> should the bot tell their kids?
    </p>
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-muted/50">
            {["Elder preference", "Health status", "Distance"].map((h) => (
              <th key={h} className="border-b-2 border-primary px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
            <th className="px-4 py-3 font-semibold text-muted-foreground">Bot response</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.pref + r.health} className="border-t border-border">
              <td className="px-4 py-3">{r.pref}</td>
              <td className="px-4 py-3">{r.health}</td>
              <td className="px-4 py-3">{r.dist}</td>
              <td className="px-4 py-3 text-muted-foreground">{r.out}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="m-0 mt-related text-xs text-muted-foreground">
      Highlighted columns = contextual variables that could change the right response.
    </p>
  </div>
);

export const SayVsDo = () => (
  <div className="my-block flex flex-col items-stretch gap-2">
    <Box className="text-left">
      <span className="text-xs text-muted-foreground">Hypothetical question</span>
      <br />
      "What would you do?"
    </Box>
    <div className="text-center text-xs text-muted-foreground">v.s.</div>
    <Box hl className="text-left">
      <span className="text-xs">Gamified situation</span>
      <br />
      Competing motivations → human decision
    </Box>
  </div>
);

export const RecallVsContext = () => (
  <div className="my-block flex flex-col items-stretch gap-2">
    <Box className="text-left">
      <span className="text-xs text-muted-foreground">Retrospective interview</span>
      <br />
      Recall an earlier experience
    </Box>
    <div className="text-center text-xs text-muted-foreground">v.s.</div>
    <Box hl className="text-left">
      <span className="text-xs">In-context data collection</span>
      <br />
      Capture experiences closer to when they happen
    </Box>
  </div>
);

export const StudyStructure = () => (
  <div className="my-block flex flex-col items-stretch gap-2 text-center">
    <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
      <Box>5 scenarios</Box>
      <span className="text-muted-foreground">×</span>
      <Box>2 levels of bot involvement</Box>
      <span className="text-muted-foreground">=</span>
      <Box hl className="font-semibold">
        10 storyboards
      </Box>
    </div>
    <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
    <Box>Randomized presentation</Box>
    <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />
    <Box>Storyboard speed dating &amp; discussion</Box>
  </div>
);

/** Compact card used in two-column clusters */
/* ---------- accordion 04 ---------- */

const STAGES = [
  { t: "Personal stories", d: "Understand the individual in context." },
  { t: "Storyboard speed dating", d: "What would you want the bot to do?" },
  {
    t: "Survey",
    d: "How disDISCOMFORTable do you feel with different levels of bot intervention?",
  },
];

export const InterviewProtocol = () => (
  <div className="my-block flex flex-col items-stretch gap-3">
    {STAGES.map((s, i) => (
      <div key={s.t} className="flex flex-col items-center gap-3">
        <Panel kind="card" className="w-full">
          <Eyebrow as="p" className="mb-tight">
            Step {i + 1}
          </Eyebrow>
          <p className="m-0 mb-1 text-base font-semibold leading-6">{s.t}</p>
          <p className="m-0 text-base leading-6 text-muted-foreground">{s.d}</p>
        </Panel>
        {i < STAGES.length - 1 && <ArrowDown className="h-4 w-4 shrink-0 text-muted-foreground" />}
      </div>
    ))}
  </div>
);

/* ---------- sticky notes (synthetic) ---------- */

// Synthetic notes use token tints only (primary at different strengths + muted).
const STICKY = ["bg-primary/15", "bg-primary/35", "bg-muted", "bg-border-strong"];

const Sticky = ({
  i,
  className,
  style,
}: {
  i: number;
  className?: string;
  style?: React.CSSProperties;
}) => (
  <span
    className={cn(
      "block h-6 w-8 rounded-sm border border-border shadow-sm",
      STICKY[i % STICKY.length],
      className,
    )}
    style={style}
  />
);

const rot = (i: number) => ({ transform: `rotate(${((i * 37) % 13) - 6}deg)` });

const Scatter = ({ n = 12, offset = 0 }: { n?: number; offset?: number }) => (
  <div className="flex max-w-[150px] flex-wrap justify-center gap-1.5">
    {Array.from({ length: n }).map((_, i) => (
      <Sticky key={i} i={i + offset} style={rot(i + offset)} />
    ))}
  </div>
);

const Cluster = ({ colorIdx, n }: { colorIdx: number; n: number }) => (
  <div className="flex w-[64px] flex-wrap justify-center gap-1 rounded-md border border-dashed border-muted-foreground/50 p-1.5">
    {Array.from({ length: n }).map((_, i) => (
      <Sticky key={i} i={colorIdx} className="h-4 w-5" />
    ))}
  </div>
);

export const AffinityFlow = () => (
  <figure className="my-block m-0">
    <svg
      viewBox="0 0 640 190"
      role="img"
      aria-label="Many individual notes are grouped into clusters, which Mai Lee, a co-author and I then interpret together."
      className="mx-auto w-full max-w-3xl text-foreground"
      {...inkProps}
    >
      <g>
        <path d={sketchRect(26, 38, 14, 14, 26)} transform="rotate(-8 33 45)" />
        <path d={sketchRect(52, 70, 14, 14, 52)} transform="rotate(6 59 77)" />
        <path d={sketchRect(20, 96, 14, 14, 20)} transform="rotate(10 27 103)" />
        <path d={sketchRect(60, 22, 14, 14, 60)} transform="rotate(4 67 29)" />
        <path d={sketchRect(70, 110, 14, 14, 70)} transform="rotate(-6 77 117)" />
        <path d={sketchRect(40, 124, 14, 14, 40)} transform="rotate(8 47 131)" />
        <path d={sketchRect(78, 64, 14, 14, 78)} transform="rotate(-4 85 71)" />
        <path d={sketchRect(30, 66, 14, 14, 30)} transform="rotate(-10 37 73)" />
        <path d={sketchRect(66, 88, 14, 14, 66)} transform="rotate(12 73 95)" />
      </g>
      <SketchArrow from={[112, 76]} to={[196, 76]} bend={-6} />
      <g>
        <path d={sketchEllipse(236, 76, 38, 48, 2)} />
        <path d={sketchRect(214, 44, 12, 12, 0)} transform="rotate(-6 220 50)" />
        <path d={sketchRect(232, 47, 12, 12, 21)} transform="rotate(5 238 53)" />
        <path d={sketchRect(220, 62, 12, 12, 24)} transform="rotate(8 226 68)" />
        <path d={sketchRect(238, 64, 12, 12, 44)} transform="rotate(-4 244 70)" />
        <path d={sketchRect(226, 78, 12, 12, 46)} transform="rotate(3 232 84)" />
        <path d={sketchEllipse(318, 76, 30, 38, 3)} />
        <path d={sketchRect(304, 54, 12, 12, 1)} transform="rotate(6 310 60)" />
        <path d={sketchRect(322, 56, 12, 12, 21)} transform="rotate(-5 328 62)" />
        <path d={sketchRect(312, 71, 12, 12, 26)} transform="rotate(4 318 77)" />
        <path d={sketchEllipse(396, 76, 34, 44, 4)} />
        <path d={sketchRect(378, 48, 12, 12, 2)} transform="rotate(-4 384 54)" />
        <path d={sketchRect(395, 52, 12, 12, 23)} transform="rotate(7 401 58)" />
        <path d={sketchRect(382, 67, 12, 12, 25)} transform="rotate(-8 388 73)" />
        <path d={sketchRect(399, 69, 12, 12, 44)} transform="rotate(5 405 75)" />
      </g>
      <SketchArrow from={[444, 76]} to={[466, 76]} bend={-6} />
      <path d={sketchEllipse(542, 76, 70, 46, 7)} />
      <g
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        fontFamily={handFont}
        fontSize="13"
        fontWeight="600"
      >
        <text x="542" y="70">
          Mai Lee,
        </text>
        <text x="542" y="92">
          me, co-author
        </text>
      </g>
      <g
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        fontFamily={handFont}
        fontSize="12"
        opacity="0.7"
      >
        <text x="56" y="172">
          individual notes
        </text>
        <text x="316" y="172">
          affinity clusters
        </text>
        <text x="540" y="172">
          interpreting together
        </text>
      </g>
    </svg>
    <Illustrative>Illustrative sticky notes, not actual research data.</Illustrative>
  </figure>
);

/* ---------- 05 · reflections ---------- */

const Side = ({
  tag,
  title,
  children,
  accent,
}: {
  tag: string;
  title: string;
  children: ReactNode;
  accent?: boolean;
}) => (
  <Panel kind={accent ? "callout" : "card"} className="flex flex-col">
    <Eyebrow as="p">{tag}</Eyebrow>
    {title ? (
      <p className="m-0 mb-6 mt-3 text-base font-semibold leading-6">{title}</p>
    ) : (
      <div className="mb-6" />
    )}
    <div className="flex flex-1 items-center justify-center [&_figure]:my-0">{children}</div>
  </Panel>
);

export const TreeVsContext = () => (
  <div className="my-block grid gap-4 md:grid-cols-2">
    <Side tag="My initial thinking" title="When a person does X, maybe the bot should do Y.">
      <ZoomImage
        src="/articles/ai-caring/fall-p05-scenario-decision-tree.png"
        alt="Early scenario decision tree"
      />
    </Side>
    <Side accent tag="What I now ask" title="">
      <p className="m-0 text-2xl font-medium leading-9 tracking-tight text-foreground">
        What matters to this person, in this situation?
      </p>
    </Side>
  </div>
);

export const ClusterComparison = () => (
  <div className="my-block">
    <div className="grid gap-4 md:grid-cols-2">
      <Side accent tag="AI helps humans make sense" title="Augment the process.">
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-end gap-4 text-xs">
            <span className="rounded-full border border-border bg-card px-2.5 py-1">
              researcher
            </span>
            <span className="rounded-full bg-primary px-2.5 py-1 font-semibold text-primary-foreground">
              AI
            </span>
            <span className="rounded-full border border-border bg-card px-2.5 py-1">
              researcher
            </span>
          </div>
          <div className="text-muted-foreground">↓ ↓ ↓</div>
          <Scatter n={10} offset={3} />
        </div>
      </Side>
    </div>
    <Illustrative>Illustrative sticky notes — not actual research data.</Illustrative>
  </div>
);

/* ---------- a quoted conversation, shown as two speakers ---------- */

export const Conversation = ({
  turns,
}: {
  turns: { who: string; side: "left" | "right"; text: ReactNode }[];
}) => (
  <div className="my-10 flex flex-col gap-4">
    {turns.map((t) => (
      <div
        key={t.who}
        className={cn(
          "flex max-w-[85%] flex-col gap-2",
          t.side === "right" ? "items-end self-end" : "items-start self-start",
        )}
      >
        <Eyebrow>{t.who}</Eyebrow>
        <div
          className={cn(
            "rounded-lg border px-5 py-4 text-base leading-7 text-foreground",
            t.side === "right"
              ? "rounded-tr-sm border-border-strong bg-accent"
              : "rounded-tl-sm border-border bg-card",
          )}
        >
          {t.text}
        </div>
      </div>
    ))}
  </div>
);

/* ---------- main-scroll additions ---------- */

/** Two-column "highlight / evidence" index of the case study. */
export const Highlights = ({ rows }: { rows: { highlight: string; evidence: string }[] }) => (
  <div className="my-block overflow-x-auto rounded-xl border border-border">
    <table className="w-full border-collapse text-left text-base">
      <thead>
        <tr className="bg-muted/50">
          <th className="px-4 py-3 text-sm font-semibold text-muted-foreground">Highlight</th>
          <th className="px-4 py-3 text-sm font-semibold text-muted-foreground">
            My contribution & learning
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.highlight} className="border-t border-border align-top">
            <td className="px-4 py-3 font-semibold">{r.highlight}</td>
            <td className="px-4 py-3 text-muted-foreground">{r.evidence}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
