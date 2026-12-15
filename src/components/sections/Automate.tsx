"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { automate } from "@/content/site";
import { gsap, useGSAP, registerGsap, prefersReducedMotion, dur, ease } from "@/lib/motion";

/** 16px line icons (authored for this section). */
const IN_ICONS = [
  "M8 7a2.5 2.5 0 1 0 0-5a2.5 2.5 0 1 0 0 5M3 14c0-2.8 2.2-4.5 5-4.5M12 10v4M10 12h4", // new lead
  "M2.5 5L8 2l5.5 3v6L8 14l-5.5-3zM2.5 5L8 8l5.5-3M8 8v6", // order
  "M2 4h12v8H2zM2 4l6 5 6-5", // support email
  "M4 2h6l3 3v9H4zM10 2v3h3M6 8h5M6 11h3", // invoice
];
const OUT_ICONS = [
  "M3 4c0-1.1 2.2-2 5-2s5 .9 5 2v8c0 1.1-2.2 2-5 2s-5-.9-5-2zM3 4c0 1.1 2.2 2 5 2s5-.9 5-2M3 8c0 1.1 2.2 2 5 2s5-.9 5-2", // CRM
  "M2.5 3h11v7h-6l-3 3v-3h-2z", // reply
  "M3 13V8M8 13V4M13 13V9M2 13.5h12", // report
  "M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3zM6.5 14h3", // team
];

function Glyph({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={d} />
    </svg>
  );
}

/** When each beat of one example happens (s). */
/** The finished state stays ~4.5s so the result line can be read (critique F3). */
const BEAT = { inLine: 0, steps: [0.9, 1.4, 1.9], outLines: 2.2, outLit: 2.8, hold: 7.3, end: 7.7 };

/**
 * 05 · Automate (DESIGN.md › Components › Automate hub).
 * One example at a time: an input arrives, the agent's three steps tick in the hub, the outputs light up.
 * Clicking an input runs that example; Pause, hover and focus hold the loop on a finished example.
 */
