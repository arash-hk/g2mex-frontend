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

/** Bring a picked tab or pill into its own row's view; the page doesn't move. */
const reveal = (el: HTMLElement) => {
  const row = el.closest("ul")!;
  const a = el.getBoundingClientRect(), b = row.getBoundingClientRect();
  if (a.left < b.left + 16) row.scrollBy({ left: a.left - b.left - 16, behavior: "smooth" });
  else if (a.right > b.right - 16) row.scrollBy({ left: a.right - b.right + 16, behavior: "smooth" });
};

/**
 * Home: picker, story and run in one panel (DESIGN.md › Agents › Showcase; design/agents-benchmark.md). The top bar
 * is the six marketing segments; under it, over the canvas from 1024, that segment's agents, what the picked one
 * does and what it brings; then the console plays its run. The picker sits outside the console, which restarts on
 * every pick, so keyboard focus stays where it was.
 */
export function AgentShowcase() {
  const [segment, setSegment] = useState<SegmentId>("discovery");
  const [slug, setSlug] = useState(FIRST);
  const tabs = useRef<HTMLUListElement>(null);
  const agents = useRef<HTMLUListElement>(null);
  const agent = agentBySlug(slug)!;
  const run = slug === FIRST ? flagshipRun : runFor(agent);

  // phones: start with the picked job in view (the row only; the page doesn't move)
  useEffect(() => {
    const row = tabs.current!, on = row.querySelector<HTMLElement>('[aria-pressed="true"]')!;
    const a = on.getBoundingClientRect(), b = row.getBoundingClientRect();
    if (a.right > b.right) row.scrollLeft += a.left - b.left - 16;
  }, []);

  const pickSegment = (id: SegmentId, el: HTMLElement) => {
    setSegment(id);
    setSlug(agentsInSegment(id)[0].slug);
    reveal(el);
    agents.current?.scrollTo({ left: 0 });
  };

  return (
    <div className="acs">
      <div className="acs-bar">
        <ul ref={tabs} role="list" aria-label="Marketing jobs" className="acs-tabs">
          {marketing.map((s) => (
            <li key={s.id}>
              <button type="button" aria-pressed={s.id === segment} onClick={(e) => pickSegment(s.id, e.currentTarget)}>{s.name}</button>
            </li>
          ))}
        </ul>
        <span className="ac-tag">{agentsPage.sample}</span>
      </div>

      <div className="acs-story">
        <ul ref={agents} role="list" aria-label="Pick an agent" className="acs-agents">
          {agentsInSegment(segment).map((a) => (
            <li key={a.slug}>
              <button type="button" aria-pressed={a.slug === slug} onClick={(e) => { setSlug(a.slug); reveal(e.currentTarget); }}>
                <AgentIcon name={a.icon} className="size-4" />
                {a.name}
              </button>
            </li>
          ))}
        </ul>
        <div aria-live="polite">
          <p className="acs-line">{agent.line}</p>
          <p className="acs-result">
            <span>{agentsPage.detail.resultLabel}:</span> {agent.result}
          </p>
        </div>
        <Link href={`/agents/${slug}`} aria-label={`${agentsPage.detail.open}: ${agent.name}`} className="acs-link group">
          {agentsPage.detail.open}
          <Arrow />
        </Link>
      </div>

      <AgentConsole key={slug} run={run} bare />
    </div>
  );
}
