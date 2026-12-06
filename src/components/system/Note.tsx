import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Note — a side note under a block: smaller, italic, muted. For the NDA line,
 * "related manuscript", other asides that matter less than the main text.
 * Mirrors the Figma text style "Note/sm-italic" (14px, italic, muted-foreground).
 */
export function Note({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("mb-0 text-sm italic text-muted-foreground", className)} {...props} />;
}
