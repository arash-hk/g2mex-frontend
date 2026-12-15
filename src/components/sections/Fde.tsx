"use client";

import { useRef } from "react";
import { fde } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, dur, ease, THREAD_READING_LINE } from "@/lib/motion";

/** Small-card icons, 28px grid, one per claim (authored for this section). */
const ICONS = [
  // test before the big spend: a phone that passed a test
  "M10 3h8a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 14l2.5 2.5L17 12",
  // one person, no hand-offs: a person on one unbroken line
  "M14 9a3 3 0 1 0 0-6a3 3 0 1 0 0 6M9 17c0-3 2.2-5 5-5s5 2 5 5M3 23c4-3 7.5 3 11 0s7-3 11 0",
  // AI speed, human judgement: a drafted list, one line picked
  "M4 7h11M4 13h11M4 19h7M17 17l3 3 5-6",
  // you own what we build: a key
  "M10 19a5 5 0 1 0 0-10a5 5 0 1 0 0 10M13.5 17.5l10 7M19 21l2-3M22 23l2-3",
];

/**
 * The prototype drawing: a phone with a booking screen. It renders solid (the final state, also for
 * reduced motion, print and no-JS); the build turns it to dotted outlines first and makes it solid block
 * by block, then the button is tapped and a tick says someone real tried it.
 */
