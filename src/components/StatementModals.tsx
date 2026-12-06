import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The text of two documents, as modal bodies the landing page can open:
// - PersonalStatementBody: "who is Qiyu" — opened by the "Qiyu as Human" card and the "me" circle.
// - StatementOfPurposeBody: opened by each hoverable line of the hero diagram, scrolled and
//   highlighted to the passage that line is about.
// Wherever the text mentions something that has its own page in this site, it links there.

const linkClass = "underline underline-offset-4 decoration-border hover:decoration-foreground";

/** A link to another page in this site (same tab; the landing page opens the right card from the path). */
const SiteLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className={linkClass}>
    {children}
  </a>
);

const ExternalA = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children}
  </a>
);

export type RefItem = { n: number; title: ReactNode; href: string; external?: boolean };

/**
 * A footnote marker. Clicking it goes straight to the page it cites (same tab for pages of this
 * site, new tab for other sites); the same numbered entry is listed again under "References"
 * at the bottom of the modal, so a reader can click through in the text or scan them all there.
 */
const Ref = ({ n, list = REFERENCES }: { n: number; list?: RefItem[] }) => {
  const item = list.find((r) => r.n === n);
  if (!item) return null;
  return (
    <a
      href={item.href}
      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-destructive no-underline hover:underline"
    >
      [{n}]
    </a>
  );
};

/** The numbered list of everything cited above. */
export const ReferenceList = ({ title, list }: { title: string; list: RefItem[] }) => (
  <div className="mt-section border-t border-border pt-paragraph">
    <h3 className="m-0 mb-related text-base font-semibold">{title}</h3>
    <ol className="m-0 flex list-none flex-col gap-related p-0 text-base leading-6">
      {list.map((r) => (
        <li key={r.n}>
          <span className="text-destructive">[{r.n}]</span>{" "}
          {r.external ? (
            <ExternalA href={r.href}>{r.title}</ExternalA>
          ) : (
            <SiteLink href={r.href}>{r.title}</SiteLink>
          )}
        </li>
      ))}
    </ol>
  </div>
);

/** Turns "[1]" markers inside a plain string into the same red, linked footnote markers used everywhere else. */
export const renderWithRefs = (text: string, list: RefItem[]): ReactNode[] =>
  text.split(/(\[\d+\])/g).map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/);
    return m ? <Ref key={i} n={Number(m[1])} list={list} /> : part;
  });

/** Underlined link text plus its numbered marker, both going to the same page. */
const Cited = ({ n, list = REFERENCES, children }: { n: number; list?: RefItem[]; children: ReactNode }) => {
  const item = list.find((r) => r.n === n);
  return (
    <>
      {item &&
        (item.external ? (
          <ExternalA href={item.href}>{children}</ExternalA>
        ) : (
          <SiteLink href={item.href}>{children}</SiteLink>
        ))}
      <Ref n={n} list={list} />
    </>
  );
};

// Where each reference lives in this site (the original PDF links to the old site's paths).
const REFERENCES: RefItem[] = [
  { n: 1, title: "AI-Assisted Self-Reflection Platform", href: "/grow-myself/cut-to-the-chase" },
  { n: 2, title: "Conceptual Model of Who Qiyu Is", href: "/understand-myself/qiyu-as-human" },
  {
    n: 3,
    title: "Personal Prototype to Address Mismatches in Understanding",
    href: "/grow-myself/call-out-the-elephant-in-the-room",
  },
  {
    n: 4,
    title: (
      <>
        <em>Hello Humans.</em> A Series of Everyday Social Experiments
      </>
    ),
    href: "/understand-others/hello-humans",
  },
  {
    n: 5,
    title: (
      <>
        <em>Hello Humans:</em> Open Invitation Whoever You Are
      </>
    ),
    href: "https://lnkd.in/p/g_NPvDAX",
    external: true,
  },
  {
    n: 6,
    title: "List of Assumptions I Want to Break",
    href: "/understand-others/assumptions-to-break",
  },
  {
    n: 7,
    title: <em>Hello Humans: Flowers at Alamo Square.</em>,
    href: "/understand-others/break-the-meaning",
  },
  {
    n: 8,
    title: "Collection of Smaller Conceptual Drawings",
    href: "/understand-myself/reflection-notes/list",
  },
];

