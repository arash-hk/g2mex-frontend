"use client";

import { useEffect, useRef, useState } from "react";
import type { Icon } from "@/content/agents";
import { prefersReducedMotion } from "@/lib/motion";
import { AgentIcon } from "./AgentIcon";

/**
 * A three-node strip of an agent's run (start → work → a person), for the stage bands and related cards
 * (DESIGN.md › Agents › Mini run). Dotted until it's on screen, then the wires fill and the person lights,
 * 180ms apart. Decorative: the band's text carries the meaning. Reduced motion: lit from the start.
 */
export function MiniRun({ icons, className = "" }: { icons: readonly [Icon, Icon]; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(true); // lit for SSR and no JS

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const r = requestAnimationFrame(() => setOn(false));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => { cancelAnimationFrame(r); io.disconnect(); };
  }, []);

  const node = "grid size-8 shrink-0 place-items-center rounded-[10px] border-[1.5px] transition-[border-color,color,background-color] duration-short ease-settle";
  const wire = "relative h-[2px] w-6 shrink-0 bg-[radial-gradient(circle,var(--color-ink-300)_1.1px,transparent_1.4px)] bg-[length:6px_2px] bg-repeat-x";
  const fill = "absolute inset-0 origin-left rounded bg-blue-500 transition-transform duration-medium ease-glide";

  return (
    <span ref={root} aria-hidden="true" className={`inline-flex items-center ${className}`}>
      <span className={`${node} bg-white ${on ? "border-blue-500 text-blue-500" : "border-dotted border-ink-300 text-ink-400"}`}><AgentIcon name={icons[0]} className="size-4" /></span>
      <span className={wire}><span className={fill} style={{ transform: `scaleX(${on ? 1 : 0})` }} /></span>
      <span className={`${node} bg-white delay-150 ${on ? "border-blue-500 text-blue-500" : "border-dotted border-ink-300 text-ink-400"}`}><AgentIcon name={icons[1]} className="size-4" /></span>
      <span className={wire}><span className={`${fill} delay-200`} style={{ transform: `scaleX(${on ? 1 : 0})` }} /></span>
      <span className={`${node} rounded-full delay-300 ${on ? "border-blue-500 bg-blue-500 text-white" : "border-dotted border-ink-300 bg-white text-ink-400"}`}><AgentIcon name="person" className="size-4" /></span>
    </span>
  );
}
