# Agents · categories (step 5.19d) · 21 Dec 2026 · APPROVED 21 Dec 2026 (built; agent copy still a draft)

From the team meeting (21 Dec): group the agents into **areas** and **segments**, list the agents and what they do under each segment, about four agents per segment. Marketing first: **the focus stays marketing leads**. The meeting's examples (analysis, discovery, competitor, lead; strategy; development with testing) were examples, so this is a sharper version of them.

Three areas, which also match G2MEX's own stages: **Marketing** (Discover, Launch), **Strategy** (Strategy), **Development** (Prototype, Build).

★ = already built, with its own run in the console. The rest are new.

---

## Marketing · focus: marketing leads (6 segments, 24 agents)

### 1 · Market analysis: know who to sell to
| Agent | What it does | A person steps in |
|---|---|---|
| ★ Market analysis | Sizes the market, ranks segments and finds the biggest pain in reviews | Your team picks the segment |
| ICP builder | Reads your best customers in the CRM and writes the ideal customer profile the other agents use | You approve the profile |
| Demand tracker | Watches search trends, news and rule changes in your market and flags when demand moves | Your team decides whether to act |
| Pricing benchmark | Maps what competitors charge, by plan and feature, and where you sit | Your team sets the price |

### 2 · Competitor intelligence: know what they're doing
| Agent | What it does | A person steps in |
|---|---|---|
| ★ Competitor monitor | A weekly digest of the changes that matter: prices, offers, launches, hiring | Your team decides what to do |
| Ads watcher | Collects competitors' new ads and offers from the ads libraries, and what they're pushing | Marketing picks what to answer |
| Review miner | Reads competitors' reviews for complaints you can win on and turns them into angles | Marketing approves the angles |
| Win/loss analyst | Reads your CRM notes and call summaries to find why deals are won or lost | Sales lead reviews the findings |

### 3 · Discovery: find likely customers
| Agent | What it does | A person steps in |
|---|---|---|
| ★ Prospect finder | Finds the companies most likely to buy and the person to talk to, scored against your profile | You approve the list |
| Intent signals | Watches for funding, hiring, new locations and site visits, and starts outreach at the right moment | You set which signals count |
| Website visitor ID | Shows which companies visited your site and what they read (B2B) | Sales picks who to contact |
| Contact enrichment | Finds the decision maker, verifies the email, adds company size and tools | Runs on its own; you see the results |

### 4 · Lead generation: start the conversation
| Agent | What it does | A person steps in |
|---|---|---|
| ★ Business review outreach | Audits each prospect, writes a one-page review PDF, re-checks it, sends it | You approve each batch; a reply goes to your rep |
| ★ Personal cold email | A different first line per lead, a short sequence that stops on reply | Your rep takes over on reply |
| LinkedIn outreach | Connection requests and messages in your voice, within LinkedIn's limits | You approve the messages; your rep takes replies |
| Partner finder | Finds businesses that already serve your customers and drafts partnership intros | You approve each intro |

### 5 · Lead capture and nurture: don't let a lead go cold
| Agent | What it does | A person steps in |
|---|---|---|
| ★ Lead capture and qualification | Answers site chat and the Telegram bot in minutes, asks the qualifying questions | Sales gets the qualified lead |
| Lead scoring and routing | Scores every new lead and sends it to the right rep | Your rep gets it with the reasons |
| Meeting booker | Books qualified leads onto your rep's calendar and sends a short brief | Your rep runs the meeting |
| ★ Re-engagement | Spots leads and users going quiet and sends a reason to come back | A reply goes to a person |

### 6 · Content and visibility: get found
| Agent | What it does | A person steps in |
|---|---|---|
| ★ Content repurposing | One long piece becomes a week of posts for every channel | You approve before posting |
| ★ SEO content | Finds what buyers search for and drafts the articles | An editor approves |
| ★ AI search visibility (GEO) | Checks whether ChatGPT and AI answers mention you, and how to change that | Your team picks the fixes |
| Social listening | Finds people asking for what you sell (LinkedIn, Reddit, X, Telegram groups) and drafts a helpful reply | You approve each reply |

