"use client";

import { useEffect, useRef } from "react";
import { services, stages } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";
import { DRAWINGS } from "./serviceDrawings";

const COUNT = services.items.length;

/** Each drawing as a square mask shape: its lines drawn thick, so a dot grid cut by it reads as the drawing. */
const ICONS = DRAWINGS.map(
  (lines) =>
    `url("data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -55 260 260"><g fill="none" stroke="black" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">${lines
        .map((l) => `<path d="${l.d}"/>`)
        .join("")}</g></svg>`,
    )}")`,
);

function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="var(--color-blue-400)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] shrink-0">
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

/* Motion constants, as in the reference stage: 12 sheets of a 4px grid of 2px dots; between steps each
   sheet flies apart (±45% / ±30°, opacity .6), the shape swaps at the midpoint, and they land. */
const SHEETS_FINE = 12, CELL = 4, DOT = 2, SIDE = 32, FAR = 45, TURN = 30, FAINT = 0.6, LAG = 0.4, STEP_ANGLE = 16, STEP_ANGLE_MOBILE = 11;

/**
 * 04 · Services (DESIGN.md › Components › Services list).
 * From 1024 the stage pins: a ring half off the left edge turns its numbers to the content, the services
 * slide up through one cell, and each drawing's dots scatter and re-form into the next. Below 1024: a list.
 */
