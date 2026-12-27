/**
 * Site copy for the code. Source of truth: COPY.md (approved 14 Dec 2026).
 * Change the text there first, then here.
 */

export const nav = {
  // `soon`: the section is not built yet, so the link stays out of the nav until it is (critique F9).
  links: [
    { label: "Process", href: "/#process", id: "process", soon: false },
    { label: "Services", href: "/#services", id: "services", soon: false },
    // a page of its own; on the home page its dot lights over the Agents section
    { label: "Agents", href: "/agents", id: "agents", soon: false },
    // a page of its own; on the home page its dot still lights over the Selected work section
    { label: "Work", href: "/work", id: "work", soon: false },
    { label: "FAQ", href: "/#faq", id: "faq", soon: false },
  ],
  fullName: "Go To Market Experts",
  cta: { label: "Talk to us", href: "#contact" },
  menu: { open: "Open menu", close: "Close menu" },
} as const;

export const hero = {
  headline: { strong: "Ideas, built", soft: "to reach the market." },
  // Approved 14 Dec 2026 (critique F14): speaks to the market expert too.
  lead: "Whether you bring the idea or the market, we test it, prototype it with an engineer at your side, build it fast, and automate the routine once it runs.",
  primary: { label: "Tell us your idea", href: "#contact" },
  secondary: { label: "See how we work", href: "#process" },
  reassurance: "Free 30-min call · No commitment",
  /** Stage card (COPY.md › 01 · Hero). */
  card: { pause: "Pause the stages", tapHint: "Tap again to see this step", stagesLabel: "Six stages, from idea to automation" },
} as const;

export const process = {
  headline: "Six steps from idea to automation.",
  // Approved 14 Dec 2026: clients can join at any step and decide after each one.
  support: "Start at the step you need. You decide after each one.",
  cta: { label: "Tell us your idea", href: "#contact" },
} as const;

export type Artifact = { src: string; w: number; h: number; alt: string };
export type Stage = { n: number; name: string; line: string; artifact?: Artifact };

/**
 * The six stages: polyhedron faces in the hero, nodes in Process (COPY.md › 02).
 * `artifact`: the stage's sketch from the desk series (design/asset-prompts.md › 1). TODO: add
 * /process/discover.jpg, strategy.jpg, build.jpg, launch.jpg, automate.jpg when the team sends them.
 */
export const stages: readonly Stage[] = [
  { n: 1, name: "Discover", line: "We size your audience and revenue before anyone writes code." },
  { n: 2, name: "Strategy", line: "We turn what we learned into a marketing and go-to-market plan." },
  {
    n: 3,
    name: "Prototype",
    line: "Your engineer builds a working prototype with AI tools.", // approved 14 Dec 2026
    artifact: { src: "/fde/sketch.jpg", w: 1264, h: 848, alt: "A pencil sketch of a booking screen on dot-grid paper." },
  },
  { n: 4, name: "Build", line: "We build the full product once real people have tried the prototype." },
  { n: 5, name: "Launch", line: "We launch it with the analytics and advice to understand your users." },
  { n: 6, name: "Automate", line: "We hand your team's repetitive work to workflows and AI agents." },
] as const;

/** 03 · The FDE difference (COPY.md › 03; small cards approved 14 Dec 2026). */
export const fde = {
  headline: "An engineer at your side from day one.",
  large: {
    label: "Forward deployed engineer",
    title: "Prototype first, then build.",
    // approved 14 Dec 2026 (critique F3/F4/F21)
    body: "A forward deployed engineer works with you directly, from the first workshop to launch, and learns your market from you.",
    tag: "Illustration",
    alt: "A pencil sketch of a booking screen on paper, redrawn as a working prototype, then tapped and approved.",
  },
  // approved 14 Dec 2026 (critique F18)
  link: { label: "Talk to an engineer", href: "#contact" },
  cards: [
    { n: "02", title: "Test before the big spend", body: "Real people try a working prototype before the full build is budgeted." },
    { n: "03", title: "One person, no hand-offs", body: "The engineer who learns what you need is the one who builds it." },
    { n: "04", title: "AI speed, human judgement", body: "AI tools speed up the first version. An engineer decides what goes in." },
    // Confirmed 14 Dec 2026: the client owns the code and the product.
    { n: "05", title: "You own what we build", body: "The code and the product are yours from the first line." },
  ],
} as const;

