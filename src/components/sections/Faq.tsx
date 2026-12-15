"use client";

import { useId, useState } from "react";
import { faq } from "@/content/site";

function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

/** "Still have a question?" with the contact button: sticky beside the list from 1024, after it below. */
function Aside({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-title">{faq.aside.title}</p>
      <p className="mt-2 text-small text-ink-500">{faq.aside.line}</p>
      <a
        href={faq.aside.cta.href}
        className="group mt-5 inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700"
      >
        {faq.aside.cta.label}
        <Arrow />
      </a>
    </div>
  );
}

/**
 * 07 · FAQ (DESIGN.md › Components › FAQ).
 * Two columns: the heading and a way to ask stay put on the left; the questions open on the right.
 */
export function Faq() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const uid = useId();
  const toggle = (i: number) =>
    setOpen((cur) => {
      const next = new Set(cur);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-[var(--panel-inset)] mt-[var(--panel-inset)]">
      <div className="rounded-panel bg-mist py-[var(--panel-pad)]">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[120px]">
              <h2 id="faq-title" className="display-l max-w-[14ch] text-balance">
                {faq.headline}
              </h2>
              <Aside className="mt-10 hidden lg:block" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul role="list" className="border-t border-ink-200">
              {faq.items.map((item, i) => {
                const isOpen = open.has(i);
                const panel = `${uid}-a-${i}`;
                return (
                  <li key={item.q} className="border-b border-ink-200">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panel}
                        onClick={() => toggle(i)}
                        className="group flex min-h-16 w-full items-center gap-6 py-5 text-left"
                      >
                        <span className="flex-1 text-title text-pretty">{item.q}</span>
                        <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="shrink-0 text-ink-500 transition-colors duration-micro group-hover:text-ink-900">
                          <path d="M4 10h12" />
                          <path d="M10 4v12" className={`origin-center transition-transform duration-short ease-settle ${isOpen ? "scale-y-0" : ""}`} />
                        </svg>
                      </button>
                    </h3>
                    <div id={panel} inert={!isOpen} className={`grid transition-[grid-template-rows] duration-short ease-settle ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="max-w-[60ch] pb-6 text-body text-pretty text-ink-500">{item.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Aside className="mt-12 lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