export function Services() {
  const panel = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const wheel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panel.current!;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-step]")];
    const nums = [...el.querySelectorAll<HTMLElement>("[data-num]")];
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = prefersReducedMotion();

    // ---- the dot sheets ----
    const box = media.current!;
    const sheets: HTMLDivElement[] = [];
    // touch devices: half the masked sheets (each is a full-size composited layer), same look at phone size
    const SHEETS = matchMedia("(pointer: coarse)").matches ? 6 : SHEETS_FINE;
    const maskOk = CSS.supports("mask-composite", "intersect") || CSS.supports("-webkit-mask-composite", "source-in");
    let tiles: string[] = [];
    if (maskOk) {
      const lines = Array.from({ length: SHEETS }, () => "");
      for (let gy = 0; gy < SIDE; gy++)
        for (let gx = 0; gx < SIDE; gx++) lines[Math.floor(Math.random() * SHEETS)] += `M${gx * CELL + CELL / 2} ${gy * CELL + CELL / 2}h.01`;
      const size = CELL * SIDE;
      tiles = lines.map(
        (d) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><path d="${d}" stroke="black" stroke-width="${DOT}" stroke-linecap="square"/></svg>`)}")`,
      );
      for (let s = 0; s < (reduce ? 1 : SHEETS); s++) {
        const sheet = document.createElement("div");
        sheet.className = "svc-sheet";
        sheet.style.setProperty("--tile", `${reduce ? CELL : size}px`);
        box.appendChild(sheet);
        sheets.push(sheet);
      }
    }
    const fullGrid = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${CELL}" height="${CELL}"><rect x="${(CELL - DOT) / 2}" y="${(CELL - DOT) / 2}" width="${DOT}" height="${DOT}"/></svg>`)}")`;
    let shownIcon = -1;
    const showIcon = (n: number) => {
      if (n === shownIcon) return;
      shownIcon = n;
      sheets.forEach((sheet, k) => {
        const v = `${ICONS[n]}, ${reduce ? fullGrid : tiles[k]}`;
        sheet.style.setProperty("-webkit-mask-image", v);
        sheet.style.maskImage = v;
      });
    };
    const rand = (m: number) => (Math.random() * 2 - 1) * m;
    const scatter = steps.slice(1).map(() => sheets.map(() => ({ x: rand(FAR), y: rand(FAR), r: rand(TURN) })));
    const sineIn = (u: number) => 1 - Math.cos((u * Math.PI) / 2);
    const sineOut = (u: number) => Math.sin((u * Math.PI) / 2);
    const drawDots = (time: number) => {
      if (!sheets.length) return;
      if (reduce) return showIcon(Math.round(time));
      const i = Math.min(COUNT - 2, Math.max(0, Math.floor(time)));
      const f = Math.min(1, Math.max(0, time - i));
      const apart = f < 0.5 ? sineIn(f / 0.5) : 1 - sineOut((f - 0.5) / 0.5);
      showIcon(f < 0.5 ? i : i + 1);
      sheets.forEach((sheet, k) => {
        const o = scatter[i][k];
        sheet.style.setProperty("--x", `${(o.x * apart).toFixed(2)}%`);
        sheet.style.setProperty("--y", `${(o.y * apart).toFixed(2)}%`);
        sheet.style.setProperty("--r", `${(o.r * apart).toFixed(2)}deg`);
        sheet.style.setProperty("--o", (1 - (1 - FAINT) * apart).toFixed(3));
      });
    };

    // the dots follow the scroll with a short lag; on touch a change always plays in full
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let dotTime = 0, dotGoal = 0, dotFrame = 0, dotLast = 0;
    let tween: { from: number; to: number; start: number; dur: number } | null = null;
    const dotTick = (now: number) => {
      const dt = Math.min(0.1, (now - (dotLast || now)) / 1000);
      dotLast = now;
      if (tween) {
        const u = Math.min(1, (now - tween.start) / tween.dur);
        const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        dotTime = tween.from + (tween.to - tween.from) * e;
        if (u >= 1) tween = null;
      } else {
        dotTime += (dotGoal - dotTime) * (1 - Math.exp((-dt * 4) / LAG));
        if (Math.abs(dotGoal - dotTime) < 0.0005) dotTime = dotGoal;
      }
      drawDots(dotTime);
      dotFrame = tween || dotTime !== dotGoal ? requestAnimationFrame(dotTick) : 0;
    };
    const moveDots = (goal: number) => {
      if (!sheets.length) return;
      if (reduce) return drawDots(goal);
      if (!fine) {
        if (Math.abs(goal - dotGoal) <= 0.55) return;
        goal = Math.round(goal);
        tween = { from: dotTime, to: goal, start: performance.now(), dur: 800 };
      }
      dotGoal = goal;
      if (!dotFrame) { dotLast = 0; dotFrame = requestAnimationFrame(dotTick); }
    };
    showIcon(0);

    // ---- the stage: hold each service, move in the middle 40% of its scroll share ----
    const ease = (t: number) => { const x = Math.min(1, Math.max(0, (t - 0.3) / 0.4)); return x * x * (3 - 2 * x); };
    const clear = (n: HTMLElement) => { n.style.removeProperty("--y"); n.style.removeProperty("--o"); n.classList.remove("is-active"); };
    const render = () => {
      // pinned from 1024, and below it too while motion is on (the head script sets html.js)
      const pinned = desktop.matches || document.documentElement.classList.contains("js");
      if (!pinned) {
        steps.forEach(clear);
        nums.forEach(clear);
        wheel.current?.style.removeProperty("--wheel");
        return;
      }
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      const raw = Math.max(0, Math.min(COUNT - 1, progress * COUNT - 0.5));
      const base = Math.floor(raw);
      const pos = reduce ? Math.round(raw) : base + ease(raw - base);
      const active = Math.round(pos);
      const cell = el.querySelector<HTMLElement>(".svc-steps");
      const shift = desktop.matches ? innerHeight * 0.45 : (cell?.clientHeight ?? innerHeight * 0.4) * 1.05;
      steps.forEach((step, i) => {
        const d = i - pos;
        step.style.setProperty("--y", `${(reduce ? 0 : d * shift).toFixed(1)}px`);
        step.style.setProperty("--o", Math.max(0, 1 - Math.abs(d) * 2.5).toFixed(3));
        step.classList.toggle("is-active", i === active);
      });
      moveDots(raw);
      nums.forEach((num, i) => {
        num.style.setProperty("--o", Math.max(0.55, 1 - Math.abs(i - pos) * 0.7).toFixed(3));
        num.classList.toggle("is-active", i === active);
      });
      // desktop: numbers fan out on the right arc and turn up; below 1024: along the lower arc, turning left
      wheel.current?.style.setProperty("--wheel", `${(desktop.matches ? -pos * STEP_ANGLE : pos * STEP_ANGLE_MOBILE).toFixed(2)}deg`);
    };
    render();
    addEventListener("scroll", render, { passive: true });
    addEventListener("resize", render);
    return () => {
      removeEventListener("scroll", render);
      removeEventListener("resize", render);
      cancelAnimationFrame(dotFrame);
      sheets.forEach((s) => s.remove());
    };
  }, []);

  /** Keyboard: focusing a service's link brings that service onto the stage. */
  const bringIn = (i: number) => {
    const el = panel.current!;
    if (!matchMedia("(min-width: 1024px)").matches && !document.documentElement.classList.contains("js")) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const y = top + ((i + 0.5) / COUNT) * (el.offsetHeight - innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
    else scrollTo(0, y);
  };

  return (
    <section id="services" aria-labelledby="services-title" className="relative mx-[var(--panel-inset)]">
      <a href="#automate" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-20 focus:rounded-tag focus:bg-bone focus:px-4 focus:py-3 focus:text-ink-900">
        Skip to next section
      </a>
      <div ref={panel} data-nav-theme="dark" className="svc-panel rounded-panel bg-night py-[var(--panel-pad)] text-bone lg:py-0">
        <div className="svc-stage">
          <div className="svc-body">
            {/* the section title: a small block (inside the ring from 1024), so each service's heading leads */}
            <div className="svc-title wrap lg:!mx-0 lg:!max-w-none lg:!p-0">
              <h2 id="services-title" className="text-title text-balance">
                {services.headline}
              </h2>
              <p className="mt-3 max-w-[40ch] text-small text-pretty text-night-dim">{services.support}</p>
            </div>

            {/* the ring with its numbered wheel */}
            <div className="svc-dial" aria-hidden="true">
              <div className="svc-ring" />
              <div ref={wheel} className="svc-wheel">
                {services.items.map((s, i) => (
                  <span key={s.n} data-num className="svc-num" style={{ "--i": i } as React.CSSProperties}>
                    <i className="svc-dot" />
                    <b className="svc-num-text font-normal">{s.n}</b>
                  </span>
                ))}
              </div>
            </div>

            <div className="wrap svc-grid mt-12 lg:mt-0">
              <ol role="list" className="svc-steps grid gap-14">
                {services.items.map((s, i) => (
                  <li key={s.n} data-step className="svc-step border-t border-night-line pt-6 lg:border-0 lg:pt-0">
                    <p className="svc-count label text-night-dim">{`${s.n} / 0${COUNT}`}</p>
                    <p className="label mt-2 text-blue-300 lg:mt-0">{stages[i].name}</p>
                    <h3 className="display-l mt-3 max-w-[14ch] text-balance">{s.name}</h3>
                    <ul role="list" className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-small text-bone">
                          <Tick />
                          {it}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      onFocus={() => bringIn(i)}
                      onClick={() => sessionStorage.setItem("g2mex:service", s.name)}
                      className="group mt-5 inline-flex h-11 items-center gap-2 text-button text-blue-400 hover:text-blue-300 focus-visible:outline-blue-400"
                    >
                      {services.start}
                      <span className="sr-only">{`: ${s.name}`}</span>
                      <Arrow />
                    </a>
                    {/* below 1024: the drawing as still dots */}
                    <div aria-hidden="true" className="svc-icon mt-6" style={{ "--icon": ICONS[i] } as React.CSSProperties} />
                  </li>
                ))}
              </ol>
              <div ref={media} className="svc-media" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
