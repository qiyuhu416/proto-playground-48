import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Lightbox — the full-screen magnified view of one picture: dimmed backdrop,
 * the picture at its largest, a close button. Click anywhere or press Escape
 * to close. Used by ZoomableImg and ZoomImage so every picture magnifies the
 * same way.
 */
export function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex cursor-zoom-out items-center justify-center bg-foreground/80 p-4 md:p-10"
    >
      <button
        type="button"
        aria-label="Close"
        className="absolute right-4 top-4 rounded-full bg-card p-2 text-foreground shadow-md"
      >
        <X className="h-5 w-5" />
      </button>
      <img
        src={src}
        alt={alt}
        className="max-h-full max-w-full rounded-lg bg-card object-contain"
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body,
  );
}

/**
 * ZoomableImg — a drop-in for <img>: same props, but clicking it opens the
 * Lightbox. Use it for every picture in a case study that is not a link.
 */
export function ZoomableImg({ className, onClick, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <img
        {...props}
        draggable={false}
        onClick={(e) => {
          onClick?.(e);
          setOpen(true);
        }}
        className={cn("cursor-zoom-in", className)}
      />
      {open && <Lightbox src={props.src} alt={props.alt} onClose={() => setOpen(false)} />}
    </>
  );
}
