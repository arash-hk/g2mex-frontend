"use client";

import { useRef } from "react";
import { engage, hero } from "@/content/site";
import { ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion } from "@/lib/motion";

const STRIP = 72; // height of the commitment line's strip (px)
const PAD = 8; // the line's top and bottom inset inside the strip

/**
 * 06c · How we work together (DESIGN.md › Components › How we work together).
 * Four steps; the cost tags say what each one asks of you, the line above repeats it as a climb.
 */
export function Engage() {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current!, s = svg.current!;
      const track = s.querySelector<SVGPathElement>("[data-track]")!, fill = s.querySelector<SVGPathElement>("[data-fill]")!;
      const head = s.querySelector<SVGCircleElement>("[data-head]")!;
      const reduced = prefersReducedMotion();
      let total = 0, progress = reduced ? 1 : 0;

      const draw = () => {
        if (!total) return;
        const len = total * progress;
        fill.style.strokeDashoffset = String(total - len);
        const p = fill.getPointAtLength(Math.max(len, 0.01));
        head.setAttribute("cx", String(p.x));
        head.setAttribute("cy", String(p.y));
        head.style.opacity = progress > 0 ? "1" : "0";
      };

      const layout = () => {
        const cols = [...el.querySelectorAll<HTMLElement>("[data-step]")];
        const box = s.getBoundingClientRect();
        if (!cols.length || box.width === 0) return; // hidden below 1024
        const y = (lv: number) => PAD + (1 - lv) * (STRIP - PAD * 2);
        const r = 8;
        let d = "";
        cols.forEach((c, i) => {
          const b = c.getBoundingClientRect();
          const x0 = b.left - box.left, x1 = b.right - box.left;
          const lv = engage.steps[i].level, yy = y(lv);
          if (i === 0) d = `M${x0} ${yy}`;
          const next = cols[i + 1];
          if (!next) { d += `H${x1}`; return; }
          // riser sits in the middle of the gap to the next column
          const gx = (x1 + (next.getBoundingClientRect().left - box.left)) / 2;
          const ny = y(engage.steps[i + 1].level);
          const dir = ny < yy ? -1 : 1;
          d += `H${gx - r}Q${gx} ${yy} ${gx} ${yy + dir * r}V${ny - dir * r}Q${gx} ${ny} ${gx + r} ${ny}`;
        });
        s.setAttribute("viewBox", `0 0 ${box.width} ${STRIP}`);
        track.setAttribute("d", d);
        fill.setAttribute("d", d);
        total = fill.getTotalLength();
        fill.style.strokeDasharray = `${total} ${total}`;
        draw();
      };

      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(el);
      document.fonts?.ready.then(layout);
      const st = reduced
        ? undefined
        : ScrollTrigger.create({
            trigger: s,
            start: "top 80%",
            end: "top 35%",
            onUpdate: (self) => { progress = self.progress; draw(); },
            onRefresh: layout,
          });
      return () => { ro.disconnect(); st?.kill(); };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="engage" aria-labelledby="engage-title" className="mx-[var(--panel-inset)]">
      <div data-nav-theme="dark" className="rounded-panel bg-night py-[var(--panel-pad)] text-bone">
        <div className="wrap">
          <h2 id="engage-title" className="display-l max-w-[16ch] text-balance">
            {engage.headline}
          </h2>
          <p className="mt-5 max-w-[48ch] text-body text-night-dim text-pretty">{engage.lead}</p>

          {/* the commitment line: decorative, the tags carry the meaning */}
          <div aria-hidden="true" className="relative mt-14 hidden lg:block">
            <span className="label absolute -top-6 left-0 text-night-dim">Your commitment</span>
            <svg ref={svg} className="block w-full overflow-visible" style={{ height: STRIP }}>
              <path data-track fill="none" stroke="var(--color-ink-500)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 8" />
              <path data-fill fill="none" stroke="var(--color-blue-400)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              <circle data-head r="6" fill="var(--color-blue-400)" style={{ opacity: 0 }} />
            </svg>
          </div>

          <div className="relative">
          {/* phone: the commitment as a rail of dots, each sized by how much that step asks of you (decorative) */}
          <span aria-hidden="true" className="absolute top-14 bottom-4 left-[11px] w-[2px] bg-[radial-gradient(circle,var(--color-ink-500)_1px,transparent_1.2px)] bg-[length:2px_8px] md:hidden" />
          <ol role="list" className="mt-12 grid gap-x-8 gap-y-12 max-md:pl-9 md:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-y-0">
            {engage.steps.map((st, i) => (
              <li key={st.n} data-step className="relative flex flex-col lg:row-span-4 lg:grid lg:grid-rows-subgrid">
                <span
                  aria-hidden="true"
                  className="absolute top-3 rounded-full bg-blue-400 md:hidden"
                  style={{ width: 8 + st.level * 12, height: 8 + st.level * 12, left: -24 - (8 + st.level * 12) / 2, translate: "0 -50%", opacity: 0.45 + st.level * 0.55 }}
                />
                <div className="flex items-center gap-3">
                  <span className="label text-night-dim">{st.n}</span>
                  <span className={`label inline-flex h-6 items-center rounded-pill px-2.5 ${i === 0 ? "bg-blue-500/15 text-blue-300" : "bg-bone/8 text-bone/80"}`}>
                    {st.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-title">{st.name}</h3>
                <p className="mt-2 text-small text-night-dim text-pretty">{st.line}</p>
                <div className="mt-auto pt-6 lg:mt-0">
                  <div className="border-t border-night-line pt-4">
                    <p className="label text-night-dim">{engage.youGet}</p>
                    <p className="mt-2 text-small text-pretty">{st.get}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          </div>
          <a
            href={hero.primary.href}
            className="group mt-14 inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700 focus-visible:outline-white"
          >
            {hero.primary.label}
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
              <path d="M1 7h12M8 2l5 5-5 5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
