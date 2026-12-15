"use client";

import { useEffect, useId, useRef, useState } from "react";
import { workPages } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

const NODE = 1.6; // seconds each task takes to complete
const HOLD = 1.4; // seconds the finished stage stays before the next one starts
type Stage = { name: string; items: readonly string[] };
type Hold = { user: boolean; hover: boolean; focus: boolean; offscreen: boolean };

function Tick() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
      <circle cx="8" cy="8" r="8" fill="var(--color-blue-400)" />
      <path d="M4.8 8.3l2.1 2.1 4.3-4.6" fill="none" stroke="var(--color-night)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * How it was built: the project's stages play one after another, each task node turning solid as it
 * completes, like the old site's autoplay canvas in our own language (DESIGN.md › Work pages › Build graph).
 * Pauses on hover, keyboard focus, off screen, or with the button; a tab click shows that stage finished.
 * Reduced motion: no autoplay, every stage is shown finished.
 */
export function BuildGraph({ stages }: { stages: readonly Stage[] }) {
  const copy = workPages.caseStudy;
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const hold = useRef<Hold>({ user: false, hover: false, focus: false, offscreen: true });
  const clock = useRef(0);
  const [view, setView] = useState({ stage: 0, done: 0, working: 0 });
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true); // finished until the autoplay starts (SSR, no JS, reduced motion)
  const stageLen = (s: Stage) => s.items.length * NODE + HOLD;

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) return;
    let raf = requestAnimationFrame(() => setStill(false));

    const io = new IntersectionObserver(([e]) => { hold.current.offscreen = !e.isIntersecting; }, { threshold: 0.4 });
    io.observe(root.current!);

    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.5, (now - last) / 1000); // a throttled frame still counts; a hidden tab stops rAF anyway
      last = now;
      const h = hold.current;
      if (!(h.user || h.hover || h.focus || h.offscreen)) clock.current += dt;
      // where are we in the loop?
      const total = stages.reduce((a, s) => a + stageLen(s), 0);
      let t = clock.current % total, stage = 0;
      while (t >= stageLen(stages[stage])) { t -= stageLen(stages[stage]); stage++; }
      const n = stages[stage].items.length;
      const done = Math.min(n, Math.floor(t / NODE));
      bars.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleX(${i < stage ? 1 : i === stage ? Math.min(1, t / stageLen(stages[stage])) : 0})`;
      });
      setView((v) => (v.stage === stage && v.done === done && v.working === (done < n ? 1 : 0) ? v : { stage, done, working: done < n ? 1 : 0 }));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
    // stages come from static content
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** A tab: show that stage finished; the autoplay carries on from there once nothing holds it. */
  const pick = (i: number) => {
    const before = stages.slice(0, i).reduce((a, s) => a + stageLen(s), 0);
    clock.current = before + stages[i].items.length * NODE;
    setView({ stage: i, done: stages[i].items.length, working: 0 });
    bars.current.forEach((b, k) => { if (b) b.style.transform = `scaleX(${k < i ? 1 : k === i ? stages[i].items.length * NODE / stageLen(stages[i]) : 0})`; });
  };
  const toggle = () => {
    hold.current.user = !paused;
    setPaused(!paused);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = stages.length;
    const to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    pick(to);
    document.getElementById(`${uid}-tab-${to}`)?.focus();
  };

  const current = stages[view.stage];
  return (
    <div
      ref={root}
      onPointerEnter={() => { hold.current.hover = true; }}
      onPointerLeave={() => { hold.current.hover = false; }}
      onFocus={(e) => { hold.current.focus = (e.target as HTMLElement).matches(":focus-visible"); }}
      onBlur={() => { hold.current.focus = false; }}
    >
      <div className="flex items-end justify-between gap-4">
        <div role="tablist" aria-label={copy.built} className="flex flex-1 gap-2 overflow-x-auto">
          {stages.map((s, i) => {
            const on = i === view.stage;
            return (
              <button
                key={s.name}
                id={`${uid}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`relative min-w-0 flex-1 cursor-pointer rounded-input px-3 pt-3 pb-4 md:px-4 text-left transition-colors duration-micro ease-settle focus-visible:outline-blue-400 ${on ? "bg-night-2 text-bone" : "text-night-dim hover:text-bone"}`}
              >
                <span className="label block text-night-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block text-button">{s.name}</span>
                <span aria-hidden="true" className="absolute inset-x-4 bottom-2 h-[2px] overflow-hidden rounded-full bg-night-line">
                  <span ref={(el) => { bars.current[i] = el; }} className={`block h-full origin-left bg-blue-400 ${still ? "scale-x-100" : "scale-x-0"}`} />
                </span>
              </button>
            );
          })}
        </div>
        {!still && (
          <button
            type="button"
            onClick={toggle}
            aria-label={paused ? copy.play : copy.pause}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-bone/15 text-bone transition-colors duration-micro hover:border-bone/40 focus-visible:outline-blue-400"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              {paused ? <path d="M3 1.8v10.4L12 7z" /> : <><rect x="2.5" y="2" width="3" height="10" rx="1" /><rect x="8.5" y="2" width="3" height="10" rx="1" /></>}
            </svg>
          </button>
        )}
      </div>

      {/* a track of task nodes: dotted between them, solid once a task is done (no cards inside the panel) */}
      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${view.stage}`} className="mt-10">
      <ol className="grid gap-8 md:grid-cols-3">
        {current.items.map((item, k) => {
          const done = still || k < view.done;
          const working = !still && k === view.done && view.working === 1;
          const last = k === current.items.length - 1;
          return (
            <li key={item} className="relative pl-9 md:pt-9 md:pl-0">
              {!last && (
                <span aria-hidden="true" className="absolute top-6 bottom-[-28px] left-[9px] w-[2px] md:top-[9px] md:right-[-28px] md:bottom-auto md:left-6 md:h-[2px] md:w-auto">
                  <span className="absolute inset-0 bg-[radial-gradient(circle,var(--color-ink-500)_1px,transparent_1.2px)] bg-[length:2px_6px] md:bg-[length:6px_2px]" />
                  <span className={`absolute inset-0 origin-top rounded-full bg-blue-400 transition-transform duration-medium ease-settle md:origin-left ${done ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"}`} />
                </span>
              )}
              <span aria-hidden="true" className="absolute top-0 left-0 grid size-5 place-items-center">
                {done ? (
                  <Tick />
                ) : (
                  <span className={`size-4 rounded-full border-2 ${working ? "border-blue-400 border-t-transparent motion-safe:animate-spin" : "border-ink-500"}`} />
                )}
              </span>
              <span className={`label transition-colors duration-short ${done || working ? "text-blue-300" : "text-night-dim"}`}>
                <span className="sr-only">{done ? "Done: " : working ? "In progress: " : "Next: "}</span>
                {`${String(view.stage + 1).padStart(2, "0")}.${k + 1}`}
              </span>
              <p className={`mt-2 text-small text-pretty transition-colors duration-short ${done || working ? "text-bone" : "text-night-dim"}`}>{item}</p>
            </li>
          );
        })}
      </ol>
      </div>
    </div>
  );
}
