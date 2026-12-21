"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { agentBySlug, agentsInSegment, agentsPage, segmentsInArea, type SegmentId } from "@/content/agents";
import { flagshipRun, runFor } from "@/content/agent-runs";
import { AgentConsole } from "./AgentConsole";
import { AgentIcon } from "./AgentIcon";
import { Arrow } from "./parts";

const FIRST = "prospect-finder";
const marketing = segmentsInArea("marketing");

/**
 * Home: the marketing agents above the console (DESIGN.md › Agents › Showcase). A row of the six marketing
 * segments (scrolls sideways on phones); under it, that segment's agents as pills; picking one restarts the
 * full-width console with its run, and the console's top bar links to the agent's page. Discovery and the
 * prospect finder (with the flagship run) are picked first. A link under the console opens strategy and
 * development on /agents.
 */
export function AgentShowcase() {
  const [segment, setSegment] = useState<SegmentId>("discovery");
  const [slug, setSlug] = useState(FIRST);
  const tabs = useRef<HTMLUListElement>(null);
  const run = slug === FIRST ? flagshipRun : runFor(agentBySlug(slug)!);

  const pickSegment = (id: SegmentId, el: HTMLElement) => {
    setSegment(id);
    setSlug(agentsInSegment(id)[0].slug);
    el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  };

  // start with the picked segment in view (the row only; the page doesn't move)
  useEffect(() => {
    const ul = tabs.current, on = ul?.querySelector<HTMLElement>('[aria-pressed="true"]');
    const x = on ? on.getBoundingClientRect().left - (ul?.getBoundingClientRect().left ?? 0) : 0;
    if (ul && on && x + on.offsetWidth > ul.clientWidth) ul.scrollLeft += x - 16;
  }, []);

  return (
    <div>
      {/* segments: text tabs with a blue rule under the picked one */}
      <ul
        ref={tabs}
        role="list"
        aria-label="Marketing segments"
        className="-mx-[var(--gutter)] flex snap-x gap-6 overflow-x-auto border-b border-ink-200 px-[var(--gutter)] [scrollbar-width:none] md:mx-0 md:px-0"
      >
        {marketing.map((s) => {
          const on = s.id === segment;
          return (
            <li key={s.id} className="snap-start">
              <button
                type="button"
                aria-pressed={on}
                onClick={(e) => pickSegment(s.id, e.currentTarget)}
                className={`relative flex h-12 items-center whitespace-nowrap text-button transition-colors duration-micro ease-settle ${
                  on ? "text-ink-900" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                {s.name}
                <span aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-blue-500 transition-transform duration-short ease-settle ${on ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            </li>
          );
        })}
      </ul>

      {/* that segment's agents */}
      <ul role="list" aria-label="Pick an agent" className="mt-5 flex flex-wrap gap-2">
        {agentsInSegment(segment).map((a) => {
          const on = a.slug === slug;
          return (
            <li key={a.slug}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSlug(a.slug)}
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

      <AgentConsole key={slug} run={run} link={{ href: `/agents/${slug}`, label: agentsPage.detail.open }} className="mt-4" />

      <p className="mt-5 text-small text-ink-500">
        {agentsPage.showcase.more}{" "}
        <Link href="/agents#strategy" className="group inline-flex items-center gap-1.5 font-medium text-blue-500">
          {agentsPage.showcase.moreLink}
          <Arrow />
        </Link>
      </p>
    </div>
  );
}