export function Automate() {
  const root = useRef<HTMLElement>(null);
  const diagram = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  // clicked: a visitor started this run (it plays even while paused, and is announced);
  // skip: Play was pressed, so the next finished state does not hold the loop
  const hold = useRef({ user: false, hover: false, focus: false, offscreen: true, clicked: false, skip: false });

  const [ex, setEx] = useState(0);
  const [run, setRun] = useState(0); // bumps to restart the same example
  // start finished, so no-JS and the first paint show a whole example (critique F18)
  const [step, setStep] = useState(3); // steps done (0–3)
  const [outLit, setOutLit] = useState(true);
  const [hoverIn, setHoverIn] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");
  const [paused, setPaused] = useState(false);
  const example = automate.examples[ex];

  // ---- line geometry: every input and output joined to the hub ----
  const layout = useCallback(() => {
    const box = diagram.current?.getBoundingClientRect();
    if (!box || !svg.current) return;
    const el = diagram.current!;
    const ins = [...el.querySelectorAll<HTMLElement>("[data-in]")].map((e) => e.getBoundingClientRect());
    const outs = [...el.querySelectorAll<HTMLElement>("[data-out]")].map((e) => e.getBoundingClientRect());
    const hub = el.querySelector<HTMLElement>("[data-hub]")!.getBoundingClientRect();
    const side = hub.left > ins[0].right; // three columns, or one column below 768
    const x = (v: number) => v - box.left, y = (v: number) => v - box.top;
    const spread = (i: number) => (i - 1.5) * (side ? 14 : 18);
    const lists = [...el.querySelectorAll<HTMLElement>("[data-list]")].map((e) => e.getBoundingClientRect());
    const dIn = ins.map((r, i) => {
      if (!side) {
        // one column: a single connector from the inputs' grid to the hub (pills in a 2×2 grid would cross)
        const x0 = x(lists[0].left + lists[0].width / 2), y0 = y(lists[0].bottom), y1 = y(hub.top);
        return `M${x0} ${y0}V${y1}`;
      }
      const x0 = x(r.right), y0 = y(r.top + r.height / 2), x1 = x(hub.left), y1 = y(hub.top + hub.height / 2) + spread(i), m = (x0 + x1) / 2;
      return `M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}`;
    });
    const dOut = outs.map((r, i) => {
      if (!side) {
        const x0 = x(hub.left + hub.width / 2), y0 = y(hub.bottom), y1 = y(lists[1].top);
        return `M${x0} ${y0}V${y1}`;
      }
      const x0 = x(hub.right), y0 = y(hub.top + hub.height / 2) + spread(i), x1 = x(r.left), y1 = y(r.top + r.height / 2), m = (x0 + x1) / 2;
      return `M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}`;
    });
    svg.current.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    const set = (sel: string, ds: string[]) => svg.current!.querySelectorAll(sel).forEach((p, i) => p.setAttribute("d", ds[i]));
    set("[data-track=in]", dIn);
    set("[data-live=in]", dIn);
    set("[data-track=out]", dOut);
    set("[data-live=out]", dOut);
  }, []);

  useEffect(() => {
    layout();
    const ro = new ResizeObserver(layout);
    if (diagram.current) ro.observe(diagram.current);
    document.fonts?.ready.then(layout);
    return () => ro.disconnect();
  }, [layout]);

  // ---- holds: Pause, pointer over the diagram, focus inside it, off screen ----
  const holding = () => hold.current.user || hold.current.hover || hold.current.focus;
  const sync = useCallback(() => {
    const t = tl.current;
    if (!t) return;
    const h = hold.current;
    const atHold = t.time() >= BEAT.hold - 0.001;
    // a click or Play runs through even while paused, hovered or focused, then rests at the next finished state
    const through = h.clicked || h.skip;
    if (h.offscreen || (!through && (h.user || (atHold && (h.hover || h.focus))))) t.pause();
    else t.play();
  }, []);

  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => {
      hold.current.offscreen = !e.isIntersecting;
      sync();
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [sync]);

  // ---- one example: a GSAP timeline that drives the lines and the beats ----
  useGSAP(
    () => {
      registerGsap();
      const s = svg.current!;
      const liveIn = [...s.querySelectorAll<SVGPathElement>("[data-live=in]")];
      const liveOut = [...s.querySelectorAll<SVGPathElement>("[data-live=out]")];
      const mine = [liveIn[ex], ...example.out.map((o) => liveOut[o])];
      const others = [...liveIn, ...liveOut].filter((p) => !mine.includes(p));
      gsap.set(others, { strokeDashoffset: 1, opacity: 1 });

      if (prefersReducedMotion()) {
        gsap.set(mine, { strokeDashoffset: 0, opacity: 1 });
        setStep(3);
        setOutLit(true);
        return;
      }

      gsap.set(mine, { strokeDashoffset: 1, opacity: 1 });
      setStep(0);
      setOutLit(false);
      const t = gsap.timeline({ paused: true, onComplete: () => setEx((e) => (e + 1) % automate.examples.length) });
      t.to(liveIn[ex], { strokeDashoffset: 0, duration: dur.medium, ease: ease.settle }, BEAT.inLine);
      BEAT.steps.forEach((at, i) => t.call(() => setStep(i + 1), undefined, at));
      t.to(example.out.map((o) => liveOut[o]), { strokeDashoffset: 0, duration: dur.medium, ease: ease.settle }, BEAT.outLines);
      t.call(() => {
        setOutLit(true);
        if (hold.current.clicked) setAnnounce(`${automate.inputs[ex]}: ${example.result}`);
      }, undefined, BEAT.outLit);
      // the finished example rests here while anything holds the loop
      t.call(() => {
        const h = hold.current;
        h.clicked = false;
        if (h.skip) { h.skip = false; return; }
        if (holding() || h.offscreen) t.pause();
      }, undefined, BEAT.hold);
      t.to(mine, { opacity: 0, duration: dur.short, ease: ease.exit }, BEAT.hold);
      t.call(() => { setOutLit(false); setStep(0); }, undefined, BEAT.end - 0.05);
      t.set({}, {}, BEAT.end);
      tl.current = t;
      sync();
      return () => {
        t.kill();
        if (tl.current === t) tl.current = null;
      };
    },
    { scope: root, dependencies: [ex, run], revertOnUpdate: true },
  );

  useEffect(() => {
    hold.current.user = paused;
    const t = tl.current;
    if (paused && t && t.time() < BEAT.hold) t.seek(BEAT.hold - 0.01, false); // rest on a finished example (F11)
    if (!paused && t) hold.current.skip = true; // Play moves on now, whatever else holds the loop (F1)
    sync();
  }, [paused, sync]);

  const choose = (i: number) => {
    hold.current.clicked = true;
    hold.current.skip = false;
    setEx(i);
    setRun((r) => r + 1);
  };

  const inputOn = (i: number) => i === ex;
  const outputOn = (i: number) => outLit && (example.out as readonly number[]).includes(i);

  const pill = "relative z-10 flex h-12 w-full items-center gap-2 rounded-pill px-3 text-small font-medium transition-colors duration-short ease-settle md:gap-2.5 md:px-4 md:text-button";

  return (
    <section ref={root} id="automate" aria-labelledby="automate-title" className="py-[var(--section-y)]">
      <div className="wrap">
        <h2 id="automate-title" className="display-l max-w-[18ch] text-balance">
          {automate.headline}
        </h2>
        <p className="mt-5 max-w-[52ch] text-body text-pretty text-ink-500">{automate.body}</p>

        <div
          ref={diagram}
          onFocus={(e) => { if (e.target.matches(":focus-visible")) { hold.current.focus = true; sync(); } }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) { hold.current.focus = false; sync(); } }}
          className="relative mt-10 grid items-center gap-10 md:mt-14 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.5fr)_minmax(0,.9fr)] md:gap-12 lg:gap-20"
        >
          {/* the lines: dotted at rest, solid for the example being run */}
          <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
            {automate.inputs.map((_, i) => (
              <path key={`ti${i}`} data-track="in" fill="none" stroke={hoverIn === i ? "var(--color-ink-500)" : "var(--color-ink-300)"} strokeWidth="2" strokeLinecap="round" strokeDasharray="0 8" />
            ))}
            {automate.outputs.map((_, i) => (
              <path key={`to${i}`} data-track="out" fill="none" stroke="var(--color-ink-300)" strokeWidth="2" strokeLinecap="round" strokeDasharray="0 8" />
            ))}
            {automate.inputs.map((_, i) => (
              <path key={`li${i}`} data-live="in" pathLength={1} strokeDasharray="1" strokeDashoffset="1" fill="none" stroke="var(--color-blue-500)" strokeWidth="2" />
            ))}
            {automate.outputs.map((_, i) => (
              <path key={`lo${i}`} data-live="out" pathLength={1} strokeDasharray="1" strokeDashoffset="1" fill="none" stroke="var(--color-blue-500)" strokeWidth="2" />
            ))}
          </svg>

          <span className="label absolute -top-8 right-0 rounded-tag bg-mist px-2 py-0.5 text-ink-500 md:-top-10">{automate.tag}</span>

          {/* inputs */}
          <ul
            data-list
            role="list"
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { hold.current.hover = true; sync(); } }}
            onPointerLeave={() => { hold.current.hover = false; setHoverIn(null); sync(); }}
            className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-4 lg:w-full lg:max-w-[260px] lg:justify-self-end"
          >
            {automate.inputs.map((label, i) => (
              <li key={label}>
                <button
                  type="button"
                  data-in
                  aria-current={inputOn(i) ? "true" : undefined}
                  aria-label={`${label}: ${automate.run.toLowerCase()}`}
                  onClick={() => choose(i)}
                  onPointerEnter={() => setHoverIn(i)}
                  className={`${pill} cursor-pointer border ${
                    inputOn(i) ? "border-blue-500 bg-blue-50 text-blue-500" : "border-ink-200 bg-white text-ink-900 hover:border-ink-400"
                  }`}
                >
                  <Glyph d={IN_ICONS[i]} />
                  <span className="truncate">{label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* the hub */}
          <div
            data-hub
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { hold.current.hover = true; sync(); } }}
            onPointerLeave={() => { hold.current.hover = false; setHoverIn(null); sync(); }}
            className="relative z-10 rounded-card bg-night p-[var(--card-pad)] text-bone"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="label text-night-dim">
                {automate.hub}
                <span className="mt-1 block text-bone">{automate.inputs[ex]}</span>
              </p>
              {/* no Pause under reduced motion (nothing plays): the head script leaves out the `js` class then */}
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={automate.pause}
                  aria-pressed={paused}
                  className="group -m-1.5 grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-blue-400 [:root:not(.js)_&]:hidden"
                >
                  <span className="grid size-8 place-items-center rounded-full border border-night-line transition-colors duration-micro ease-settle group-hover:border-bone">
                    {paused ? (
                      <svg aria-hidden="true" width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M1 1l8 5-8 5z" /></svg>
                    ) : (
                      <svg aria-hidden="true" width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M1 1h3v10H1zM6 1h3v10H6z" /></svg>
                    )}
                  </span>
                </button>
            </div>
            <ol role="list" className="mt-4 grid gap-3">
              {example.steps.map((s, i) => {
                const done = i < step;
                return (
                  <li key={`${ex}-${s}`} className="flex items-center gap-3 text-small">
                    {done ? (
                      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="var(--color-blue-400)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                        <path d="M3 8.5l3 3 7-7" />
                      </svg>
                    ) : (
                      <span aria-hidden="true" className="size-4 shrink-0 rounded-full border-[1.5px] border-dotted border-night-dim" />
                    )}
                    <span className={`transition-colors duration-short ease-settle ${done ? "text-bone" : "text-night-dim"}`}>
                      <span className="sr-only">{done ? "Done: " : "Waiting: "}</span>
                      {s}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-5 min-h-[3lh] overflow-hidden border-t border-night-line pt-4 text-small text-pretty text-bone">
              <span
                key={`${ex}-${run}-${outLit}`}
                aria-hidden={!outLit}
                className={`block ${outLit ? "[:root.js_&]:animate-[rise_600ms_var(--ease-settle)_both]" : "invisible"}`}
              >
                {example.result}
              </span>
            </p>
            <p aria-live="polite" className="sr-only">{announce}</p>
          </div>

          {/* outputs */}
          <ul data-list role="list" className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-4 lg:w-full lg:max-w-[260px] lg:justify-self-start">
            {automate.outputs.map((label, i) => (
              <li key={label}>
                <div
                  data-out
                  className={`${pill} ${outputOn(i) ? "bg-blue-50 text-blue-500 ring-1 ring-blue-500 ring-inset" : "bg-mist text-ink-500"}`}
                >
                  <Glyph d={OUT_ICONS[i]} />
                  <span className="truncate">{label}</span>
                  {outputOn(i) && <span className="sr-only"> (this example)</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
