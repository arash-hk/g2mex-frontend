"use client";

import { useEffect, useRef, useState } from "react";
import { agents, agentsPage } from "@/content/agents";
import { flagshipRun, runs } from "@/content/agent-runs";
import { AgentConsole } from "./AgentConsole";
import { AgentIcon } from "./AgentIcon";

const FIRST = "prospect-finder";

/**
 * Home: every agent above the console (DESIGN.md › Agents › Showcase). One row of agent pills that scrolls
 * sideways (arrow buttons from 768); picking one restarts the full-width console with that agent's run, and
 * the console's top bar links to the agent's page. The prospect finder starts with the flagship run.
 */
export function AgentShowcase() {
  const [slug, setSlug] = useState(FIRST);
  const row = useRef<HTMLUListElement>(null);
  const run = slug === FIRST ? flagshipRun : runs[slug];

  const pick = (s: string, el: HTMLElement) => {
    setSlug(s);
    el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  };
  const nudge = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  // start with the picked agent in view (the row only; the page doesn't move)
  useEffect(() => {
    const ul = row.current, on = ul?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (ul && on && on.offsetLeft + on.offsetWidth > ul.clientWidth) ul.scrollLeft = on.offsetLeft - 16;
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3">
        <ul
          ref={row}
          role="list"
          aria-label="Pick an agent"
          className="-mx-[var(--gutter)] flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto px-[var(--gutter)] py-1 [scrollbar-width:none] md:mx-0 md:px-0 md:[mask-image:linear-gradient(90deg,#000_92%,transparent)]"
        >
          {agents.map((a) => {
            const on = a.slug === slug;
            return (
              <li key={a.slug} className="snap-start">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={(e) => pick(a.slug, e.currentTarget)}
                  className={`inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-pill border pr-4 pl-2 text-small font-medium transition-colors duration-micro ease-settle ${
                    on ? "border-blue-500 bg-blue-500 text-white" : "border-ink-200 text-ink-700 hover:border-ink-900 hover:text-ink-900"
                  }`}
                >
                  <span className={`grid size-7 place-items-center rounded-full transition-colors duration-micro ${on ? "bg-white/15" : "bg-mist"}`}>
                    <AgentIcon name={a.icon} className="size-4" />
                  </span>
                  {a.name}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="hidden shrink-0 gap-2 md:flex">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d < 0 ? "Earlier agents" : "More agents"}
              onClick={() => nudge(d)}
              className="grid size-11 place-items-center rounded-full border border-ink-200 text-ink-700 transition-colors duration-micro hover:border-ink-900 hover:text-ink-900"
            >
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={d < 0 ? "rotate-180" : ""}>
                <path d="M1 7h12M8 2l5 5-5 5" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <AgentConsole key={slug} run={run} link={{ href: `/agents/${slug}`, label: agentsPage.detail.open }} className="mt-4" />
    </div>
  );
}
