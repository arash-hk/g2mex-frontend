"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { offer } from "@/content/site";
import { gsap, useGSAP, registerGsap, prefersReducedMotion, ease, dur } from "@/lib/motion";
import { Arrow } from "@/components/agents/parts";
import { scenes } from "@/components/offer/scenes";

type Item = { name: string; line: string; who: string; proof?: { label: string; href: string } };
const items = offer.items as readonly Item[];
const HOLD = 2.2; // seconds a finished scene stays before the next service

/**
 * 03a · Offer (DESIGN.md › Components › Offer; design D, picked 27 Dec 2026). The four services as a list beside one
 * night stage. The open one's dotted rule fills to a solid blue line while its scene plays, then the next one opens.
 * Picking a service stops the tour. "Start with this" takes its name to the contact form.
 */
export function Offer() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timelines = useRef<gsap.core.Timeline[]>([]);
  const live = useRef<(gsap.core.Timeline | gsap.core.Tween)[]>([]);
  const seen = useRef(false);
  const held = useRef(false);
  const [active, setActive] = useState(0);
  const [tour, setTour] = useState(true);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();
      timelines.current = gsap.utils.toArray<HTMLElement>("[data-scene]", stage.current).map((el, i) => scenes[i].play(gsap.utils.selector(el)));
    },
    { scope: root },
  );

  // the open service: its scene and its rule, together
  useEffect(() => {
    const tl = timelines.current[active];
    const rule = root.current!.querySelectorAll("[data-rule]")[active];
    if (!tl) { gsap.set(rule, { scaleX: 1 }); return () => { gsap.set(rule, { scaleX: 0 }); }; }
    tl.pause(0);
    const bar = gsap.fromTo(rule, { scaleX: 0 }, {
      scaleX: 1,
      duration: tour ? tl.duration() + HOLD : dur.medium,
      ease: tour ? "none" : ease.glide,
      onComplete: tour ? () => setActive((active + 1) % items.length) : undefined,
    });
    live.current = [tl, bar];
    if (seen.current && !held.current) tl.play();
    else bar.pause();
    return () => { tl.pause(); bar.kill(); gsap.set(rule, { scaleX: 0 }); };
  }, [active, tour]);

  // only while it's on screen, and not while paused
  useEffect(() => {
    held.current = paused;
    const sync = () => live.current.forEach((a) => (seen.current && !paused ? a.play() : a.pause()));
    sync();
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; sync(); }, { threshold: 0.3 });
    io.observe(stage.current!);
    return () => io.disconnect();
  }, [paused]);

  const pick = (i: number) => { setPaused(false); setTour(false); setActive(i); };
  const running = tour && !paused;
  const toggle = () => { if (running) setPaused(true); else { setPaused(false); setTour(true); } };

  return (
    <section ref={root} id="offer" aria-labelledby="offer-title" className="mx-[var(--panel-inset)] mt-[var(--section-y)]">
      <div className="rounded-panel bg-mist py-[var(--panel-pad)]">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-16">
            <h2 id="offer-title" className="display-l max-w-[14ch] text-balance">{offer.headline}</h2>
            <p className="max-w-[44ch] text-body text-ink-500 text-pretty">{offer.lead}</p>
          </div>

          <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div ref={stage} className="relative aspect-[4/3.3] overflow-hidden rounded-card bg-night lg:order-2 lg:aspect-auto lg:min-h-[540px]">
              {scenes.map(({ Art }, i) => (
                <div
                  key={items[i].name}
                  data-scene
                  className={`absolute inset-0 p-3 transition-opacity ease-settle sm:p-6 ${i === active ? "opacity-100 delay-150 duration-medium" : "opacity-0 duration-short"}`}
                >
                  <Art />
                </div>
              ))}
              <button
                type="button"
                onClick={toggle}
                aria-label={running ? offer.tour.pause : offer.tour.play}
                className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full text-bone/80 transition-colors duration-micro hover:bg-white/10 hover:text-bone focus-visible:outline-white motion-reduce:hidden"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                  {running ? <path d="M4 3h2.6v10H4zM9.4 3H12v10H9.4z" /> : <path d="M5 2.8v10.4L13 8z" />}
                </svg>
              </button>
            </div>

            <ul role="list" className="flex flex-col lg:order-1">
              {items.map((it, i) => {
                const on = i === active;
                return (
                  <li key={it.name} className="relative">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-[radial-gradient(circle,var(--color-ink-300)_1.1px,transparent_1.4px)] bg-[length:8px_2px] bg-repeat-x">
                      <span data-rule className="absolute inset-0 origin-left scale-x-0 bg-blue-500" />
                    </span>
                    <h3>
                      <button
                        type="button"
                        id={`offer-tab-${i}`}
                        aria-expanded={on}
                        aria-controls={`offer-panel-${i}`}
                        onClick={() => pick(i)}
                        className={`flex min-h-[72px] w-full items-center justify-between gap-4 text-left text-[clamp(21px,2.1vw,28px)] leading-[1.1] font-semibold tracking-[-0.025em] transition-colors duration-short ease-settle [font-stretch:110%] ${on ? "text-ink-900" : "text-ink-500 hover:text-ink-900"}`}
                      >
                        {it.name}
                        <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="shrink-0">
                          <path d="M2 8h12" />
                          <path d="M8 2v12" className={`origin-center transition-transform duration-short ease-settle ${on ? "scale-y-0" : ""}`} />
                        </svg>
                      </button>
                    </h3>
                    <div
                      id={`offer-panel-${i}`}
                      role="region"
                      aria-labelledby={`offer-tab-${i}`}
                      inert={!on}
                      className={`grid transition-[grid-template-rows,opacity] duration-medium ease-settle ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        {/* the same height for every service, so the rows below never jump */}
                        <div className="flex flex-col min-h-[246px] pb-7 lg:min-h-[224px]">
                          <p className="max-w-[46ch] text-body text-ink-900 text-pretty">{it.line}</p>
                          <p className="mt-2 max-w-[46ch] text-small text-ink-500 text-pretty">{it.who}</p>
                          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                            <a
                              href="#contact"
                              aria-label={`${offer.start}: ${it.name}`}
                              onClick={() => sessionStorage.setItem("g2mex:service", it.name)}
                              className="group inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600"
                            >
                              {offer.start}
                              <Arrow />
                            </a>
                            {it.proof && (
                              <Link href={it.proof.href} className="inline-flex h-11 items-center text-small text-ink-700 underline decoration-ink-300 underline-offset-4 transition-colors duration-micro hover:text-ink-900 hover:decoration-ink-900">
                                {it.proof.label}
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
