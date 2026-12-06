import type { DestinationCard } from "@/data/quadrantCards";

export interface Reflection {
  title: string;
  content: string;
  date: string;
  image?: string;
  /** plays instead of `image` (muted, looping, autoplay); `image` stays as the poster */
  video?: string;
  /** extra pictures shown under the text, each with a caption */
  references?: { n: number; title: string; href: string; external?: boolean }[];
  /** one clean picture with a caption, shown under the text */
  figure?: { src: string; caption: string };
  /** a captioned carousel of pictures, shown in the note's modal under the text */
  gallery?: { src: string; caption: string }[];
}

export const REFLECTIONS: Reflection[] = [
  {
    title: "Why I Think Too Abstractly",
    content:
      "Many of my friends have told me that I think too abstractly.\n\nToday I figured out why while looking back at a past course assignment. In Sep 2023, the assignment was to draw 10 conceptual models of one everyday situation: getting up before 7am. Ten ideas, ten shapes: a flowchart, an emotion curve, a pie chart, a Venn diagram, a 2×2, a radar chart, a pyramid.\n\nAlmost every one is a picture of people in general: success rate by weekday, reasons, difficulty levels. I reached for a shape before I had a person.",
    date: "Nov 22, 2026",
    image: "/articles/reflection-conceptual-models.jpg",
    gallery: [
      { src: "/articles/conceptual-model-iteration-1/idea-01.jpg", caption: "1. Get up before 7:00 am on weekdays: a flowchart" },
      { src: "/articles/conceptual-model-iteration-1/idea-02.jpg", caption: "2. Emotion over one morning of alarms: a curve" },
      { src: "/articles/conceptual-model-iteration-1/idea-03.jpg", caption: "3. Success rate to get up by 7:00 am, by day of the week: a line chart" },
      { src: "/articles/conceptual-model-iteration-1/idea-04.jpg", caption: "4. Students who need to get up before 7:00 am: a crowd of people" },
      { src: "/articles/conceptual-model-iteration-1/idea-05.jpg", caption: "5. Reasons why you get up before 7:00 am: a pie chart" },
      { src: "/articles/conceptual-model-iteration-1/idea-06.jpg", caption: "6. Difficulty levels: a Venn diagram of noise, sunlight and a bed" },
      { src: "/articles/conceptual-model-iteration-1/idea-07.jpg", caption: "7. Tools to help get up before 7: a 2×2 of silent/noisy and living/non-living" },
      { src: "/articles/conceptual-model-iteration-1/idea-08.jpg", caption: "8. What you get if you get up around 7: a radar chart" },
      { src: "/articles/conceptual-model-iteration-1/idea-09.jpg", caption: "9. Stages of success: a pyramid from no routine to never failed" },
      { src: "/articles/conceptual-model-iteration-1/idea-10.jpg", caption: "10. Confidence to wake up around 7 over the night: a curve" },
    ],
  },
  {
    title: "The Process Is All You Have",
    content: "Life feels like an endless loop of wanting something, chasing it, getting it, feeling happy for a brief moment, and then finding something new to want. And repeat the loop.  -- me listening to Naval Ravikant on a podcast. ",
    date: "Nov 11, 2026",
    image: "/articles/reflection-22.jpg",
  },
  {
    title: "AGI House",
    content: "Sketching the AGI House scene: a crowd inside the bubble building toward AGI, and a lone figure outside saying 'we're cool too.' What does it take to feel part of the room where the future is being built?",
    date: "Nov 8, 2026",
    image: "/articles/reflection-21.jpg",
  },
  // TODO: placeholder text — swap for the real write-up on each of these.
  {
    title: "That Slide Template Professors Usually Use",
    content: "Slides template professors seem to use a lot -- sitting in a lecture 2 years after I finished college",
    date: "Nov 6, 2026",
    image: "/articles/reflection-15.jpg",
  },
  {
    title: "Academic vs Industry Prototypes",
    content:
      "Prototypes play different roles in academia and in industry. In academia, a prototype is a medium for producing knowledge, and that knowledge usually reaches beyond the prototype itself [1]. In industry, the prototype itself seems to be the goal, so there is more need to iterate on its look and feel until it is visually polished.\n\nAccording to \"What Do Prototypes Prototype?\" [2], a prototype can explore three things: its role, its look and feel, and its implementation.",
    image: "/articles/reflection-16.jpg",
    figure: { src: "/articles/prototype-triangle.png", caption: "What a prototype can prototype: its role, its look and feel, and its implementation (Houde and Hill, 1997)." },
    references: [
      {
        n: 1,
        title:
          "John Zimmerman, Jodi Forlizzi, and Shelley Evenson. 2007. Research through design as a method for interaction design research in HCI. In Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (CHI '07). ACM, 493–502.",
        href: "https://dl.acm.org/doi/10.1145/1240624.1240704",
        external: true,
      },
      {
        n: 2,
        title:
          "Stephanie Houde and Charles Hill. 1997. What do prototypes prototype? In Handbook of Human-Computer Interaction (2nd ed.). Elsevier, 367–381.",
        href: "https://hci.stanford.edu/courses/cs247/2012/readings/WhatDoPrototypesPrototype.pdf",
        external: true,
      },
    ],
  },
  {
    title: "AI as SuperIntelligence (or SuperStupidity)",
    content: "AI = accumulation of the crowd knowledge, which contains and goes beyond both the wisdom and the bias.  \n-- thoughts on the 'super-intelligence or super-stupidity' from Cyborg Lab, MIT",
    date: "Nov 7, 2026",
    image: "/articles/reflection-17.jpg",
  },
  {
    title: "A Little Piece of Everything",
    content: "Interdisciplinarity: Know a little piece of everything to form your own understanding. Each is only a part of of the world.",
    date: "Nov 7, 2026",
    image: "/articles/reflection-19.jpg",
  },
  {
    title: "Knowledge as a Lens, Not the World",
    content: "The formation of knowledge through human-human interactions, including daily convos, lectures, etc. That knowledge then serves as a lense when you perceive the world and interact with the world. You have nowhere else to experience the world other than your mind. Be aware of the limitation/ bias/ etc",
    date: "Nov 7, 2026",
    image: "/articles/reflection-20.jpg",
  },
  {
    title: "My Triangle and Designer Era",
    content: "plz enjoy my triangle and designer and happy first Monday of the week.",
    date: "Aug 24, 2026",
    image: "/articles/reflection-02.png",
  },
  {
    title: "Omakase & Leadership Review",
    content: "'Omakase' is such a creative service design concept that balances unpredictability & delightfulness. So what if we applied that to leadership presentations?",
    date: "Aug 19, 2026",
  },
  {
    title: "Report AI Slop",
    content: "If you tap on the 3-dot button in a LinkedIn post, you'll see an option called 'report AI slop'. Tech & humanity 是两个抱在一起向前滚的球",
    date: "Aug 5, 2026",
  },
  {
    title: "Drawing Models, Staying Okay with Mess",
    content: "I've started intentionally drawing models to journal my work and life. This morning, while I was drawing, I thought of what Jess said: 'Be careful with this urge, because the real world is very likely to be messier.' She's right, not everything can be explained through models. It's interesting how I was taught to be comfortable with messiness throughout the HCI training, yet still find myself seeking that sense of control. It's such a fun, but messy learning experience. Thanks to Mia, Jess, and Skip, who all inspired this very 'INFJ' post.",
    date: "Jul 29, 2026",
    image: "/articles/reflection-03.png",
  },
  {
    title: "Proud of This Error Page",
    content: "Feeling proud about this error page design",
    date: "Jul 29, 2026",
    image: "/articles/reflection-04.png",
    video: "/articles/reflection-04-error-page.mp4",
  },
  {
    title: "Finding a Good GenUI Problem",
    content: "How to find a good problem to answer for new emerging AI concepts (like GenUI/harness/…)? My painpoint is that there is so much to explore, but not all questions are worth the time researching. Some might be temporary issues that may not become issues as models get better; some might not even be 'design problems'. E.g. designers may not be able to explore the 'unpredictability side of GenUI' as the UI templates won't fully address tech limitations. Maybe to explore the use case? Scenario? When error tolerance is low?",
    date: "Jul 26, 2026",
  },
  {
    title: "Vibe Coding for Pure, Useless Fun",
    content: "One good thing about vibe coding is that it enables individualization (not even personalization) for making useless things for pure fun and 三分钟热度的快乐",
    date: "Jul 26, 2026",
    image: "/articles/reflection-05.png",
  },
  {
    title: "Can AI Read the Room?",
    content: "'Reading the room' is such an interesting concept. AI can't do it (yet). But that can be where the value comes from. E.g. the Uber driver's app playing 'plz use your seatbelt' when the human driver doesn't want to remind the passenger. E.g. a note-taking AI pointing out 'ppl spent most of the time discussing but never actually reached alignment.'",
    date: "Jul 26, 2026",
  },
  {
    title: "Staying Current as a Research Participant",
    content: "Keep up w the trend by being a research participant",
    date: "Jun 26, 2026",
  },
  {
    title: "HCI Has Always Been About Relationships",
    content: "'If we look at the evolution of HCI,' Skip Shelly said, 'it's always been about relationships.' Command lines → GUIs → human-AI symbiosis. The next step may be us learning from AI. E.G. isn't 'harness' a framework we should apply to ourselves? We may have spent more time training machines than looking inner self.",
    date: "May 26, 2026",
    image: "/articles/reflection-06.png",
  },
  {
    title: "HCI Becoming CHI",
    content: "'As AI capability goes up, HCI may go down, as there may be no need for H to do the I.' - 'Then where would humans go? Distilled into skill.md?' 'Maybe it's AI that teaches humans how to use it. HCI will become CHI. You see, CHI is so forward-looking even in its name.' (Windy day chat with Manqing Yu, May 4, 2026)",
    date: "May 26, 2026",
  },
  {
    title: "Outsourcing Self-Reflection to AI",
    content: "I used to (and still do) ask AI to help with self-reflection. Now I'm not sure that was truly 'self-reflection'. I might have been outsourcing a process that should actually take time and discomfort. Instant answers feel addictive, but do we really need that efficiency everywhere?",
    date: "Apr 26, 2026",
  },
  {
    title: "Paper Prototyping the LLM",
    content: "Today I tried paper prototyping, with our engineer role-playing the LLM. It was so much fun. And 'making work fun' is thanks to Mia Hu. She taught me to always treat colleagues as *real* humans and lent me this book called 'Today Was Fun' by Bree Groff. I appreciate the people I've met through this job. P.S. - Don't forget about paper prototyping in this vibe-coding era. P.P.S - Service design is getting important in designing AI experiences (not just products). P.P.P.S - Paper prototyping is great for service design",
    date: "Apr 26, 2026",
  },
  {
    title: "Uber's 'Safety Agent' Freaked Me Out",
    content: "I used Uber's safety feature for the first time. Tbh I felt so pissed off when I saw it's named 'Safety Agent.' When I realized I couldn't distinguish between AI and a human, AGI felt scarier than that Uber driver 😅",
    date: "Mar 26, 2026",
    image: "/articles/reflection-08.png",
  },
  {
    title: "Amplified by AI, or Its Agent",
    content: "Note to myself: Either you are amplified by AI, or you become the agent of AI",
    date: "Mar 26, 2026",
  },
  {
    title: "So Many Vibe Coding Posts",
    content: "SO many posts about vibe coding!!! What a vibe",
    date: "Mar 26, 2026",
  },
  {
    title: "It's Okay to Be Slow",
    content: "(During college, an office hour) Qian told me: 'It's okay to be slow, as long as you are on the right track.' (For a long time) I asked 'What is the right track?' (Half a year into my first job) I thought: 'It's the right track as long as I think it is.' (Now) I think: 'It's just the right track if I am willing to take the risk of finding out it's not the right track— but still choose to do it.' The metrics to measure 'right' to me are no longer about what is 'right.' Exciting to see what I think next.",
    date: "Feb 26, 2026",
  },
  {
    title: "Users Designing Their Own UI",
    content: "'User-centered design' + 'Vibe-coding/designing' + 'Generative UI' = users themselves design what they see?",
    date: "Feb 26, 2026",
  },
  {
    title: "Real Innovation Is Never Easy",
    content: "'interfaces are still the same as when chatgpt first launched'… Someone also said that 'another good way to design AI products is to make users not even notice the AI'. Yeah, real innovation is never easy. It takes time, and sometimes a bit of luck?",
    date: "Jan 26, 2026",
  },
  {
    title: "Learning After Effects the Hard Way",
    content: "Learned After Effects to make this animation. Now I truly respect everyone who masters it.",
    date: "Jan 26, 2026",
    image: "/articles/reflection-11.png",
  },
  {
    title: "Try This Prompt",
    content: "Try this prompt and enjoy",
    date: "Jan 26, 2026",
    image: "/articles/reflection-12.png",
  },
  {
    title: "My Elephant (and the Snake)",
    content: "Rewatched 'The Little Prince' — Introducing my elephant, featuring another smaller elephant inside a snake",
    date: "Nov 26, 2025",
    image: "/articles/reflection-13.png",
  },
  {
    title: "A Completely Honest Resume",
    content: "Was thinking of doing an experiment — being completely honest in my resume",
    date: "Nov 26, 2025",
    image: "/articles/reflection-14.png",
  },
  {
    title: "Real QA, or Just a DRI?",
    content: "Is human evaluation of GenAI outputs more about real QA or about having a DRI?",
    date: "Oct 26, 2025",
  },
  {
    title: "Is Creativity Programmable?",
    content: "During today's vibe coding meetup, Brandon Leichty brought up that 'creativity is one of humans' most valuable assets.' Yet, we also admitted that sometimes we just ask ChatGPT for creative ideas -- and it actually does a pretty good job. -- which means creativity might be 'programmable,' as it might follow certain rules (and one rule could be the ability to connect seemingly unrelated things). Sure, humans might be more flexible, but I'd argue against underestimating AI -- such a black box.",
    date: "Oct 26, 2025",
  },
  {
    title: "Maybe AI Already Knows What We Want",
    content: "UX research 🤔 Has the definition of a 'good research question' shifted? Yeah… 'users don't know what they want' — but maybe AI does? Oftentimes I feed AI gibberish, and it somehow understands my 'intend' like magic — or at least makes me feel understood. Maybe this black-box & black-box communication is good enough. Let AI handle that. Some things are okay to remain known-unknowns. Or maybe it's not always better to 'know' exactly what you want— sometimes just 'feeling' good is enough.",
    date: "Aug 26, 2025",
  },
  {
    title: "To Qiyu, on Uncontrollability",
    content: "To my future self, and whoever happens to read this: One question has been in my head while working on a personalization project for AI design: we say we want to 'meet one's need,' and we also say 'meet your need before you know it yourself' ---- So... who defines what we need? Or do we ever truly know it ourselves? So through informal qualitative research (a.k.a. chats) with co-workers, I explored personalization by starting with 'what makes a person a person'. It seems that who we are is shaped by how we interact with others. If I ask, 'what type of person are you?' most people can answer — but often, we use phrases we've heard from others. People like to think we're in control, yet we're constantly, passively absorbing signals from the outside world, then reshaping ourselves to fit what we think we need or who we think we are. The interesting part is the gap between what we want and what actually happens. Maybe that's what uncontrollability is: interactions create uncontrollability, uncontrollability creates emotions, and those emotions are part of what makes us… us 👍. To Qiyu: I can't fully control whether my work will have a lasting impact, or where I'll work next, or where I'll live next. But I allow uncertainty --- so things can go 'out of control' in a controlled way. Life is like a game, and game is more fun when you play it seriously. May we all have fun with our games. 纵一苇之所如, All the best!!!!!!!!!",
    date: "Aug 26, 2025",
  },
  {
    title: "AI ≠ Chatbot",
    content: "When we say 'AI,' how many of us think of a 'chatbot' first?",
    date: "Aug 26, 2025",
  },
  {
    title: "Are We Training AI, or Is It Training Us?",
    content: "The newly launched ChatGPT agent makes me so curious about the future role of humans in HCI. GUIs were originally designed to help humans interact with computers. But humans seem to be interacting less with computers, as multi-agent collaboration increases —especially in tasks like browsing and searching in their demo. So… are we really training the models, or are the models training us—shaping how we work to simply check their outputs? GUI use case/human expectations/multitasking capacity... these may all be changing. 'The emergence of artificial intelligence may lead us to revalue intelligence itself.' — Yuwen Lu, again. And yet, it's still humans who are growing the AI ecosystem (and are learning MCP — thanks to my MLE friends haha)",
    date: "Aug 26, 2025",
  },
  {
    title: "The Weak Robot",
    content: "Interesting. The concept of the 'weak robot' (from ICD-LAB in Japan). One example is a trash-picking bot that asks a human for help (in a well-designed way) when it spots trash, instead of picking it up itself. Some say it fulfills a basic human need: to protect and feel needed. In contrast, an agentic AI project I'm working on aims to have AI complete tasks independently, as much as possible. It's not just us—many emerging AI startups are pushing similar ideas (you see them all over SF, on buses, posters, and ad boards). Zooming out, doesn't the current industry feel like it's in the diverging stage of the double diamond? But I think we'll eventually reach a turning point and start to converge — Yes, AI can do (almost) ANYTHING, but do we really want it to do EVERYTHING? 'Everything can be research.' — Yuwen Lu, 2025, coffee chat @SF",
    date: "Aug 26, 2025",
  },
];

