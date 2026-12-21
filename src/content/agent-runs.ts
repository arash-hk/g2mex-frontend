/**
 * Agent runs for the console (DESIGN.md › Agents › Console). One run per agent, plus the flagship run on the
 * home page and /agents. Each step is a node on the canvas and an output in the inspector.
 * DRAFT, awaiting approval (20 Dec 2026). Every name, number and log line is a sample ("Sample" tag on screen).
 * People and businesses are made up. TODO: confirm each agent with the team; TODO: real data.
 */
import type { Agent, Icon } from "./agents";

export type Pane =
  | { type: "stat"; n: number; from?: number; label: string; cap?: string; bars?: readonly (readonly [string, number, number])[]; note?: string }
  | { type: "table"; n: number; from?: number; label: string; cap?: string; mode: "stream" | "filter"; rows: readonly (readonly [string, string, string])[]; cut?: readonly number[] }
  | { type: "checks"; cap?: string; items: readonly (readonly ["ok" | "bad" | "drop", string, string])[]; dropTo?: string; n?: number; from?: number; label?: string;
      doc?: { kicker: string; title: string; lines: readonly (readonly [string, string])[] } }
  | { type: "approve"; title: string; sub: string; yes: string; no: string; done: string }
  | { type: "email"; to: string; subject: string; body: readonly (string | { hl: string })[]; attach?: string; sent: string }
  | { type: "reply"; from?: { initials: string; name: string; meta: string; msg: string }; hand: { initials: string; who: string; items: readonly string[] } }
  | { type: "note"; big: string; cap: string; tools?: readonly string[] };

export type RunStep = {
  chapter: string; // short name for the chapter bar
  name: string; // node title
  sub: string; // node subtitle
  icon: Icon;
  kind?: "trigger" | "person";
  tools?: readonly (readonly [string, Icon])[]; // hang under the node
  branch?: string; // a quiet note under the node (what was left out)
  count?: string; // lands on the wire to the next step
  pane: Pane;
  log: readonly [string, string];
};

export type Run = { id: string; summary: string; steps: readonly RunStep[]; handoff?: RunStep };

const clinics = [
  ["Clinic A · Mitte", "14 staff", "92"],
  ["Clinic B · Kreuzberg", "9 staff", "88"],
  ["Clinic C · Prenzlauer Berg", "18 staff", "85"],
  ["Clinic D · Charlottenburg", "6 staff", "81"],
  ["Clinic E · Neukölln", "11 staff", "79"],
  ["Clinic F · Wedding", "4 staff", "41"],
  ["Clinic G · Spandau", "3 staff", "36"],
] as const;

const audit = [
  ["ok", "Google reviews", "4.8 · 212"],
  ["bad", "Mobile load time", "6.1 s"],
  ["bad", "“dentist mitte” on Google", "page 3"],
] as const;

const review = {
  kicker: "Business review",
  title: "Clinic A · Mitte",
  lines: [
    ["What works", "Strong reviews: 4.8 from 212 patients."],
    ["What's missing", "Your site takes 6 s on a phone, and local search can't find you."],
    ["One idea", "Show the reviews on the homepage and put a fast booking page in front of “dentist mitte”."],
  ],
} as const;

const recheck = [
  ["ok", "Mobile load time 6.1 s", "confirmed"],
  ["ok", "Not found for “dentist mitte”", "confirmed"],
  ["drop", "No online booking", "checking…"],
] as const;

const approve = { type: "approve", title: "Send 36 reviews?", sub: "From your domain · follow up after 3 days · stop on reply", yes: "Approve batch", no: "Review first", done: "Approved by you · 10:42" } as const;

const email = {
  type: "email",
  to: "Dr. Weber · Clinic A · Mitte",
  subject: "A one-page review of your website",
  body: ["Hi Dr. Weber, ", { hl: "your 212 reviews are better than most clinics in Mitte" }, ", but your site takes 6 seconds on a phone and “dentist mitte” doesn't find you. I wrote a one-page review with one idea to fix it. Worth a look?"],
  attach: "Review · Clinic A.pdf",
  sent: "Sent to 36 clinics · 5 replies so far",
} as const;

const handoffToRep = {
  type: "reply",
  from: { initials: "DW", name: "Dr. Weber", meta: "Clinic A · just now", msg: "Thanks, that's useful. Can we talk next week?" },
  hand: { initials: "AL", who: "Handed to Alex, your rep", items: ["The whole thread and the review PDF", "A short brief: 14 staff, booking problem, warm", "Suggested slot: Tuesday 10:00"] },
} as const;

