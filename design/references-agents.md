# Agents as a Service · research (step 5.19) · 20 Dec 2026

Two parts: **A** the agents G2MEX could offer (the catalog you pick from), **B** how others present agents (what to take, what to avoid). As in `references-new-sections.md`, from references we take structure and behaviour, never the look; the look comes from `DESIGN.md`.

Note: g2mex.com now serves this redesign, so the older site is no longer a live reference.

---

## Our angle (what makes G2MEX different from these products)

Artisan, 11x, Agentforce and the rest sell **one product you configure yourself**. G2MEX **builds the agent for your process, connects it to the tools you already use, runs and tunes it, and you own it** (same promise as "You own what we build" and the monthly Support step in Engage). Every agent below has a clear point where **a person takes over**. That moment is the section's common thread: the agent does the legwork, your team makes the calls.

---

## A · Agent catalog

Every agent is marked **Needs team confirmation** until the team says we can deliver it. The lead agent is the one the team named.

### Sales

**1. Lead finder & first message (outbound)** · the team's example
- **Does:** finds companies and people that match your ideal customer, researches each one, writes and sends a personal first message, follows up, reads replies.
- **Trigger:** your ideal-customer profile, plus signals (funding round, hiring, new role, visit to your site).
- **Steps:** find → research → write first message → follow up → read reply → hand over.
- **Person takes over:** when a lead shows interest, asks for a call, or asks about price. The rep gets the whole thread and a short brief (who they are, what they said, suggested next step) in the same conversation.
- **Tools:** email, LinkedIn, CRM (HubSpot, Salesforce, Pipedrive), lead data (Apollo, Clay), Slack.
- **Sample outcome:** `Sample` 40 interested replies a month handed to your team.
- **Watch:** sending rules differ by channel and country (anti-spam laws, GDPR, LinkedIn limits on automation). Artisan says plainly that Ava can't make calls for legal reasons. We should say which channels we use.

**2. Inbound lead responder**
- **Does:** answers a new website or form lead within minutes, asks the qualifying questions, books a meeting.
- **Trigger:** form submitted, chat started, email to sales@.
- **Steps:** reply → qualify → book → brief the rep.
- **Person takes over:** at the booked meeting, or at once for big accounts.
- **Tools:** site forms, chat widget, calendar, CRM.
- **Sample outcome:** `Sample` first reply in under 2 minutes, day or night.

**3. CRM reactivation**
- **Does:** writes to old contacts and lost deals with a reason to talk again.
- **Person takes over:** when someone replies with interest.
- **Tools:** CRM, email.

### Customer support

**4. Support agent (chat and email)**
- **Does:** answers from your help content, checks order or account status, does simple actions within your rules (resend invoice, change address).
- **Trigger:** new chat or email.
- **Steps:** understand → look up → answer or act → check it's solved.
- **Person takes over:** when the customer is upset, the case is out of policy (refund over a limit), or the agent isn't sure. The person gets a summary and the full conversation.
- **Tools:** help desk (Zendesk, Intercom, Freshdesk), your database or shop, Slack.
- **Sample outcome:** `Sample` 60% of questions answered without waiting.

**5. Phone receptionist**
- **Does:** answers calls, books and moves appointments, takes messages, routes callers.
- **Person takes over:** on request, or for anything urgent.
- **Tools:** phone line, calendar, CRM.
- **Watch:** voice is the hardest to make feel right; only offer it if the team has shipped one.

### Operations and back office

**6. Invoice and document processor**
- **Does:** reads invoices, receipts and forms from email, pulls out the data, matches it to orders, enters it into the accounting tool.
- **Trigger:** new document in an inbox or folder.
- **Steps:** read → extract → match → enter → file.
- **Person takes over:** anything that doesn't match, or is over an amount, waits for approval.
- **Tools:** email, Google Drive, accounting (Xero, QuickBooks), ERP.
- **Sample outcome:** `Sample` 20 hours of data entry a week.

**7. Order and supplier coordinator**
- **Does:** takes orders from email or WhatsApp, updates status, chases suppliers, tells customers when things move.
- **Person takes over:** delays, changes to price or terms.

**8. Hiring screener**
- **Does:** reads applications against the role, asks a few screening questions, books interviews.
- **Person takes over:** every decision about a candidate stays with a person.