/**
 * 03a · Offer: the four things we sell (COPY.md › 03a; pillars from the owner, 25 Dec 2026). DRAFT copy, awaiting approval.
 * `name` rides along to the contact form. TODO: confirm what the content team covers (scripts, filming, editing, publishing).
 */
export const offer = {
  headline: "Four ways to work with us.",
  lead: "Pick the one you need today. The same team stays with you when you need the next.",
  start: "Start with this",
  tour: { pause: "Pause the tour", play: "Play the tour" },
  items: [
    {
      name: "Forward deployed engineer",
      line: "One engineer joins you, learns your business and ships a first working version with AI tools.",
      who: "Best when you have an idea or a problem, and nobody technical to own it.",
    },
    {
      name: "Build and automate",
      line: "We build the full product, then hand the repetitive work around it to workflows and AI agents.",
      who: "Best when you know what to build, or your team repeats the same work every week.",
      proof: { label: "See the agents", href: "/agents" },
    },
    {
      name: "Vertical AI software",
      line: "Software built around how one industry works: its documents, its rules and its daily jobs.",
      who: "Best when you know a market inside out and general tools don't fit it.",
      proof: { label: "See one for legal teams", href: "/work/collaborative-legal-workspace" },
    },
    {
      name: "Content with a ready team",
      line: "A content team that's already set up plans, makes and publishes your content, so you don't have to hire one.",
      who: "Best when you need to be seen every week and have no one to make it happen.",
    },
  ],
} as const;

export type Member = { name: string; role: string; linkedin: string; photo?: string };
/**
 * 06d · Team (COPY.md › 06d). Links from the LinkedIn tracker, 26 Dec 2026. The section stays off the live
 * site until every member has a role; development shows it with a note. Add only people who agreed to be listed:
 *   { name: "Full name", role: "What they do", linkedin: "https://www.linkedin.com/in/…", photo: "/team/name.jpg" }
 * Photos: square, at least 800px wide, in public/team. Without one, the badge shows the person's initials.
 */
export const team: { headline: string; lead: string; swing: string; members: readonly Member[] } = {
  headline: "The people you'll work with.",
  lead: "No account managers in between. You talk to the people who do the work.",
  swing: "Go on, give one a swing.",
  // Roles from Omid, 26 Dec 2026. Photos sent by Omid (LinkedIn, 400px). TODO: larger originals
  members: [
    { name: "Arash Hajikhani", role: "Founder and CEO", linkedin: "https://www.linkedin.com/in/arash-hajikhani-3b0737434/", photo: "/team/arash-hajikhani.jpg" },
    { name: "Omid Jafari", role: "Product builder", linkedin: "https://www.linkedin.com/in/omid-jafari-dev/", photo: "/team/omid-jafari.jpg" },
    { name: "Madi Moen", role: "Forward deployed engineer", linkedin: "https://www.linkedin.com/in/moein98", photo: "/team/madi-moen.jpg" },
    { name: "Mohadese Moradi", role: "Product designer", linkedin: "https://www.linkedin.com/in/mohadese-moradi-405118b8", photo: "/team/mohadese-moradi.jpg" },
  ],
};

/** 04 · Services (COPY.md › 04; copy, service list and checklists approved 14 Dec 2026). */
export const services = {
  headline: "Hire us for one step, or all six.",
  support: "Every stage is also a service on its own. Start with one and add the next when you are ready.",
  start: "Start with this",
  items: [
    { n: "01", name: "Product strategy", items: ["Discovery workshops", "Audience and market sizing", "Revenue model", "Product roadmap"] },
    { n: "02", name: "Go-to-market", items: ["Positioning", "Marketing plan", "Launch plan", "Channel strategy"] },
    { n: "03", name: "AI prototyping", items: ["Forward deployed engineer", "Working prototypes", "User testing", "Data validation"] },
    { n: "04", name: "Product development", items: ["Web and mobile apps", "Product design and UX", "Backend and integrations", "QA and release"] },
    { n: "05", name: "Analytics and advice", items: ["Product analytics setup", "Dashboards", "Growth advice", "User research"] },
    { n: "06", name: "Automation and AI agents", items: ["Process mapping", "Workflow automation", "AI agents", "Integrations with your tools"] },
  ],
} as const;