export function PersonalStatementBody() {
  return (
    <div className="flex flex-col gap-paragraph text-base leading-7 md:text-lg md:leading-8">
      <p className="m-0 font-semibold">
        “If conceptual models are the tools through which I see the world, how do I recognize their
        limitations from within them?”
      </p>
      <p className="m-0">
        My “interviewer-self” asked me this question through an{" "}
        <Cited n={1}>AI-assisted self-reflection platform</Cited> I built to better understand
        myself.
      </p>
      <p className="m-0">
        Looking back at my decision to move from computer science to HCI, I realize that I've always
        valued the human part of HCI. I think <strong>humans are magical.</strong> We're diverse,
        sometimes hard to understand, and somehow that makes us even more interesting.
        People-watching is one of my favorite things, and I don't always do it intentionally. My
        attention naturally goes to what people say, what they do, how they behave, and the “vibes”
        I can't quite describe in words.
      </p>
      <p className="m-0">
        I people-watch myself, too. Through this, I've noticed how often I use conceptual models to
        organize the many observations going into my head. Models help me see how things relate and
        understand the bigger picture. I also find drawings less restrictive than words when
        communicating abstract ideas.
      </p>
      <p className="m-0">
        I also build <Cited n={2}>a model to represent who I am</Cited>.
      </p>
      <p className="m-0">
        I used to be quite proud of my ability to think conceptually, but Prof. Jessica Hammer once
        told me during our independent research, “Be careful of this urgency to model everything.
        The real world tends to be much messier.” It took me <Cited n={3}>quite a few experiences</Cited> to understand what she meant. When a model broke, my first instinct was to look for missing
        variables and build a better model. Over time, I realized that models are high-level
        abstractions, yet human differences often lie in the very details I abstract away. However,
        how might I discover my own unknown unknowns?
      </p>
      <p className="m-0">
        Inspired by research through design, I started treating parts of my life as prototypes. I
        wanted to stay longer in the diverging phase of the Double Diamond: observe more, talk to
        more people, and collect experiences. I developed two approaches through a series of casual
        projects called <Cited n={4}>“Hello Humans”</Cited>.
      </p>
      <ul className="m-0 flex list-disc flex-col gap-related pl-6">
        <li>
          <strong>Unstructured explorations for assumption discovery.</strong> I left a notebook in
          the common area at work where anyone could write whatever came to mind. I chat with people
          wherever I happen to meet them, for example the company shuttle drivers. I also made a{" "}
          <Cited n={5}>scheduling link</Cited> publicly available to anyone interested in having a
          conversation, regardless of who they are.
        </li>
        <li>
          <strong>Semi-structured explorations for assumption challenging.</strong> I identify{" "}
          <Cited n={6}>existing assumptions</Cited> and design experiences to practice letting go of them.
          For example, in one experiment of “let go of the meaning,” a friend and I grabbed two
          kitchen chairs, found a spot in Alamo Square in San Francisco, and just{" "}
          <Cited n={7}>handed flowers to strangers</Cited>.
        </li>
      </ul>
      <p className="m-0">
        These experiments haven't made me stop creating conceptual models. Instead of creating one
        big model that explains everything, I now make <Cited n={8}>lots of little drawings</Cited>, knowing that they can always be redrawn.
      </p>
      <p className="m-0">I still make models.</p>
      <p className="m-0">
        I still think humans are complicated. And more magical than I thought. I want to keep
        learning about them.
      </p>
      <p className="m-0">I want humans to keep breaking my models.</p>

      <ReferenceList title="References & Personal Explorations" list={REFERENCES} />
    </div>
  );
}