**9. Internal help desk**
- **Does:** answers staff questions about tools, policies and HR from your own documents.
- **Person takes over:** anything personal or unclear.

### Marketing

**10. Content repurposer**
- **Does:** turns a product update, call or article into posts, emails and short copy in your voice.
- **Person takes over:** everything waits for approval before it's published.

**11. Review responder**
- **Does:** drafts replies to reviews, flags bad ones at once.
- **Person takes over:** negative reviews go to a person.

### Insight (ties to Discover and Launch)

**12. Weekly report analyst**
- **Does:** pulls your numbers (analytics, sales, support), writes a short summary of what changed and why, posts it to Slack every Monday.
- **Person takes over:** reads it and decides; the agent only reports.
- **Tools:** product analytics, CRM, Stripe, Slack.

**13. Market and competitor watcher**
- **Does:** watches competitors' prices, launches and reviews, and sends a digest.
- **Person takes over:** decides what to do about it.

### Recommendation for the section: 5 agents

| # | Agent | Why |
|---|---|---|
| 1 | Lead finder & first message | The team's example and the clearest handoff story. **Featured.** |
| 2 | Inbound lead responder | Same buyer, different moment; easy to understand |
| 3 | Support agent | The most asked-for agent type (customer service leads AI agent pilots in small businesses, per a 2026 Upwork survey) |
| 4 | Invoice and document processor | Shows we cover back office, not only sales |
| 5 | Weekly report analyst | Connects to our Launch stage (analytics and advice) |

Five covers sales, support, operations and insight, with a different handoff in each (interest, meeting, upset customer, mismatch, decision). Voice (5) only if the team has shipped one.

---

## B · How others present agents

