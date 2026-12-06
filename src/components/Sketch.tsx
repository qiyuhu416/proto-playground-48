import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The site's drawing style for diagrams and icons: one thin ink line, no fill, no shadow, slightly
// wobbly like a pen on paper (same as the hand-drawn "me" circle and the self–others loop).
// Everything here is plain SVG that takes its colour from the text colour (currentColor).

/** A small deterministic wobble in [-1, 1], so a drawing looks the same on every render. */
const jitter = (seed: number, k: number) => Math.sin(seed * 12.9898 + k * 78.233) * 0.9999;

/** Turn points into a smooth open/closed curve (Catmull-Rom to cubic Bézier). */
function smooth(pts: [number, number][], closed: boolean) {
  const n = pts.length;
  const p = (i: number) => pts[closed ? (i + n) % n : Math.min(Math.max(i, 0), n - 1)];
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** A hand-drawn ellipse: not quite round, and the pen overshoots a little where it closes. */
export function sketchEllipse(cx: number, cy: number, rx: number, ry: number, seed = 1) {
  const steps = 10;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 2 + (i / steps) * Math.PI * 2 * 1.015; // the pen runs a hair past where it started
    const w = 1 + 0.045 * jitter(seed, i) + (i === steps ? 0.02 : 0);
    pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
  }
  return smooth(pts, false);
}

/** A hand-drawn rectangle with soft corners: edges bow a little and the pen runs past where it started. */
export function sketchRect(x: number, y: number, w: number, h: number, seed = 1) {
  const amp = Math.min(2.2, Math.min(w, h) * 0.03);
  const j = (k: number) => jitter(seed, k) * amp;
  const r = Math.min(14, Math.min(w, h) * 0.2);
  const f = (n: number) => n.toFixed(1);
  return (
    `M${f(x + r)} ${f(y + j(1))}` +
    `Q${f(x + w / 2)} ${f(y + j(2) * 1.6)} ${f(x + w - r)} ${f(y + j(3))}` +
    `Q${f(x + w + j(4))} ${f(y + j(5))} ${f(x + w + j(6))} ${f(y + r)}` +
    `Q${f(x + w + j(7) * 1.6)} ${f(y + h / 2)} ${f(x + w + j(8))} ${f(y + h - r)}` +
    `Q${f(x + w + j(9))} ${f(y + h + j(10))} ${f(x + w - r)} ${f(y + h + j(11))}` +
    `Q${f(x + w / 2)} ${f(y + h + j(12) * 1.6)} ${f(x + r)} ${f(y + h + j(13))}` +
    `Q${f(x + j(14))} ${f(y + h + j(15))} ${f(x + j(16))} ${f(y + h - r)}` +
    `Q${f(x + j(17) * 1.6)} ${f(y + h / 2)} ${f(x + j(18))} ${f(y + r)}` +
    `Q${f(x + j(19))} ${f(y + j(20))} ${f(x + r + 5)} ${f(y + j(21) + 0.6)}`
  );
}

/** A hand-drawn arrow from a to b, bowed a little (bend in px, sign sets the side), with an open head. */
export function sketchArrow(a: [number, number], b: [number, number], bend = 8, head = 8) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const m: [number, number] = [mx + nx * bend, my + ny * bend];
  // direction at the tip, from the bow point to b
  const tx = b[0] - m[0];
  const ty = b[1] - m[1];
  const tl = Math.hypot(tx, ty) || 1;
  const ux = tx / tl;
  const uy = ty / tl;
  const rot = (ang: number): [number, number] => [
    b[0] - head * (ux * Math.cos(ang) - uy * Math.sin(ang)),
    b[1] - head * (ux * Math.sin(ang) + uy * Math.cos(ang)),
  ];
  const h1 = rot(0.5);
  const h2 = rot(-0.5);
  return {
    line: `M${a[0]} ${a[1]}Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${b[0]} ${b[1]}`,
    head: `M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${b[0]} ${b[1]}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}`,
  };
}

/** The pen style shared by every sketch. */
export const inkProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Labels inside a sketch use the site's own text font, so they stay neat; only the lines are hand-drawn. */
export const handFont = "inherit";

/** An arrow drawn in a sketch's SVG. */
export const SketchArrow = ({
  from,
  to,
  bend,
  head,
}: {
  from: [number, number];
  to: [number, number];
  bend?: number;
  head?: number;
}) => {
  const a = sketchArrow(from, to, bend, head);
  return (
    <g {...inkProps}>
      <path d={a.line} />
      <path d={a.head} />
    </g>
  );
};

/** An arrow with a head at both ends. */
export const SketchArrow2 = ({
  from,
  to,
  bend,
}: {
  from: [number, number];
  to: [number, number];
  bend?: number;
}) => {
  const f = sketchArrow(from, to, bend, 8);
  const b = sketchArrow(to, from, -(bend ?? 8), 8);
  return (
    <g {...inkProps}>
      <path d={f.line} />
      <path d={f.head} />
      <path d={b.head} />
    </g>
  );
};

/** A down arrow between stacked blocks, drawn by hand. */
export const SketchArrowDown = ({ className }: { className?: string }) => {
  const a = sketchArrow([14, 2], [15, 34], 3, 7);
  return (
    <svg
      viewBox="0 0 30 38"
      aria-hidden
      className={cn("h-9 w-7 text-muted-foreground", className)}
      {...inkProps}
    >
      <path d={a.line} />
      <path d={a.head} />
    </svg>
  );
};

/** A block with a hand-drawn outline around it (no fill). `emphasis` draws the line twice, like going over it again. */
export const SketchBox = ({
  children,
  emphasis,
  seed = 1,
  className,
}: {
  children: ReactNode;
  emphasis?: boolean;
  seed?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  // Draw the outline at the box's real pixel size, so the corners and wobble are never stretched.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("relative px-6 py-5", className)}>
      {size.w > 0 && (
        <svg
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 overflow-visible text-foreground"
          {...inkProps}
        >
          <path d={sketchRect(3, 3, size.w - 6, size.h - 6, seed)} />
          {emphasis && <path d={sketchRect(5, 5.5, size.w - 10, size.h - 11, seed + 3)} />}
        </svg>
      )}
      <div className="relative">{children}</div>
    </div>
  );
};
