/**
 * Marketing agents (COPY.md › Agents · marketing leads; research in design/agents-research.md).
 * DRAFT, awaiting approval (20 Dec 2026). Every agent, source and tool: TODO: confirm with the team.
 * Every `out` value and `result` is a sample shown with the "Sample" tag. TODO: real data.
 * Edit the workflows here; COPY.md holds the page copy around them.
 * 21 Dec 2026: grouped into areas and segments (design/agents-taxonomy.md); 38 more agents in agents-catalog.ts.
 */
import { catalog } from "./agents-catalog";

export type AreaId = "marketing" | "strategy" | "development";
export type SegmentId =
  | "analysis" | "competitors" | "discovery" | "leadgen" | "capture" | "content"
  | "gtm" | "research" | "reporting"
  | "testing" | "delivery" | "monitor";
export type Icon =
  | "question" | "globe" | "grid" | "compare" | "rank" | "doc" | "person" | "clock" | "eye" | "filter" | "target"
  | "search" | "user" | "layers" | "list" | "scan" | "pen" | "check" | "mail" | "chat" | "db" | "bell" | "calendar" | "link" | "spark"
  | "trend" | "tag" | "megaphone" | "star" | "trophy" | "signal" | "browser" | "idcard" | "puzzle" | "gauge" | "refresh" | "split"
  | "hash" | "pie" | "flag" | "compass" | "send" | "magnet" | "play" | "map" | "quote" | "rocket" | "mic" | "inbox"
  | "coin" | "clipboard" | "image" | "bug" | "code" | "book" | "box" | "alert" | "pulse" | "route" | "branch" | "screen";
/** trigger starts the run · agent does the work · check verifies · output is what it makes · person is where your team steps in */
export type StepKind = "trigger" | "agent" | "check" | "output" | "person";
export type Step = { kind: StepKind; icon: Icon; name: string; does: string; from?: readonly string[]; out?: string };
export type Agent = {
  slug: string;
  name: string;
  segment: SegmentId;
  /** the agent's own mark in lists and cards */
  icon: Icon;
  line: string;
  person: string;
  result: string;
  reads: readonly string[];
  writes: readonly string[];
  steps: readonly Step[];
};

/** Areas and their segments (design/agents-taxonomy.md; team meeting 21 Dec 2026). Marketing is the focus. */
export const areas: readonly { id: AreaId; icon: Icon; name: string; line: string; focus?: boolean }[] = [
  { id: "marketing", icon: "target", name: "Marketing", line: "Agents that bring you leads: from knowing the market to the warm reply your team picks up.", focus: true },
  { id: "strategy", icon: "list", name: "Strategy", line: "Agents that plan your go-to-market and learn from your customers." },
  { id: "development", icon: "layers", name: "Development", line: "Agents that test, ship and watch your product." },
];

export const segments: readonly { id: SegmentId; area: AreaId; icon: Icon; name: string; line: string }[] = [
  { id: "analysis", area: "marketing", icon: "pie", name: "Market analysis", line: "Know who to sell to, and how big the chance is." },
  { id: "competitors", area: "marketing", icon: "flag", name: "Competitor intelligence", line: "Know what your competitors are doing, and where you can win." },
  { id: "discovery", area: "marketing", icon: "compass", name: "Discovery", line: "Find the companies most likely to buy, and the person to talk to." },
  { id: "leadgen", area: "marketing", icon: "send", name: "Lead generation", line: "Start the conversation with a reason to talk." },
  { id: "capture", area: "marketing", icon: "magnet", name: "Lead capture and nurture", line: "Answer every lead fast, and never let one go cold." },
  { id: "content", area: "marketing", icon: "play", name: "Content and visibility", line: "Get found where your buyers look: feeds, search and AI answers." },
  { id: "gtm", area: "strategy", icon: "route", name: "Go-to-market", line: "Turn what you know into a plan, a message and a launch." },
  { id: "research", area: "strategy", icon: "chat", name: "Customer research", line: "Hear what your customers say, at scale." },
  { id: "reporting", area: "strategy", icon: "rank", name: "Reporting", line: "Know what's working, and what's slipping, early." },
  { id: "testing", area: "development", icon: "check", name: "Testing (QA)", line: "Catch what's broken before your users do." },
  { id: "delivery", area: "development", icon: "branch", name: "Code and delivery", line: "Review, document and ship changes faster." },
  { id: "monitor", area: "development", icon: "screen", name: "Run and monitor", line: "Know the moment something breaks, slows or costs too much." },
];