/** 05 · Automate (COPY.md › 05; examples approved 14 Dec 2026). All shown as "Example". */
export const automate = {
  headline: "Let the routine run itself.",
  body: "When the business is running, we map the repetitive work and hand it to workflows and AI agents. Fewer manual steps, fewer human errors.",
  hub: "Workflow + AI agent",
  tag: "Example",
  pause: "Pause the examples",
  run: "Run the example",
  inputs: ["New lead", "Order", "Support email", "Invoice"],
  outputs: ["CRM updated", "Reply sent", "Report sent", "Team notified"],
  examples: [
    { steps: ["Fill in the contact's details", "Score the lead", "Draft a reply"], out: [0, 3], result: "The lead is in the CRM, scored, with a reply ready for the team." },
    { steps: ["Check stock", "Book the delivery", "Confirm the order"], out: [1, 2], result: "The customer has a confirmation and the order is in today's report." },
    { steps: ["Sort the question", "Find the answer", "Draft the reply"], out: [1, 3], result: "Routine questions get an answer; the rest reach the team with a summary." },
    { steps: ["Read the invoice", "Match it to the order", "Book it"], out: [2, 3], result: "The invoice is matched, booked and waiting for one approval." },
  ],
} as const;

/** 06 · Results (COPY.md › 06; approved 15 Dec 2026; card stats proposed 15 Dec). Every figure is a sample. TODO: real data. */
export const results = {
  headline: "Know what your users do after launch.",
  support: "This is the kind of dashboard we set up with you. The numbers below are samples, not client results.",
  tag: "Sample",
  cards: [
    {
      id: "activation",
      label: "Activation",
      stat: "12%",
      statNote: "of visitors are active users by week 2",
      caption: "Where new users drop off between sign-up and real use.",
      funnel: [
        { name: "Visited", v: 100 },
        { name: "Signed up", v: 38 },
        { name: "First project", v: 21 },
        { name: "Active in week 2", v: 12 },
      ],
    },
    {
      id: "retention",
      label: "Retention",
      stat: "34%",
      statNote: "of active users still come back in week 12",
      caption: "How many come back, week by week.",
      line: [100, 71, 58, 51, 46, 43, 40, 38, 37, 36, 35, 34],
    },
    {
      id: "time",
      label: "Time saved",
      stat: "32 h",
      statNote: "saved a week by week 8",
      caption: "Hours of repetitive work the automations take over.",
      bars: [4, 7, 11, 15, 19, 24, 28, 32],
    },
  ],
} as const;

/** 07 · FAQ (COPY.md › 07). Only questions with a confirmed answer are listed; the rest wait for the client. */
export const faq = {
  headline: "Questions founders ask us.",
  // proposed 15 Dec 2026, awaiting approval
  aside: { title: "Still have a question?", line: "Ask us on a free 30-min call.", cta: { label: "Talk to us", href: "#contact" } },
  items: [
    {
      q: "What is a forward deployed engineer?",
      a: "An engineer who works directly with you instead of through layers of project managers. They learn what you need, build the first working version with AI tools, and stay involved when the development team takes over.",
    },
    { q: "Who owns the code and the product?", a: "You do. The code and the product are yours from the first line." },
    {
      q: "Do you stay after launch?",
      a: "Yes. We help you read your analytics, advise on growth, and automate the repetitive work once the business is running.",
    },
    { q: "Can I start with just one step?", a: "Yes. Every stage is also a service on its own. Start with the one you need and decide after each step whether to go on." }, // proposed 15 Dec 2026, awaiting approval
    { q: "Do I need a technical co-founder?", a: "No. Your engineer works with you from the first workshop to launch, so you have someone technical on your side from day one." }, // proposed 15 Dec 2026, awaiting approval
    { q: "Is the prototype the final product?", a: "No. The prototype is for testing the idea with real people. Once it works for them, our development team builds the full product." }, // proposed 15 Dec 2026, awaiting approval
    { q: "Do you build mobile apps too?", a: "Yes. We build web and mobile apps, with the product design, backend, integrations, QA and release around them." }, // proposed 15 Dec 2026, awaiting approval
    { q: "What can you automate?", a: "The repetitive work around your product: we map the process, then hand it to workflows and AI agents that connect to the tools you already use." }, // proposed 15 Dec 2026, awaiting approval
    // TODO: confirm, then add: "What does it cost?", "How long until I see a prototype?", "Can you work with my existing team?"
  ],
} as const;

