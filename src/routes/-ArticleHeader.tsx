import { ReactNode, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

interface ArticleHeaderProps {
  title: string;
  meta?: string;
  description?: string;
  heroImage?: string;
  heroAlt?: string;
  /** A React visual used as the full-screen cover instead of an image file. */
  /** a built visual; pass a function to receive the scroll progress (0 = small, 1 = fully grown) */
  heroContent?: ReactNode | ((progress: number) => ReactNode);
  /** v3: the opening question on top with a smaller hero beneath it, both in the first screen; the hero stays and grows as you scroll. */
  question?: { label?: string; text: ReactNode };
}

export function ArticleHeader({
  title,
  meta,
  description,
  heroImage,
  heroAlt,
  heroContent,
  question,
}: ArticleHeaderProps) {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  const hasHero = Boolean(heroImage || heroContent);
  const heroNode = (p: number) =>
    heroImage ? (
      <img src={heroImage} alt={heroAlt || title} className="h-full w-full object-cover" />
    ) : typeof heroContent === "function" ? (
      heroContent(p)
    ) : (
      heroContent
    );
  return (
    <>
      {question && hasHero && <QuestionHero question={question}>{heroNode}</QuestionHero>}
      {question && !hasHero && <QuestionBlock question={question} className="pt-12 pb-12" />}

      {/* No question: the original cover (grow-on-scroll visual, or full-bleed image). */}
      {!question && !heroImage && heroContent && <ScrollGrowHero>{heroNode(1)}</ScrollGrowHero>}
      {!question && heroImage && (
        <img
          src={heroImage}
          alt={heroAlt || title}
          className="w-screen h-screen object-cover mb-16 -mx-6"
          // The cover image and the context box that follows are ONE section,
          // "Context" — the table of contents' first entry, pointing here.
          data-toc
          data-toc-title="Context"
        />
      )}

      {description && (
        <div className="mb-16">
          <p className="text-lg text-muted-foreground max-w-3xl">{description}</p>
        </div>
      )}
    </>
  );
}

/**
 * Full-height cover for a React visual. Always centred in the modal (never
 * anchored to the column's left edge). While the modal is still a floating
 * panel it starts at column width — the visual is allowed to be cropped at the
 * sides — and widens gradually with scroll until it fills the modal.
 * The page runs in an iframe, so 100cqw is the modal's width (ArticleLayout is
 * the size container) — `w-screen` was the iframe's width, not the column's.
 */
function ScrollGrowHero({ children }: { children: ReactNode }) {
  const [p, setP] = useState(0); // 0 → column width, 1 → full modal width
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    // When something (the opening question) sits above the hero, start growing only as the hero scrolls into view.
    const startAt = ref.current
      ? Math.max(0, ref.current.getBoundingClientRect().top + window.scrollY - window.innerHeight)
      : 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setP(Math.min(1, Math.max(0, (window.scrollY - startAt) / (window.innerHeight * 0.5))));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative left-1/2 mb-16 flex h-screen -translate-x-1/2 items-center justify-center overflow-hidden bg-muted/50"
      style={{
        // column (48rem) → full modal width, never wider than the modal itself
        width: `min(100cqw, calc(48rem + (100cqw - 48rem) * ${p}))`,
        borderRadius: `${(1 - p) * 28}px`,
      }}
      data-toc
      data-toc-title="Context"
    >
      {children}
    </div>
  );
}

function QuestionBlock({ question, className = "" }: { question: { label?: string; text: ReactNode }; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-tight text-xs font-semibold text-subtle-foreground">{question.label ?? "Problem to solve"}</p>
      <p className="m-0 text-[32px] font-medium leading-10 tracking-tight text-foreground">{question.text}</p>
    </div>
  );
}

/**
 * v3 opening: the question on top and a smaller hero beneath it, both inside the first screen of the modal.
 * The block is sticky for RANGE x the modal height of scrolling: the hero stays put and grows (column width to
 * the full modal, rounded to square, up to the full height) while the question slides up and fades out.
 * The page runs in an iframe, so 100vh is the modal's height and 100cqw its width.
 */
const HERO_SCROLL_RANGE = 0.6;
function QuestionHero({ question, children }: { question: { label?: string; text: ReactNode }; children: (progress: number) => ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const qRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0); // 0 → question + small hero, 1 → full-modal hero
  const [qh, setQh] = useState(200);
  const frame = useRef<HTMLDivElement>(null);
  const [fh, setFh] = useState(0); // the hero frame's own height, so the picture is always sized to fit inside it

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const top = outer.current?.getBoundingClientRect().top ?? 0;
        setP(Math.min(1, Math.max(0, -top / (window.innerHeight * HERO_SCROLL_RANGE))));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(() => {
      setQh(qRef.current?.offsetHeight ?? 160);
      setFh(frame.current?.clientHeight ?? 0);
    });
    if (qRef.current) ro.observe(qRef.current);
    if (frame.current) ro.observe(frame.current);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={outer}
      className="mb-16"
      style={{ height: `${100 + HERO_SCROLL_RANGE * 100}vh` }}
      // The cover and the context box that follows are ONE section, "Context" (the table of contents' first entry).
      data-toc
      data-toc-title="Context"
    >
      <div className="sticky top-0 h-screen">
        <div
          ref={qRef}
          className="absolute inset-x-0 top-0 pt-16"
          style={{
            opacity: Math.max(0, 1 - p * 1.8),
            transform: `translateY(${-p * 32}px)`,
            pointerEvents: p > 0.5 ? "none" : "auto",
          }}
        >
          <QuestionBlock question={question} />
        </div>
        <div
          ref={frame}
          className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center overflow-hidden bg-muted/50"
          style={{
            top: `${(1 - p) * (qh + 40)}px`,
            bottom: `${(1 - p) * 64}px`,
            width: `min(100cqw, calc(48rem + (100cqw - 48rem) * ${p}))`,
            borderRadius: `${(1 - p) * 28}px`,
          }}
        >
          {/* The picture sits a little smaller inside the frame at first (frame size unchanged), and fills it as you scroll. */}
          <div
            className="flex h-full w-full min-h-0 items-center justify-center [&>*]:!max-h-[var(--fit)] [&>*]:!max-w-[90%] [&>*]:object-contain"
            style={{
              transform: `scale(${0.86 + 0.14 * p})`,
              // the whole picture must fit inside the frame (with room around it) at every size
              ["--fit" as string]: fh ? `${Math.round(fh * 0.86)}px` : "80%",
            }}
          >
            {children(p)}
          </div>
        </div>
      </div>
    </div>
  );
}
