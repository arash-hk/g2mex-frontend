# Agents · plan for the section and pages (step 5.19) · 20 Dec 2026 · awaiting approval

Goal (owner): marketing leads. Show which agents work where in marketing and how, as a chart of **what comes from where**, like n8n; the most important agent finds likely customers.

## Concept (one sentence)

**The market is a field of dots; our agents find the ones that fit, wire them into your pipeline, and hand each warm lead to a person: every wire is dotted while an agent works and turns solid when the lead reaches your team.**

It grows out of the page's own idea (dots → solid line) and matches what you loved in n8n (dotted wires on a dot grid that turn solid as the run moves) and in 11x (a dot-matrix timeline, a live demo, a hub of tools).

## What we take from your picks (techniques, never their look)

| Pick | Technique | Where it goes |
|---|---|---|
| 11x · hero | A live demo in the hero, not a picture: the visitor starts it | /agents hero: "Run the prospect finder" plays the flagship workflow |
| 11x · Built to sell | A dark panel with a timeline of dot-matrix blocks per phase, a playhead and a quote card; then small cards showing a channel sequence, research and an objection | Prospect finder page: the run as a dot-matrix timeline (find → research → review → send → reply) |
| 11x · Works with the tools you already run | A hub: one agent node in the middle, sources on the left, your tools on the right, the active pair joined by a line | /agents: "What comes from where": sources → agent → your tools |
| n8n · hero and sections | A real workflow canvas on a dot grid; dotted wires turn solid as data passes; a caption card says what the agent did; the canvas pans as you scroll; sub-nodes (model, tools) hang under the agent | The core component: **Workflow canvas**, used on the landing, /agents and every agent page |
| Default · pinned walkthrough | Steps listed on the left; the canvas on the right; the active node opens a card with its real content (the form, the score, the calendar) | Each agent page: scroll through the workflow step by step |
| Attio · sticky list | A sticky list of motions on the left, panels change on the right | /agents: the five stages of a lead (know the market → bring them back) |
| Warmly, Qualified · funnel | A funnel with agents placed at each level | /agents: the funnel of stages, each agent sitting where it works |
| HubSpot · agent catalog | One agent per job with outcome stats | Agent cards (with `Sample` numbers only) |

## Structure

### 1 · Landing section (after Services)
- Heading and lead (approved copy, to be re-pointed at leads).
- **The flagship workflow canvas, live**: market analysis → prospect finder → business review PDF → email → reply → your rep. Dotted wires turn solid as the run moves, scroll-driven, with a caption card at each step.
- The five stages as a short row, each linking to its agents.
- Buttons: **See all agents** → /agents · **Plan your first agent** → Contact.

### 2 · /agents (own page)
1. **Hero:** heading, one line, and the field of dots: the market. Pressing **Run the prospect finder** lights the dots that fit, pulls them into a list, and hands one to "your rep". Reduced motion: the finished state.
2. **Stages of a lead** (funnel, sticky list): know the market · find likely customers · start the conversation · get found · bring them back. Each stage shows its agents.
3. **What comes from where:** the hub. Sources (Google Maps, LinkedIn, websites, reviews, your CRM) → the agent → your tools (CRM, Sheets, Slack, Telegram, email).
4. **The flagship pair in depth:** prospect finder → business review PDF, with a preview of the PDF (sample business, labelled `Sample`).
5. **You stay in control:** approvals, re-checking every claim before sending, limits, pause.
6. **How we deliver:** build → connect → run → improve (a day-by-day timeline, like Warmly's "What to expect").
7. CTA.

### 3 · /agents/[slug] (one page per agent)
- Hero: name, the marketing stage, one line, what it brings (`Sample`).
- **Pinned workflow walkthrough:** steps on the left; the canvas on the right; the active node opens its card (inputs, what it did, output).
- Sources and tools, outputs, where a person steps in.
- Related agents in the same stage, CTA.
- Starts with the flagship pair and market analysis; the others follow the same template.

## Design rules (from DESIGN.md, kept)
White base; the canvases sit on **night** panels with the dot grid (already the rule for night panels); wires: dotted `ink-500` → solid `blue-400`; nodes `night-2`, radius 16, 1.6px line icons; the active node gets a `blue-400` ring; the person node is the only filled blue. Mona Sans, JetBrains Mono for small labels. Motion tokens Settle and Glide; scroll-driven where possible; anything that autoplays gets Pause. Reduced motion shows the finished chart.

## Build order
1. Approve: agents shown, structure, concept.
2. Copy for the section, /agents and the first three agent pages (COPY.md).
3. Build the **Workflow canvas** component first (the core piece) as a sheet you can see, then in the app.
4. /agents page → landing section → agent pages (flagship pair, market analysis), then the rest.
5. Test 1440 / 1024 / 390, reduced motion, build and lint; critique; fix.