/** 08 · Contact (COPY.md › 08). */
export const contact = {
  headline: "Tell us what you want to build.",
  body: "We work with founders wherever they are. Send a few lines and we'll get back to you.",
  turn: "Go on, turn it.",
  fields: {
    name: { label: "Name", placeholder: "Your name", error: "Please enter your name." },
    email: { label: "Email", placeholder: "you@company.com", error: "Please enter a valid email address." },
    idea: { label: "What's your idea?", placeholder: "A few lines are enough.", error: "Tell us a little about your idea." },
  },
  about: "About",
  removeAbout: "Remove",
  send: "Send",
  sending: "Sending…",
  privacy: "We only use your details to reply to you.",
  success: "Thanks. We'll be in touch soon.",
  failed: "We couldn't send this right now. Please try again in a moment.", // proposed 15 Dec 2026
  // TODO: confirm booking link, then show "Or book a call directly →"
} as const;

/** 09 · Footer (COPY.md › 09). TODO: confirm email, social accounts and legal pages, then add them. */
export const footer = {
  links: [
    { label: "Process", href: "/#process" },
    { label: "Services", href: "/#services" },
    { label: "Agents", href: "/agents" },
    { label: "Work", href: "/work" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "#contact" },
  ],
  top: "Back to top",
  copyright: "© 2026 G2MEX",
} as const;

/** Fit Check (COPY.md › 06b). Approved 15 Dec 2026. */
export const fit = {
  headline: "Are we the right team for you?",
  yes: {
    title: "You're in the right place if…",
    items: [
      "You have an idea and want to know it can earn money before you build it.",
      "You don't have a technical co-founder and need a team that can build.",
      "Your prototype works in a demo but not yet for real users.",
      "You want to launch with numbers to learn from, not guesses.",
      "Your team loses hours every week to work a workflow could do.",
    ],
  },
  no: {
    title: "We're probably not a fit if…",
    items: [
      "You only need a landing page or a marketing site.",
      "You already have a full product team and just need extra hands.",
      "You're looking for the cheapest quote.",
    ],
  },
  close: { line: "Sounds like you?", cta: { label: "Talk to us", href: "#contact" } },
} as const;

/** How we work together (COPY.md › 06c). Approved 15 Dec 2026. */
export const engage = {
  headline: "Only commit when you're sure.",
  lead: "Every step ends with something you can use. You decide whether to take the next one.",
  youGet: "You get",
  steps: [
    {
      n: "01",
      name: "Idea check",
      tag: "Free",
      line: "A call and a short read of your idea: who it's for, the biggest risk, and what to test first.",
      get: "A one-page read of your idea. If you stop here, you owe nothing.",
      level: 0.15,
    },
    {
      n: "02",
      name: "Discovery",
      tag: "Paid when you continue",
      line: "We size your audience and revenue, plan how you reach the market, and scope the prototype.",
      get: "A written plan and a fixed price for the build. Its fee comes off the build if you go ahead.",
      level: 0.45,
    },
    {
      n: "03",
      name: "Build",
      tag: "Fixed price",
      line: "Your engineer builds the prototype, then the full product and the launch, with a demo every week.",
      get: "A launched product. The code is yours from the first line.",
      level: 1,
    },
    {
      n: "04",
      name: "Support",
      tag: "Smaller monthly fee",
      line: "Fixes, updates, help reading your analytics, and automation once the business runs.",
      get: "A team that stays after launch.",
      level: 0.35,
    },
  ],
} as const;

/** Selected work (COPY.md › 06a). The projects live in content/work.ts. */
export const work = {
  headline: "Products we've built.",
  lead: "A few of the products we've taken from idea to launch.",
  all: { label: "See all work", href: "/work" },
  caseLabel: "See the case",
} as const;

/** /work archive and /work/[slug] case pages (COPY.md › Work pages). Approved 15 Dec 2026. */
export const workPages = {
  archive: {
    title: "Work",
    headline: "Products we've built.",
    lead: "The products we've taken from idea to launch, and how we built them.",
  },
  caseStudy: {
    back: "All work",
    overview: "Overview",
    built: "How it was built",
    builtLead: "The work, stage by stage.",
    challenges: "Challenges we solved",
    problem: "The problem",
    solution: "What we did",
    product: "The product",
    next: "Next project",
    play: "Play the stages",
    pause: "Pause the stages",
  },
} as const;

/**
 * 404 (COPY.md › 404). Approved 15 Dec 2026.
 * `image`: the desk-series 404 sketch (design/asset-prompts.md › 2); until it arrives the page draws the broken thread.
 */
export const notFound = {
  title: "Page not found",
  headline: "This page isn't here.",
  line: "The link may be old, or the page has moved. Everything we've built is a click away.",
  home: { label: "Back to home", href: "/" },
  work: { label: "See our work", href: "/work" },
  image: null as null | { src: string; w: number; h: number; alt: string },
};

