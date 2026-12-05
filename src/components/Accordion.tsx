import { useEffect, useId, useRef, useState, ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/system/Eyebrow";

interface AccordionItemProps {
  title: string;
  /** Optional small label above the title (e.g. a research stage). Renders the stage on line 1 and the title on line 2. */
  stage?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  /** Keep the content mounted while closed so headings inside stay findable by the TOC (which opens the item on click). */
  keepMounted?: boolean;
}

interface AccordionProps {
  items: AccordionItemProps[];
  keepMounted?: boolean;
}

export function AccordionItem({ title, stage, children, defaultOpen = false, keepMounted = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  // The TOC asks the item that contains a heading to open before it scrolls there.
  useEffect(() => {
    if (!keepMounted) return;
    const onReveal = (e: Event) => {
      const el = (e as CustomEvent<HTMLElement>).detail;
      if (el && panelRef.current?.contains(el)) setIsOpen(true);
    };
    window.addEventListener("toc:reveal", onReveal);
    return () => window.removeEventListener("toc:reveal", onReveal);
  }, [keepMounted]);

  const body = (
    <div className="accordion-body pb-paragraph pt-related text-foreground [&>p]:mb-paragraph [&>ul]:mb-paragraph [&>ol]:mb-paragraph">
      {children}
    </div>
  );

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        data-accordion-header
        aria-controls={panelId}
        className={cn(
          // open header sticks to the top of the viewport until its item scrolls out
          "w-full flex items-center justify-between pt-4 px-0 text-left hover:text-muted-foreground transition-colors",
          isOpen ? "sticky top-0 z-10 bg-background pb-tight" : "pb-4",
        )}
      >
        <span className="flex flex-col items-start gap-1">
          {stage && <Eyebrow>{stage}</Eyebrow>}
          <span className="accordion-title font-overusedGrotesk text-lg font-semibold leading-7 text-foreground">
            {title}
          </span>
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <ChevronDown className="h-5 w-5 text-subtle-foreground" />
        </motion.div>
      </button>

      {keepMounted ? (
        <motion.div
          ref={panelRef}
          id={panelId}
          initial={false}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="overflow-hidden"
          inert={!isOpen}
        >
          {body}
        </motion.div>
      ) : (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              id={panelId}
              className="overflow-hidden"
            >
              {body}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

/** Sub-title inside accordion content (v2: ArticleLead style, 20/28 medium; the accordion title is ArticleHeading3). */
export const AccordionSubtitle = ({ children }: { children: ReactNode }) => (
  <h4 className="accordion-subtitle mb-related mt-section font-overusedGrotesk text-lg font-semibold leading-7 text-foreground first:mt-0">
    {children}
  </h4>
);

export function Accordion({ items, keepMounted }: AccordionProps) {
  return (
    <div className="space-y-0">
      {items.map((item, index) => (
        <AccordionItem key={index} title={item.title} stage={item.stage} defaultOpen={item.defaultOpen} keepMounted={keepMounted}>
          {item.children}
        </AccordionItem>
      ))}
    </div>
  );
}