| Reference | What we take | What we avoid |
|---|---|---|
| [Artisan · Ava](https://www.artisan.co/ai-sales-agent) | Three numbered steps with outcome headlines ("Wake up to booked meetings, not a full inbox"). Two lists side by side: what the agent **does** and what **you control** (approve before sending, lock tone, pause any time). Reps "only talk to prospects who are ready to buy". | Superlatives ("the only autonomous BDR"), the agent as a hired woman ("she", "no sick days"), salary comparisons |
| [11x](https://www.11x.ai) | Handoff written as a **rule**: "Never promise discounts" → hand off to a person. Speed-to-lead as one number. A transcript with timestamps ending in "Demo booked". | Space/rocket theme that has nothing to do with the product; stacked testimonials |
| [Salesforce · Agentforce](https://www.salesforce.com/agentforce/) | Each agent card has a **three-step chain** ("Qualifying inbound lead / Updating opportunity / Closing renewal deal") and a one-line benefit. "Hand off to humans only when needed." | The same image on every card; jargon (reasoning engines, runtimes); attacking the old way |
| [Relevance AI](https://relevanceai.com) | Agents grouped by team, each **name + one-line outcome**. A flow: Trigger → Agent → **Condition** → Agent, with an "Approval required" tag. A "Sent to a person" counter. | A full dashboard on the landing page; too much at once |
| [Lindy](https://www.lindy.ai) | **Live status chips** while it works: looking up the company → drafting in your voice → replied in 2 min. A "Reports to" line on each agent (the person it hands to). "Anything with outside impact waits for your OK." | "Hire me" job-ad persona; dozens of badges |
| [Sierra](https://sierra.ai) | Shows **why** conversations go to a person, as an honest metric. Each reasoning step marked done. Strong trust block. | Wall of 30 logos and 10 certifications we don't have |
| [Decagon](https://decagon.ai) | Outcome numbers tied to a named customer | Tabs by channel instead of by job; no handoff shown at all |
| [Atlassian · Rovo](https://www.atlassian.com/software/rovo) | The handoff as **one continuous conversation**: the person picks up the same thread, with history ([Rovo roundup](https://community.atlassian.com/forums/JSM-News-Discussions-articles/It-s-a-Rovo-roundup-Agent-releases-that-make-self-service-use/ba-p/3204587)) | The page itself has no agent catalog; it leads with connectors and big stats with no context |

### What every good one does
1. Each agent: **name, one-line outcome, 3 steps, where a person takes over.**
2. The handoff is a **clear rule** ("when X, a person takes over"), not a vague promise.
3. They show **control**: approvals, limits, pause.
4. They show the agent **working**: status chips, a short thread, or a flow, never just icons.

### What none of them do (our opening)
None shows the handoff itself as the visual moment. That's where our "dots → solid line" idea fits: the agent's work drawn dotted, and the line turning solid when a person takes over. This is a note for the design step, not a decision.

---

## Sources
- [Artisan · Ava](https://www.artisan.co/ai-sales-agent), [Artisan launch post](https://artisan.co/blog/artisan-launches-ava-2-0-first-autonomous-ai-bdr), [G2 evaluation of Ava](https://ai.g2.com/evaluations/categories/ai-sdr/artisan-ava)
- [11x](https://www.11x.ai), [11x docs](https://docs.11x.ai/)
- [Salesforce Agentforce](https://www.salesforce.com/agentforce/), [Agentforce SDR](https://salesforce.com/sales/ai-sales-agent/ai-sdr), [Einstein sales agents announcement](https://www.salesforce.com/news/stories/einstein-sales-agents-announcement)
- [Atlassian Rovo](https://www.atlassian.com/software/rovo), [Rovo roundup (community)](https://community.atlassian.com/forums/JSM-News-Discussions-articles/It-s-a-Rovo-roundup-Agent-releases-that-make-self-service-use/ba-p/3204587), [Team '26](https://www.atlassian.com/blog/company-news/rovo-team-26)
- [Relevance AI](https://relevanceai.com), [Lindy](https://www.lindy.ai), [Decagon](https://decagon.ai), [Sierra](https://sierra.ai)
- [Vendasta blog](https://www.vendasta.com/blog/ai-agents-for-small-businesses/): the Upwork survey figure (customer service 40% of small-business AI agent pilots, Q1 2026) comes second-hand through Vendasta and wasn't checked at the source

---

## Update · 20 Dec 2026 · the owner's focus: marketing leads

> «مهمترین چیزی که دارم سرش صحبت میکنم marketing leads عه»
> (The owner: "The most important thing I'm talking about is marketing leads.")

This is now the core and the goal of the section. Every agent in it must bring in leads, warm them up, or hand them to sales. Support, invoices and the weekly report leave the section.

### Moein's 8 suggestions (team, recommended, not required)
1. **Content repurposing:** one long post, interview or article → LinkedIn posts, X threads, Telegram posts, a newsletter (n8n workflow + AI gateway). Done by hand for LinkedIn today.
2. **Lead capture and qualification:** website chat, a Chatwoot widget or a Telegram bot asks the qualifying questions, scores the lead, pushes it to the CRM, alerts sales.
3. **Growth agent:** runs a brand's channel or bot: posting, replying, onboarding new members, broadcast campaigns.
4. **Re-engagement / churn:** spots users going inactive from product data, sends a personal nudge or offer.
5. **Competitor and market monitor:** competitor sites, pricing, socials and news → a weekly digest.
6. **SEO content:** keywords → outline → draft → internal links → published to WordPress or Webflow.
7. **AI search visibility (GEO):** checks whether ChatGPT, Perplexity and Google's AI answers mention the brand, tracks it, suggests content fixes.
8. **Personalized cold email:** a different first line per lead from research, a follow-up sequence that stops when someone replies.

### Proposed set for the section (awaiting approval)
Ordered as a lead's journey: get found → get the lead → start the conversation → bring them back. Each keeps a clear point where a person takes over.

| # | Agent | From | A person takes over |
|---|---|---|---|
| 1 | **Lead finder & first email** (featured) | team example + Moein 8 | A lead replies with interest → your rep gets the thread |
| 2 | **Lead capture & qualification** (site chat, Telegram bot) | Moein 2 | A qualified lead → sales is alerted with the answers |
| 3 | **Content repurposing** | Moein 1 | You approve before anything is posted |
| 4 | **SEO content** | Moein 6 | An editor approves before it's published |
| 5 | **AI search visibility (GEO)** | Moein 7 | Your team picks which fixes to make |
| 6 | **Re-engagement** | Moein 4 | A user replies → your rep takes it |

Kept in reserve: growth agent (Moein 3), competitor monitor (Moein 5).
