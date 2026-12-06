import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Icons for the small quadrant cards, drawn in the site's own pen style: one thin ink line, no fill.
// Each is a 24 x 24 sketch; the shapes are simple on purpose (a speech bubble, a dice, a flower).

const ICONS: Record<string, ReactNode> = {
  // a question mark
  question: (
    <>
      <path d="M8.2 8.6c-.2-2.6 1.8-4.3 4.1-4.2 2.4.1 4 1.8 3.7 3.8-.3 2.4-3.6 2.9-3.8 5.5" />
      <circle cx="12.1" cy="19" r=".6" />
    </>
  ),
  // two people
  people: (
    <>
      <circle cx="8.6" cy="8.2" r="3" />
      <path d="M3 19.4c.1-3.5 2.4-5.6 5.6-5.6s5.4 2.1 5.5 5.6" />
      <circle cx="16.6" cy="9" r="2.6" />
      <path d="M15.4 14c3 0 5.4 1.9 5.6 5" />
    </>
  ),
  // a speech bubble
  speech: (
    <path d="M12 4.6c4.6 0 8 2.8 8 6.5s-3.3 6.6-8 6.6c-1 0-2-.1-2.9-.4L5 19.6l1.2-3.5C4.8 15 4 13.2 4 11.1c0-3.7 3.3-6.5 8-6.5z" />
  ),
  // a speech bubble with a stroke through it (skip the small talk)
  skip: (
    <>
      <path d="M12 5c4.4 0 7.6 2.6 7.6 6.2s-3.2 6.3-7.6 6.3c-1 0-1.9-.1-2.8-.4L5.3 19.3l1.1-3.3C5 14.9 4.4 13.2 4.4 11.2 4.4 7.6 7.6 5 12 5z" />
      <path d="M5.5 5.2 18.6 18.3" />
    </>
  ),
  // a flower
  flower: (
    <>
      <circle cx="12" cy="9.4" r="1.7" />
      <circle cx="12" cy="5.4" r="2.2" />
      <circle cx="15.9" cy="8.2" r="2.2" />
      <circle cx="14.4" cy="12.7" r="2.2" />
      <circle cx="9.6" cy="12.7" r="2.2" />
      <circle cx="8.1" cy="8.2" r="2.2" />
      <path d="M12 15.4c-.2 2-.1 3.7.3 5.6M12.2 18.6c1.3-1.4 2.6-1.8 4-1.6" />
    </>
  ),
  // an hourglass
  hourglass: (
    <>
      <path d="M6.8 4.6h10.4M6.8 19.4h10.4" />
      <path d="M8 4.8c0 4 4 5 4 7.3s-4 3.4-4 7.3M16 4.8c0 4-4 5-4 7.3s4 3.4 4 7.3" />
    </>
  ),
  // two lines that cross (random)
  shuffle: (
    <>
      <path d="M3.8 7.4c5 0 8 9.4 13.6 9.4M3.8 16.8c5 0 8-9.4 13.6-9.4" />
      <path d="m15.8 4.6 3.1 2.8-3 2.9M15.8 13.7l3.1 2.9-3 2.8" />
    </>
  ),
  // a shop with an awning
  store: (
    <>
      <path d="M4.4 10.2 6 4.9h12l1.6 5.3c0 1.4-1 2.3-2.2 2.3s-1.9-.9-2.6-1.9c-.6 1-1.5 1.9-2.8 1.9s-2.2-.9-2.8-1.9c-.7 1-1.4 1.9-2.6 1.9s-2.2-1-2.2-2.3z" />
      <path d="M6.2 13v6.5h11.6V13M10.2 19.4v-4h3.6v4" />
    </>
  ),
  // a calendar
  calendar: (
    <>
      <path d="M4.9 6.4c4.7-.3 9.5-.3 14.2 0v13.1c-4.7.3-9.5.3-14.2 0z" />
      <path d="M4.9 10.4h14.2M8.4 4v3M15.6 4v3" />
      <circle cx="9" cy="14" r=".5" />
      <circle cx="12" cy="14" r=".5" />
      <circle cx="15" cy="14" r=".5" />
    </>
  ),
  // a cookie
  cookie: (
    <>
      <path d="M12 4c.4 1.6 1.6 2.6 3.4 2.6.3 1.8 1.4 3 3.2 3.3.2 5.3-3.1 10.3-6.6 10.3C8.2 20.2 4 16.5 4 12 4 7.6 7.5 4 12 4z" />
      <circle cx="9" cy="10" r=".7" />
      <circle cx="13.6" cy="13.4" r=".7" />
      <circle cx="9.4" cy="15.4" r=".7" />
    </>
  ),
  // a microphone
  mic: (
    <>
      <path d="M12 4.2a2.8 2.8 0 0 0-2.8 2.8v4.1a2.8 2.8 0 0 0 5.6 0V7A2.8 2.8 0 0 0 12 4.2z" />
      <path d="M6.6 11c0 3.2 2.4 5.5 5.4 5.5s5.4-2.3 5.4-5.5M12 16.6v3.4M9 20h6" />
    </>
  ),
  // a die (the board game)
  dice: (
    <>
      <path d="M5.2 6.4c4.6-.4 9-.4 13.6 0v11.2c-4.6.4-9 .4-13.6 0z" />
      <circle cx="9" cy="10" r=".7" />
      <circle cx="15" cy="10" r=".7" />
      <circle cx="12" cy="12" r=".7" />
      <circle cx="9" cy="14.2" r=".7" />
      <circle cx="15" cy="14.2" r=".7" />
    </>
  ),
  // a clipboard
  clipboard: (
    <>
      <path d="M7.2 5.6c3.2-.3 6.4-.3 9.6 0v13.9c-3.2.3-6.4.3-9.6 0z" />
      <path d="M10 4.2h4v2.8h-4zM9.6 11h4.8M9.6 14.4h4.8" />
    </>
  ),
  // an app-store style tile: rounded square with the three-stroke "A" (a generic sketch, not Apple's logo)
  appstore: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.2" />
      <path d="M9.2 16.4 14.4 7.6" />
      <path d="M14.6 16.4 9.4 7.6" />
      <path d="M8 13.2h8" />
    </>
  ),
  // a heart: empathy
  gameswitch: (
    <path d="M12 19.4c-5-3.3-7.6-6.2-7.6-9.3 0-2.2 1.7-3.9 3.9-3.9 1.5 0 2.9.8 3.7 2.1.8-1.3 2.2-2.1 3.7-2.1 2.2 0 3.9 1.7 3.9 3.9 0 3.1-2.6 6-7.6 9.3z" />
  ),
  // an eye: what people notice
  loadingeye: (
    <>
      <path d="M2.6 12c2.3-3.8 5.5-5.7 9.4-5.7s7.1 1.9 9.4 5.7c-2.3 3.8-5.5 5.7-9.4 5.7S4.9 15.8 2.6 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  // a bowl with steam
  bowl: (
    <>
      <path d="M4 11.4c5.3.3 10.7.3 16 0 0 4.4-3.5 7.2-8 7.2s-8-2.8-8-7.2z" />
      <path d="M9 8.6c0-1.6 1.1-1.6 1.1-3.2M13.8 8.6c0-1.6 1.1-1.6 1.1-3.2" />
    </>
  ),
  // a page
  page: (
    <>
      <path d="M7 4.3h6.8L18 8.5v11.2c-3.7.3-7.3.3-11 0z" />
      <path d="M13.8 4.5v4h4M9.6 13h4.8M9.6 16.2h4.8" />
    </>
  ),
  // code: < / >
  code: <path d="M9.2 7.6 4.2 12l5 4.4M14.8 7.6l5 4.4-5 4.4M13.4 5.8l-2.8 12.4" />,
};

/** Which icon each small card uses, by card title. Anything unlisted gets a page. */
const BY_TITLE: Record<string, string> = {
  "Ask Harsh Questions": "question",
  "Call Out the Elephant in the Room": "people",
  "Timing and Tone in Agent Communication": "speech",
  "Skip the Small Talk": "skip",
  "Break the Meaning": "flower",
  "Break the Time Limit": "hourglass",
  "Break the Control": "shuffle",
  "Friends' Marketplace": "store",
  "Events I've Hosted @ Apple": "calendar",
  "Snack Website": "cookie",
  "Guest on a Podcast w/ Professors & Alumni": "mic",
  "Empathy, Uncontrollability, and Game": "gameswitch",
  "Service Design for Smart Loading Zones": "loadingeye",
  "Building Community Through Food": "appstore",
};

export function SketchIcon({ name, title, className }: { name?: string; title?: string; className?: string }) {
  const key = name ?? (title ? BY_TITLE[title] : undefined) ?? "page";
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-8 w-8 text-foreground", className)}
    >
      {ICONS[key] ?? ICONS.page}
    </svg>
  );
}
