"use client";

import { useRef } from "react";
import { fit } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, ease, dur } from "@/lib/motion";

function Yes() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="mt-[3px] shrink-0">
      <circle cx="10" cy="10" r="10" fill="var(--color-blue-500)" />
      <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function No() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="mt-[3px] shrink-0">
      <circle cx="10" cy="10" r="9.25" fill="none" stroke="var(--color-ink-400)" strokeWidth="1.5" />
      <path d="M6.5 10h7" stroke="var(--color-ink-500)" strokeWidth="1.8" strokeLinecap="round" />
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

function List({ id, title, items, positive }: { id: string; title: string; items: readonly string[]; positive: boolean }) {
  return (
    <div>
      <h3 id={id} className="text-title">{title}</h3>
      <ul role="list" aria-labelledby={id} data-fit-list className="mt-6 border-t border-ink-200">
        {items.map((t) => (
          <li key={t} data-reveal className={`flex min-h-14 gap-4 border-b border-ink-200 py-4 text-body text-pretty ${positive ? "text-ink-900" : "text-ink-500"}`}>
            {positive ? <Yes /> : <No />}
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * 06b · Fit Check (DESIGN.md › Components › Fit Check).
 * Honest about who we help and who we don't, then straight to the call.
 */
export function FitCheck() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();
      gsap.utils.toArray<HTMLElement>("[data-fit-list]", root.current).forEach((list) => {
        const rows = list.querySelectorAll("[data-reveal]");
        gsap.set(rows, { y: 12, opacity: 0 });
        ScrollTrigger.create({
          trigger: list,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(rows, { y: 0, opacity: 1, duration: dur.medium, ease: ease.settle, stagger: dur.stagger }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="fit" aria-labelledby="fit-title" className="py-[var(--panel-pad)]">
      <div className="wrap">
        <h2 id="fit-title" className="display-l max-w-[14ch] text-balance">
          {fit.headline}
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-16">
          <List id="fit-yes" title={fit.yes.title} items={fit.yes.items} positive />
          <div>
            <List id="fit-no" title={fit.no.title} items={fit.no.items} positive={false} />
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="text-title">{fit.close.line}</p>
              <a
                href={fit.close.cta.href}
                className="group inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700"
              >
                {fit.close.cta.label}
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
