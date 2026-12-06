import * as React from "react";
import { Panel } from "./Panel";
import { Eyebrow } from "./Eyebrow";

/**
 * CarouselCard — the ONE slide format for every Carousel: a card with a
 * title, a short description, then the visual (image, video, phone
 * screenshot…) at the bottom. Title and description are optional, the visual
 * is optional, but the order and spacing never change, so every carousel
 * reads the same. Cards in one carousel are as tall as the tallest, and every
 * image is exactly the same height (22rem). The picture itself has no border,
 * the card is its frame.
 *
 *   <CarouselCard step={1} title="Write anywhere" text="…">
 *     <ZoomImage … />
 *   </CarouselCard>
 */
export function CarouselCard({
  eyebrow,
  title,
  text,
  step,
  children,
}: {
  /** small label that sits with the title, above it (e.g. the theme of the slide) */
  eyebrow?: React.ReactNode;
  /** card title; may be rich (e.g. a command name plus a label) */
  title?: React.ReactNode;
  /** one or two lines under the title, muted */
  text?: React.ReactNode;
  /** shown before the title as "1." for slides that are steps in a sequence */
  step?: number;
  /** the visual, shown at the bottom of the card */
  children?: React.ReactNode;
}) {
  return (
    <Panel kind="card" className="flex h-full flex-col gap-6 text-base leading-7">
      {(title || text) && (
        <div className="flex flex-col gap-3">
          {(eyebrow || title) && (
            <div className="flex flex-col gap-1">
              {eyebrow && <Eyebrow as="p">{eyebrow}</Eyebrow>}
              {title && (
                <p className="m-0 text-base font-semibold leading-6 text-foreground">
                  {step !== undefined && `${step}. `}
                  {title}
                </p>
              )}
            </div>
          )}
          {text && <p className="m-0 text-muted-foreground">{text}</p>}
        </div>
      )}
      {children && (
        // The visual always has the SAME height in every card of every carousel (22rem), whatever the
        // picture's shape, and sits at the bottom, so cards line up and nothing jumps between slides.
        <div className="mt-auto flex flex-col gap-6 [&_img]:h-[22rem] [&_img]:max-h-none [&_img]:w-auto [&_img]:max-w-full [&_img]:object-contain [&_img]:mx-auto [&_.border]:!border-0 [&_button]:!border-0 [&_button]:!bg-transparent [&_button]:!p-0">
          {children}
        </div>
      )}
    </Panel>
  );
}
