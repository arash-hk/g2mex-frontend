"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { agentsInSegment, agentsPage as copy, areas, segmentsInArea, type AreaId } from "@/content/agents";
import { AgentIcon } from "./AgentIcon";
import { MiniRun } from "./MiniRun";
import { Arrow } from "./parts";

/**
 * /agents catalog (DESIGN.md › Agents › Catalog; design/agents-taxonomy.md). Three area tabs, Marketing first and
 * marked "Focus"; under each, one row per segment with its agents as cards. Every panel is in the page (inactive
 * ones hidden), so all agents are readable without JS; #marketing, #strategy and #development open a tab.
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
      <div role="tablist" aria-label="Agent areas" className="flex flex-wrap gap-2">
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
              className={`inline-flex h-12 items-center gap-2.5 rounded-pill border px-5 text-button transition-colors duration-micro ease-settle ${
                on ? "border-blue-500 bg-blue-500 text-white" : "border-ink-200 text-ink-700 hover:border-ink-900 hover:text-ink-900"
              }`}
            >
              {a.name}
              <span className={`label rounded-tag px-1.5 py-[2px] ${on ? "bg-white/15 text-white" : "bg-mist text-ink-500"}`}>{count}</span>
              {a.focus && <span className={`label ${on ? "text-white/80" : "text-blue-500"}`}>{copy.catalog.focus}</span>}
            </button>
          );
        })}
      </div>

      {areas.map((a) => (
        <div key={a.id} id={`panel-${a.id}`} role="tabpanel" aria-labelledby={`tab-${a.id}`} hidden={a.id !== area} tabIndex={0} className="mt-8 focus-visible:outline-offset-8">
          <p className="max-w-[60ch] text-body text-ink-500 text-pretty">{a.line}</p>
          <div className="mt-10 grid gap-12 lg:gap-14">
            {segmentsInArea(a.id).map((s) => (
              <div key={s.id} className="grid gap-5 border-t border-ink-200 pt-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <h3 className="text-title">{s.name}</h3>
                  <p className="mt-2 max-w-[34ch] text-small text-ink-500 text-pretty">{s.line}</p>
                </div>
                <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                  {agentsInSegment(s.id).map((ag) => (
                    <li key={ag.slug}>
                      <Link href={`/agents/${ag.slug}`} className="group flex h-full flex-col rounded-card bg-mist p-[var(--card-pad)] transition-colors duration-short ease-settle hover:bg-ink-100">
                        <span className="flex items-center justify-between gap-3">
                          <span className="grid size-11 place-items-center rounded-[12px] bg-white text-blue-500"><AgentIcon name={ag.icon} className="size-5" /></span>
                          <MiniRun icons={[ag.steps[0].icon, ag.steps[1].icon]} />
                        </span>
                        <span className="mt-5 text-title">{ag.name}</span>
                        <span className="mt-2 text-small text-ink-500 text-pretty">{ag.line}</span>
                        <span className="mt-5 flex items-center gap-2 border-t border-ink-200 pt-4">
                          <span className="label text-ink-500">{copy.detail.resultLabel}</span>
                          <span className="label rounded-tag bg-white px-1.5 py-[2px] text-ink-500">{copy.sample}</span>
                        </span>
                        <span className="mt-1.5 text-small font-medium text-ink-900">{ag.result}</span>
                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-small font-medium text-blue-500">{copy.detail.open}<Arrow /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
