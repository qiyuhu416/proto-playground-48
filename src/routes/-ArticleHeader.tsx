import { ReactNode, useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

interface ArticleHeaderProps {
  title: string;
  meta?: string;
  description?: string;
  heroImage?: string;
  heroAlt?: string;
  /** A React visual used as the full-screen cover instead of an image file. */
  heroContent?: ReactNode;
}

export function ArticleHeader({
  title,
  meta,
  description,
  heroImage,
  heroAlt,
  heroContent,
}: ArticleHeaderProps) {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  return (
    <>
      {!heroImage && heroContent && <ScrollGrowHero>{heroContent}</ScrollGrowHero>}

      {heroImage && (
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

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setP(Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.5))));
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
