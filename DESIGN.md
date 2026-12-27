---
name: G2MEX
description: Go To Market Experts. A product team that takes an idea from discovery and an AI-built prototype to a launched, automated business.
colors:
  white: "#FFFFFF"
  mist: "#F4F5F7"
  night: "#0A0B0D"
  night-2: "#15161A"
  deep: "#0A1450"
  ink-900: "#0A0B0D"
  ink-700: "#2A2D33"
  ink-500: "#5B5F6A"
  ink-400: "#8A8F99"
  ink-300: "#B9BDC5"
  ink-200: "#E3E5EA"
  ink-100: "#EEF0F3"
  bone: "#F2F3F5"
  night-dim: "#9A9EA8"
  night-line: "#24262C"
  deep-dim: "#AEB6E8"
  deep-line: "#1C2768"
  blue-50: "#EEF1FF"
  blue-100: "#D9DFFF"
  blue-300: "#8E9CFF"
  blue-400: "#5A6EFF"
  blue-500: "#0022FF"
  blue-600: "#0019C2"
  blue-700: "#00128F"
  error: "#D3261A"
  success: "#0B7A55"
  error-night: "#FF6B5E"
  success-night: "#3DD68C"
typography:
  display-xl:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(44px, 6vw, 88px)"
    fontWeight: 600
    fontStretch: "118%"
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  display-l:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(32px, 4vw, 56px)"
    fontWeight: 600
    fontStretch: "112%"
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  figure:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(40px, 4.5vw, 64px)"
    fontWeight: 600
    fontStretch: "118%"
    lineHeight: 1
    letterSpacing: "-0.035em"
rounded:
  tag: "8px"
  input: "14px"
  media: "16px"
  table: "16px"
  card: "24px"
  panel: "32px"
  pill: "999px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "56": "56px"
  "72": "72px"
  "96": "96px"
  "128": "128px"
  section-y: "96px"
  section-y-mobile: "64px"
  panel-inset: "12px"
  gutter: "clamp(16px, 3vw, 32px)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.blue-500}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.blue-600}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-900}"
    borderColor: "{colors.ink-300}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  card:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.card}"
    padding: "24px"
  card-hover:
    backgroundColor: "{colors.ink-100}"
  panel-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.bone}"
    rounded: "{rounded.panel}"
    padding: "72px 0"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-900}"
    borderColor: "{colors.ink-400}"
    rounded: "{rounded.input}"
    padding: "0 14px"
    height: "46px"
  tag:
    backgroundColor: "{colors.blue-50}"
    textColor: "{colors.blue-500}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "3px 8px"
---

# G2MEX design system

> منبع حقیقت طراحی. قبل از هر تغییر UI خونده می‌شه و قانون‌هاش در کد رعایت می‌شه. اگه استثنا لازم شد، اول قانون اینجا عوض می‌شه.

_فاز ۲ کامل شد (۱۳ دسامبر ۲۰۲۶). توکن‌های ماشینی (رنگ، تایپ، گوشه، فاصله) در frontmatter بالا و توکن‌های موشن در `.impeccable/design.json`ـن. بعد از فاز ۴ این فایل با کد واقعی دوباره چک می‌شه._

## Central idea
**Dots → solid line.** An idea starts as scattered dots and becomes something solid and built. The Dotted G mark tells it in one glyph; the page tells it from the hero to the contact button.

**The thread (step 2.4, 13 Dec 2026): A · the building line, with a hero assembly from B.**
1. **Hero:** on first load the hero's dot field gathers into the polyhedron (dots → shape). The six stage faces then fill one by one. The line starts at the polyhedron's centre dot.
2. **The line:** from the polyhedron's centre it drops straight down behind the giant wordmark, **makes one rounded turn inside the dotted seam** (where dots become solid) and **becomes the path of the six Process stages** (critique F1/F12, 14 Dec 2026). As the reader scrolls it fills solid from the top to a reading line at 55% of the viewport, with a small blue head at the tip. Past Process it continues section by section (to be specified as each section is built).
3. **Nodes:** the Process stage rings, then the phone in the FDE bento, where the first stretch of the thread ends (15 Dec 2026, option B).
4. **Between the bento and Contact the thread rests:** Services, Automate and Results carry the idea in their own way (dots forming each service, dotted lines turning solid in the hub, charts drawing).
5. **The end:** in the Contact panel the thread comes back: it enters at the panel's top edge, runs down the left margin (28px left of the content), fills with the 55% reading line, then turns right into the **Send** button. When the fill arrives, the button pulses once (a `blue-400` ring growing from 0 to 14px and fading, 900ms Settle). Same on all sizes. Reduced motion: the line is drawn full and there is no pulse. After a successful send the line ends on the confirmation line instead.

The thread is the only element that travels between sections. Nothing else follows the scroll from one section into the next.

## Logo
**Dotted G** (step 2.0, 13 Dec 2026). A G on a ring: the left half is dots (the prototype), the bottom-right arc and crossbar are solid (the product), the centre dot is the idea.

- Geometry (viewBox 100): ring centre 50,50, radius 38, stroke 12, butt caps. Opening at 40°. Four dots r6 at 126°, 162°, 198°, 234°. Centre dot r7.
- Small cut for 32px and below (`g2mex-mark-sm.svg`, `favicon.svg`): stroke 14, three dots r8 at 135°, 180°, 225°, centre dot r8.5.
- Colour: mark in Ink `#0A0B0D` with the centre dot in Blue `#0022FF`; on Night the mark is `#F2F3F5` and the dot `#5A6EFF`; on Blue everything is white.
- Files: `brand/g2mex-mark.svg`, `-night`, `-white`, `-sm`, `-sm-night`, `favicon.svg` (blue tile, radius 24/100).
- Wordmark (step 2.0b): Mona Sans 700, wdth 118, tracking -0.01em, GPOS kerning applied, outlined to SVG (`brand/g2mex-wordmark.svg`, `-night`). Lockup (`brand/g2mex-lockup.svg`, `-night`, `-white`): mark 1.05em tall, centred on the cap height, 0.38em gap to the letters. Outlines checked against live Mona Sans text at 200px: no visible offset.
- Fonts: `brand/fonts/MonaSans[wdth,wght].ttf` with `OFL.txt` (from google/fonts).

Do: use the small cut at 32px and below. Keep the centre dot the only blue in the mark.
Don't: recolour the dots blue, add an outline or a gradient, or use the large cut as a favicon.

## Color
Step 2.1 (13 Dec 2026), direction A. Sheet: `design/palette.html`. All ratios measured with the WCAG 2.x formula.

### Surfaces
| Token | Hex | Use | Share |
|---|---|---|---|
| `white` | `#FFFFFF` | Page base | ~62% |
| `mist` | `#F4F5F7` | Second light surface: cards on white, FAQ, comparison | ~12% |
| `night` | `#0A0B0D` | Moments: services, process, final CTA | ~18% |
| `night-2` | `#15161A` | Cards on night | |
| `deep` | `#0A1450` | Reserved (not used on the landing since 15 Dec 2026) | 0% |

### Ink (cool neutral, no warm tint)
`ink-900 #0A0B0D` headings and body · `ink-700 #2A2D33` body on mist · `ink-500 #5B5F6A` secondary text, placeholders (6.38 on white, 5.85 on mist) · `ink-400 #8A8F99` field borders on white, icons, disabled (3.25; never small text) · `ink-300 #B9BDC5` secondary button border · `ink-200 #E3E5EA` dividers · `ink-100 #EEF0F3` hover on white.

