import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Eyebrow — the small category label, sentence case (Figma text style Label/eyebrow).
 * One rule: semibold, sentence case (first letter capitalised), subtle-foreground colour.
 * One size only (12px, UI/xs-semibold). Nothing in the design system goes below 12px.
 * Pass `className` only to override the colour on a dark surface.
 */
const eyebrow = cva("font-semibold text-subtle-foreground", {
  variants: { size: { xs: "text-xs" } },
  defaultVariants: { size: "xs" },
});

export type EyebrowProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof eyebrow> & { as?: "span" | "p" | "div" };

export function Eyebrow({ as: Tag = "span", size, className, ...props }: EyebrowProps) {
  return <Tag className={cn(eyebrow({ size }), className)} {...props} />;
}
