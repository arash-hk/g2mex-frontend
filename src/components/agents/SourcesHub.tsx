"use client";

import { useEffect, useRef, useState } from "react";
import { agentsPage } from "@/content/agents";
import { prefersReducedMotion } from "@/lib/motion";

const hub = agentsPage.hub;
type Line = { d: string; side: "in" | "out"; i: number };

/**
 * What comes from where (DESIGN.md › Agents › Hub), after 11x's "Works with the tools you already run":
 * sources on the left, the agent in the middle, your tools on the right, every link a dotted curve.
 * As the section scrolls, one agent's path lights up: the source it reads, its name in the middle, the
 * tool it writes to (content › agentsPage.hub.pairs). Reduced motion: no stepping; the first pair is lit.
 */
export function SourcesHub() {
  const root = useRef<HTMLDivElement>(null);
  const centre = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [on, setOn] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const draw = () => {
      const box = el.getBoundingClientRect();
      const c = centre.current!.getBoundingClientRect();
      const cx = c.left - box.left + c.width / 2, cy = c.top - box.top + c.height / 2, cr = c.width / 2;
      const next: Line[] = [];
      el.querySelectorAll<HTMLElement>("[data-in],[data-out]").forEach((item) => {
        const b = item.getBoundingClientRect();
        const side = item.dataset.in !== undefined ? "in" : "out";
        const i = Number(item.dataset.in ?? item.dataset.out);
        const y = b.top - box.top + b.height / 2;
        const x = side === "in" ? b.right - box.left + 8 : b.left - box.left - 8;
        const ex = side === "in" ? cx - cr : cx + cr;
        const mx = (x + ex) / 2;
        next.push({ d: `M${x} ${y} C${mx} ${y} ${mx} ${cy} ${ex} ${cy}`, side, i });
      });
      setSize({ w: box.width, h: box.height });
      setLines(next);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    if (prefersReducedMotion()) return () => ro.disconnect();

    const n = hub.pairs.length;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const t = (window.innerHeight * 0.8 - r.top) / (r.height + window.innerHeight * 0.3);
        setOn(Math.min(n - 1, Math.max(0, Math.floor(t * n))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  const pair = hub.pairs[on];
  const lit = (side: "in" | "out", i: number) => (side === "in" ? hub.sources[i] === pair.from : hub.tools[i] === pair.to);
  const item = (side: "in" | "out", i: number) =>
    `flex h-11 items-center rounded-[12px] border px-4 text-small transition-colors duration-short ease-settle ${
      lit(side, i) ? "border-blue-400/60 text-bone" : "border-night-line text-night-dim"
    }`;

  return (
    <div ref={root} className="relative grid items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-16">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block" width={size.w} height={size.h}>
        {lines.map((l) => (
          <path
            key={l.side + l.i}
            d={l.d}
            fill="none"
            strokeLinecap="round"
            stroke={lit(l.side, l.i) ? "var(--color-blue-400)" : "var(--color-ink-500)"}
            strokeWidth={lit(l.side, l.i) ? 2 : 1.6}
            strokeDasharray={lit(l.side, l.i) ? "0" : "0 6"}
            style={{ transition: "stroke 320ms var(--ease-settle)" }}
          />
        ))}
      </svg>
      <div>
        <p className="label mb-4 text-night-dim">Sources</p>
        <ul role="list" className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {hub.sources.map((s, i) => <li key={s} data-in={i} className={item("in", i)}>{s}</li>)}
        </ul>
      </div>
      <div ref={centre} className="relative z-[1] mx-auto grid size-32 place-items-center rounded-full border border-night-line bg-night-2 text-center md:size-36">
        <span aria-hidden="true" className="absolute inset-[-14px] rounded-full border border-dotted border-ink-500" />
        <span aria-hidden="true" className="absolute inset-[-30px] rounded-full border border-dotted border-night-line" />
        <span className="grid gap-1 px-3">
          <span className="label text-night-dim">{hub.centre}</span>
          <span key={pair.agent} className="animate-[wf-rise_320ms_var(--ease-settle)] text-small leading-snug font-semibold text-bone">{pair.agent}</span>
        </span>
      </div>
      <div>
        <p className="label mb-4 text-night-dim">Your tools</p>
        <ul role="list" className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {hub.tools.map((s, i) => <li key={s} data-out={i} className={item("out", i)}>{s}</li>)}
        </ul>
      </div>
    </div>
  );
}
