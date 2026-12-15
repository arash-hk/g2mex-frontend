"use client";

import { useEffect, useRef, useState } from "react";
import { hero, stages } from "@/content/site";
import { gsap, SplitText, useGSAP, registerGsap, prefersReducedMotion, dur, ease } from "@/lib/motion";
import { createHeroScene } from "./scene";
import { Wordmark } from "./Wordmark";

/** Skip the entrance if scripts arrive this late (ms after navigation): the CSS safety net shows the text at 1s. */
const LATE_START = 900;

function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const bars = useRef<HTMLOListElement>(null);
  const scene = useRef<ReturnType<typeof createHeroScene> | null>(null);
  const [active, setActive] = useState({ stage: 0, touch: false });
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!section.current || !canvas.current || !anchor.current || !card.current) return;
    const rm = prefersReducedMotion();
    setReduced(rm);
    const s = createHeroScene({
      section: section.current,
      canvas: canvas.current,
      anchor: anchor.current,
      card: card.current,
      labels: stages.map((st) => st.name.toUpperCase()),
      reduced: rm,
      clear: copy.current ?? undefined,
      onPauseChange: setPaused,
      onActive: (stage, touch) => setActive({ stage, touch }),
      onProgress: (p) => bars.current?.style.setProperty("--p", String(p)),
      onSelect: (stage) => {
        const target = document.getElementById(`stage-${stage + 1}`);
        if (!target) return;
        if (window.__lenis) window.__lenis.scrollTo(target); // lands by the row's scroll-margin, above the reading line
        else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      },
    });
    scene.current = s;
    return () => s.destroy();
  }, []);

  useEffect(() => scene.current?.setUserPaused(paused), [paused]);

  // Text entrance (DESIGN.md › Motion › Text entrance): lines rise from a mask once the font is in,
  // then the split is reverted so lines reflow normally on resize. Skipped under reduced motion or a late start.
  useGSAP(
    () => {
      registerGsap();
      const root = section.current!;
      const show = () => root.querySelectorAll<HTMLElement>("[data-hero-hide], [data-hero-hide-md]").forEach((el) => (el.style.visibility = "visible"));
      if (prefersReducedMotion() || performance.now() > LATE_START) return show();
      // The timeline is built after the font promise, so it lives in its own context that cleanup reverts.
      let anim: gsap.Context | null = null;
      let cancelled = false;
      document.fonts.ready.then(() => {
        if (cancelled) return;
        if (performance.now() > LATE_START) return show();
        anim = gsap.context(() => {
          // the headline is on screen from the first paint (it is the page's largest content, LCP);
          // only the lead, buttons, stage card and wordmark come in
          // on phones the lead is the largest block on screen, so it is shown at once there too
          const lead = root.querySelector("[data-lead]")!;
          const wide = matchMedia("(min-width: 768px)").matches;
          const splits = wide ? [SplitText.create(lead, { type: "lines", mask: "lines" })] : [];
          show();
          const tl = gsap.timeline({ onComplete: () => splits.forEach((s) => s.revert()) });
          if (wide) tl.from(splits[0].lines, { yPercent: 105, duration: dur.medium, ease: ease.settle, stagger: dur.stagger }, 0.05);
          tl.from(root.querySelectorAll("[data-cta]"), { y: 8, opacity: 0, duration: dur.short, ease: ease.settle, stagger: dur.stagger }, 0.45)
            .from(root.querySelector("[data-card]"), { y: 8, opacity: 0, duration: dur.short, ease: ease.settle }, 1.1)
            .from(root.querySelector("[data-wordmark]"), { yPercent: 30, duration: dur.long, ease: ease.settle }, 0.2);
        }, root);
      });
      return () => {
        cancelled = true;
        anim?.revert();
        show();
      };
    },
    { scope: section },
  );

  const st = stages[active.stage];

  return (
    <section ref={section} id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-[72px]">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10" />

      <div className="wrap grid items-center gap-8 pt-8 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div ref={copy}>
          <h1 id="hero-title" className="display-xl max-w-[13ch] text-pretty">
            {hero.headline.strong} <span className="block text-ink-500">{hero.headline.soft}</span>
          </h1>
          <p data-lead data-hero-hide-md className="mt-5 max-w-[44ch] text-pretty text-lead text-ink-500">
            {hero.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a
              data-cta
              data-hero-cta
              data-hero-hide
              href={hero.primary.href}
              className="group inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700"
            >
              {hero.primary.label}
              <Arrow />
            </a>
            <a
              data-cta
              data-hero-hide
              href={hero.secondary.href}
              className="inline-flex h-[46px] items-center rounded-pill border border-ink-300 bg-white px-5 text-button transition-colors duration-micro ease-settle hover:border-ink-900"
            >
              {hero.secondary.label}
            </a>
          </div>
          <p data-cta data-hero-hide className="mt-4 text-small text-ink-500">
            {hero.reassurance}
          </p>
        </div>

        <div className="flex flex-col items-center">
          {/* The polyhedron is drawn on the canvas, centred on this box. */}
          <div ref={anchor} data-thread-origin className="aspect-square w-full max-w-[224px] sm:max-w-[360px] lg:max-w-[440px]" aria-hidden="true" />

          {/* Stage card: the thread runs through it. Its text is visual only; its six stage links carry it for assistive tech. */}
          <div
            ref={card}
            data-card
            data-hero-hide
            onPointerEnter={() => scene.current?.setCardHover(true)}
            onPointerLeave={() => scene.current?.setCardHover(false)}
            className="relative -mt-4 w-[min(320px,86vw)] rounded-[16px] bg-night p-4 text-bone sm:mt-6"
          >
            <div aria-hidden="true">
              <p className="label text-night-dim">{`0${st.n} · ${st.name}`}</p>
              <p className="mt-1 min-h-[3lh] overflow-hidden pr-10 text-small">
                <span key={active.stage} className="block motion-safe:animate-[rise_600ms_var(--ease-settle)_both]">
                  {st.line}
                  {active.touch && <span className="mt-1 block text-blue-300">{hero.card.tapHint}</span>}
                </span>
              </p>
            </div>
            {/* The progress segments are the six stage links: focus one to show its face, follow it to the stage in Process. */}
            <ol
              ref={bars}
              aria-label={hero.card.stagesLabel}
              className="mt-3 flex gap-1"
              style={{ "--p": reduced ? "1" : "0" } as React.CSSProperties}
            >
              {stages.map((s, i) => (
                <li key={s.n} className="flex-1">
                  <a
                    href={`#stage-${s.n}`}
                    aria-label={`0${s.n} ${s.name}: ${s.line}`}
                    onFocus={() => scene.current?.focusStage(i)}
                    onBlur={() => scene.current?.focusStage(null)}
                    className="group -my-5 flex h-11 items-center rounded-tag focus-visible:outline-blue-400"
                  >
                    <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-night-line transition-colors duration-micro ease-settle group-hover:bg-night-dim">
                      <span
                        className="absolute inset-y-0 left-0 bg-blue-400"
                        style={{ width: i < active.stage ? "100%" : i === active.stage ? "calc(var(--p) * 100%)" : "0%" }}
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={hero.card.pause}
                aria-pressed={paused}
                className="group absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full focus-visible:outline-blue-400"
              >
                <span className="grid size-8 place-items-center rounded-full border border-night-line text-bone transition-colors duration-micro ease-settle group-hover:border-bone">
                  {paused ? (
                    <svg aria-hidden="true" width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M1 1l8 5-8 5z" /></svg>
                  ) : (
                    <svg aria-hidden="true" width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M1 1h3v10H1zM6 1h3v10H6z" /></svg>
                  )}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="wrap relative mt-8 mb-6 overflow-hidden md:mt-10">
        <div data-wordmark data-hero-hide className="translate-y-[8%]">
          <Wordmark />
        </div>
      </div>
    </section>
  );
}
