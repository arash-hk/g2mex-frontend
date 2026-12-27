"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { agentsInSegment, agentsPage as copy, areas, segmentsInArea, type AreaId } from "@/content/agents";
import { AgentIcon } from "./AgentIcon";

/**
 * /agents catalog (DESIGN.md › Agents › Catalog; design/agents-taxonomy.md). Three area tabs, Marketing first and
 * marked "Focus"; under each, one card per category, three across, with its four agents as rows. The rows line up
 * across the cards (subgrid), and every agent has its own icon. What each agent does step by step is on its page.
 * Every panel is in the page (inactive ones hidden), so all agents are readable without JS; #marketing, #strategy
 * and #development open a tab.
 */
export function AgentCatalog() {
  const [area, setArea] = useState<AreaId>("marketing");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // #strategy etc.: open that tab and bring the catalog into view (links from the home page and agent pages)
    const fromHash = () => {
      const h = window.location.hash.slice(1) as AreaId;
      if (!areas.some((a) => a.id === h)) return;
      setArea(h);
      const el = root.current?.closest("section");
      if (!el) return;
      requestAnimationFrame(() => {
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -24, immediate: true });
        else el.scrollIntoView({ block: "start" });
      });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const pick = (id: AreaId, focus = false) => {
    setArea(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) tabs.current[areas.findIndex((a) => a.id === id)]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    pick(areas[(i + d + areas.length) % areas.length].id, true);
  };

  return (
    <div ref={root}>
      <div role="tablist" aria-label="Agent areas" className="grid grid-cols-3 gap-1 rounded-card bg-mist p-1.5 lg:inline-flex">
        {areas.map((a, i) => {
          const on = a.id === area;
          const count = segmentsInArea(a.id).reduce((n, s) => n + agentsInSegment(s.id).length, 0);
          return (
            <button
              key={a.id}
              ref={(el) => { tabs.current[i] = el; }}
              id={`tab-${a.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`panel-${a.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(a.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex flex-col items-center justify-center gap-2 rounded-[18px] px-2 py-3 text-button transition-colors duration-micro ease-settle sm:h-14 sm:flex-row sm:gap-2.5 sm:px-6 sm:py-0 ${
                on ? "bg-blue-500 text-white" : "text-ink-700 hover:bg-white hover:text-ink-900"
              }`}
            >
              <AgentIcon name={a.icon} className="size-5 shrink-0" />
              <span className="max-sm:text-[13px]">{a.name}</span>
              <span className={`text-small max-sm:hidden ${on ? "text-white/80" : "text-ink-500"}`}>{count}</span>
              {a.focus && <span className={`text-small max-lg:hidden ${on ? "text-white/80" : "text-blue-500"}`}>· {copy.catalog.focus}</span>}
            </button>
          );
        })}
      </div>

      {areas.map((a) => (
        <div key={a.id} id={`panel-${a.id}`} role="tabpanel" aria-labelledby={`tab-${a.id}`} hidden={a.id !== area} tabIndex={0} className="mt-6 focus-visible:outline-offset-8">
          <p className="max-w-[60ch] text-body text-ink-500 text-pretty">{a.line}</p>
          <ul role="list" className="mt-8 grid gap-x-4 md:grid-cols-2 lg:grid-cols-3">
            {segmentsInArea(a.id).map((s) => (
              <li key={s.id} className="row-span-5 mb-4 grid grid-rows-subgrid gap-y-0 rounded-[28px] bg-mist p-2">
                <div className="px-4 pt-4 pb-6">
                  <AgentIcon name={s.icon} className="-ml-2 size-20 text-blue-500 [stroke-width:1]" />
                  <h3 className="mt-5 text-title">{s.name}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-small text-ink-500 text-pretty">{s.line}</p>
                </div>
                <ul role="list" className="row-span-4 grid grid-rows-subgrid gap-y-0 overflow-hidden rounded-[20px] bg-white">
                  {agentsInSegment(s.id).map((ag) => (
                    <li key={ag.slug} className="border-ink-200 not-first:border-t">
                      <Link
                        href={`/agents/${ag.slug}`}
                        className="group flex h-full items-start gap-4 p-4 transition-colors duration-short ease-settle hover:bg-blue-50 focus-visible:-outline-offset-2"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-blue-50 text-blue-500 transition-colors duration-short ease-settle group-hover:bg-blue-500 group-hover:text-white">
                          <AgentIcon name={ag.icon} className="size-[22px]" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-body leading-[1.35] font-semibold text-ink-900 text-balance">{ag.name}</span>
                          <span className="mt-1 block text-small text-ink-500 text-pretty">{ag.line}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
