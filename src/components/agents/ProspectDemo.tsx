"use client";

import { useEffect, useRef, useState } from "react";
import { agentsPage } from "@/content/agents";
import { prefersReducedMotion } from "@/lib/motion";
import { AgentIcon } from "./AgentIcon";

const GAP = 22; // the night panel's dot grid
const PHASES = [1300, 1100, 900, 1400]; // scan · match · keep · gather (ms)
const copy = agentsPage.demo;

type Dot = { x: number; y: number; seed: number; match: boolean; keep: number };

/**
 * /agents hero (DESIGN.md › Agents › Prospect demo). The panel's dot grid is the market: a scan passes over
 * the dots, the ones that fit light up, the best stay, and they gather into the lead list; the first lead is
 * handed to "your rep". Plays once when the hero is first half on screen; "Run it again" replays.
 * The canvas covers the whole hero panel ([data-demo-host]); matches never sit under the text or the card.
 * Reduced motion: the finished list.
 */
export function ProspectDemo() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const run = useRef<() => void>(() => {});
  const [phase, setPhase] = useState(4); // 0 idle · 1 scan · 2 match · 3 keep · 4 done (also SSR / reduced)
  const [rows, setRows] = useState<number>(copy.leads.length);

  useEffect(() => {
    const el = wrap.current!.closest<HTMLElement>("[data-demo-host]") ?? wrap.current!;
    const cv = canvas.current!, ctx = cv.getContext("2d")!;
    const reduced = prefersReducedMotion();
    let dots: Dot[] = [], w = 0, h = 0, raf = 0, start = -1, targets: { x: number; y: number }[] = [], done = true;

    const layout = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = `${w}px`; cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // matches only where nothing sits on top: never under the heading, the lead or the card
      const blocks = [...el.querySelectorAll("[data-demo-text], [data-card]")].map((b) => b.getBoundingClientRect());
      const m = w >= 1024 ? 24 : 6; // phones: the side gutters are part of the market too
      const zone = (x: number, y: number) =>
        y > 64 && blocks.every((b) => x < b.left - r.left - m || x > b.right - r.left + m || y < b.top - r.top - m || y > b.bottom - r.top + m);
      let s = 7;
      const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) {
        const seed = rnd();
        dots.push({ x, y, seed, match: zone(x, y) && seed < 0.14, keep: 0 });
      }
      // the best matches (lowest seed) are the leads that make the list
      dots.filter((d) => d.match).sort((a, b) => a.seed - b.seed).slice(0, copy.leads.length).forEach((d, i) => (d.keep = i + 1));
      targets = [...(list.current?.querySelectorAll("[data-row]") ?? [])].map((row) => {
        const b = row.getBoundingClientRect();
        return { x: b.left - r.left + 22, y: b.top - r.top + b.height / 2 };
      });
    };

    const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
    const draw = (t: number) => {
      // t: ms since the run started; Infinity = finished
      ctx.clearRect(0, 0, w, h);
      const [a, b, c, d] = PHASES;
      const scanX = ease(t / a) * w * 1.1 - w * 0.05;
      for (const dot of dots) {
        let r = 1.1, alpha = 0.16, blue = false;
        if (t < a) {
          const near = Math.abs(dot.x - scanX);
          if (near < 60) alpha = 0.16 + (1 - near / 60) * 0.5;
          if (dot.match && dot.x < scanX) { blue = true; alpha = 0.9; r = 2; }
        } else if (t < a + b) {
          if (dot.match) { blue = true; alpha = 0.9; r = 2 + Math.sin(((t - a) / b) * Math.PI) * 0.8; }
        } else if (t < a + b + c) {
          const k = ease((t - a - b) / c);
          if (dot.keep) { blue = true; alpha = 1; r = 2 + k * 1.6; }
          else if (dot.match) { blue = true; alpha = 0.9 * (1 - k) + 0.16 * k; r = 2 - k * 0.9; }
        } else if (dot.keep) {
          continue; // drawn below as they travel
        }
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2);
        ctx.fillStyle = blue ? `rgba(90,110,255,${alpha})` : `rgba(242,243,245,${alpha})`;
        ctx.fill();
      }
      // the kept dots fly to their rows in the list
      if (t >= a + b + c) {
        for (const dot of dots) {
          if (!dot.keep) continue;
          const tg = targets[dot.keep - 1];
          if (!tg) continue;
          const kk = ease((t - a - b - c - (dot.keep - 1) * 90) / (d - 400));
          const x = dot.x + (tg.x - dot.x) * kk, y = dot.y + (tg.y - dot.y) * kk;
          ctx.beginPath();
          ctx.arc(x, y, 3.6 - kk * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(90,110,255,1)";
          ctx.fill();
          if (kk < 1) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(x, y);
            ctx.strokeStyle = "rgba(90,110,255,0.25)";
            ctx.setLineDash([2, 6]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }
    };

    const frame = (now: number) => {
      if (start < 0) start = now;
      const t = now - start;
      draw(t);
      const [a, b, c, d] = PHASES;
      const p = t < a ? 1 : t < a + b ? 2 : t < a + b + c ? 3 : 4;
      setPhase((old) => (old === p ? old : p));
      setRows(t < a + b + c ? 0 : Math.min(copy.leads.length, 1 + Math.floor((t - a - b - c) / 220)));
      if (t < a + b + c + d + 200) raf = requestAnimationFrame(frame);
      else { done = true; draw(Infinity); }
    };

    run.current = () => {
      cancelAnimationFrame(raf);
      layout();
      if (reduced) { setPhase(4); setRows(copy.leads.length); draw(Infinity); return; }
      start = -1; done = false;
      setRows(0);
      setPhase(1);
      raf = requestAnimationFrame(frame);
    };

    layout();
    draw(Infinity);
    let played = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !played && !reduced) { played = true; done = false; setPhase(0); setRows(0); draw(0); setTimeout(() => run.current(), 500); }
    }, { threshold: 0.45 });
    io.observe(el);
    const ro = new ResizeObserver(() => { layout(); if (done) draw(Infinity); });
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  const status = phase === 0 ? "" : copy.status[Math.min(phase, 4) - 1];
  const finished = phase === 4;

  return (
    <div ref={wrap} className="lg:absolute lg:inset-0">
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div className="wrap relative grid gap-10 pt-24 pb-[calc(var(--panel-pad)+112px)] lg:h-full lg:grid-cols-[1fr_minmax(0,420px)] lg:items-center lg:py-0">
        <div className="lg:col-start-2">
          <div data-card className="rounded-card border border-night-line bg-night p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="label text-night-dim">{copy.listLabel}</span>
              <span className="label rounded-tag bg-night-line px-2 py-[3px] text-night-dim">{agentsPage.sample}</span>
            </div>
            <ol ref={list} role="list" className="mt-4 grid gap-2">
              {copy.leads.map((l, i) => (
                <li
                  key={l}
                  data-row
                  className={`flex h-11 items-center gap-3 rounded-[12px] border px-3 text-small transition-[opacity,transform,border-color] duration-short ease-settle ${
                    i < rows ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                  } ${finished && i === 0 ? "border-blue-400/60" : "border-night-line"}`}
                >
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-blue-400" />
                  <span className="truncate text-bone">{l}</span>
                  {i === 0 && (
                    <span className={`ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-blue-500 py-1 pr-2.5 pl-1.5 text-[12px] font-medium text-white transition-opacity duration-short ${finished ? "opacity-100" : "opacity-0"}`}>
                      <AgentIcon name="person" className="size-4" />
                      {copy.rep}
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-night-line pt-4">
              <p aria-live="polite" className="label min-h-[17px] text-blue-300">{status}</p>
              <button
                type="button"
                onClick={() => run.current()}
                className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-pill border border-night-line px-4 text-button text-bone transition-colors duration-micro hover:border-night-dim focus-visible:outline-blue-400"
              >
                <AgentIcon name="search" className="size-4" />
                {finished ? copy.again : copy.run}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