const core: readonly Agent[] = [
  {
    slug: "market-analysis",
    icon: "rank",
    name: "Market analysis",
    segment: "analysis",
    line: "Tells you who to sell to, and how big the chance is.",
    person: "Your team picks the segment to go after.",
    result: "3 segments ranked from 1,240 companies",
    reads: ["Google search", "Competitor sites", "Reviews", "Job posts", "LinkedIn", "Your CRM"],
    writes: ["Notion", "PDF report", "Slack"],
    steps: [
      { kind: "trigger", icon: "question", name: "Your question", does: "Starts from a question like “Is there demand for our service among dental clinics in Berlin?”", out: "Dental clinics · Berlin" },
      { kind: "agent", icon: "globe", name: "Gather", from: ["Google search", "Competitor sites", "Reviews", "Job posts"], does: "Collects what's public about the market.", out: "2,300 pages read" },
      { kind: "agent", icon: "grid", name: "Size the market", does: "Counts the companies that match, one by one.", out: "1,240 companies" },
      { kind: "agent", icon: "compare", name: "Map competitors", from: ["Pricing pages", "Reviews"], does: "Maps competitors, their prices and what their customers complain about.", out: "14 competitors" },
      { kind: "agent", icon: "rank", name: "Rank segments", does: "Ranks segments by size, fit and how easy they are to reach.", out: "3 segments ranked" },
      { kind: "output", icon: "doc", name: "Market report", does: "A short report and your ideal customer profile, in Notion or as a PDF.", out: "Ideal customer profile" },
      { kind: "person", icon: "person", name: "Your team", does: "Picks the segment to go after. The prospect finder starts from it." },
    ],
  },
  {
    slug: "competitor-monitor",
    icon: "eye",
    name: "Competitor monitor",
    segment: "competitors",
    line: "Tells you every week what your competitors changed.",
    person: "Your team decides what to do about it.",
    result: "4 changes that matter, every Monday",
    reads: ["Competitor sites", "Pricing pages", "Ads libraries", "Socials", "News"],
    writes: ["Slack", "Email"],
    steps: [
      { kind: "trigger", icon: "clock", name: "Every Monday", does: "Runs once a week.", out: "Monday 8:00" },
      { kind: "agent", icon: "eye", name: "Watch", from: ["Competitor sites", "Pricing pages", "Ads libraries", "Socials"], does: "Checks what changed since last week.", out: "37 changes found" },
      { kind: "agent", icon: "filter", name: "Keep what matters", does: "Keeps the changes that matter: prices, offers, launches, hiring.", out: "4 that matter" },
      { kind: "output", icon: "doc", name: "Digest", does: "A one-page digest in Slack or by email.", out: "Monday digest" },
      { kind: "person", icon: "person", name: "Your team", does: "Decides what to do about it." },
    ],
  },
  {
    slug: "prospect-finder",
    icon: "search",
    name: "Prospect finder",
    segment: "discovery",
    line: "Finds the companies most likely to buy, and the person to talk to.",
    person: "You approve the list and the score line.",
    result: "38 strong leads from 214 matches",
    reads: ["Google Maps", "LinkedIn", "Apollo", "Company websites", "Job posts", "Funding news"],
    writes: ["Your CRM", "Google Sheets", "Notion"],
    steps: [
      { kind: "trigger", icon: "target", name: "Your profile", does: "Starts from your ideal customer profile, often the one the market analysis made.", out: "Dental clinics · 5–20 staff" },
      { kind: "agent", icon: "search", name: "Search", from: ["Google Maps", "LinkedIn", "Apollo"], does: "Finds the companies that match.", out: "214 companies" },
      { kind: "agent", icon: "user", name: "Find the person", from: ["Company websites", "LinkedIn"], does: "Finds the decision maker and a verified email.", out: "198 contacts verified" },
      { kind: "agent", icon: "layers", name: "Enrich", from: ["Websites", "Job posts", "Funding news"], does: "Adds company size, the tools they use and recent signals.", out: "Size · tools · signals" },
      { kind: "agent", icon: "rank", name: "Score", does: "Scores each one against your profile and keeps the ones above the line.", out: "38 above the line" },
      { kind: "output", icon: "list", name: "Lead list", does: "A scored list in your CRM, Google Sheets or Notion.", out: "38 leads" },
      { kind: "person", icon: "person", name: "You", does: "Approve the list and the score line." },
    ],
  },
  {
    slug: "business-review",
    icon: "scan",
    name: "Business review outreach",
    segment: "leadgen",
    line: "Studies each prospect's business and sends a one-page review worth reading.",
    person: "You approve every batch; a reply with interest goes to your rep.",
    result: "12 replies from 100 reviews sent",
    reads: ["Their website", "Google profile", "Reviews", "Ads library"],
    writes: ["PDF", "Email", "Your CRM"],
    steps: [
      { kind: "trigger", icon: "target", name: "A strong lead", does: "Starts with a lead from the prospect finder.", out: "Clinic A · Mitte" },
      { kind: "agent", icon: "scan", name: "Audit", from: ["Their website", "Google profile", "Reviews", "Ads library"], does: "Checks their site speed, search, reviews and ads.", out: "6 findings" },
      { kind: "agent", icon: "pen", name: "Write the review", does: "Writes a short review: what works, what's missing and one idea.", out: "Review drafted" },
      { kind: "output", icon: "doc", name: "One-page PDF", does: "Turns the review into a one-page PDF in your brand.", out: "1-page PDF" },
      { kind: "check", icon: "check", name: "Re-check", from: ["Their live site"], does: "Re-checks every point on the live site and drops what's already fixed.", out: "5 of 6 confirmed" },
      { kind: "person", icon: "person", name: "You approve", does: "You approve the batch before anything is sent." },
      { kind: "agent", icon: "mail", name: "Send", does: "Sends the email with the PDF, follows up, and stops when they reply.", out: "Reply received" },
      { kind: "person", icon: "person", name: "Your rep", does: "A reply with interest goes to your rep, with the whole thread." },
    ],
  },
  {
    slug: "cold-email",
    icon: "mail",
    name: "Personal cold email",
    segment: "leadgen",
    line: "Writes a first line for each lead that shows you did your homework.",
    person: "Your rep takes over when someone replies.",
    result: "A different first line for every lead",
    reads: ["Company websites", "LinkedIn", "News"],
    writes: ["Email", "LinkedIn", "Your CRM"],
    steps: [
      { kind: "trigger", icon: "list", name: "New leads", does: "Starts when you approve new leads.", out: "38 leads" },
      { kind: "agent", icon: "search", name: "Research", from: ["Company websites", "LinkedIn", "News"], does: "Reads about each lead and picks one fact worth mentioning.", out: "1 fact per lead" },
      { kind: "agent", icon: "pen", name: "Write", does: "Writes a different first line for each lead, in your voice.", out: "38 first lines" },
      { kind: "agent", icon: "mail", name: "Sequence", from: ["Email", "LinkedIn"], does: "Sends a short sequence and stops as soon as someone replies.", out: "3 touches" },
      { kind: "person", icon: "person", name: "Your rep", does: "Takes over on reply." },
    ],
  },
  {
    slug: "lead-capture",
    icon: "chat",
    name: "Lead capture and qualification",
    segment: "capture",
    line: "Answers every visitor in minutes, asks the right questions and alerts sales.",
    person: "Sales takes over with the answers in hand.",
    result: "Every inbound lead answered in minutes",
    reads: ["Site chat", "Telegram bot", "Forms", "Page visits"],
    writes: ["Your CRM", "Slack", "Telegram"],
    steps: [
      { kind: "trigger", icon: "chat", name: "A visitor asks", from: ["Site chat", "Telegram bot", "Forms"], does: "Starts when someone opens the chat, the Telegram bot or a form.", out: "New conversation" },
      { kind: "agent", icon: "chat", name: "Answer and ask", does: "Answers their questions and asks the qualifying ones.", out: "Budget · timing · team" },
      { kind: "agent", icon: "rank", name: "Score", does: "Scores the lead against your profile.", out: "Score 86" },
      { kind: "output", icon: "db", name: "Into your CRM", does: "Pushes the lead and the answers into your CRM.", out: "Lead created" },
      { kind: "person", icon: "bell", name: "Sales", does: "Gets an alert with the answers and takes over." },
    ],
  },
  {
    slug: "content-repurposing",
    icon: "split",
    name: "Content repurposing",
    segment: "content",
    line: "Turns one long piece into a week of posts for every channel.",
    person: "Nothing is posted until you approve it.",
    result: "12 posts from one article",
    reads: ["Articles", "Interviews", "Webinars"],
    writes: ["LinkedIn", "X", "Telegram", "Newsletter"],
    steps: [
      { kind: "trigger", icon: "doc", name: "One long piece", from: ["Article", "Interview", "Webinar"], does: "Starts from one article, interview or webinar.", out: "1 article" },
      { kind: "agent", icon: "spark", name: "Pick the ideas", does: "Finds the strongest points in it.", out: "7 ideas" },
      { kind: "agent", icon: "pen", name: "Write for each channel", does: "Writes LinkedIn posts, X threads, Telegram posts and a newsletter.", out: "12 drafts" },
      { kind: "person", icon: "person", name: "You approve", does: "Nothing is posted until you approve it." },
      { kind: "output", icon: "calendar", name: "Scheduled", does: "Schedules the approved posts across the week.", out: "Posted this week" },
    ],
  },
  {
    slug: "seo-content",
    icon: "pen",
    name: "SEO content",
    segment: "content",
    line: "Finds what your buyers search for and drafts the articles that answer it.",
    person: "An editor approves before anything is published.",
    result: "4 articles a month, approved by your editor",
    reads: ["Search Console", "Keyword tools", "Your site"],
    writes: ["WordPress", "Webflow"],
    steps: [
      { kind: "trigger", icon: "target", name: "Your topics", does: "Starts from what you sell and who buys it.", out: "Your services" },
      { kind: "agent", icon: "search", name: "Keywords", from: ["Search Console", "Keyword tools"], does: "Finds the searches your buyers make.", out: "24 keywords" },
      { kind: "agent", icon: "pen", name: "Outline and draft", does: "Outlines each article and drafts it in your voice.", out: "4 drafts" },
      { kind: "agent", icon: "link", name: "Link", from: ["Your site"], does: "Adds links to your other pages.", out: "16 links" },
      { kind: "person", icon: "person", name: "Editor", does: "Approves each article before it's published." },
      { kind: "output", icon: "globe", name: "Published", does: "Publishes to WordPress or Webflow.", out: "Live" },
    ],
  },
  {
    slug: "ai-search-visibility",
    icon: "spark",
    name: "AI search visibility",
    segment: "content",
    line: "Checks whether ChatGPT and other AI answers mention you, and how to change that.",
    person: "Your team picks which fixes to make.",
    result: "Mentioned in 3 of 20 answers, tracked weekly",
    reads: ["ChatGPT", "Perplexity", "Google AI answers"],
    writes: ["Weekly report", "Slack"],
    steps: [
      { kind: "trigger", icon: "question", name: "Buyers' questions", does: "Starts from the questions your buyers ask.", out: "20 questions" },
      { kind: "agent", icon: "chat", name: "Ask the AI answers", from: ["ChatGPT", "Perplexity", "Google AI answers"], does: "Asks each one and records who gets mentioned.", out: "Mentioned in 3 of 20" },
      { kind: "agent", icon: "compare", name: "Track", does: "Tracks your mentions against your competitors' over time.", out: "Weekly trend" },
      { kind: "agent", icon: "spark", name: "Suggest fixes", does: "Suggests the pages and facts that would get you mentioned.", out: "6 fixes" },
      { kind: "person", icon: "person", name: "Your team", does: "Picks which fixes to make." },
    ],
  },
  {
    slug: "re-engagement",
    icon: "refresh",
    name: "Re-engagement",
    segment: "capture",
    line: "Spots people going quiet and sends them a reason to come back.",
    person: "A reply goes straight to a person.",
    result: "A personal nudge for everyone who went quiet",
    reads: ["Product data", "Your CRM"],
    writes: ["Email", "Telegram", "Your CRM"],
    steps: [
      { kind: "trigger", icon: "clock", name: "Someone goes quiet", from: ["Product data", "Your CRM"], does: "Spots users or leads who stopped showing up.", out: "41 gone quiet" },
      { kind: "agent", icon: "search", name: "Find the reason", does: "Looks at what they did last and what they never tried.", out: "3 common reasons" },
      { kind: "agent", icon: "mail", name: "Nudge", does: "Sends a personal nudge or offer.", out: "41 nudges" },
      { kind: "person", icon: "person", name: "Your rep", does: "A reply goes to a person." },
    ],
  },
];