/** Home page and /agents: market analysis → prospects → score → business review → re-check → you → send → Alex. */
export const flagshipRun: Run = {
  id: "prospect-finder",
  summary: "A sample run: the agent sizes the dental market in Berlin, finds 214 clinics, keeps the 38 most likely to buy, audits each one and writes a one-page review, re-checks every claim, waits for your approval, sends the emails, and hands the first warm reply to your rep.",
  steps: [
    { chapter: "Market", name: "Market analysis", sub: "Size · rivals · pains", icon: "rank", tools: [["Google search", "globe"], ["Reviews", "spark"]], count: "1,240 clinics",
      pane: { type: "stat", n: 1240, label: "clinics in Berlin", cap: "Where the chance is biggest, by segment.", bars: [["Dental, 5–20 staff", 412, 0.86], ["Physio", 277, 0.58], ["Dermatology", 196, 0.41], ["Vets", 144, 0.3]], note: "Top pain in reviews: “hard to book online”" },
      log: ["10:41:02  google.search \"dental clinic berlin\"  ·  48 pages", "10:41:05  reviews.read  ·  3,180 reviews  ·  top pain: booking"] },
    { chapter: "Prospects", name: "Prospect finder", sub: "Companies + contacts", icon: "search", tools: [["Google Maps", "target"], ["LinkedIn", "link"]], count: "214 found",
      pane: { type: "table", mode: "stream", n: 214, label: "matches found", rows: clinics },
      log: ["10:41:09  maps.search \"Zahnarzt\" in 12 districts  ·  312 places", "10:41:14  linkedin.find owners  ·  198 decision makers"] },
    { chapter: "Score", name: "Score", sub: "Keep the best", icon: "filter", branch: "176 below the line", count: "38 kept",
      pane: { type: "table", mode: "filter", n: 38, from: 214, label: "above the line", cap: "Kept: right size, a booking problem, a decision maker found.", rows: [[clinics[0][0], "Kept", "92"], [clinics[1][0], "Kept", "88"], [clinics[2][0], "Kept", "85"], [clinics[5][0], "Too small", "41"], [clinics[6][0], "No contact", "36"]], cut: [3, 4] },
      log: ["10:41:18  score  ·  size, booking gap, contact  ·  line at 75", "10:41:18  176 below the line  ·  kept for later"] },
    { chapter: "Review", name: "Business review", sub: "Audit + one-page PDF", icon: "scan", tools: [["Their website", "globe"], ["PDF writer", "doc"]], count: "38 reviews",
      pane: { type: "checks", items: audit, doc: review },
      log: ["10:41:22  site.audit clinic-a  ·  6.1 s on mobile  ·  page 3 locally", "10:41:31  pdf.render \"Review · Clinic A\"  ·  1 page"] },
    { chapter: "Re-check", name: "Re-check", sub: "Every claim, live", icon: "check", branch: "2 dropped: already fixed", count: "36 ready",
      pane: { type: "checks", cap: "Every claim is checked again on the live site before anything goes out.", items: recheck, dropTo: "fixed · dropped", n: 36, from: 38, label: "reviews ready" },
      log: ["10:41:40  recheck 114 claims on live sites", "10:41:44  2 already fixed  ·  dropped  ·  36 ready"] },
    { chapter: "Approve", name: "You approve", sub: "Nothing sent before", icon: "person", kind: "person", count: "36 approved", pane: approve,
      log: ["10:42:01  waiting for approval  ·  you", "10:42:12  approved by you  ·  36 reviews"] },
    { chapter: "Send", name: "Send + follow up", sub: "Stops on reply", icon: "mail", count: "1 warm reply", pane: email,
      log: ["10:42:13  email.send 36  ·  from your domain", "10:42:13  follow up in 3 days  ·  stop on reply"] },
  ],
  handoff: { chapter: "Handoff", name: "Alex · your rep", sub: "Warm lead + thread", icon: "person", kind: "person", pane: handoffToRep,
    log: ["13:07:55  reply from Dr. Weber  ·  interested", "13:07:56  handoff → Alex  ·  thread, PDF, brief"] },
};

const person = (name: string, sub: string, hand: { initials: string; who: string; items: readonly string[] }, log: readonly [string, string], from?: { initials: string; name: string; meta: string; msg: string }): RunStep =>
  ({ chapter: "Handoff", name, sub, icon: "person", kind: "person", pane: { type: "reply", from, hand }, log });

