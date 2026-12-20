# Agents · design review (step 5.19b) · 20 Dec 2026

Seen rendered on the dev server: home #agents, /agents, /agents/business-review, at 375, 768 and 1440 (motion on, and the finished state with `?reduced-motion`), plus a keyboard pass on /agents and an automated contrast, heading and meta check. Light only (the site has no dark mode). UXKIN not connected.

## Scores (0–4 each)

| Principle | Score | Why |
|---|---|---|
| Message and hierarchy | 3 | Clear what it is and for whom; the /agents hero has no way to act, and the page ends with two CTAs |
| Consistency with DESIGN.md | 3 | Tokens, type and the dots → solid idea hold; a label above the agent-page H1 and dark-surface focus rings break the rules |
| Craft (not generic) | 3 | The canvas and the dot-market hero are the site's own; the funnel bands and related cards are plain mist cards |
| Motion with purpose | 3 | Runs explain the workflow; the pinned home run asks for about three screens of scroll for little change |
| Copy and honesty | 3 | Samples are labelled; sample business names look like real clinics and the PDF makes a claim about one |
| Accessibility | 2 | Good structure (one H1, ordered headings, live status); focus rings fail on dark surfaces; two small texts fail contrast |
| Responsive | 3 | No sideways scroll at 375/768/1440; funnel narrows on phones; the hero's wow moment is weak on phones |
| **Total** | **20/28** | |

## Must fix
1. **Focus ring invisible on dark surfaces.** Where: /agents hero button "Run the prospect finder"; the nav links while the nav is dark (the first thing a keyboard user meets on /agents). Why: `blue-500` on night is about 2.2:1; a focus ring needs 3:1, and DESIGN.md › Focus says `blue-400` on night. Fix: `focus-visible:outline-blue-400` on controls inside night panels and on the dark nav.
2. **Two texts under 4.5:1.** Where: the "Your rep" chip in the lead list (white 12px on `blue-400`, 4.11:1); "PDF · 1 page" on the sample review (`ink-400` on white, 3.25:1). Fix: the chip on `blue-500` (white on `blue-500` passes); the PDF label in `ink-500`.
3. **The /agents hero has no way to act.** Where: hero. The only button runs the demo; the contact form is six sections down (the nav's "Talk to us" is the only path). Fix: add **Plan your first agent** under the lead as the hero's primary action (with `data-hero-cta`, so the nav's button steps back as on the home page); keep the demo button as is.

## Should fix
4. **Two closing CTAs in a row on /agents.** "Tell us who you sell to." sits right above Contact's "Tell us what you want to build." Fix: drop the band and let Contact close the page.
5. **Label above the agent-page H1** ("FIND LIKELY CUSTOMERS"). The site removed labels above headings after the 14 Dec critique. Fix: put the stage in the breadcrumb (All agents / Find likely customers / Business review outreach).
6. **Two agent sections in a row on the home page.** The new Agents section is followed by Automate ("Let the routine run itself"), whose hub also runs a "New lead" agent. It reads as repetition. You asked to leave Automate alone, so this is your call: retire it, move it lower, or refocus it on non-marketing automation.
7. **Sample businesses look real.** Mitte Zahnarzt, Spree Dental Care, Lindenhof Dental and Brightsmile Clinic could be real Berlin clinics, and the sample PDF says "the site takes 6 seconds to load" about Northwind Dental. If one exists, that's a public claim about a real business. Fix: clearly made-up names (for example "Sample Dental Studio").
8. **The pinned home run is long and small.** About 2.8 screens of scroll for one run, with the canvas filling about half the screen. Fix: shorter pin (n × 14svh) and a larger canvas (bigger nodes and caption).
9. **No share image on /agents or the agent pages.** Their `openGraph` replaces the site's share image (og:image missing). Fix: add the site's share image (or an agents one) to their metadata.
10. **The funnel narrows on phones too.** The last band is 76% wide on a 375 screen and the pills wrap. Fix: narrow only from 1024.

## Nice to have
11. **The hero's moment is weak on phones:** the text and the card cover most of the panel, so few dots light up. Fix: more panel below the card, or allow matches in the side gutters.
12. **The hub's lit pairs mean nothing** (Google Maps → CRM, then LinkedIn → Sheets). Fix: tie each pair to an agent and name it ("Prospect finder: Google Maps → your CRM").
13. **Funnel bands and related cards are plain** next to the canvas. Fix: a tiny three-node strip of each stage's agent inside its band.

## Already good
One H1 per page and ordered headings; real text in the canvas (screen readers read every step); status announced politely; no sideways scroll at any size; reduced motion shows every finished state; samples labelled; build and lint pass.

## Fixes (20 Dec 2026, "fix all but 6")
All fixed except 6 (Automate repetition, left to Omid). Re-checked rendered at 375 / 768 / 1440, keyboard pass, contrast and meta check: no contrast failures, every control on a night surface shows the `blue-400` ring, /agents and the agent pages carry the share image, no sideways scroll; lint (only the old SmoothScroll warning) and build pass.
1. Night controls use the `blue-400` ring (hero buttons, shared buttons via `dark`). The nav already did; the first reading was taken mid-transition.
2. "Your rep" chip on `blue-500`; "PDF · 1 page" in `ink-500`.
3. **Plan your first agent** under the /agents lead (`data-hero-cta`; the nav button steps back).
4. The CTA band is gone; Contact closes /agents.
5. Agent pages: the stage moved into the breadcrumb; no label above the H1.
7. Sample businesses are "Clinic A · Mitte" … "Clinic E · Neukölln".
8. Pin is `100svh + n × 14svh`; the canvas is larger (68px nodes) and held near the middle of the screen.
9. Share image on /agents and every agent page.
10. Funnel narrows only from 1024.
11. Phones: more panel around the card and matches allowed in the gutters.
12. The hub lights one agent's real path and names it in the middle node.
13. Mini runs (start → work → person) on the stage bands and related cards.

Still open: the "Skip to content" link's ring is `blue-500` over the dark /agents hero (a site-wide component, same on every dark-topped page).