### Dark side
`bone #F2F3F5` text on night (17.73) · `night-dim #9A9EA8` secondary on night (7.34) and night-2 (6.74) · `night-line #24262C` · `deep-dim #AEB6E8` secondary on deep (8.67) · `deep-line #1C2768`.

### Blue
`blue-50 #EEF1FF` tag background · `blue-100 #D9DFFF` text selection · `blue-300 #8E9CFF` links on deep (6.79) and night-2 (7.19) · `blue-400 #5A6EFF` links and lines on night (4.79) · **`blue-500 #0022FF` brand: primary CTA, links on light, anything "built"** (white on it 7.86) · `blue-600 #0019C2` CTA hover · `blue-700 #00128F` CTA pressed.

### States (forms and messages only)
`error #D3261A` (5.17 on white) · `success #0B7A55` (5.34) · `error-night #FF6B5E` (7.05 on night) · `success-night #3DD68C` (10.50).

### Focus
2px outline, 3px offset: `blue-500` on white and mist, `blue-400` on night, white on blue and deep.

### Rules
Do:
- Blue only for the primary CTA, links, and what is "built" (filled polyhedron faces, the drawn part of the path, the logo's centre dot).
- On night use `blue-400` for links and thin lines; on night-2 and deep use `blue-300`.
- On deep the primary button is white with deep text.
- Field borders: `ink-400` on white, `ink-500` on mist (`ink-400` on mist is 2.98).
- Deep appears once per page.

Don't:
- Cream, paper or any warm-tinted background.
- Blue or neon gradients.
- `blue-500` as small text or thin lines on night (2.55) or deep (2.18).
- Two night or two mist sections back to back without a white section between them.
- State colours as decoration.

## Type
Step 2.2 (13 Dec 2026): **Mona Sans** (variable: wdth 75–125, wght 200–900) for display and body, **JetBrains Mono** for labels. Both OFL, self-hosted in phase 4. Sheet: `design/type.html`.

The idea: display type is **wide** (wdth 112–125), reading type is **normal width** (wdth 100). Width is the hierarchy, not extra weights.

| Role | Family | Weight | Width | Size | Line height | Tracking |
|---|---|---|---|---|---|---|
| Display XL (hero h1) | Mona Sans | 600 | 118 | clamp(44px, 6vw, 88px) | 0.98 | -0.035em |
| Display L (section h2) | Mona Sans | 600 | 112 | clamp(32px, 4vw, 56px) | 1.02 | -0.03em |
| Title (h3, card) | Mona Sans | 600 | 100 | 22–24px | 1.2 | -0.015em |
| Lead | Mona Sans | 400 | 100 | 18–20px | 1.5 | 0 |
| Body | Mona Sans | 400 | 100 | 16px | 1.6 | 0 |
| Small | Mona Sans | 400–500 | 100 | 14px | 1.5 | 0 |
| Button / nav link | Mona Sans | 500 | 100 | 15px | 1 | 0 |
| Label / HUD | JetBrains Mono | 500 | n/a | 11–12px, uppercase | 1.4 | 0.08–0.1em |
| Big number | Mona Sans | 600 | 118 | 40–64px, tabular | 1 | -0.035em |
| Lockup wordmark | Mona Sans | 700 | 118 | with the mark | 1 | -0.01em |
| Giant wordmark | Mona Sans | 800 | 125 | clamp(60px, 17vw, 220px) | 0.86 | -0.04em |

Do:
- Wide widths only at 32px and up. Body, lead and buttons stay at wdth 100.
- Keep display headlines short (about 8 words or fewer): wide type wraps early, especially on mobile.
- Mono only for labels, stage numbers, HUD text and small metadata.
- Tabular numerals for any number that changes or sits in a column.

Don't:
- Wide or mono for paragraphs.
- More than two weights in one view (usually 400 and 600).
- Letter-spacing on body text.
- Any second display family (no serif accents).

## Spacing, grid, radii
Step 2.3 (13 Dec 2026): **A · Soft frames**. Sheet: `design/layout.html`.

### Spacing (8px base)
`4 · 8 · 12 · 16 · 24 · 32 · 40 · 56 · 72 · 96 · 128`

| Token | Desktop | Mobile (<768) |
|---|---|---|
| Section gap (between sections) | 96 | 64 |
| Section head to content | 40 | 28 |
| Night panel padding (block) | 72 | 48 |
| Card padding | 24 | 20 |
| Card gap (bento) | 12 | 12 |
| Panel inset from viewport edge | 12 | 8 |

### Grid
- 12 columns on desktop, 6 on tablet (768–1023), 4 on mobile.
- Content max width 1200px; gutter `clamp(16px, 3vw, 32px)`.
- Bento: one large card spans 6 columns and 2 rows, small cards span 3. On tablet small cards span 3 of 6; on mobile everything spans the full width.

### Radii
| Element | Desktop | Mobile |
|---|---|---|
| Night / Deep panel | 32 | 24 |
| Card | 24 | 20 |
| Media (images, video, canvas frames) | 16 | 14 |
| Input, select, textarea | 14 | 14 |
| Table wrapper | 16 | 16 |
| Tag, small label chip | 8 | 8 |
| Buttons | pill (999) | pill |

### Buttons
Height 46 (primary and secondary), 38 for the small nav button. Horizontal padding 18–20.

### Rules
Do:
- Night and Deep sections are **inset rounded panels** (12px from the viewport edge, radius 32).
- One exception per page: the move from the hero into the first night section uses the **dotted seam** (dots thickening into night, as in Misc) instead of a panel edge.
- The **dot grid background** appears only in the hero and inside night panels.
- Nested radius = outer radius minus the gap between the two edges (a card 24px inside a radius-32 panel gets radius 8). When the gap is larger than the outer radius, use the normal card radius.

Don't:
- Square corners on cards or panels.
- Radius larger than 32 anywhere except pills.
- Full-bleed night sections (other than the seam exception).
- Dot grid on white content sections, FAQ or comparison.

## Motion vocabulary
Step 2.4. Sheet: `design/motion.html`. Engine in phase 4: GSAP (ScrollTrigger) + Lenis.

### Curves
| Name | Value | Use |
|---|---|---|
| Settle | `cubic-bezier(.22, 1, .36, 1)` | Entrances, hover, anything arriving |
| Glide | `cubic-bezier(.65, 0, .35, 1)` | Scroll-linked motion, state changes, path drawing |
| Exit | `cubic-bezier(.55, 0, 1, .45)` | Leaving only (menus closing, toasts) |

Never linear, except the scrubbed fill of the thread, which follows the scroll 1:1.

### Durations
| Token | ms | Use |
|---|---|---|
| micro | 160 | Colour on hover and focus |
| short | 320 | Card hover, arrow nudge, menu open |
| medium | 600 | Text and card entrances |
| long | 1200 | Path drawing, polyhedron face fill, hero assembly per phase |
| stagger | 60 | Between items in a group |

No single animation longer than 1600ms (scroll-scrubbed motion excepted). The hero assembly on first load is at most 1800ms in total, then the page is fully usable.

### Patterns
- **Text entrance:** each line rises from behind a mask (translateY 105% → 0), 600ms Settle, 60ms between lines. No fade, no blur, no letter-by-letter. **Exception (15 Dec 2026, phase 8):** the hero headline is on screen from the first paint (it is the page's largest content, so it sets LCP); from 768 the hero lead keeps its line entrance (below 768 the lead is the largest block, so it is shown at once too); the buttons, stage card and wordmark keep their entrance.
- **Fill:** dotted outline → solid (dash gap closes), 600ms Settle; colour changes with it (ink → blue).
- **Draw:** paths and charts draw along their length, 1200ms Glide.
- **Dot field:** dots within 130px of the pointer move away by up to 12px and come back on leave. Hero and night panels only.
- **Hover:** primary button goes blue-500 → blue-600 and its arrow moves 4px; secondary button border goes ink-300 → ink-900; cards go one step darker and their dotted icon completes. Nothing scales, lifts or bounces.

### Reduced motion (`prefers-reduced-motion: reduce`)
Everything renders in its final state: the hero polyhedron is already formed with stage 01 lit (tint) and its card, the thread is fully solid, all nodes and icons are complete, paths are drawn. The dot field does not react to the pointer. No parallax, no scroll-scrubbing. Hover colour changes stay, without transitions.

### Rules
Do: animate transform and opacity only (plus stroke-dashoffset for drawing); pause canvases that are off-screen; keep 60fps on a mid-range laptop.
Don't: scroll-jacking or snapping, autoplaying video behind text, motion that blocks reading for more than 1.8s, more than one thing moving for attention at a time.

## Components
Built from the decisions above (step 2.5, 13 Dec 2026). Sizes are desktop; mobile changes are noted.

### Nav (step 5.0, 14 Dec 2026: floating pill)
- A white **pill** floating 12px below the top of the viewport (8px on mobile), as wide as the content column (container minus gutters), height 56, 1px `ink-200` border, no shadow, no blur (solid white, not glass).
- **Takes the colour of what is under it** (14 Dec 2026, client request: the white pill merged with the light card in Services). A probe at the pill's vertical centre checks the section under it: over a night or deep panel (`data-nav-theme="dark"`) the pill turns **dark**: `night-2` fill, 1px `bone` at 15% border, links `night-dim` → `bone` (active `bone` with a `blue-400` dot), the night lockup, the "Go To Market Experts" label in `night-dim`, the menu button `bone` on a `night-line` border. Over white sections it stays white. The blue CTA is the same in both. Colours change in 160ms Settle; still solid, no shadow, no blur.
- Inside: lockup `g2mex-lockup.svg` at 22px tall (left) · links Process, Services, FAQ, Mona Sans 500 15px `ink-500` → `ink-900` on hover (centre) · small primary button "Talk to us", 38 tall (right). Padding 0 8px 0 20px so the button sits 8px from the pill edge.
- **Active link:** the link of the section under the middle of the viewport gets `ink-900` text and a 6px `blue-500` dot before it (the same "lit node" as the thread), and `aria-current="location"`. The mobile sheet shows the same dot (`blue-400`) and attribute.
- **Links only for built sections:** a link is listed only once its section exists (`soon: true` in site.ts hides it), so the nav never leads nowhere.
- **Logo:** 44px tall hit area; on the home page it scrolls smoothly to the top instead of reloading. Desktop (≥1024) shows "Go To Market Experts" (12px mono label, `ink-500`) after the lockup; the mobile sheet shows it under the lockup.
- **CTA "Talk to us":** while the hero's primary button is on screen it is the secondary style (white, 1px `ink-300` border), so only one blue action is in view; once the hero button scrolls away it becomes the primary blue. On mobile it only appears (38px, beside the menu button) once the hero button has scrolled away.
- **Scroll:** hides (translateY −140%) when scrolling down past 120px, returns on any scroll up, 320ms Settle. Stays visible while the mobile menu is open or focus is inside the nav. Reduced motion: never hides.
- **Mobile (<768):** lockup + a 44×44 round menu button (1px `ink-300` border). The button opens a **full-screen night sheet**: an inset panel (8px from the edges, radius 24, `night`), lockup-night and a close button on top, the links large (Display L, wide) in `bone`, each at least 48px tall, the reassurance line and the primary button at the bottom. Dialog semantics, focus moves to the first link and is trapped, Esc or the close button returns focus to the menu button, page scroll is locked. Opens with a 320ms Settle (links rise 60ms apart), closes with a 160ms Exit; instant under reduced motion.

### Buttons
| Variant | Height | Fill / text | Border | Hover | Use |
|---|---|---|---|---|---|
| Primary | 46 | `blue-500` / white | none | `blue-600`, arrow +4px | One main action per view |
| Primary on deep | 46 | white / `deep` | none | `blue-50` fill | Only inside the deep section |
| Secondary | 46 | white / `ink-900` (white, not transparent, so the dot field never shows through the label) | `ink-300` | border `ink-900` | Second action |
| Secondary on night | 46 | transparent / `bone` | `night-line` | border `bone` | Second action on night |
| Small | 38 | as primary | | | Nav only |

Pill radius, Mona Sans 500 15px (14 for small), padding 0 20 (0 14 small). Arrows are authored SVG (1.6px stroke), never a Unicode "→". Pressed: `blue-700` for primary. Disabled: `ink-200` fill, `ink-400` text, no hover. Focus per Color › Focus.

### Services list (Night panel; step 5.4; rebuilt 15 Dec 2026 on the pattern of the Ecosystem stage, sec-03, in the client's Main Landing)
- Night panel (inset 12/8, radius 32/24), `data-nav-theme="dark"`. **The section title is small** (h2 at Title 22px + the support line at small, `night-dim`) so each service's own heading leads (15 Dec 2026, client). From 1024 it sits **inside the ring**, vertically centred, left of the arc; below 1024 it opens the list.
- **Below 1024 (15 Dec 2026, after Misc's mobile stage):** also pinned while motion is on. The panel is 520svh; the stage stacks: the small title under the nav, then the **lower arc of a ring 260vw across** whose wheel holds 01–06 at 11° apart (upright numbers under their dots; the wheel turns `+pos × 11°` so the active number sits at the bottom centre), then the dot drawing (min(62vw, 30svh) square), then the service text sliding through one clipped cell (the title's support line is hidden here). On touch a dot change always plays in full (0.8s). Reduced motion or no JS: a plain numbered list (`01 / 06`) with each drawing as **still dots**.
- **From 1024:** the panel is 520svh; the stage (100svh) pins. A **ring 120svh across sits off the left edge, its arc at 25vw** (room for the title inside it) (1px `night-line`); its wheel holds 01–06 at 16° apart and turns (`--wheel = -pos × 16°`) so the active number faces the content; numbers fade with distance (min 0.3); the active number's dot fills `blue-400`. Columns 3.6 / 5 / 3.4: the ring and title · the services · the dot drawing. **Services slide up through one clipped cell** (`--y = (i − pos) × 45% of the viewport`, `--o = 1 − |i − pos| × 1.6`). **Hold on each service; move only in the middle 40% of its scroll share.**
- **Dot morph:** 12 sheets, each the drawing cut from its own random share of the dot grid. Between two services every sheet flies apart on its own (up to ±45% and ±30°, opacity to 0.6, sine-in), the drawing swaps at the midpoint, and the sheets land back in register (sine-out). Scroll-scrubbed with a 0.4s lag; on touch a change always plays in full (0.8s).
- **Keyboard:** focusing a service's Start link brings that service onto the stage; a "Skip to next section" link appears on focus.
- **Reduced motion:** no slide; services snap; the drawing shows as still dots and swaps.
- Start links go to Contact and remember the service (sessionStorage `g2mex:service`) for the form (step 5.8).

### Selected work (step 5.14, 15 Dec 2026: A · three featured)
- White page base after the night Results panel. Heading row: `display-l` (max 14ch) + lead on the left, "See all work" (secondary pill) on the right from 768; below 768 the button moves under the cards.
- Cards: the first spans the full width (image 2:1 from 1024, 16:10 below), the next two sit side by side from 768 (16:10). Image in a `rounded-card` frame with `bg-mist`, `object-cover`; under it the name (`text-title`), the one-liner (`text-small`, `ink-500`, max 60ch) and service tags (Tag role, `ink-500` on `mist`).
- The whole card is one link (name is the accessible name; "See the case" shows as a small arrow line). Hover: image scales to 1.03 over 0.6s Settle, arrow nudges 4px. Focus-visible: ring around the frame.
- Motion: each card rises 16px and fades in at 85%, once. Reduced motion: shown as is.

### Work pages (step 5.15, 15 Dec 2026: archive A · case study A)
- **Shell:** Nav and Footer on every page. Nav links are `/#section` (from another page they load the home page at that section; on the home page they scroll in place) plus **Work → /work**. "Talk to us" scrolls to the Contact panel, which every page ends with. Pages without a hero show the primary nav button from the start.
- **Archive `/work`:** h1 `display-xl` + lead; all projects as Selected-work cards (h2 names), two columns, first and last span both. No filters until there are more than 9 projects.
- **Case study `/work/[slug]`:** breadcrumb ("All work / name"), h1 = the project's claim (`display-xl`, max 22ch), line, service tags, hero image in a `rounded-panel` mist frame (natural ratio). Then a 3/9 grid from 1024:
  - **Chapter rail** (left, sticky, ≥1024 only): the four chapters as links beside a dotted thread that fills `blue-500` as the reading line passes each chapter; reached dots fill.
  - **Overview:** h2 + first paragraph in `text-title` (leading 1.4) + second in body `ink-500`.
  - **How it was built** (night panel): stage tabs (Research, Strategy, Design) with a progress bar each, a pause/play button, and a track of task nodes (dot → tick when done, spinner while in progress, dotted connector turning solid). Autoplay: 1.6s per task, 1.4s hold, loops; pauses on hover, keyboard focus, off screen (40%), or the button; a tab click shows that stage finished and pauses. Reduced motion: no autoplay, all done, no button. No cards inside the panel.
  - **Challenges we solved:** ≥1024 a vertical tab rail (title + sub) beside a mist detail panel ("The problem" → "What we did" h3 + body + tags); below 1024 the three follow as mist cards.
  - **The product:** gallery in two CSS columns (natural ratios, mist frames), rise-in once.
  - **Next project:** the next project as a big card; then Contact and Footer.

### Fit Check (step 5.14, 15 Dec 2026: A · two columns)
- White page base, no panel (it sits between the night Results panel and the mist FAQ panel, so no two light panels touch). Block padding `--panel-pad`.
- Heading (`display-l`, max 14ch) on top. Below it two columns from 768 (stacked under): **yes** (5 items) and **no** (3 items), each with an h3 (`text-title`) and a list divided by 1px `ink-200` rules, rows ≥56px.
- Yes items: `ink-900` text, a 20px `blue-500` disc with a white tick. No items: `ink-500` text, a 20px `ink-200` ring with an `ink-500` dash. Never colour alone: the h3 says which list is which.
- Close: "Sounds like you?" (`text-title`) + the primary pill "Talk to us" → #contact.
- Motion: rows rise 12px and fade in with a 0.06s stagger when the list's top reaches 85% (Settle, 0.6s), once. Reduced motion or no JS: shown as is.

### How we work together (step 5.14, 15 Dec 2026: A · night, four steps)
- Night inset panel (`data-nav-theme="dark"`), between the white Fit Check and the mist FAQ. Heading `display-l` bone (max 16ch) + lead (`night-dim`).
- Four steps: 4 columns from 1024, 2 from 768, stacked below. Each: number (label, `night-dim`), cost tag (Tag role; the Free tag is `blue-300` on a `blue-500/15` wash, the rest `bone/80` on `bone/8`), name (`text-title`), line (`text-small`, `night-dim`), a `night-line` rule, "You get" (label) and the outcome (`text-small`, bone).
- **Commitment line (≥1024 only, decorative):** a step path above the columns, one level per step (low → higher → highest → lower), rounded risers (r 8) at the column gaps; dotted `ink-500` track, `blue-400` fill scrubbed by scroll (section top from 80% to 35% of the viewport), a 6px dot at the fill's head. Label "Your commitment" (label, `night-dim`) at its left end. Reduced motion: drawn full.
- The cost tags carry the meaning on every size; the line only repeats it.

### FAQ (step 5.7, 15 Dec 2026: B · two columns)
- A `mist` inset panel (12/8 from the edges, radius 32/24, block padding 72/48), light, so the nav stays white over it.
- **≥1024:** 5 / 7 columns. Left, sticky 120px from the top: h2 (Display L, max 14ch), then "Still have a question?" (Title) with one line (small, `ink-500`) and the primary button "Talk to us". Right: the questions. **Below 1024:** one column; the question block comes after the list.
- **Question row:** a full-width button (min 64px, `aria-expanded`, `aria-controls`), the question in Title 20–22px `ink-900`, a 20px plus on the right that turns into a minus (its vertical bar scales to 0, 320ms Settle). Rows separated by 1px `ink-200` rules. Several can be open at once; all start closed. The answer (body, `ink-500`, max 60ch) opens with the grid-rows 0fr → 1fr height transition (320ms Settle); closed answers are `inert`.
- Only questions with a confirmed answer are rendered; the rest wait in COPY.md as `TODO: confirm`.

### Contact (step 5.8, 15 Dec 2026: A; the globe became the 3D mark on 27 Dec 2026)
- Night inset panel (12/8, radius 32/24, padding 72/48), `data-nav-theme="dark"`. **≥1024:** 6 / 6 columns: left the h2 (Display L, max 14ch), the body (body, `night-dim`) and the form; right the 3D mark. **Below 1024:** heading and form, then the mark (smaller) under them.
- **Form:** Name, Email (one row from 640), "What's your idea?" (textarea, 120px+). Fields follow DESIGN › Input on night: 46px tall, radius 14, 1px `night-line` border, `night-2` fill, `bone` text, `night-dim` placeholder, labels small `bone` above. Errors in `error-night` with an icon, under the field, the field gets `aria-invalid` and `aria-describedby`; the first invalid field takes focus. A hidden honeypot field. If a service was chosen in Services (sessionStorage `g2mex:service`), a chip "About: <service>" (removable) sits above the textarea and is sent with the message.
- **Send:** the primary button (46px). Sending: label "Sending…", disabled. Sent: the form is replaced by a confirmation line (Title, `bone`) with a `success-night` tick, announced (`role="status"`). Failed: a message under the button in `error-night` (`role="alert"`), the form keeps its values. Privacy line under the button (small, `night-dim`).
- **Delivery:** `POST /api/contact` (Next route handler) validates and forwards JSON to the webhook in `CONTACT_WEBHOOK_URL` (an n8n workflow, built with the client's go-ahead). Without it the route answers 503 and the form shows the failure message; never a fake success.
- **3D mark** (`src/components/logo3d`, 3D idea 2): the exact shapes of `brand/g2mex-mark.svg` as solid pieces, `bone` with a `blue-500` core. It puts itself together when first seen, then sways; drag turns it (a flick keeps it going), a tap turns it once. Vertical swipes still scroll the page. three.js (about 145 KB gzip) loads only when the visitor is within 700px; before that, and without WebGL, the flat mark stands there. Draws only on screen. Reduced motion: still, but it can be turned. The printable version is a 3D Builds artifact.
- The booking link stays hidden until confirmed.

### Footer (step 5.9, 15 Dec 2026: A · light)
- White, under the Contact panel; container width, block padding 48 (40 mobile). No panel, no card.
- **Row 1 (≥768, one line):** lockup (22px) with "Go To Market Experts" (label, `ink-500`) · the page links (Process, Services, FAQ, Contact; 15px/500 `ink-500` → `ink-900`, 44px hit areas) · "Back to top ↑" (same style). Below 768 they stack: lockup, links in a wrapping row, back to top.
- **Row 2:** a 1px `ink-200` rule, then "© 2026 G2MEX" (small, `ink-500`). Email, social and legal links are added here once they exist; a Privacy page is required before launch (the form collects personal data).

### Offer (27 Dec 2026: D · a list beside one stage, picked by Omid from `design/options`)
- Mist panel (inset 12/8, radius 32/24, padding 72/48). Two columns 5 / 7 from 1024, shared by the header and the body: heading (Display L) and lead, then the list and the stage. Below 1024: heading, lead, stage, list.
- **List:** four rows, each a real heading with a button (name 21–28px, 600, width 110%, `ink-900` open, `ink-500` closed; 72px tall; plus turns to minus). The open row shows the line (body), who it suits (small, `ink-500`), **Start with this** and an optional proof link. Every open panel has the same height, so nothing below moves when the service changes.
- **Rule on top of each row:** dotted `ink-300`; the open one fills to solid `blue-500` while its scene plays, so it's also the progress bar.
- **Stage:** night, radius 24, min 540px. Four SVG scenes (`src/components/offer/scenes.tsx`), each going from dots to solid: an engineer builds a screen, a routine runs, a document is read, a week of posts goes out. Sample labels only, no client data.
- **Tour:** a finished scene holds 2.2s, then the next service opens. Picking one stops the tour; the button in the stage pauses or restarts it. Runs only on screen. Reduced motion: no tour, finished scenes, solid rule.

### Team (27 Dec 2026: T4 · badges on straps, picked by Omid from `design/sections`, then redesigned)
- Mist panel (inset 12/8, radius 32/24, padding 72/48). Heading (Display L) and lead on one row from 1024, above the badges.
- **Line:** a 4px dotted `ink-300` line across the whole panel. When the section appears it fills to solid `blue-500` in 1.3s and drops each badge as it passes. One line from 1024 (four badges); below that two lines with two badges each.
- **Badge:** max 244px. Blue strap (26px, white G2MEX, two light edges; uneven lengths), a drawn crimp and hook ending in the card's slot, white card (radius 24/20) with a square photo, name (23/16px, 600), role (small, `ink-500`) and a full-width LinkedIn row (48px) under a dotted rule that turns solid blue on hover or focus.
- **Photos:** greyscale on devices with a pointer, so four different photos read as one set; the person you point at or focus turns to colour. Colour on touch. Without a photo: the dot grid with initials.
- **Motion:** strap pendulum, badge as a second one on the clip, strap gives when pulled, light moves over the sleeve as it turns. Leans away from the pointer, can be grabbed; vertical page scroll still works on touch. A move under 6px is a click, so the link works. Runs only on screen. Reduced motion: solid line, still badges.
- Not rendered in production until every member has a role; development shows the section with a note.

### Agents (step 5.19b, 20 Dec 2026: marketing leads; DRAFT until the owner approves)
Plan: `design/agents-plan.md`. Concept: the market is a field of dots; agents find the ones that fit, wire them into the pipeline and hand each warm lead to a person. Every wire is dotted while an agent works and solid once the run has passed. Techniques from Omid's picks (11x, n8n, Default, Attio, Warmly), never their look.
- **Agent console** (`src/components/agents/AgentConsole.tsx`, step 5.19c, 20 Dec 2026: replaced the workflow canvas after Omid found it not exciting enough). One run of an agent, filmed like a product demo (techniques from 11x and n8n). A night card (radius 24, 1px `night-line`), **plain night, no dot grid** (Omid: cleaner without), with three parts:
  - **Top bar:** three dots, `g2mex / agents / <agent> · run #0142` (mono), a green "Running" dot, the Sample tag.
  - **Canvas** (600px tall; 420 below 1024; 300 below 700): node cards 212×78 (`night-2`, radius 16, 42px icon tile, name 15/600, line 12px) with a status badge at the top right: dotted while waiting, a spinning `blue-400` ring while running, a solid `blue-400` tick when done. Triggers have a rounded left side; people are round and fill `blue-500` when done. The tools each step uses hang 150px below as pills, joined by dotted curves that turn solid `blue-300` when used. Wires between steps are dotted `#3A3D45`; a 4.5px `blue-400` packet (with a faint ring) travels each wire in 1s and the wire fills solid behind it; then the wire's count lands on it ("214 found"). Notes on what was left out sit under a step in mono (`↳ 176 below the line`). The camera glides to the working step (1.3s, power3.inOut), keeping it clear of the inspector. The handoff node sits under the last step; the camera tilts down to it at the end.
  - **Inspector** (380px, right, over the canvas from 1024; below the canvas on smaller screens): "Step N of M", the step's name, and its real output, animated: a count that rises and segment bars; a table that streams in, or filters (weak rows dim and collapse while the count falls); a checklist that ticks, with an optional one-page white "PDF" whose lines appear, and a claim that fails its re-check and is struck out; an approval card that a cursor clicks; an email that types itself with the personal line highlighted and an attachment; a reply and the handoff card (`blue-500` at 12% with a `blue-400` border). Under it, the **run log**: timestamped mono lines of what the agent did, the newest brightest, four at most.
  - **Chapters:** a Pause/Play button (44px) and one chapter per step with a progress track; a chapter click finishes the steps before it and plays from there.
  - Timing: each step's output starts while the camera and data are still moving (no dead time); a run is 25–35s and holds the last step 4.5s, then loops. Plays only while at least 35% is on screen. Reduced motion: the finished run; chapters switch without motion. Screen readers get the run summary; the output text is real text.
  - Runs live in `src/content/agent-runs.ts`: detailed runs for the ten core agents plus the flagship; every other agent's run is built from its steps (`runFor`): each step's output in large type, what it did, the tools it read, and the handoff at the end. Every name and number is a sample.
- **Home section** (white, after Offer; showcase rebuilt 25 Dec 2026 from `design/agents-benchmark.md`): heading (8 columns) and lead (4) share one row. **Showcase:** one night panel (radius 24). Top bar: the six marketing segments as text tabs (56px; picked one `bone` with a 2px `blue-400` underline) and the Sample tag. Under it, over the canvas from 1024 and above it on smaller screens: that segment's agents as pills (38px from 1024, 44px below; the picked one filled `blue-500`), the agent's line (Title), "What it brings" and **See how it works**. Then the console (`bare`: no top bar or frame; nodes at 60% of the canvas height, clear of the story). Both picker rows scroll sideways when they don't fit. The picker sits outside the console, which restarts on each pick, so focus stays put. Under the panel: **Plan your first agent** and **See all agents**. Tried and dropped on 20 Dec: a dark-panel section, a list column beside a narrower console, and a shorter console.
- **Run opening (25 Dec 2026):** every run starts on the whole workflow for 0.8s, then the camera moves to the first step (1.3s).
- **/agents hero** (`ProspectDemo`, brought back 20 Dec): a night panel whose dot grid is the market; under the lead, **Plan your first agent** (`data-hero-cta`). When the hero is first half on screen (and on **Run the prospect finder**): a scan passes over the dots, the matching dots turn `blue-400` (never under the heading, the lead or the card), the best five stay and fly into the lead list card; the first row gets a solid "Your rep" chip. Reduced motion: the finished list.
- **/agents catalog (27 Dec 2026, second pass: Omid found the first icon version messy):** three area tabs in one `mist` bar (icon, name, count; Marketing marked "Focus" from 1024; icon over name on phones). Under them one `mist` card per category, three across (two from 768, one on phones): 80px `blue-500` line icon, name, line, then a white list of its four agents. Row: 44px `blue-50` icon tile, name, one line; hover fills the row `blue-50` and the tile `blue-500`. Rows line up across cards (subgrid). No step strips, results or sample tags in the list: they are on each agent's page. Every agent in an area has its own icon (`AgentIcon.tsx`, 24px grid, 1.6 stroke).
- **/agents sections:** **Our agents**, the catalog (21 Dec 2026, team meeting: areas and segments; `design/agents-taxonomy.md`): three area tabs (pills 48px; the picked one filled `blue-500`; each with its agent count; Marketing first and marked "Focus"; arrow keys move between tabs; `#marketing`, `#strategy`, `#development` open a tab and scroll to the catalog). Each area: its line, then one row per segment, the segment's name and line on the left (4 columns), its agents as mist cards on the right (2 per row): icon tile, mini run, name (Title), line, the result with the Sample tag and an arrow (shortened 25 Dec 2026; segment names stay in view beside their cards from 1024); the whole card links to the agent page. All panels are in the page (inactive ones hidden). Then **Watch one run**, the flagship pair (text beside the sample review PDF), **What comes from where** (night panel), **You stay in control** beside **How we set it up**, Contact.
- **Agent pages:** breadcrumb All agents / area (links to its tab) / segment / name (no label above the H1), name (Display XL), line (lead), two facts (what it brings, Sample; a person steps in); **How it works**: that agent's own run in the console. Then reads and writes on a night panel, related agents as mist cards, CTA, Contact.
- Nav and footer gain **Agents** (/agents); on the agents pages it is the current page.
- **Mini run** (`MiniRun`): three 32px nodes (start → work → a person) joined by short wires, on stage bands and related cards. Dotted `ink-300` until on screen, then `blue-500` outlines, the wires fill and the person fills `blue-500`, 150–300ms apart. Decorative.
- **Focus on night:** every control on a night surface uses the `blue-400` ring (DESIGN.md › Focus); the shared buttons take `dark`.
- **Samples:** businesses are made up ("Clinic A · Mitte"), never a name a real business could carry.

### Automate hub (step 5.5, 14 Dec 2026: B · one job, start to finish)
- White section. h2 (Display L, max 18ch) and the body (body, `ink-500`, max 52ch); no label above.
- **Diagram (≥768):** three columns: four **inputs** (left), the **hub** (centre), four **outputs** (right), joined by lines. Inputs are buttons (pill, 48px tall, 1px `ink-200` border, white, 16px line icon + label, 15px/500); outputs are pills of the same size (`mist`, no border, not interactive). The hub is a night card (radius 24): label "Workflow + AI agent" (mono, `night-dim`), the three steps of the current example (each with a 16px status: dotted `night-dim` ring while waiting, `blue-400` tick when done; text `night-dim` → `bone`), then the result line (small, `bone`). A tag "Example" sits at the diagram's top right (`mist` / `ink-500`). **Below 768:** one column: inputs as a 2×2 grid, the hub, outputs as a 2×2 grid; lines run vertically.
- **Lines:** each input and each output is joined to the hub by a curve. At rest they are dotted (`ink-300`, 2px dots every 8px). The current example's lines draw **solid `blue-500`** (dots → solid line, the page's idea), its input turns `blue-500` (border and text, `blue-50` fill) and its outputs light the same way when the work reaches them. The hub is the section's thread node (the travelling thread itself arrives in step 5.10).
- **One example at a time** (the only motion in the section): input line draws (600ms Settle) → the three steps tick, 500ms apart → the two output lines draw (600ms) → outputs light and the result line rises (inside a mask) → hold about 4.5s so it can be read (critique F3) → everything returns to dotted (300ms Exit) → next example. About 7.7s per example; the four loop. The hub label names the job being run.
- **Control:** clicking an input runs that example now, even while paused. A Pause / Play button (32px visual, 44px hit area, label "Pause the examples", `aria-pressed`) sits in the hub card; Pause rests on a finished example, Play moves on at once. The loop also holds on a finished example while the pointer is over the hub or the inputs (not the whole diagram), while keyboard focus (focus-visible) is inside, and while less than half of the section is on screen. The input being shown carries `aria-current`; inputs have a pointer cursor and hovering one darkens its line. Runs the visitor starts are announced politely (job: result); autoplay is not announced.
- **Reduced motion:** no loop: the first example is shown complete (lines solid, steps ticked, outputs lit); clicking an input shows that one complete. No Pause button.

### Results dashboard (step 5.6; revised 15 Dec 2026, client: night not deep, no tabs, smaller)
- A **night** panel (inset 12/8, radius 32/24, block padding 72/48), `data-nav-theme="dark"`. h2 (Display L, `bone`, max 18ch) and one support line (body, `night-dim`). No label above it. (`deep` is no longer used on the page.)
- **Three compact cards side by side** (one column below 768): `night-2`, radius 24, padding 24/20. Each: the metric name (label) and a "Sample" tag, the headline figure (Title, `bone`) with a short note (small, `night-dim`), the plot (132px tall), first/last x labels (mono 12px), and a one-line caption. No tabs, no card inside the card.
- **Look** (after dark glowing dashboards such as EvilCharts; built in our own SVG to keep the page light): one blue family. Activation = four 6px rounded bars (`blue-400` → `blue-300` gradient, soft blue glow) under label + value rows. Retention = a 2px monotone line in `blue-400` with a soft glow over a fading `blue-400` wash. Time saved = eight columns ≤ 24px with a 4px round top and a top-to-bottom gradient; the latest one glows. Grid: three faint dotted rows and a solid baseline in `night-line`.
- **Hover:** crosshair that snaps to the nearest week on the line; per-column readouts; a `bone` chip, value first. Every value is also in a visually hidden table per card.
- **Motion:** each card builds when it reaches 85% of the viewport (cards 120ms apart): bars grow from the baseline, the line draws left to right (1.2s Glide) and its wash fades in, figures count up from 0. Anything already in view on load stays drawn. Reduced motion: drawn.
- All figures are samples (`Sample` · `TODO: real data`).

### Mobile sliders
No horizontal sliders on this page any more (14 Dec 2026): the FDE cards stack and Results became a tabbed dashboard. If one is ever needed: cards 78–82% of the viewport wide so the next one peeks in, scroll-snap to start, no scrollbar, a "Swipe →" label, full keyboard access.

### Card
- `mist` on white (`night-2` on night), radius 24 (20 mobile), padding 24 (20 mobile), no border, no shadow.
- Top: mono number (`01`), label or a 28px `blue-500` line icon. Middle: Title 22px (`--text-title`) + Small text in `ink-500`. A dotted icon draws solid when the card is in view.
- Hover (when the card is a link): background one step darker (`ink-100`; `night-line` on night) and the icon's dots close into a solid line (320ms Settle).

### Bento (step 5.3, 14 Dec 2026: B · the prototype that builds itself)
- White section. h2 (Display L, max 16ch) on its own, no label above it, no link.
- 12-column grid, gap 12. One large card (6 columns × 2 rows, `night` fill, radius 24) and four small cards (3 columns each, `mist`). Tablet (768–1023): large card full width, small cards 3 of 6. **Mobile: one column** (no slider: four short cards read better stacked).
- **Large card:** label row `Forward deployed engineer` (mono, `night-dim`) with the tag "Illustration" on its right (label style, `night-line` fill, `night-dim` text, radius 8; decorative, the drawing carries the text alternative). Then the **prototype drawing**, then the title (Title, `bone`) and body (body 16px, `night-dim`). From 768 to 1023 the large card is two columns (text left, drawing right).
- **The sketch under the drawing** (step 5.16, 15 Dec 2026): `public/fde/sketch.jpg`, an AI-generated photo (Figma, gemini-3.1-flash-lite-image; file "G2MEX · AI assets", team Thunder) of a pencil sketch of the same booking screen on dot-grid paper, top-down on near-black. Its phone outline is registered to our frame (scaled to the frame's height, centred on it) and feathered into the card at the top, bottom and far sides. Before the thread arrives the sketch is shown at full strength **instead of the dotted outlines**; when it arrives the solid blocks are traced over it and the sketch recedes to 16% (1.2s Settle). Reduced motion and no-JS: final state (sketch at 16%).
- **The drawing** (critique F10, 14 Dec 2026): a **phone with a booking screen** (title, a row of dates, time slots, a line of text, a button), first as **dotted outlines** (`night-dim` at 50%), then each block **becomes solid** (`bone` outline, `night-2` fill) one after another (600ms Settle, 60ms apart), the button fills `blue-400`, a tap ripple runs on it, and a round tick (`success-night`) appears beside the phone: someone real has tried it. It has `role="img"` and a text alternative. **It is the thread's node:** the thread comes out of the Process panel, turns once in the white gap, and ends at the top of the phone; the drawing builds when the thread's fill reaches it (the 55% reading line). Reduced motion: drawn solid, tick shown.
- **Small card:** no number. A 28px `blue-500` line icon at the top (dotted until the card itself is in view, then drawn solid, 600ms Settle), Title 22px, small text `ink-500`. Icons say each claim: a phone with a tick (tested before spend) · a person on one unbroken line (no hand-offs) · a checklist with a pick (AI drafts, a person decides) · a key (you own it). Not links, so no hover state. Rows are equal height.
- Entrance: each card rises 16px and fades in when **it** reaches 85% of the viewport (Settle 600ms), once. If the section is already past on load, nothing is hidden. Print and reduced motion: no entrance, final state.
- Under the grid: a quiet text link "Talk to an engineer →" (`blue-500`, 15px/500, 44px hit area) to Contact.

### Night panel
`night` fill, radius 32 (24 mobile), inset 12px from the viewport edge (8 mobile), block padding 72 (48 mobile), dot grid background (22px spacing, dots `bone` at 14% opacity, reacting to the pointer). Text: `bone` / `night-dim`, links `blue-400`.

### Deep section
Same shape as the night panel, `deep` fill, used once (results). Secondary text `deep-dim`, links `blue-300`, primary button white with deep text.

### Seam (once per page)
Between the hero and the first night section, 72px: on white, dots (1.3px every 7px) fade in from nothing, then night rises through them and is solid before the edge, so there is no visible line where the panel starts. Replaces the top edge of that one panel. The hero wordmark keeps 24px of white above it.

### Process section (step 5.2, 14 Dec 2026: B · the thread runs through the stages; revised after critique 17/24)
- **Entry:** the dotted seam, then the night panel (inset 12px / 8px mobile) with square top corners and radius-32 bottom corners.
- **Thread:** one SVG path from the hero polyhedron's centre x at the seam top, one rounded turn (cubic) into the stage rail, then straight down to the centre of stage 06. Track: 2.4px round dots every 8px, `ink-300` on white grading to `ink-500` on night (3.08:1). Fill: 2px solid, `blue-500` grading to `blue-400`, its tip held exactly on the reading line (55%, `THREAD_READING_LINE`), with a 12px head (6px dot, 12px 20% halo) while it travels. Below lg the turn finishes in the panel's top padding, above the heading.
- **Layout (≥1024):** 5 / 7 columns. Left, sticky 120px from the top: h2 "Six steps from idea to automation." (Display L, `bone`, max 18ch, balanced), one support line (body, `night-dim`), primary CTA "Tell us your idea". Right: the six stages. Below 1024: one column on a left rail; heading, support line and stage text all start 64px in, right of the path; the CTA comes after stage 06.
- **Stage row:** the 44px icon ring **is** the node on the path (the same six icons as the hero polyhedron, 1.6px stroke) · `0N` label (mono, decorative) above the name (Title) inside the h3 · stage line (small, `night-dim`, always readable). Rows 56px apart (40 mobile). Each row has `id="stage-N"` and `scroll-margin-top: 36vh`, so any link or face click lands it above the reading line.
- **States** (320ms Settle): *waiting*: 1.5px dotted `ink-500` ring, `night-dim` icon and name. *Reached* (ring centre above the reading line): solid `blue-400` ring, `blue-300` icon, `bone` name. *Current* (the last reached row): ring filled `blue-400`, white icon (4.11:1), echoing the hero's active face. Scrolling back up reverses all of it.
- **Focus:** in-page links are handled by our own scroll (not Lenis anchors); after scrolling, the target takes focus (`tabindex=-1` added when needed, no ring after a mouse click).
- **Reduced motion:** path full, all stages reached, no current state, no head.

### Input, select, textarea
Height 46 (textarea from 120), radius 14, padding 0 14, Mona Sans 400 16px (16 avoids zoom on iOS). Border `ink-400` on white, `ink-500` on mist, `night-line` on night. Placeholder `ink-500`. Focus: 2px focus ring, border unchanged. Error: border and message in `error`, message 14px under the field with an icon, never colour alone.

### Tag
JetBrains Mono 500 12px uppercase (the `label` role; 14 Dec 2026, critique F16), tracking 0.08em, radius 8, padding 3 8, `blue-50` fill with `blue-500` text, `mist` with `ink-500`, or on night `night-line` with `night-dim`. Sample-data badge uses the second style and says "Sample".

### Thread (the building line)
- One continuous line: hero polyhedron centre → wordmark → one turn in the seam → the Process stage rail (see Process section for exact geometry).
- Track: 2.4px round dots every 8px; `ink-300` on white, `ink-500` on night.
- Fill: 2px solid `blue-500` (`blue-400` over night, `blue-300` over deep), tip held on the 55% reading line.
- Head: 12px dot with a 20% halo while the fill travels.
- Nodes: in Process the stage icon rings are the nodes (waiting / reached / current). Other sections define theirs when built.

### Hero polyhedron (step 5.1 v2, 14 Dec 2026: one stage at a time)
- Dodecahedron, wireframe, **thin solid edges** (v3, 14 Dec 2026): front edges 1px `ink-400`, back edges 1px `ink-200`. Vertices stay as 2px ink dots, so the load still reads as dots becoming lines.
- **Load:** 110 dots lift off the dot grid and gather into the shape (≤1.3s). On phones this starts when the polyhedron is on screen.
- **Stage cycle (one at a time, the only blue):** the polyhedron turns the active stage face to the viewer (240ms Glide; the switch was cut to 30% of its first timing on 14 Dec 2026 at the client's request, so it snaps) and the face **lights up in place** (no lift, no scaling: v4) **as a light tint** (`blue-50` fill, 1.5px `blue-500` outline, `blue-500` icon and name, 6.98:1). No full-blue flash on autoplay (critique F7, 14 Dec 2026). Lights in about 180ms, holds about 2s, then goes out (150ms Exit) and the next stage turns to the front. Each stage 2.5s (15 Dec 2026, client request; was 6s for reading time, critique F6: the pause button and hover hold still let a visitor stop on a stage); the six stages loop. The first stage is already facing the viewer, so it lights as the card arrives.
- **Full `blue-500`** (white icon and name) is reserved for a face the visitor chose: hovered, tapped or focused.
- **Stage ring:** stage 01 is the face pointing at the viewer at rest; 02–06 its five neighbours clockwise from the top. Faces carry **icons, not numbers**: waiting faces show only their icon (`ink-500`); the active face shows its icon and name. Icons are authored line icons (24px grid, 1.6px round stroke, same weight as the Dotted G): Discover magnifier · Strategy folded map · Prototype screen with pointer · Build layers · Launch upward arrow · Automate closed loop. The stage number lives on the card.
- **The polyhedron never follows the pointer** and never turns while the pointer or a finger is on it (critique F1–F3, 14 Dec 2026). The dot field behind it still moves away from the pointer, and keeps a soft clear zone behind the copy column.
- **Card:** a night card (radius 16, padding 16) centred under the polyhedron: `0N · NAME` (label, `night-dim`), the stage line (small, `bone`, lines rise from a mask), a six-segment progress bar (active segment fills over the stage's time, `blue-400` on `night-line`) whose segments are the **six stage links** (44px tall hit areas, labelled "01 Discover"…, visible focus ring), and a **Pause / Play** button (32px visual, 44px hit area, fixed label "Pause the stages" with `aria-pressed`; WCAG 2.2.2). The thread runs from the polyhedron through the card: solid from the bottom of the shape's outline (on the centre line) to the card, dotted again below it.
- **Pauses** while the pointer is over the polyhedron or the card, while a stage link has keyboard focus, while the hero is off screen, and when the user presses Pause.
- **Hover** a face: it lights **where it is** (full blue, icon and name), the card shows that stage, and the shape stops turning while the pointer is over it. **Click**: scroll to that stage in Process. **Leave**: the cycle continues from the chosen stage. **Keyboard:** the card's six stage links; focusing one turns its face to the front (full blue, 3px `ink-900` ring). **Touch:** tap a face to light it in place (the cycle pauses and the Pause button shows Play; the card says "Tap again to see this step"); tap the same face again to open it; Play resumes.
- **Reduced motion:** no assembly, no cycle, no rotation animation: stage 01 is shown lit with its card; hover, focus or tap switches stages instantly.
- Size: up to 460px square on desktop (right column), 360px tablet, 224px mobile under the copy, with the card overlapping its bottom 16px so face and card share the screen.
- QA aid: add `?reduced-motion` to the URL.

### Hero wordmark (F11)
The giant G2MEX at the bottom of the hero is drawn in **dots** (a dot pattern clipped to the outlined letters), not solid ink, so the headline stays the heaviest element. As the reader scrolls and the thread passes it, the dots grow until the letters are solid (scrubbed, from the wordmark's top at 70% of the viewport height to 30%). Dot pattern: 22 units apart, r 5.5 → 16. Reduced motion: solid.

### Dot field
22px grid, dots 1.1px `ink-900` at 16% (bone at 16% on night). Within 130px of the pointer, dots move away by up to 12px and grow slightly. Hero and night panels only. Off-screen canvases pause.

### Sample data
Every invented number, logo, case study or quote carries a "Sample" tag (see Tag) on the page and `TODO: real data` in COPY.md.

## Rules (Do / Don't)
A one-page summary. The section rules above win if anything here is shorter.

Do:
- White base; night and deep only as inset rounded panels (deep once per page); one dotted seam after the hero.
- Blue only for the primary action, links and what is "built" (filled faces, the drawn line, the logo's centre dot).
- Wide Mona Sans for display (32px and up); normal width for reading; JetBrains Mono only for labels.
- Every motion is a story of dots becoming solid; the thread is the only thing that travels between sections.
- Check contrast against the table in Color; use the lighter blue on dark surfaces.
- Label every sample number, logo or quote as "Sample".

Don't:
- Cream, paper or warm backgrounds; blue or neon gradients; glassmorphism; drop shadows on cards.
- Blue-500 text or thin lines on night or deep.
- Square cards or panels; radii above 32 (except pills).
- Scroll-jacking, bouncing or scaling on hover, or more than one thing moving for attention.
- Third-party widgets: we build our own in this system.
- Invented testimonials, client logos, licences or awards presented as real.

### Critique fixes, 15 Dec 2026 (step 5.18)
- Contact fields on night: border `#646873` (about 3:1 against `night-2`, WCAG 1.4.11) instead of `night-line`; labels hold only the field name, errors and the service chip sit after them; after a send, focus moves to the success or failure message.
- Results is the one place where blue gradients and glow are allowed (night panel, charts only); everywhere else the no-gradient rule stands.
- Services: inactive dial numbers never drop below 55% opacity; the support line shows (small) on phone and tablet too.

### Phase 6–7 pass, 15 Dec 2026
- White sections share one rhythm: block padding `--section-y` (96 / 64 mobile). Two white sections in a row (Selected work → Fit Check) share one gap: the second has no top padding.
- How we work together below 768: a dotted rail on the left with one `blue-400` dot per step, sized and weighted by how much the step asks of you (Idea check small, Build largest, Support smaller again). Decorative; the cost tags carry the meaning.
- Every GSAP duration and ease comes from the motion tokens (`dur`, `ease`).

### Desk series and 404 (15 Dec 2026)
- **Process artifacts:** a stage may carry its desk-series sketch (`stages[].artifact`, prompts in design/asset-prompts.md). From 1024 with motion: one 3:2 frame (max 440px) under the heading's button, showing the current stage's sketch (fade and rise 8px, 600ms Settle; empty for stages without one). Below 1024, and without motion: the sketch sits under its stage's line (3:2, max 320px). Only the Prototype stage has one so far (the FDE sketch).
- **404:** white page, h1 `display-xl` + lead + "Back to home" (primary) and "See our work" (secondary); beside it a mist panel with the broken thread (a solid blue line from a node that turns into fading dots) until the desk-series 404 image replaces it.

