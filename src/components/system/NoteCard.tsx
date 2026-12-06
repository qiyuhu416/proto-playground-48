import * as React from "react";
import { Panel } from "./Panel";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/utils";

/**
 * NoteCard — one card in the Reflection list.
 * Mirrors the Figma component "Note card":
 *   kind="text"   no image: date, title, preview, "Read more" when truncated.
 *   kind="image"  same text block, with the photo in its own framed box on
 *                 top — always visible, not a hover-reveal overlay.
 * Height follows content (the grid's own row sizing makes every card in a
 * row match its tallest neighbor) instead of a fixed height.
 *
 *   <NoteCard kind="text"  date="Aug 5, 2026" title="…" preview="…" onClick={…} />
 *   <NoteCard kind="image" date="…" title="…" preview="…" image="/articles/…jpg" onClick={…} />
 */
type Handlers = Pick<
  React.HTMLAttributes<HTMLElement>,
  "onClick" | "onMouseEnter" | "onMouseLeave"
>;

type Content = { title: string; date: string; preview: string };

export type NoteCardProps = Handlers &
  Content &
  ({ kind: "image"; image: string; video?: string } | { kind: "text" });

// No layout measurement available at this level (no DOM ref/ResizeObserver
// here) to know whether the 3-line clamp below actually truncated — a
// character-count heuristic stands in for it, long enough to clear 3 lines
// at this card's width in practice.
const READ_MORE_THRESHOLD = 110;

export function NoteCard(props: NoteCardProps) {
  const { title, date, preview, onClick, onMouseEnter, onMouseLeave } = props;
  const handlers = { onClick, onMouseEnter, onMouseLeave };

  return (
    <Panel kind="card" interactive {...handlers} className="flex flex-col gap-4">
      {props.kind === "image" && (
        <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg bg-muted">
          {props.video ? (
            <video
              src={props.video}
              poster={props.image}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden
              className="h-full w-full object-contain"
            />
          ) : (
            <img src={props.image} alt="" className="h-full w-full object-contain" />
          )}
        </div>
      )}
      <div className="flex flex-col gap-2">
        <Eyebrow className="text-muted-foreground">{date}</Eyebrow>
        <p className="line-clamp-2 text-base font-semibold leading-6 text-foreground">{title}</p>
        <p
          className={cn(
            "whitespace-pre-line text-sm leading-6 text-muted-foreground",
            "line-clamp-3",
          )}
        >
          {preview}
        </p>
        {preview.length > READ_MORE_THRESHOLD && (
          <span className="text-sm text-muted-foreground">Read more</span>
        )}
      </div>
    </Panel>
  );
}