/** One run per agent page (keyed by slug). */
export const runs: Record<string, Run> = {
  "market-analysis": {
    id: "market-analysis",
    summary: "A sample run: the agent reads what's public about dental clinics in Berlin, counts them, maps competitors and prices, ranks the segments and writes a short market report for your team.",
    steps: [
      { chapter: "Question", name: "Your question", sub: "Demand in Berlin?", icon: "question", kind: "trigger", count: "1 question",
        pane: { type: "stat", n: 1, label: "question", cap: "“Is there demand for our booking service among dental clinics in Berlin?”" },
        log: ["09:12:00  question received  ·  market: dental, Berlin", "09:12:01  plan: gather → size → rivals → rank"] },
      { chapter: "Gather", name: "Gather", sub: "What's public", icon: "globe", tools: [["Google search", "globe"], ["Reviews", "spark"]], count: "2,300 pages",
        pane: { type: "stat", n: 2300, label: "pages read", cap: "Search results, competitor sites, 3,180 reviews and 64 job posts." },
        log: ["09:12:04  google.search 22 queries  ·  2,300 pages", "09:12:40  reviews.read  ·  3,180  ·  job posts 64"] },
      { chapter: "Size", name: "Size the market", sub: "Count, one by one", icon: "grid", count: "1,240 clinics",
        pane: { type: "stat", n: 1240, label: "clinics in Berlin", bars: [["Dental, 5–20 staff", 412, 0.86], ["Physio", 277, 0.58], ["Dermatology", 196, 0.41], ["Vets", 144, 0.3]] },
        log: ["09:13:10  count clinics by district  ·  1,240", "09:13:12  segment by size  ·  412 dental, 5–20 staff"] },
      { chapter: "Rivals", name: "Map competitors", sub: "Prices + complaints", icon: "compare", tools: [["Pricing pages", "doc"], ["Reviews", "spark"]], count: "14 rivals",
        pane: { type: "table", mode: "stream", n: 14, label: "competitors", rows: [["Rival 1", "€89 / mo", "3.9"], ["Rival 2", "€120 / mo", "4.2"], ["Rival 3", "€59 / mo", "3.4"], ["Rival 4", "€150 / mo", "4.5"], ["Rival 5", "€99 / mo", "3.8"]] },
        log: ["09:13:30  pricing.read 14 competitors", "09:13:44  common complaint: “setup takes weeks”"] },
      { chapter: "Report", name: "Market report", sub: "ICP + segments", icon: "doc", count: "1 report",
        pane: { type: "checks", items: [["ok", "Big enough", "412 clinics"], ["ok", "Clear pain", "booking"], ["bad", "Crowded at the top", "4 strong rivals"]],
          doc: { kicker: "Market report", title: "Dental clinics · Berlin", lines: [["Ideal customer", "Dental clinics with 5–20 staff and no online booking."], ["Size", "412 clinics; about 60% book by phone only."], ["Way in", "Lead with booking: it's the top complaint in their reviews."]] } },
        log: ["09:14:02  report.write  ·  2 pages  ·  Notion", "09:14:03  ICP saved  ·  shared with your team"] },
    ],
    handoff: person("Your team", "Picks the segment", { initials: "YT", who: "Report shared with your team", items: ["Ideal customer profile, ready for the prospect finder", "Three segments ranked by size and fit", "Sources linked for every number"] },
      ["09:14:05  posted to #growth  ·  your team", "09:20:41  segment chosen  ·  dental, 5–20 staff"]),
  },
  "competitor-monitor": {
    id: "competitor-monitor",
    summary: "A sample run: every Monday the agent checks competitors' sites, prices, ads and posts, keeps the four changes that matter, and posts a one-page digest for your team.",
    steps: [
      { chapter: "Monday", name: "Every Monday", sub: "08:00", icon: "clock", kind: "trigger", count: "14 rivals",
        pane: { type: "stat", n: 14, label: "competitors to check", cap: "Sites, pricing pages, ads libraries and social posts." },
        log: ["08:00:00  weekly run started", "08:00:01  14 competitors  ·  4 sources each"] },
      { chapter: "Watch", name: "Watch", sub: "What changed", icon: "eye", tools: [["Pricing pages", "doc"], ["Ads library", "eye"]], count: "37 changes",
        pane: { type: "table", mode: "stream", n: 37, label: "changes found", rows: [["Rival 2", "New pricing", "high"], ["Rival 4", "New ad set", "mid"], ["Rival 1", "Hiring sales", "mid"], ["Rival 5", "Blog post", "low"], ["Rival 3", "Footer text", "low"]] },
        log: ["08:01:12  diff 56 pages  ·  37 changes", "08:01:30  ads.library  ·  6 new ads"] },
      { chapter: "Filter", name: "Keep what matters", sub: "Prices, offers, launches", icon: "filter", branch: "33 left out", count: "4 kept",
        pane: { type: "table", mode: "filter", n: 4, from: 37, label: "that matter", rows: [["Rival 2", "New pricing", "high"], ["Rival 4", "New ad set", "mid"], ["Rival 1", "Hiring sales", "mid"], ["Rival 5", "Blog post", "low"], ["Rival 3", "Footer text", "low"]], cut: [3, 4] },
        log: ["08:01:44  keep: prices, offers, launches, hiring", "08:01:45  4 kept  ·  33 left out"] },
      { chapter: "Digest", name: "Digest", sub: "One page", icon: "doc", count: "1 digest",
        pane: { type: "checks", items: [["bad", "Rival 2 cut prices", "−20%"], ["ok", "Rival 4 new ads", "booking"], ["ok", "Rival 1 hiring sales", "2 roles"]],
          doc: { kicker: "Weekly digest", title: "Competitors · week 51", lines: [["Biggest change", "Rival 2 cut its entry price by 20%."], ["Watch", "Rival 4 is advertising online booking to clinics."], ["Signal", "Rival 1 is hiring two salespeople in Berlin."]] } },
        log: ["08:02:10  digest.write  ·  1 page", "08:02:11  posted to #market"] },
    ],
    handoff: person("Your team", "Decides what to do", { initials: "YT", who: "Digest in #market", items: ["Four changes that matter, with links", "What each one could mean for you", "Last week's digest for comparison"] },
      ["08:02:12  your team notified", "09:30:05  thread: 3 replies"]),
  },
  "prospect-finder": {
    id: "prospect-finder",
    summary: "A sample run: the agent starts from your ideal customer, finds 214 matching clinics on Google Maps and LinkedIn, finds the decision maker for each, enriches and scores them, and hands you a list of the 38 most likely to buy.",
    steps: [
      { chapter: "Profile", name: "Your profile", sub: "Dental · 5–20 staff", icon: "target", kind: "trigger", count: "1 profile",
        pane: { type: "stat", n: 412, label: "clinics fit the profile", cap: "From the market analysis: dental clinics in Berlin, 5–20 staff, no online booking." },
        log: ["10:41:00  profile loaded  ·  from market analysis", "10:41:01  districts: 12  ·  size: 5–20"] },
      flagshipRun.steps[1],
      { chapter: "Contacts", name: "Find the person", sub: "Owner + verified email", icon: "user", tools: [["Company websites", "globe"], ["LinkedIn", "link"]], count: "198 verified",
        pane: { type: "table", mode: "stream", n: 198, label: "contacts verified", rows: [["Dr. Weber", "Clinic A · owner", "✓"], ["Dr. Yilmaz", "Clinic B · owner", "✓"], ["Dr. Novak", "Clinic C · partner", "✓"], ["Dr. Ruiz", "Clinic D · owner", "✓"], ["Dr. Haddad", "Clinic E · owner", "✓"]] },
        log: ["10:41:15  site.read team pages  ·  214", "10:41:20  email.verify  ·  198 valid"] },
      flagshipRun.steps[2],
      { chapter: "List", name: "Lead list", sub: "Into your CRM", icon: "list", count: "38 leads",
        pane: { type: "table", mode: "stream", n: 38, label: "leads in your CRM", rows: clinics.slice(0, 5) },
        log: ["10:41:22  crm.create 38 leads", "10:41:22  owner: you  ·  stage: new"] },
    ],
    handoff: person("You", "Approve the list", { initials: "YO", who: "38 leads waiting for you", items: ["Each with the reason they scored high", "The decision maker and a verified email", "One click to send them to the business review agent"] },
      ["10:41:23  waiting for you  ·  38 leads", "10:44:10  approved  ·  sent to business review"]),
  },
  "business-review": {
    id: "business-review",
    summary: "A sample run: for each strong lead the agent audits the business, writes a one-page review PDF, re-checks every claim on the live site, waits for your approval, sends the email, and hands the first warm reply to your rep.",
    steps: [
      { chapter: "Lead", name: "A strong lead", sub: "Clinic A · Mitte", icon: "target", kind: "trigger", count: "38 leads",
        pane: { type: "table", mode: "stream", n: 38, label: "strong leads", rows: clinics.slice(0, 5) },
        log: ["10:41:21  38 leads from the prospect finder", "10:41:21  starting with Clinic A · Mitte"] },
      flagshipRun.steps[3],
      flagshipRun.steps[4],
      flagshipRun.steps[5],
      flagshipRun.steps[6],
    ],
    handoff: flagshipRun.handoff,
  },
  "cold-email": {
    id: "cold-email",
    summary: "A sample run: for each approved lead the agent finds one fact worth mentioning, writes a personal first line, sends a short sequence and stops as soon as someone replies.",
    steps: [
      { chapter: "Leads", name: "New leads", sub: "Approved by you", icon: "list", kind: "trigger", count: "38 leads",
        pane: { type: "table", mode: "stream", n: 38, label: "approved leads", rows: clinics.slice(0, 5) },
        log: ["11:00:00  38 approved leads", "11:00:01  channel: email + LinkedIn"] },
      { chapter: "Research", name: "Research", sub: "One fact per lead", icon: "search", tools: [["Company websites", "globe"], ["News", "doc"]], count: "38 facts",
        pane: { type: "checks", items: [["ok", "Clinic A opened a second chair", "news"], ["ok", "Clinic B hiring a hygienist", "jobs"], ["ok", "Clinic C 200th review", "reviews"]] },
        log: ["11:00:20  read 38 sites  ·  12 news items", "11:00:41  one fact per lead  ·  38"] },
      { chapter: "Write", name: "Write", sub: "A first line each", icon: "pen", count: "38 drafts",
        pane: { type: "email", to: "Dr. Yilmaz · Clinic B · Kreuzberg", subject: "Your new hygienist", body: ["Hi Dr. Yilmaz, ", { hl: "saw you're hiring a hygienist, so the chair calendar must be filling up" }, ". We help clinics like yours fill the gaps with online booking. Open to a 15-minute call?"], sent: "38 first lines written in your voice" },
        log: ["11:01:02  write 38 first lines  ·  your tone", "11:01:30  you approved 36  ·  2 edited"] },
      { chapter: "Sequence", name: "Sequence", sub: "Stops on reply", icon: "mail", tools: [["Email", "mail"], ["LinkedIn", "link"]], count: "7 replies",
        pane: { type: "stat", n: 7, label: "replies", cap: "Three touches over nine days; it stops the moment someone answers.", bars: [["Opened", 31, 0.82], ["Replied", 7, 0.2], ["Booked", 3, 0.09]] },
        log: ["11:02:00  touch 1 sent  ·  36", "day 9      sequence done  ·  7 replies  ·  3 booked"] },
    ],
    handoff: person("Your rep", "Takes over on reply", { initials: "AL", who: "Handed to Alex, your rep", items: ["The thread and the fact that opened it", "Booked calls already on the calendar", "The rest stay in the sequence"] },
      ["day 4      reply from Dr. Yilmaz  ·  interested", "day 4      handoff → Alex"], { initials: "DY", name: "Dr. Yilmaz", meta: "Clinic B · day 4", msg: "Good timing. Tuesday works." }),
  },
  "lead-capture": {
    id: "lead-capture",
    summary: "A sample run: a visitor opens the chat at 23:10; the agent answers, asks the qualifying questions, scores the lead, puts it in your CRM and alerts sales with the answers.",
    steps: [
      { chapter: "Visitor", name: "A visitor asks", sub: "Site chat · 23:10", icon: "chat", kind: "trigger", tools: [["Site chat", "chat"], ["Telegram bot", "chat"]], count: "1 chat",
        pane: { type: "reply", from: { initials: "VS", name: "Visitor", meta: "pricing page · 23:10", msg: "Do you work with clinics that have two locations?" }, hand: { initials: "AG", who: "Agent replies in 12 seconds", items: ["Yes, and both locations share one booking page.", "Can I ask three quick questions to point you to the right plan?"] } },
        log: ["23:10:04  chat opened  ·  pricing page", "23:10:16  replied  ·  12 s"] },
      { chapter: "Qualify", name: "Answer and ask", sub: "The right questions", icon: "chat", count: "3 answers",
        pane: { type: "checks", items: [["ok", "Team size", "22 staff"], ["ok", "Timing", "this quarter"], ["ok", "Budget", "set"]] },
        log: ["23:11:02  asked 3 questions  ·  3 answered", "23:11:40  email captured  ·  verified"] },
      { chapter: "Score", name: "Score", sub: "Against your profile", icon: "rank", count: "score 86",
        pane: { type: "stat", n: 86, label: "lead score", cap: "How well it fits your profile, out of 100.", bars: [["Size fit", 90, 0.9], ["Timing", 80, 0.8], ["Budget", 75, 0.75]] },
        log: ["23:11:41  score  ·  86  ·  above the line", "23:11:41  route: sales"] },
      { chapter: "CRM", name: "Into your CRM", sub: "With the answers", icon: "db", count: "1 lead",
        pane: { type: "table", mode: "stream", n: 1, label: "new lead", rows: [["Clinic H · Pankow", "22 staff · 2 sites", "86"]] },
        log: ["23:11:42  crm.create  ·  Clinic H", "23:11:42  notes: 3 answers, chat transcript"] },
    ],
    handoff: person("Sales", "Alert with answers", { initials: "SA", who: "Sales alerted in Slack", items: ["Clinic H · 22 staff · two locations", "Wants to start this quarter; budget set", "The full chat, so nobody asks twice"] },
      ["23:11:43  slack.alert #sales", "08:31:20  Alex replied to Clinic H"]),
  },
  "content-repurposing": {
    id: "content-repurposing",
    summary: "A sample run: the agent takes one long article, finds its seven strongest ideas, writes posts for LinkedIn, X and Telegram plus a newsletter, and waits for your approval before scheduling them.",
    steps: [
      { chapter: "Article", name: "One long piece", sub: "2,400 words", icon: "doc", kind: "trigger", count: "1 article",
        pane: { type: "stat", n: 2400, label: "words in", cap: "“Why clinics lose patients before the first visit”: your article from last week." },
        log: ["14:00:00  article loaded  ·  2,400 words", "14:00:01  channels: LinkedIn, X, Telegram, newsletter"] },
      { chapter: "Ideas", name: "Pick the ideas", sub: "The strongest points", icon: "spark", count: "7 ideas",
        pane: { type: "table", mode: "stream", n: 7, label: "ideas", rows: [["Phone-only booking", "stat", "★★★"], ["The 6-second site", "story", "★★★"], ["Reviews nobody sees", "tip", "★★"], ["After-hours requests", "stat", "★★"], ["One-page fix", "how-to", "★★"]] },
        log: ["14:00:20  ideas.extract  ·  7", "14:00:21  ranked by what your audience engaged with"] },
      { chapter: "Write", name: "Write for each channel", sub: "In your voice", icon: "pen", tools: [["LinkedIn", "link"], ["Telegram", "chat"]], count: "12 drafts",
        pane: { type: "email", to: "LinkedIn · post 1 of 4", subject: "Draft in your voice", body: ["", { hl: "4 in 10 patients give up if they can't book online." }, " We looked at 1,240 clinics in Berlin. The ones that grew last year had one thing in common…"], sent: "12 drafts: 4 LinkedIn · 3 X · 4 Telegram · 1 newsletter" },
        log: ["14:01:10  write 12 drafts  ·  your tone", "14:01:12  images suggested for 4"] },
      { chapter: "Approve", name: "You approve", sub: "Nothing posted before", icon: "person", kind: "person", count: "12 approved",
        pane: { type: "approve", title: "Schedule 12 posts?", sub: "Mon–Fri · best times for your audience", yes: "Approve all", no: "Edit first", done: "Approved by you · 2 edited" },
        log: ["14:02:00  waiting for you", "14:06:31  approved  ·  2 edited"] },
    ],
    handoff: person("Scheduled", "Across the week", { initials: "WK", who: "12 posts scheduled", items: ["LinkedIn: Mon, Wed, Thu, Fri at 08:30", "X threads and Telegram posts in between", "Newsletter on Friday"] },
      ["14:06:32  scheduled  ·  12", "Fri 09:00  report: 3,400 views  ·  41 site visits"]),
  },
  "seo-content": {
    id: "seo-content",
    summary: "A sample run: the agent finds the searches your buyers make, outlines and drafts articles in your voice, adds links to your other pages, and waits for your editor before publishing.",
    steps: [
      { chapter: "Topics", name: "Your topics", sub: "What you sell", icon: "target", kind: "trigger", count: "3 topics",
        pane: { type: "checks", items: [["ok", "Online booking for clinics", "core"], ["ok", "Fewer no-shows", "core"], ["ok", "Patient reviews", "related"]] },
        log: ["10:00:00  topics loaded  ·  3", "10:00:01  site map read  ·  42 pages"] },
      { chapter: "Keywords", name: "Keywords", sub: "What buyers search", icon: "search", tools: [["Search Console", "rank"], ["Keyword tools", "search"]], count: "24 keywords",
        pane: { type: "table", mode: "stream", n: 24, label: "keywords", rows: [["online booking dentist", "1.9k / mo", "easy"], ["reduce no-shows clinic", "880 / mo", "easy"], ["dental practice software", "2.4k / mo", "hard"], ["patient reminder sms", "720 / mo", "mid"], ["clinic reviews google", "590 / mo", "mid"]] },
        log: ["10:00:30  search.console  ·  90 days", "10:00:52  24 keywords  ·  8 easy wins"] },
      { chapter: "Draft", name: "Outline and draft", sub: "In your voice", icon: "pen", count: "4 drafts",
        pane: { type: "checks", items: [["ok", "Outline", "7 sections"], ["ok", "Draft", "1,600 words"], ["ok", "Internal links", "6"]],
          doc: { kicker: "Draft article", title: "How clinics cut no-shows by half", lines: [["Intro", "Most no-shows aren't forgetful patients; they're hard-to-change bookings."], ["Section 2", "Reminders that let patients move, not just cancel."], ["Links", "Pricing · Booking demo · Case study"]] } },
        log: ["10:02:10  outline + draft  ·  4 articles", "10:02:40  links added  ·  16"] },
    ],
    handoff: person("Editor", "Approves first", { initials: "ED", who: "4 drafts with your editor", items: ["Each with its keyword and sources", "Suggested title and meta description", "Publishes to WordPress after approval"] },
      ["10:02:41  sent to editor", "Thu 16:20  2 approved  ·  published"]),
  },
  "ai-search-visibility": {
    id: "ai-search-visibility",
    summary: "A sample run: the agent asks ChatGPT, Perplexity and Google's AI answers the twenty questions your buyers ask, records who gets mentioned, compares you with competitors and suggests the fixes that would get you mentioned.",
    steps: [
      { chapter: "Questions", name: "Buyers' questions", sub: "20 questions", icon: "question", kind: "trigger", count: "20 questions",
        pane: { type: "table", mode: "stream", n: 20, label: "questions", rows: [["best booking app for dentists", "", ""], ["how to reduce no-shows", "", ""], ["online booking for clinics berlin", "", ""], ["dental software comparison", "", ""], ["patient reminder tools", "", ""]] },
        log: ["Mon 07:00  20 questions loaded", "Mon 07:00  engines: ChatGPT, Perplexity, Google AI"] },
      { chapter: "Ask", name: "Ask the AI answers", sub: "Who gets named", icon: "chat", tools: [["ChatGPT", "chat"], ["Perplexity", "search"]], count: "60 answers",
        pane: { type: "stat", n: 3, label: "of 20 mention you", bars: [["Rival 4", 14, 0.7], ["Rival 2", 9, 0.45], ["You", 3, 0.15]] },
        log: ["Mon 07:04  60 answers read", "Mon 07:05  you: 3  ·  Rival 4: 14"] },
      { chapter: "Fixes", name: "Suggest fixes", sub: "Pages + facts", icon: "spark", count: "6 fixes",
        pane: { type: "checks", items: [["bad", "No comparison page", "add"], ["bad", "Prices not public", "add"], ["ok", "Case study cited once", "expand"]] },
        log: ["Mon 07:06  why rivals are cited  ·  comparison pages", "Mon 07:07  6 fixes suggested"] },
    ],
    handoff: person("Your team", "Picks the fixes", { initials: "YT", who: "Weekly report in Slack", items: ["Mentioned in 3 of 20 answers, up from 1", "The six fixes, in order of impact", "Which questions each fix targets"] },
      ["Mon 07:08  posted to #marketing", "Mon 10:12  2 fixes picked"]),
  },
  "re-engagement": {
    id: "re-engagement",
    summary: "A sample run: the agent spots 41 users who went quiet, finds the common reasons, sends each a personal nudge, and passes every reply to a person.",
    steps: [
      { chapter: "Quiet", name: "Someone goes quiet", sub: "14 days inactive", icon: "clock", kind: "trigger", tools: [["Product data", "db"], ["Your CRM", "db"]], count: "41 quiet",
        pane: { type: "stat", n: 41, label: "gone quiet", cap: "No log-in for 14 days, after at least one week of use." },
        log: ["Tue 09:00  product.data  ·  41 inactive 14 days", "Tue 09:00  CRM: 6 are paying customers"] },
      { chapter: "Reason", name: "Find the reason", sub: "What they did last", icon: "search", count: "3 reasons",
        pane: { type: "stat", n: 3, label: "common reasons", bars: [["Never set reminders", 19, 0.75], ["Stuck at import", 14, 0.55], ["One user only", 8, 0.32]] },
        log: ["Tue 09:01  last actions read  ·  41", "Tue 09:02  grouped  ·  3 reasons"] },
      { chapter: "Nudge", name: "Nudge", sub: "Personal + useful", icon: "mail", count: "41 sent",
        pane: { type: "email", to: "Clinic J · Steglitz", subject: "Your reminders are one click away", body: ["Hi Dr. Kaya, ", { hl: "you set up 3 calendars but never turned on reminders" }, ". Clinics that do see half the no-shows. Want me to switch them on with your usual times?"], sent: "41 nudges · 9 replies" },
        log: ["Tue 09:03  41 nudges  ·  by reason", "Thu 17:20  9 replies  ·  12 back in the app"] },
    ],
    handoff: person("Your rep", "Takes each reply", { initials: "AL", who: "Replies go to Alex", items: ["The reason they went quiet", "What the nudge offered", "Their account at a glance"] },
      ["Wed 11:05  reply from Clinic J  ·  “yes please”", "Wed 11:05  handoff → Alex"], { initials: "DK", name: "Dr. Kaya", meta: "Clinic J · Wed", msg: "Yes please, same times as our opening hours." }),
  },
};

