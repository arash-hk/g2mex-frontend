# Marketing agents · research (step 5.19, second pass) · 20 Dec 2026

## The brief, in the owner's words (voice note, 20 Dec 2026)

> داشتم با یه بنده خدایی صحبت میکردم که یه ایجنت درست کرده بودن که این ایجنته مشتری های محتمل رو پیدا میکرد و براشون مثلا یه پی دی اف درست میکرد میفرستاد، که راجع به بیزینسشون یه ریویویی داخلش بود. این مثلا b2b داشت کار میکرد که کاست پایین تری در میومد و چیز جالبی بود.
> الآن باید یه وقتی بزاری یه ریسرچی بری که ایجنت هایی که طراحی شدن تو حوزه مارکتینگ دقیقا تو کدوم بخش از مارکتینگ دارن چه کاری انجام میدن و ورکفلوشون چیه.
> یه همچین چیزی رو ui براش ایجاد بکنیم که دقیقا چی از کجا میاد، یه چیز چارت محور، یه چیزی مثل چیزی که داریم برای n8n میبینیم.
> این رو آماده اش بکنیم روی وبسایت بدیم بالا.
> فکر میکنم یکی از مهم ترین ایجنت هایی که لازم داریم برای پیدا کردن مشتری های محتمله، برای مارکت آنالایز و هر چیز دیگه ای که هستش.

And earlier: «مهمترین چیزی که دارم سرش صحبت میکنم marketing leads عه».

**What it asks for:**
1. Research: which part of marketing each agent works in, what it does, and its workflow.
2. A chart-based UI, like n8n, that shows exactly what comes from where.
3. Put it on the website (a landing section and its own pages).
4. Most important: an agent that finds likely customers (with the personal business review PDF, as in the owner's story), and market analysis.
5. Marketing only.

---

## Agents by marketing area

Each workflow reads as a chart: **trigger → sources → steps → outputs → where a person steps in.** Tools are the ones these workflows commonly use; the real stack is the team's call (Moein's agents run on n8n).

### 1 · Market and audience: know who to sell to

