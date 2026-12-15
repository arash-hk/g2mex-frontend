"use client";

import { useRef, useState } from "react";
import { results } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, dur, ease } from "@/lib/motion";

/*
 * Three compact sample charts side by side on night (client, 15 Dec 2026: no tabs, smaller, black).
 * Look taken from glowing dark dashboards (EvilCharts-style): smooth lines with a soft glow, a fading wash,
 * faint dotted grid, the number in text above the plot. Built in our own SVG so the page stays light.
 * Mark specs (dataviz): bars ≤ 24px with a 4px round data end, 2px lines, values in text tokens, a hover
 * readout and a table view for every chart.
 */
const W = 320, H = 132;
const BLUE = "var(--color-blue-400)";

type Tip = { x: number; y: number; value: string; label: string } | null;

/** A monotone cubic path through points (Fritsch–Carlson): smooth, never overshoots the data. */
function smooth(pts: [number, number][]) {
  const n = pts.length;
  const dx = pts.slice(1).map((p, i) => p[0] - pts[i][0]);
  const sl = pts.slice(1).map((p, i) => (p[1] - pts[i][1]) / dx[i]);
  const m = pts.map((_, i) => (i === 0 ? sl[0] : i === n - 1 ? sl[n - 2] : sl[i - 1] * sl[i] <= 0 ? 0 : (sl[i - 1] + sl[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (sl[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / sl[i], b = m[i + 1] / sl[i], h = a * a + b * b;
    if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * sl[i]; m[i + 1] = t * b * sl[i]; }
  }
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], h = dx[i] / 3;
    d += `C${x0 + h} ${y0 + m[i] * h} ${x1 - h} ${y1 - m[i + 1] * h} ${x1} ${y1}`;
  }
  return d;
}
/** A column: square at the baseline, 4px round at the top. */
function vbar(x: number, base: number, w: number, h: number) {
  const r = Math.min(4, w / 2, h / 2);
  return `M${x} ${base}v-${h - r}a${r} ${r} 0 0 1 ${r} -${r}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - r}z`;
}

/** Shared defs: the glow and the washes. */
function Defs({ id }: { id: string }) {
  return (
    <defs>
      <filter id={`${id}-glow`} x="-20%" y="-60%" width="140%" height="220%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id={`${id}-wash`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="var(--color-blue-400)" stopOpacity="0.28" />
        <stop offset="1" stopColor="var(--color-blue-400)" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-bar`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="var(--color-blue-300)" />
        <stop offset="1" stopColor="var(--color-blue-400)" stopOpacity="0.35" />
      </linearGradient>
    </defs>
  );
}

/** Faint dotted grid: three rows, recessive. */
function Grid() {
  return (
    <g aria-hidden="true">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="var(--color-night-line)" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      ))}
      <line x1={0} x2={W} y1={H - 0.5} y2={H - 0.5} stroke="var(--color-night-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </g>
  );
}

/** Activation: four thin horizontal bars, label left of the value, all in HTML so it reflows. */
function Funnel({ data }: { data: readonly { name: string; v: number }[] }) {
  return (
    <div className="grid gap-3">
      {data.map((d, i) => (
        <div key={d.name} title={i ? `${d.name}: ${Math.round((d.v / data[i - 1].v) * 100)}% of the step before` : d.name}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="chart-text text-night-dim">{d.name}</span>
            <span data-count={d.v} data-suffix="%" className="chart-text font-medium text-bone">{`${d.v}%`}</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-night-line">
            <div data-grow="x" className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-300 shadow-[0_0_12px_rgba(90,110,255,0.55)]" style={{ width: `${d.v}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Retention: a glowing monotone line over a fading wash; a crosshair snaps to the nearest week. */
function Retention({ data, onTip }: { data: readonly number[]; onTip: (t: Tip) => void }) {
  const pad = 6;
  const xs = (i: number) => (W / (data.length - 1)) * i;
  const ys = (v: number) => pad + (1 - v / 100) * (H - pad * 2);
  const pts = data.map((v, i) => [xs(i), ys(v)] as [number, number]);
  const line = smooth(pts);
  const [hover, setHover] = useState<number | null>(null);
  const move = (e: React.PointerEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.max(0, Math.min(data.length - 1, Math.round(((e.clientX - r.left) / r.width) * (data.length - 1))));
    setHover(i);
    onTip({ x: xs(i) / W, y: ys(data[i]) / H, value: `${data[i]}%`, label: `Week ${i + 1}` });
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[132px] w-full overflow-visible" aria-hidden="true">
      <Defs id="ret" />
      <Grid />
      <path data-fade d={`${line}L${W} ${H}L0 ${H}Z`} fill="url(#ret-wash)" />
      <path data-draw d={line} pathLength={1} fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" filter="url(#ret-glow)" vectorEffect="non-scaling-stroke" />
      {hover !== null && (
        <line x1={xs(hover)} x2={xs(hover)} y1={0} y2={H} stroke="var(--color-night-dim)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      )}
      <rect x={0} y={0} width={W} height={H} fill="transparent" onPointerMove={move} onPointerDown={move} onPointerLeave={() => { setHover(null); onTip(null); }} />
    </svg>
  );
}

/** Time saved: eight columns with a gradient fill, the latest glowing; a readout per column. */
function Columns({ data, onTip }: { data: readonly number[]; onTip: (t: Tip) => void }) {
  const max = 36, slot = W / data.length, bw = Math.min(24, slot * 0.5);
  const hOf = (v: number) => (v / max) * (H - 6);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[132px] w-full overflow-visible" aria-hidden="true">
      <Defs id="col" />
      <Grid />
      {data.map((v, i) => {
        const x = slot * i + (slot - bw) / 2;
        return (
          <g key={i}>
            <path data-grow="y" d={vbar(x, H, bw, hOf(v))} fill="url(#col-bar)" filter={i === data.length - 1 ? "url(#col-glow)" : undefined} />
            <rect
              x={slot * i}
              y={0}
              width={slot}
              height={H}
              fill="transparent"
              onPointerEnter={() => onTip({ x: (x + bw / 2) / W, y: (H - hOf(v)) / H, value: `${v} h`, label: `Week ${i + 1}` })}
              onPointerLeave={() => onTip(null)}
            />
          </g>
        );
      })}
    </svg>
  );
}

/** The entrance of one card: bars grow, the line draws with its glow, values count up. */
function build(card: Element) {
  const tl = gsap.timeline();
  const gx = [...card.querySelectorAll("[data-grow=x]")], gy = [...card.querySelectorAll("[data-grow=y]")];
  if (gx.length) tl.fromTo(gx, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: dur.long * 0.8, ease: ease.settle, stagger: dur.stagger * 2 }, 0.1);
  if (gy.length) tl.fromTo(gy, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: dur.medium, ease: ease.settle, stagger: dur.stagger }, 0.1);
  const draw = card.querySelector("[data-draw]");
  if (draw) tl.fromTo(draw, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: dur.long, ease: ease.glide }, 0.1);
  const fade = card.querySelector("[data-fade]");
  if (fade) tl.fromTo(fade, { opacity: 0 }, { opacity: 1, duration: dur.medium, ease: ease.settle }, 0.7);
  card.querySelectorAll<HTMLElement>("[data-count]").forEach((t, i) => {
    const end = Number(t.dataset.count), suffix = t.dataset.suffix ?? "";
    const o = { v: 0 };
    tl.to(o, { v: end, duration: dur.long * 0.8, ease: ease.settle, onUpdate: () => { t.textContent = `${Math.round(o.v)}${suffix}`; } }, 0.1 + i * dur.stagger * 2);
  });
  return tl;
}

/**
 * 06 · Results (DESIGN.md › Components › Results dashboard).
 * Not results we claim: a sample of the dashboard we set up with the client.
 */
export function Results() {
  const root = useRef<HTMLElement>(null);
  const [tips, setTips] = useState<Record<string, Tip>>({});

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-result]", root.current).forEach((card, i) => {
        if (card.getBoundingClientRect().top < innerHeight * 0.85) return; // already in view: leave it drawn
        // each card has only some of these parts; skip the empty ones (GSAP warns on empty targets)
        const set = (sel: string, v: gsap.TweenVars) => { const t = card.querySelectorAll(sel); if (t.length) gsap.set(t, v); };
        set("[data-grow=x]", { scaleX: 0, transformOrigin: "0% 50%" });
        set("[data-grow=y]", { scaleY: 0, transformOrigin: "50% 100%" });
        set("[data-draw]", { strokeDasharray: 1, strokeDashoffset: 1 });
        set("[data-fade]", { opacity: 0 });
        ScrollTrigger.create({ trigger: card, start: "top 85%", once: true, onEnter: () => build(card).delay(i * 0.12) });
      });
    },
    { scope: root },
  );

  return (
    <section id="results" aria-labelledby="results-title" ref={root} className="mx-[var(--panel-inset)]">
      <div data-nav-theme="dark" className="rounded-panel bg-night py-[var(--panel-pad)] text-bone">
        <div className="wrap">
          <h2 id="results-title" className="display-l max-w-[18ch] text-balance">
            {results.headline}
          </h2>
          <p className="mt-5 max-w-[52ch] text-body text-pretty text-night-dim">{results.support}</p>

          <ul role="list" className="mt-10 grid gap-3 md:mt-14 md:grid-cols-3">
            {results.cards.map((c) => {
              const tip = tips[c.id] ?? null;
              const setTip = (t: Tip) => setTips((all) => ({ ...all, [c.id]: t }));
              const rows: [string, string][] =
                "funnel" in c
                  ? c.funnel.map((d) => [d.name, `${d.v}%`])
                  : "line" in c
                    ? c.line.map((v, i) => [`Week ${i + 1}`, `${v}%`])
                    : c.bars.map((v, i) => [`Week ${i + 1}`, `${v} h`]);
              return (
                <li key={c.id} data-result className="flex flex-col rounded-card bg-night-2 p-[var(--card-pad)]">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="label text-night-dim">{c.label}</h3>
                    <span className="label rounded-tag bg-night-line px-2 py-0.5 text-night-dim">{results.tag}</span>
                  </div>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                    <span data-count={parseInt(c.stat)} data-suffix={c.stat.replace(/^\d+/, "")} className="text-title">{c.stat}</span>
                    <span className="text-small text-night-dim">{c.statNote}</span>
                  </p>
                  <div className="relative mt-6 flex-1">
                    {"funnel" in c && <Funnel data={c.funnel} />}
                    {"line" in c && <Retention data={c.line} onTip={setTip} />}
                    {"bars" in c && <Columns data={c.bars} onTip={setTip} />}
                    {"funnel" in c ? null : (
                      <div aria-hidden="true" className="chart-text mt-2 flex justify-between text-night-dim">
                        <span>W1</span>
                        <span>{"line" in c ? "W12" : "W8"}</span>
                      </div>
                    )}
                    {tip && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] rounded-tag bg-bone px-2.5 py-1.5 text-ink-900"
                        style={{ left: `${tip.x * 100}%`, top: `${tip.y * 132}px` }}
                      >
                        <p className="text-small font-semibold">{tip.value}</p>
                        <p className="label whitespace-nowrap text-ink-500">{tip.label}</p>
                      </div>
                    )}
                  </div>
                  <p className="mt-5 text-small text-pretty text-night-dim">{c.caption}</p>
                  <table className="sr-only">
                    <caption>{`${c.label}, sample data`}</caption>
                    <tbody>
                      {rows.map(([a, b]) => (
                        <tr key={a}>
                          <th scope="row">{a}</th>
                          <td>{b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