type Kind = "frame" | "line" | "bar" | "dot" | "pick" | "slot" | "button";
const BLOCKS: { d: string; kind: Kind }[] = [
  { kind: "frame", d: "M120 4h80a16 16 0 0 1 16 16v170a16 16 0 0 1-16 16h-80a16 16 0 0 1-16-16V20a16 16 0 0 1 16-16z" },
  { kind: "line", d: "M148 14h24" },
  { kind: "bar", d: "M121 28h52a5 5 0 0 1 0 10h-52a5 5 0 0 1 0-10z" },
  { kind: "bar", d: "M119 46h70a2.5 2.5 0 0 1 0 5h-70a2.5 2.5 0 0 1 0-5z" },
  { kind: "dot", d: "M118 68a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
  { kind: "dot", d: "M136 68a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
  { kind: "pick", d: "M154 68a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
  { kind: "dot", d: "M172 68a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
  { kind: "dot", d: "M190 68a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
  { kind: "slot", d: "M123 84h26a7 7 0 0 1 0 14h-26a7 7 0 0 1 0-14z" },
  { kind: "slot", d: "M171 84h26a7 7 0 0 1 0 14h-26a7 7 0 0 1 0-14z" },
  { kind: "slot", d: "M123 104h26a7 7 0 0 1 0 14h-26a7 7 0 0 1 0-14z" },
  { kind: "slot", d: "M171 104h26a7 7 0 0 1 0 14h-26a7 7 0 0 1 0-14z" },
  { kind: "bar", d: "M119 132h82a2.5 2.5 0 0 1 0 5h-82a2.5 2.5 0 0 1 0-5z" },
  { kind: "bar", d: "M119 143h56a2.5 2.5 0 0 1 0 5h-56a2.5 2.5 0 0 1 0-5z" },
  { kind: "button", d: "M127 168h66a11 11 0 0 1 0 22h-66a11 11 0 0 1 0-22z" },
];

/**
 * public/fde/sketch.jpg (1264×848, AI-generated in Figma, 15 Dec 2026). Its phone outline spans x 511–752,
 * y 175–662; scaled so that outline's height matches our frame (202) and centred on it (160, 105).
 */
const SKETCH = (() => {
  const s = 202 / 487;
  return { src: "/fde/sketch.jpg", w: 1264 * s, h: 848 * s, x: 160 - 631.5 * s, y: 105 - 418.5 * s, rest: 0.16 };
})();

const SOLID: Record<Kind, { stroke: string; fill: string }> = {
  frame: { stroke: "rgba(242,243,245,0.5)", fill: "var(--color-night-2)" },
  line: { stroke: "rgba(242,243,245,0.5)", fill: "none" },
  slot: { stroke: "rgba(242,243,245,0.6)", fill: "none" },
  bar: { stroke: "none", fill: "rgba(154,158,168,0.45)" },
  dot: { stroke: "none", fill: "rgba(154,158,168,0.6)" },
  pick: { stroke: "none", fill: "var(--color-bone)" },
  button: { stroke: "none", fill: "var(--color-blue-400)" },
};

function Prototype() {
  return (
    <svg viewBox="0 0 320 210" role="img" aria-label={fde.large.alt} className="mx-auto block h-auto w-full max-w-[440px]">
      <defs>
        {/* feather the photo into the card: top and bottom (where the sheet runs out of frame) and the far sides */}
        <linearGradient id="fde-fade-y" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.16" stopColor="#fff" />
          <stop offset="0.8" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id="fde-fade-x" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.12" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="fde-mask-y" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="210">
          <rect width="320" height="210" fill="url(#fde-fade-y)" />
        </mask>
        <mask id="fde-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="210">
          <rect width="320" height="210" fill="url(#fde-fade-x)" />
        </mask>
      </defs>
      {/* the idea: a pencil sketch on paper (AI-generated photo), its phone outline registered to ours;
          it fades to a trace once the solid screen is drawn over it. Final state by default. */}
      <g mask="url(#fde-mask-y)">
      <image
        data-sketch
        href={SKETCH.src}
        x={SKETCH.x}
        y={SKETCH.y}
        width={SKETCH.w}
        height={SKETCH.h}
        preserveAspectRatio="none"
        mask="url(#fde-mask-x)"
        opacity={SKETCH.rest}
      />
      </g>
      {BLOCKS.map((b, i) => (
        <g key={i} data-block={b.kind}>
          {/* solid: the built thing */}
          <path data-solid d={b.d} pathLength={1} fill={SOLID[b.kind].fill} stroke={SOLID[b.kind].stroke} strokeWidth="1.25" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ))}
      {/* the test: a tap on the button, then a tick beside the phone */}
      <circle data-tap cx="176" cy="179" r="4" fill="none" stroke="var(--color-bone)" strokeWidth="1.5" opacity="0" />
      <g data-tick>
        <circle cx="254" cy="150" r="15" fill="var(--color-night-2)" stroke="var(--color-success-night)" strokeWidth="1.5" />
        <path d="M247 150.5l5 5 9-10" fill="none" stroke="var(--color-success-night)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* where the thread arrives */}
      <circle data-node cx="160" cy="4" r="0.5" fill="none" />
    </svg>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="var(--color-blue-500)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path data-dotted d={d} strokeDasharray="0 4" opacity="0" />
      <path data-solid d={d} pathLength={1} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

/**
 * 03 · The FDE difference (DESIGN.md › Components › Bento, Thread).
 * The thread comes out of the Process panel and ends on a phone; when it arrives, the prototype builds
 * itself from dotted outlines, is tapped, and gets a tick: the FDE's job in one picture.
 */
export function Fde() {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current!;
      const reduced = prefersReducedMotion();
      const track = svg.current!.querySelector<SVGPathElement>("[data-track]")!;
      const fill = svg.current!.querySelector<SVGPathElement>("[data-fill]")!;
      const head = svg.current!.querySelector<SVGGElement>("[data-head]")!;
      const drawing = el.querySelector<SVGSVGElement>("[data-drawing] svg")!;
      const node = drawing.querySelector<SVGCircleElement>("[data-node]")!;
      const readLine = () => innerHeight * THREAD_READING_LINE;

      // ---- the thread, in this section's coordinates ----
      let total = 0, nodeY = 0;
      let lut: { l: number; y: number }[] = [];
      const lengthAt = (y: number) => {
        if (y <= 0 || !lut.length) return 0;
        if (y >= lut[lut.length - 1].y) return total;
        let i = 0;
        while (i < lut.length - 1 && lut[i + 1].y <= y) i++;
        const a = lut[i], b = lut[i + 1];
        return b.y === a.y ? b.l : a.l + ((y - a.y) / (b.y - a.y)) * (b.l - a.l);
      };
      let built = false;
      const update = () => {
        if (!lut.length) return;
        const readY = reduced ? Infinity : readLine() - el.getBoundingClientRect().top;
        const len = lengthAt(readY);
        fill.style.strokeDashoffset = String(total - len);
        const p = fill.getPointAtLength(Math.max(len, 0.01));
        head.setAttribute("transform", `translate(${p.x} ${p.y})`);
        head.style.opacity = !reduced && len > 0 && len < total ? "1" : "0";
        if (!built && readY >= nodeY) { built = true; buildDrawing?.(); }
      };
      const layout = () => {
        const box = el.getBoundingClientRect();
        const ring = document.querySelector("#stage-6 [data-ring]")?.getBoundingClientRect();
        const h2 = el.querySelector("h2")!.getBoundingClientRect();
        const grid = el.querySelector("[data-grid]")!.getBoundingClientRect();
        const n = node.getBoundingClientRect();
        const x0 = ring ? ring.left + ring.width / 2 - box.left : n.left - box.left;
        const xn = n.left + n.width / 2 - box.left;
        nodeY = n.top + n.height / 2 - box.top;
        const padTop = h2.top - box.top, gTop = grid.top - box.top, hBottom = h2.bottom - box.top;
        // pass the heading on its right, then turn to the phone in the gap above the grid
        const xd = Math.min(Math.max(x0, h2.right - box.left + 28), box.width - 24);
        const t1 = Math.max(16, padTop * 0.75);
        const g0 = hBottom + (gTop - hBottom) * 0.15, g1 = gTop - 2;
        let d = `M${x0} 0`;
        d += Math.abs(xd - x0) < 1 ? `V${t1}` : `V4C${x0} ${t1 / 2} ${xd} ${t1 / 2} ${xd} ${t1}`;
        d += `V${g0}`;
        d += Math.abs(xn - xd) < 1 ? `V${g1}` : `C${xd} ${(g0 + g1) / 2} ${xn} ${(g0 + g1) / 2} ${xn} ${g1}`;
        d += `V${nodeY}`;
        svg.current!.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        track.setAttribute("d", d);
        fill.setAttribute("d", d);
        total = fill.getTotalLength();
        fill.style.strokeDasharray = `${total} ${total}`;
        lut = [];
        for (let l = 0; l <= total; l += 4) lut.push({ l, y: fill.getPointAtLength(l).y });
        lut.push({ l: total, y: nodeY });
        update();
      };

      // ---- the drawing builds when the thread reaches it ----
      const blocks = gsap.utils.toArray<SVGGElement>("[data-block]", drawing);
      const tap = drawing.querySelector("[data-tap]")!, tick = drawing.querySelector("[data-tick]")!;
      const sketch = drawing.querySelector("[data-sketch]")!;
      const solidOf = (g: Element) => g.querySelector("[data-solid]")!;
      const dottedOf = (g: Element) => g.querySelector("[data-dotted]")!;
      let buildDrawing: (() => void) | null = null;

      // Only hide what is still ahead: on a reload mid-page nothing above the reading line is reset.
      const ahead = (e: Element, at: number) => e.getBoundingClientRect().top > innerHeight * at;
      if (!reduced && ahead(drawing, THREAD_READING_LINE)) {
        gsap.set(sketch, { opacity: 1 });
        blocks.forEach((g) => gsap.set(solidOf(g), { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 }));
        gsap.set(tick, { opacity: 0, scale: 0.6, transformOrigin: "254px 150px" });
        buildDrawing = () => {
          const tl = gsap.timeline();
          // the solid screen is traced over the sketch, which then recedes to a trace of where it began
          blocks.forEach((g, i) => {
            const at = i * dur.stagger;
            const isButton = g.dataset.block === "button";
            tl.to(solidOf(g), { strokeDashoffset: 0, duration: dur.medium, ease: ease.settle }, at)
              .to(solidOf(g), { fillOpacity: 1, duration: dur.short, ease: ease.settle }, isButton ? at + 0.45 : at + 0.2);
          });
          tl.to(sketch, { opacity: SKETCH.rest, duration: dur.long, ease: ease.settle }, 0.3);
          const end = blocks.length * dur.stagger + 0.6;
          tl.fromTo(tap, { attr: { r: 4 }, opacity: 0.9 }, { attr: { r: 20 }, opacity: 0, duration: dur.medium, ease: ease.settle }, end)
            .to(tick, { opacity: 1, scale: 1, duration: dur.short, ease: ease.settle }, end + 0.3);
        };
      } else built = true;

      // ---- each card enters on its own, when it reaches the viewport ----
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>("[data-card]", el).forEach((card) => {
          if (!ahead(card, 0.85)) return;
          const icon = card.querySelector("[data-icon] svg");
          gsap.set(card, { y: 16, opacity: 0 });
          if (icon) { gsap.set(dottedOf(icon), { opacity: 1 }); gsap.set(solidOf(icon), { strokeDasharray: 1, strokeDashoffset: 1 }); }
          ScrollTrigger.create({
            trigger: card,
            start: "top 85%",
            once: true,
            onEnter: () => {
              const tl = gsap.timeline();
              tl.to(card, { y: 0, opacity: 1, duration: dur.medium, ease: ease.settle });
              if (icon) tl.to(solidOf(icon), { strokeDashoffset: 0, duration: dur.medium, ease: ease.settle }, 0.25).to(dottedOf(icon), { opacity: 0, duration: dur.short }, 0.45);
            },
          });
        });
      }

      layout();
      const ro = new ResizeObserver(() => layout());
      ro.observe(el);
      document.fonts?.ready.then(layout);
      const st = reduced ? undefined : ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: layout });
      return () => {
        ro.disconnect();
        st?.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="fde" aria-labelledby="fde-title" className="relative isolate py-[var(--section-y)]">
      {/* The thread: out of the Process panel, past the heading, down to the phone. */}
      <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] size-full overflow-visible">
        <path data-track fill="none" stroke="var(--color-ink-300)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 8" />
        <path data-fill fill="none" stroke="var(--color-blue-500)" strokeWidth="2" />
        <g data-head style={{ opacity: 0 }}>
          <circle r="12" fill="var(--color-blue-500)" fillOpacity="0.12" />
          <circle r="6" fill="var(--color-blue-500)" />
        </g>
      </svg>

      <div className="wrap">
        <h2 id="fde-title" className="display-l max-w-[16ch] text-balance">
          {fde.headline}
        </h2>

        <div data-grid className="mt-10 grid gap-3 md:mt-14 md:grid-cols-6 lg:auto-rows-fr lg:grid-cols-12">
          <article
            data-card
            className="grid gap-x-8 rounded-card bg-night p-[var(--card-pad)] text-bone md:col-span-6 md:grid-cols-2 md:items-center lg:row-span-2 lg:flex lg:flex-col lg:items-stretch"
          >
            <div data-drawing className="md:order-2 lg:order-none">
              <Prototype />
            </div>
            <div className="mt-6 flex flex-col md:mt-0 lg:mt-auto lg:pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="label text-night-dim">{fde.large.label}</p>
                <span aria-hidden="true" className="label rounded-tag bg-night-line px-2 py-0.5 text-night-dim">
                  {fde.large.tag}
                </span>
              </div>
              <h3 className="mt-4 text-title">{fde.large.title}</h3>
              <p className="mt-2 max-w-[48ch] text-body text-pretty text-night-dim">{fde.large.body}</p>
            </div>
          </article>

          {fde.cards.map((c, i) => (
            <article key={c.n} data-card className="flex flex-col rounded-card bg-mist p-[var(--card-pad)] md:col-span-3">
              <div data-icon>
                <Icon d={ICONS[i]} />
              </div>
              <h3 className="mt-5 text-title text-pretty">{c.title}</h3>
              <p className="mt-2 text-small text-pretty text-ink-500">{c.body}</p>
            </article>
          ))}
        </div>

        <a
          href={fde.link.href}
          className="group mt-6 inline-flex h-11 items-center gap-2 text-button text-blue-500 hover:text-blue-600"
        >
          {fde.link.label}
          <Arrow />
        </a>
      </div>
    </section>
  );
}