/** A fitting icon for a tool or source by its name. */
const toolIcon = (t: string): Icon =>
  /linkedin|github|pull/i.test(t) ? "link" : /maps/i.test(t) ? "target" : /crm|data|logs|billing|usage|ads account|registry|analytics/i.test(t) ? "db"
  : /slack|chat|telegram|call/i.test(t) ? "chat" : /ad/i.test(t) ? "eye" : /review/i.test(t) ? "spark" : /email|mail/i.test(t) ? "mail" : /figma|spec|docs?$/i.test(t) ? "doc" : "globe";

const initials = (name: string) => name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "YT";

/**
 * The run for any agent: its own detailed run when it has one, otherwise one built from its steps (each step's
 * output in large type with what it did, the tools it used; the person step shows the handoff).
 */
export const runFor = (agent: Agent): Run => {
  if (runs[agent.slug]) return runs[agent.slug];
  let clock = 9 * 3600; // 09:00:00, a few seconds per step
  const at = () => {
    clock += 7 + (clock % 5);
    const h = Math.floor(clock / 3600), m = Math.floor((clock % 3600) / 60), sec = clock % 60;
    return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
  };
  const steps: RunStep[] = agent.steps.map((st, i) => {
    const isLastPerson = st.kind === "person" && i === agent.steps.length - 1;
    const pane: Pane = isLastPerson
      ? { type: "reply", hand: { initials: initials(st.name), who: `${st.name}: ${st.does.replace(/\.$/, "")}`, items: [agent.person, "Every step it took, in the log", `Sample result: ${agent.result}`] } }
      : { type: "note", big: st.out ?? st.name, cap: st.does, tools: st.from };
    const verb = st.name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "");
    return {
      chapter: st.name,
      name: st.name,
      sub: st.does.length > 30 ? `${st.does.slice(0, 28).trimEnd()}…` : st.does,
      icon: st.icon,
      kind: st.kind === "trigger" ? "trigger" : st.kind === "person" ? "person" : undefined,
      tools: st.from?.slice(0, 2).map((t) => [t, toolIcon(t)] as const),
      count: st.out,
      pane,
      log: [`${at()}  ${verb}${st.out ? `  ·  ${st.out}` : ""}`, `${at()}  ${st.does.toLowerCase().replace(/\.$/, "")}`],
    };
  });
  return { id: agent.slug, summary: `A sample run of ${agent.name}: ${agent.steps.map((x) => x.name.toLowerCase()).join(", then ")}. ${agent.person}`, steps };
};