const SOP_REFERENCES: RefItem[] = [
  {
    n: 1,
    title: "Timing and Tone in Agent Communication",
    href: "/grow-myself/how-robots-join-the-conversation",
  },
  {
    n: 2,
    title: "AI Affiliation in Eldercare",
    href: "/grow-myself/designing-for-conversations-that-earn-trust",
  },
  {
    n: 3,
    title: "Cut to the Chase: my AI-assisted self-reflection setup",
    href: "/grow-myself/cut-to-the-chase",
  },
  {
    n: 4,
    title: "Call Out the Elephant in the Room",
    href: "/grow-myself/call-out-the-elephant-in-the-room",
  },
  { n: 5, title: "Ask Harsh Questions", href: "/grow-myself/inquiry" },
  {
    n: 6,
    title: "Book a chat with me",
    href: "https://calendly.com/qiyuhu/new-meeting",
    external: true,
  },
];

/** Which passage of the Statement of Purpose a hero line points to. */
export type SopFocus = "behavior" | "interpretation" | "response" | "cognition";

/** A passage that is scrolled into view and highlighted when it is the one the opened line is about. */
const Passage = ({
  id,
  focus,
  className,
  children,
  as: Tag = "p",
}: {
  id: SopFocus;
  focus?: SopFocus;
  className?: string;
  children: ReactNode;
  as?: "p" | "li";
}) => {
  const ref = useRef<HTMLElement>(null);
  const on = focus === id;
  useEffect(() => {
    if (on) ref.current?.scrollIntoView({ behavior: "auto", block: "center" });
  }, [on]);
  return (
    <Tag
      ref={ref as never}
      className={cn(
        // A whole highlighted passage gets a thin side line, not a background: the line is always
        // there (transparent) so the text never shifts when it lights up.
        "m-0 -ml-4 border-l-[3px] border-transparent pl-[13px] transition-colors duration-200",
        on && "border-highlight",
        className,
      )}
    >
      {children}
    </Tag>
  );
};

