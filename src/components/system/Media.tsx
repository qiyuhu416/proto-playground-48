import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Media — image or video inside a modal.
 * Mirrors the Figma component "Media" (Kind=media):
 *   width    "column" | "wide"   column = the text column; wide = breaks out of it
 *   caption  Show caption toggle (pass a caption to show it)
 *
 * Every media is capped at 60vh tall (it scales down, never crops taller)
 * and has no border option.
 *
 * "wide" needs a `@container` ancestor (ArticleLayout provides one): it grows to
 * 80% of the modal width, never narrower than the column, capped at 1280px.
 */
/**
 * A video cropped by `cropLeft` / `cropTop` can't use the browser's own controls (they would span the
 * whole oversized video and be cut off at the left), so it gets this small bar: play/pause + a seek
 * slider, shown while hovering or focusing the frame.
 */
function CroppedVideo({
  src,
  alt,
  style,
}: {
  src: string;
  alt: string;
  style: React.CSSProperties;
}) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        className="absolute bottom-0 right-0 max-w-none object-cover"
        style={style}
        autoPlay
        loop
        muted
        playsInline
        aria-label={alt}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          setProgress(v.duration ? v.currentTime / v.duration : 0);
        }}
      />
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-md bg-card/90 px-3 py-2 opacity-0 shadow-sm transition-opacity duration-150 focus-within:opacity-100 group-hover/media:opacity-100">
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play" : "Pause"}
          className="flex size-5 shrink-0 items-center justify-center text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            </svg>
          )}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={progress}
          aria-label="Seek"
          onChange={(e) => {
            const v = ref.current;
            if (v && v.duration) v.currentTime = Number(e.target.value) * v.duration;
          }}
          className="h-1 w-full cursor-pointer accent-foreground"
        />
      </div>
    </>
  );
}

export interface MediaProps {
  src: string;
  alt: string;
  type?: "image" | "video";
  /** video that autoplays, loops, muted — reads like an animated screenshot */
  animated?: boolean;
  width?: "column" | "wide";
  /** fixed frame ratio (e.g. 1.78); omit to use the file's own ratio */
  aspectRatio?: number | string;
  /**
   * Cut this fraction off the LEFT of the picture (0.3 = hide the left 30%) and keep
   * the rest — top, right and bottom — fully visible. Pair with an `aspectRatio` of
   * (native ratio x (1 - cropLeft)) so the frame hugs what is left. Videos cropped
   * this way have no native controls — use with `animated`.
   */
  cropLeft?: number;
  /** Same idea for the TOP edge (0.05 hides the top 5%); frame ratio = native x (1 - cropLeft) / (1 - cropTop). */
  cropTop?: number;
  caption?: React.ReactNode;
  className?: string;
}

export function Media({
  src,
  alt,
  type = "image",
  animated = false,
  width = "column",
  aspectRatio,
  cropLeft,
  cropTop = 0,
  caption,
  className,
}: MediaProps) {
  const frame = cn("mx-auto block h-auto max-h-[60vh] w-full rounded-lg bg-muted object-contain");
  // With a fixed frame ratio, cap the WIDTH (60vh x ratio) instead of the height, so the frame keeps
  // its exact ratio and every frame of the same ratio ends up the same size — a height cap alone
  // squashed plain media but not the cropped wrapper, so they came out different heights.
  const style = aspectRatio
    ? { aspectRatio: String(aspectRatio), maxWidth: `calc(60vh * ${Number(aspectRatio)})` }
    : undefined;

  return (
    <figure
      className={cn(
        "m-0",
        width === "wide" && "relative left-1/2 w-[max(100%,min(80cqw,1280px))] -translate-x-1/2",
        className,
      )}
    >
      {(cropLeft && cropLeft > 0) || cropTop > 0 ? (
        <div
          className="group/media relative mx-auto w-full overflow-hidden rounded-lg bg-muted"
          style={style ?? { aspectRatio: "16 / 9" }}
        >
          {/* the media is wider than the frame by 1/(1 - cropLeft), pinned to the right and bottom edges */}
          {type === "video" ? (
            <CroppedVideo
              src={src}
              alt={alt}
              style={{
                width: `${100 / (1 - (cropLeft ?? 0))}%`,
                height: `${100 / (1 - cropTop)}%`,
              }}
            />
          ) : (
            <img
              src={src}
              alt={alt}
              draggable={false}
              className="absolute bottom-0 right-0 max-w-none object-cover"
              style={{
                width: `${100 / (1 - (cropLeft ?? 0))}%`,
                height: `${100 / (1 - cropTop)}%`,
              }}
            />
          )}
        </div>
      ) : type === "video" ? (
        <video
          src={src}
          className={frame}
          style={style}
          controls
          controlsList="nodownload"
          {...(animated && { autoPlay: true, loop: true, muted: true })}
          playsInline
        />
      ) : (
        <img src={src} alt={alt} className={frame} style={style} draggable={false} />
      )}
      {caption && (
        <figcaption className="mt-4 text-sm leading-5 text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}