/** The ten core agents (with detailed runs) and the rest of the catalog (agents-catalog.ts). */
export const agents: readonly Agent[] = [...core, ...catalog];

export const agentBySlug = (slug: string) => agents.find((a) => a.slug === slug);
export const agentsInSegment = (id: SegmentId) => agents.filter((a) => a.segment === id);
export const segmentById = (id: SegmentId) => segments.find((s) => s.id === id)!;
export const segmentsInArea = (id: AreaId) => segments.filter((s) => s.area === id);
export const areaById = (id: AreaId) => areas.find((a) => a.id === id)!;

/** Page copy (COPY.md › Agents · marketing leads). DRAFT. */
export const agentsSection = {
  headline: "Agents that find your next customers.",
  lead: "Pick a job and watch an agent do it, from the first search to the warm reply your team picks up.",
  all: { label: "See all agents", href: "/agents" },
  cta: { label: "Plan your first agent", href: "#contact" },
} as const;

export const agentsPage = {
  title: "Marketing agents",
  h1: "Marketing agents, built and run for you.",
  lead: "Agents for the parts of marketing that bring leads: knowing your market, finding likely customers, starting the conversation, getting found and bringing people back. Each one shows its work, step by step.",
  demo: {
    run: "Run the prospect finder",
    again: "Run it again",
    status: ["Scanning 1,240 companies", "214 match your profile", "38 above the line", "Handed to your rep"],
    listLabel: "Lead list",
    leads: ["Clinic A · Mitte", "Clinic B · Kreuzberg", "Clinic C · Prenzlauer Berg", "Clinic D · Charlottenburg", "Clinic E · Neukölln"],
    rep: "Your rep",
  },
  catalog: { title: "Our agents.", lead: "Agents for marketing, strategy and development, grouped by the job they do. Marketing comes first: it's where the leads come from. Open any agent to see its workflow with a sample run.", focus: "Focus" },
  watch: { title: "Watch one run.", lead: "The prospect finder and the business review agent, working together from a market question to a warm reply." },
  stagesTitle: "Five jobs on the way to a lead.",
  hub: {
    title: "What comes from where.",
    lead: "Every agent reads from sources you can name and writes into the tools you already use.",
    sources: ["Google Maps", "LinkedIn", "Company websites", "Reviews", "Job posts", "Your CRM"],
    tools: ["CRM", "Google Sheets", "Notion", "Slack", "Telegram", "Email"],
    centre: "Agent",
    /** each lit pair is one agent's real path: where it reads → where it writes */
    pairs: [
      { agent: "Prospect finder", from: "Google Maps", to: "CRM" },
      { agent: "Personal cold email", from: "LinkedIn", to: "Email" },
      { agent: "Business review outreach", from: "Company websites", to: "Email" },
      { agent: "Market analysis", from: "Reviews", to: "Notion" },
      { agent: "Competitor monitor", from: "Job posts", to: "Slack" },
      { agent: "Re-engagement", from: "Your CRM", to: "Telegram" },
    ],
  },
  flagship: {
    title: "From a list of names to a reason to talk.",
    body: "The prospect finder picks the companies that fit. The business review agent studies each one and writes a one-page review of their business: what works, what's missing, and one idea. It re-checks every point on their live site, then waits for your approval before anything is sent.",
    pdf: {
      title: "Business review",
      company: "Clinic A · Mitte",
      sections: [
        { h: "What works", p: "Strong reviews (4.8 from 212) and a clear booking button on every page." },
        { h: "What's missing", p: "The site takes 6 seconds to load on a phone, and “dentist Mitte” doesn't find you." },
        { h: "One idea", p: "Put your reviews on the homepage and a faster booking page in front of local searches." },
      ],
    },
    more: "See the business review agent",
  },
  control: {
    title: "You stay in control.",
    items: ["Approve every batch before it's sent", "Every claim re-checked on the live site", "Set the limits: who, how many, which channels", "See every step it took", "Pause it any time"],
  },
  setup: {
    title: "How we set it up.",
    steps: [
      { name: "Map", line: "We map your market, your offer and where your leads come from." },
      { name: "Build", line: "We build the agent on your sources and tools, with your approvals in place." },
      { name: "Run", line: "It starts with a small batch, and you check every output." },
      { name: "Improve", line: "We tune it from the replies and results, and keep it running." },
    ],
  },
  cta: { label: "Plan your first agent", href: "#contact" },
  detail: {
    back: "All agents",
    personLabel: "A person steps in",
    resultLabel: "What it brings",
    how: "How it works",
    tools: "What it reads and where it writes",
    reads: "Reads",
    writes: "Writes",
    related: "Works well with",
    open: "See how it works",
  },
  sample: "Sample",
} as const;