export function StatementOfPurposeBody({ focus }: { focus?: SopFocus }) {
  return (
    <div className="flex flex-col gap-paragraph text-base leading-7 md:text-lg md:leading-8">
      <p className="m-0 font-semibold">Hello, stranger. Nice to meet you through this site.</p>
      <p className="m-0">
        Here is what I keep coming back to. We all experience the world through our own minds, yet
        how we understand ourselves is shaped by the people around us. So I wonder: what if AI
        didn't only try to understand us, but helped us understand ourselves, and each other?
      </p>
      <p className="m-0">
        Three things pull me in. I'm curious about <strong>human psychology</strong>. I like to
        explore that curiosity by <strong>building things</strong> and seeing what people do with
        them. And I want to make something useful where humans and AI{" "}
        <strong>work and think together</strong>. I started as an engineer, became a UX designer,
        and now prototype AI interactions at Apple R&amp;D.
      </p>
      <Passage id="behavior" focus={focus}>
        I got here through robots. First I played with how a robot's pitch, volume and word choice
        change the emotions people read into it. Then I watched people and robots talk, frame by
        frame, and noticed that a small thing like a smile can mean very different things depending
        on the moment. <Ref n={1} list={SOP_REFERENCES} /> Later I worked on how a robot in
        eldercare could show whose side it is on without losing trust, by interviewing people,
        sketching scenarios and sorting what I heard. <Ref n={2} list={SOP_REFERENCES} />
        My questions slowly shifted from how people read one AI interaction to what a long
        relationship with an AI does to the person.
      </Passage>
      <p className="m-0">
        Along the way I fell for making things as a way to find out. I once built a board game to
        see how feeling out of control in a group changes empathy for people living in poverty. I
        added friction on purpose, because friction is where people start to reflect. What I took
        from it: make each prototype only as polished as the question needs, and let it teach you
        something beyond itself.
      </p>
      <p className="m-0">
        I also learned how little I can see from the outside. In eldercare I thought a decision tree
        could say when a robot should change its stance. Then the field work showed me things I
        didn't know I didn't know: family, closeness to caregivers, personality. Even long studies
        catch only a slice of someone's day. So I wonder about research that keeps learning about
        each person as their life changes.
      </p>
      <Passage id="cognition" focus={focus}>
        So I started with the person I can observe the most: me. With Claude Code and my notes, I
        built different digital versions of myself to talk to.{" "}
        <Cited n={3} list={SOP_REFERENCES}>
          <span className="font-mono text-[0.9em] font-medium text-success">/researcher-self</span>
        </Cited>{" "}
        interviews me with scenarios when I feel lost, to find what I actually need.{" "}
        <Cited n={3} list={SOP_REFERENCES}>
          <span className="font-mono text-[0.9em] font-medium text-success">/rational-self</span>
        </Cited>{" "}
        steps in when I'm chasing short-term recognition over what I said I wanted long-term. It
        works, and that is what worries me a little: as the AI pointed out things I'd missed, I
        started handing it more decisions. Am I building my own judgment, or slowly adopting its
        judgment of me?
      </Passage>
      <p className="m-0">
        That question gave me a picture. I think of self and others as a loop: I express something,
        someone interprets it, they respond, and I take that in. When the “other” is AI instead of a
        person,{" "}
        <strong>
          its interpretation and response (lines 2 and 3) are things I can design, and they loop
          back into how I think and what I say (lines 4 and 1).
        </strong>{" "}
        Two ideas live there for me:
      </p>
      <figure className="m-0 flex flex-col gap-related">
        <img
          src="/articles/self-others-cycle.png"
          alt="Figure 1: a cycle between self and others. Line 1, expression, goes from self to others; line 2, interpretation, and line 3, response, come back from others; line 4, internalization, closes the loop in self. Lines 2 and 3 are red."
          draggable={false}
          className="h-auto w-full rounded-lg"
        />
        <figcaption className="text-sm leading-5 text-muted-foreground">
          Figure 1. My drawing of the self–others loop. When others = AI, lines 2–3 become design
          material that shapes how we think (line 4 onward).
        </figcaption>
      </figure>
      <ul className="m-0 flex list-disc flex-col gap-paragraph pl-6">
        <Passage as="li" id="interpretation" focus={focus}>
          <strong>AI that notices what I can't.</strong> With my permission, an AI could see my
          context across apps and months, and might spot patterns that I can't find by reflecting
          alone. How could we work out what it sees together, and how much of it would I end up
          believing about myself?
        </Passage>
        <Passage as="li" id="response" focus={focus}>
          <strong>AI that is impolite, but helpful.</strong> Politeness keeps people close, but it
          also stops us from saying or asking certain things. An AI doesn't have to follow those
          rules. It could{" "}
          <Cited n={4} list={SOP_REFERENCES}>
            call out the elephant in the room
          </Cited>{" "}
          or{" "}
          <Cited n={5} list={SOP_REFERENCES}>
            ask the question I'm avoiding
          </Cited>
          . When does that help me reflect, and when does it just make me uncomfortable?
        </Passage>
      </ul>
      <p className="m-0">
        If I had to sum up my path: I've built to understand people, and I've tried to understand
        people to build better things. I still don't have a formula for it. A computer history
        museum volunteer once told me, “There is no fixed formula for innovation, but curiosity
        about humanity and technology is important regardless of time.” I'm holding on to that.
      </p>
      <p className="m-0 font-semibold">
        Human-human interaction is always more fun than human-computer interaction, so feel free to
        reach out by{" "}
        <ExternalA href="https://calendly.com/qiyuhu/new-meeting">booking a chat</ExternalA>
        <Ref n={6} list={SOP_REFERENCES} />.
      </p>
      <ReferenceList title="References" list={SOP_REFERENCES} />
    </div>
  );
}