**Market analysis agent** (owner's priority)
- Trigger: a market question ("is there demand for X in Y?") or every month.
- Sources: Google search and SERPs, competitor sites and pricing pages, reviews (Google Maps, G2, app stores), job posts, LinkedIn company data, your CRM wins and losses.
- Steps: define the market → count the companies that match (bottom-up size) → map competitors and prices → read reviews for pains → score segments.
- Outputs: a market report (PDF or Notion), ranked segments, an ideal customer profile (ICP).
- Person: your team picks the segment to go after. Feeds the prospect finder.

**Competitor monitor** (Moein 5)
- Trigger: every week.
- Sources: competitor sites, pricing, socials, ads libraries, news, job posts, reviews.
- Steps: track changes → flag the ones that matter → summarise.
- Outputs: a weekly digest in Slack or email.
- Person: decides what to do about it.

### 2 · Prospecting: find likely customers (the owner's main agent)

**Prospect finder**
- Trigger: the ICP and segment from market analysis.
- Sources: Google Maps (via Apify or Outscraper), LinkedIn and Sales Navigator, Apollo, company websites, job posts, funding news.
- Steps: find companies → find the decision maker and a verified email → enrich (size, tech, signals) → score against the ICP → keep the ones above the line.
- Outputs: a scored lead list in your CRM, Sheets or Notion.
- Person: approves the list and the score line.
- Real workflows like this: n8n templates [18928](https://n8n.io/workflows/18928), [19946](https://n8n.io/workflows/19946), [13580](https://n8n.io/workflows/13580).

**Business review outreach** (the owner's story)
- Trigger: a high-scoring prospect.
- Sources: the prospect's website (speed, SEO, reviews shown, schema), Google Business profile, socials, ads library.
- Steps: audit their business → write a short, personal review → render a branded PDF → **re-check every claim on the live site** → draft the email with the PDF → approval → send → follow up → stop on reply.
- Outputs: a one-page review PDF and a sent email; replies land in your CRM.
- Person: approves each batch before it's sent; a reply with interest goes to your rep.
- Real example: an agent crew that [audited 154 small-business sites](https://dev.to/agentrunagency/how-my-ai-agent-crew-audited-154-small-business-sites-and-built-two-32-page-static-sites-with-4pdi), made one-page PDFs only for real issues, re-checked each issue before sending (10 of 30 were already fixed and dropped), and waited for the owner's approval.

### 3 · Outreach and conversations: start the conversation

**Personal cold email and LinkedIn** (Moein 8)
- Trigger: new approved leads.
- Sources: the lead's research from the prospect finder.
- Steps: write a different first line per lead → send a short sequence → stop when someone replies.
- Person: sets tone and limits; takes over on reply.

**Lead capture and qualification** (Moein 2)
- Trigger: a visitor opens the site chat, a Chatwoot widget or the Telegram bot, or fills a form.
- Sources: the conversation, page visits, enrichment data.
- Steps: answer → ask the qualifying questions → score → push to the CRM → alert sales.
- Outputs: a qualified lead with the answers, a booked call.
- Person: sales takes the qualified lead.

**Social listening** (Coseom)
- Trigger: always on.
- Sources: LinkedIn, X, Reddit, Telegram groups.
- Steps: spot people asking for what you sell → draft a helpful reply.
- Person: approves each reply.

### 4 · Content and visibility: get found

**Content repurposing** (Moein 1): one long piece → LinkedIn posts, X threads, Telegram posts, a newsletter. Person approves before posting.

**SEO content** (Moein 6): keywords → outline → draft → internal links → publish to WordPress or Webflow. An editor approves before publishing.

**AI search visibility (GEO)** (Moein 7): asks ChatGPT, Perplexity and Google's AI answers the questions your buyers ask → tracks whether you're mentioned → suggests content fixes. Your team picks the fixes.

**Growth and community** (Moein 3): runs a brand's Telegram channel or bot: posts, replies, welcomes new members, broadcasts. Person approves campaigns.

### 5 · Paid ads

**Ads agent**: reads Google, Meta and LinkedIn results → flags weak ads → drafts new variants → proposes budget moves. Nothing changes without your approval.

### 6 · Nurture and win-back

**Email nurture**: segments contacts by behaviour → writes the right sequence for each stage. Person sets the rules.
**Re-engagement** (Moein 4): spots users going quiet in product data → sends a personal nudge or offer. A reply goes to a person.

### 7 · Measurement

**Lead report**: every Monday, which channel brought which leads and what changed. Your team decides.

---

## What we put on the site

The section and pages show **the agents that bring leads**, in the order a lead moves:

| Stage | Agents shown |
|---|---|
| Know the market | Market analysis · Competitor monitor |
| Find likely customers | **Prospect finder** · **Business review outreach** (flagship pair) |
| Start the conversation | Personal cold email · Lead capture and qualification |
| Get found | Content repurposing · SEO content · AI search visibility |
| Bring them back | Re-engagement |

In reserve (can be added later): social listening, growth and community, ads, email nurture, lead report.

All agents stay `TODO: confirm` until the team says we deliver them.

## Sources
- [Coseom · 11 B2B marketing workflows](https://www.coseom.com/ai-agents-b2b-marketing/), [WE•DO · 40 growth agents](https://wedoworldwide.com/blog/40-ai-agents-every-growth-team-should-have), [Supermetrics](https://supermetrics.com/blog/ai-agents-for-marketing), [Rework · market research agents](https://resources.rework.com/tools/ai-agents/best-ai-agents-for-market-research)
- [Dev.to · audit-and-PDF outreach crew](https://dev.to/agentrunagency/how-my-ai-agent-crew-audited-154-small-business-sites-and-built-two-32-page-static-sites-with-4pdi), [Repliq · mini audits as outreach](https://repliq.co/blog/ai-agency-cold-email-personalization), [NovaKit · score then draft](https://www.novakit.ai/blog/ai-agents-business-automation-practical-guide)
- n8n templates: [18928](https://n8n.io/workflows/18928), [19946](https://n8n.io/workflows/19946), [13580](https://n8n.io/workflows/13580), [10760](https://n8n.io/workflows/10760)
- Most sources are vendor blogs; their numbers are unverified and none appear on the site.