export interface Framework {
  title: string;
  description: string;
}

export const FRAMEWORKS: Framework[] = [
  {
    title: "Analysis-Synthesis Bridge",
    description: "The best model by Hugh Dubberly! It has been helping me intentionally practice \"thinking outside the box\" the mindset",
  },
  {
    title: "Me · Others · Think · Do",
    description: "2×2 is just a cool way to map out the situations and help me see my own \"unknown-unkonwn\"s",
  },
  {
    title: "Double Diamond",
    description: "The designer thinking day 1 model. Ya I hear sometimes it could be \"too theoretical\", but at least it let us know where we are making a leap of faith while we have to.",
  },
  {
    title: "Service Blueprint",
    description: "What are all the stakeholders, what do they do, and how are their actions related to each other. Layer by layer, step by step. Great for service design.",
  },
];

// Each note's own shareable id, derived from its title (unique across all notes):
// "/understand-myself/reflection-notes/list/academic-vs-industry-prototypes".
// Same rule as slugifyTitle in quadrantCards.ts, kept here so this data file
// has no runtime dependency on it.
export function reflectionSlug(note: Pick<Reflection, "title">): string {
  return note.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The card the shared description modal opens for a note — one place, so a
 *  click and a deep link produce the exact same modal (title: note title + date). */
export function reflectionToCard(note: Reflection): DestinationCard {
  return {
    title: `${note.title} · ${note.date}`,
    linkSlug: reflectionSlug(note),
    description: note.content,
    thumbnail: note.image,
    video: note.video,
    references: note.references,
    figure: note.figure,
    gallery: note.gallery,
    x: 0,
    y: 0,
  };
}