---

## Strategy (3 segments, 12 agents)

### 1 · Go-to-market
| Agent | What it does | A person steps in |
|---|---|---|
| GTM plan drafter | Turns the market analysis into a week-by-week plan: channels, budget, messages | Your team edits and approves |
| Messaging tester | Writes message variants and tests them on small ad or email samples | Your team picks the winner |
| Launch planner | Builds the launch checklist and timeline, and chases what's late | A person owns the launch |
| Channel mix planner | Compares channels by cost per lead and suggests where to spend | Your team sets the budget |

### 2 · Customer research
| Agent | What it does | A person steps in |
|---|---|---|
| Interview synthesizer | Turns customer interview recordings into themes, quotes and jobs to be done | Your team reads and decides |
| Survey analyst | Designs a short survey, sends it, and summarises the answers | Your team approves the survey |
| Persona builder | Builds personas from real data: CRM, interviews, reviews | Your team approves |
| Feedback sorter | Sorts support tickets, reviews and chats into themes and trends every week | Product lead decides what to fix |

### 3 · Reporting
| Agent | What it does | A person steps in |
|---|---|---|
| Weekly lead report | Every Monday: which channel brought which leads, and what changed | Your team decides |
| Funnel analyst | Finds where leads drop between first visit and booked call | Your team picks what to test |
| Ads budget pacer | Watches ad spend against results and flags waste before the month ends | You approve budget moves |
| Goal tracker | Tracks quarterly goals and tells you early when one is slipping | You decide the response |

---

## Development (3 segments, 12 agents)

### 1 · Testing (QA)
| Agent | What it does | A person steps in |
|---|---|---|
| Test case writer | Reads the spec or the change and writes the test cases | An engineer reviews them |
| Regression runner | Runs the main user journeys end to end on every release | An engineer fixes what fails |
| Visual check | Compares the built screens with the design and flags differences | The designer decides |
| Bug triage | Reproduces new bug reports, adds steps and logs, sets priority | An engineer takes the bug |

### 2 · Code and delivery
| Agent | What it does | A person steps in |
|---|---|---|
| Code review assistant | Reviews each pull request for bugs and style, and explains its comments | An engineer approves the merge |
| Release notes writer | Writes release notes for users and for the team from the merged changes | You approve before publishing |
| Docs writer | Keeps the docs in step with the code | An engineer reviews |
| Dependency updater | Updates libraries, runs the tests, opens a pull request | An engineer merges |

### 3 · Run and monitor
| Agent | What it does | A person steps in |
|---|---|---|
| Error watcher | Groups new errors, finds the change that caused them, and alerts the right person | The engineer on call |
| Uptime and speed | Checks the product's key pages and APIs every few minutes and reports slowdowns | The engineer on call |
| Incident summarizer | Writes the incident timeline and summary from logs and chat | The team reviews it |
| Cost watcher | Watches cloud and AI costs and flags spikes | You decide what to cut |

---

## How it shows on the site (proposal)

- **/agents:** three tabs at the top, **Marketing** (open by default, marked "Focus"), **Strategy**, **Development**. Under each, one row per segment: the segment's name and one line on the left, its four agents as cards on the right (two by two). Same cards as now.
- **Home section:** stays marketing only (the focus). The six marketing segments sit above the agent pills; picking a segment shows its four agents; picking an agent plays its run in the console. A line under it links to Strategy and Development on /agents.
- **Agent pages:** every agent gets one, with the breadcrumb Area / Segment / Agent. The 10 ★ agents keep their detailed runs; each new agent gets a shorter run (4–5 steps) written the same way.
- All new agents, like the current ones, are marked "to confirm with the team", and their numbers are samples.
