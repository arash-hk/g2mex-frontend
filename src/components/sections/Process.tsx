"use client";

import Image from "next/image";
import { useRef } from "react";
import { process, stages } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, THREAD_READING_LINE } from "@/lib/motion";
import { STAGE_ICONS } from "@/components/hero/icons";

/** A stage icon as inline SVG (same paths as the hero polyhedron). */
function StageIcon({ i }: { i: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={STAGE_ICONS[i]} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

const SEAM = 72;

/**
 * 02 · Process (DESIGN.md › Components › Process section, Thread).
 * The hero's thread comes down through the page's one dotted seam, turns once, and becomes the path
 * of the six stages: dotted where it is still to come, solid blue up to the reading line.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current!;
      const track = svg.current!.querySelector<SVGPathElement>("[data-track]")!;
      const fill = svg.current!.querySelector<SVGPathElement>("[data-fill]")!;
      const head = svg.current!.querySelector<SVGGElement>("[data-head]")!;
      const rows = gsap.utils.toArray<HTMLElement>("[data-stage]", el);
      const rings = rows.map((r) => r.querySelector<HTMLElement>("[data-ring]")!);
      const reduced = prefersReducedMotion();

      // geometry, in the section's own coordinates
      let total = 0;
      let lut: { l: number; y: number }[] = [];
      let ringY: number[] = [];

      // how far along the path the reading line is
      const lengthAt = (y: number) => {
        if (y <= 0) return 0;
        if (y >= lut[lut.length - 1].y) return total;
        let i = 0;
        while (i < lut.length - 1 && lut[i + 1].y <= y) i++;
        const a = lut[i], b = lut[i + 1];
        return b.y === a.y ? b.l : a.l + ((y - a.y) / (b.y - a.y)) * (b.l - a.l);
      };

      const update = () => {
        if (!lut.length) return;
        const readY = reduced ? Infinity : innerHeight * THREAD_READING_LINE - el.getBoundingClientRect().top;
        const len = lengthAt(readY);
        fill.style.strokeDashoffset = String(total - len);
        const p = fill.getPointAtLength(Math.max(len, 0.01));
        head.setAttribute("transform", `translate(${p.x} ${p.y})`);
        head.style.opacity = !reduced && len > 0 && len < total ? "1" : "0";
        let current = -1;
        rows.forEach((row, i) => {
          const reached = ringY[i] <= readY;
          row.classList.toggle("is-reached", reached);
          if (reached) current = i;
        });
        rows.forEach((row, i) => row.classList.toggle("is-current", !reduced && i === current));
        // desktop: the current stage's sketch shows in the frame under the heading
        el.querySelectorAll<HTMLElement>("[data-artifact]").forEach((a) => a.classList.toggle("is-current", !reduced && Number(a.dataset.artifact) === current));
      };

      const build = () => {
        const box = el.getBoundingClientRect();
        const origin = document.querySelector("[data-thread-origin]")?.getBoundingClientRect();
        const rr = rings.map((r) => r.getBoundingClientRect());
        const px = rr[0].left + rr[0].width / 2 - box.left;
        const x0 = origin ? origin.left + origin.width / 2 - box.left : px;
        ringY = rr.map((r) => r.top + r.height / 2 - box.top);
        // past stage 06 the thread runs on to the panel's bottom edge, where the next section picks it up
        const yEnd = box.height;
        // one rounded turn between the seam and the first stage; below lg the heading sits on the
        // path's side, so the turn has to finish in the panel's top padding, above the heading
        const side = matchMedia("(min-width: 1024px)").matches;
        const contentTop = el.querySelector<HTMLElement>("[data-content]")!.getBoundingClientRect().top - box.top;
        const limit = side ? ringY[0] - 32 : contentTop - 12;
        const turnTo = Math.max(SEAM + 24, Math.min(limit, SEAM + (ringY[0] - SEAM) * 0.55));
        const mid = (12 + turnTo) / 2;
        const d =
          Math.abs(x0 - px) < 1 ? `M${px} 0V${yEnd}` : `M${x0} 0V12C${x0} ${mid} ${px} ${mid} ${px} ${turnTo}V${yEnd}`;
        svg.current!.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        track.setAttribute("d", d);
        fill.setAttribute("d", d);
        total = fill.getTotalLength();
        fill.style.strokeDasharray = `${total} ${total}`;
        lut = [];
        for (let l = 0; l <= total; l += 4) lut.push({ l, y: fill.getPointAtLength(l).y });
        lut.push({ l: total, y: yEnd });
        update();
      };

      build();
      const ro = new ResizeObserver(() => build());
      ro.observe(el);
      document.fonts?.ready.then(build);
      const st = reduced
        ? undefined
        : ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: build });
      return () => {
        ro.disconnect();
        st?.kill();
      };
    },
    { scope: root },
  );

  const cta = (
    <a
      href={process.cta.href}
      className="inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700 focus-visible:outline-white"
    >
      {process.cta.label}
      <Arrow />
    </a>
  );

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="relative isolate mx-[var(--panel-inset)]">
      {/* The one dotted seam: dots on white appear and thicken into night. */}
      <div aria-hidden="true" className="seam" style={{ height: SEAM }} />

      {/* The thread: the hero's line continues here and becomes the stage path. */}
      <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] size-full overflow-visible">
        <defs>
          <linearGradient id="thread-track" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={SEAM}>
            <stop offset="0" stopColor="var(--color-ink-300)" />
            <stop offset="1" stopColor="var(--color-ink-500)" />
          </linearGradient>
          <linearGradient id="thread-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={SEAM}>
            <stop offset="0" stopColor="var(--color-blue-500)" />
            <stop offset="1" stopColor="var(--color-blue-400)" />
          </linearGradient>
        </defs>
        <path data-track fill="none" stroke="url(#thread-track)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 8" />
        <path data-fill fill="none" stroke="url(#thread-fill)" strokeWidth="2" />
        <g data-head style={{ opacity: 0 }}>
          <circle r="12" fill="var(--color-blue-400)" fillOpacity="0.2" />
          <circle r="6" fill="var(--color-blue-400)" />
        </g>
      </svg>

      <div data-nav-theme="dark" className="rounded-b-panel bg-night py-[var(--panel-pad)] text-bone">
        <div data-content className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* below lg the heading sits right of the path, in line with the stage text */}
          <div className="pl-16 lg:col-span-5 lg:pl-0">
            <div className="lg:sticky lg:top-[120px]">
              <h2 id="process-title" className="display-l max-w-[18ch] text-balance">
                {process.headline}
              </h2>
              <p className="mt-5 max-w-[34ch] text-body text-pretty text-night-dim">{process.support}</p>
              <div className="mt-8 hidden lg:block">{cta}</div>
              {/* the current stage's artifact (desk series); only stages that have one */}
              <div aria-hidden="true" className="relative mt-10 hidden aspect-[3/2] max-w-[440px] [:root.js_&]:lg:block">
                {stages.map((s, i) =>
                  s.artifact ? (
                    <div key={s.n} data-artifact={i} className="stage-artifact absolute inset-0 overflow-hidden rounded-card">
                      <Image src={s.artifact.src} alt="" fill sizes="440px" className="object-cover" />
                    </div>
                  ) : null,
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol role="list" className="grid gap-10 md:gap-14">
              {stages.map((s, i) => (
                <li
                  key={s.n}
                  id={`stage-${s.n}`}
                  data-stage
                  className="stage-row grid scroll-mt-[36vh] grid-cols-[44px_1fr] items-start gap-x-5"
                >
                  <span data-ring className="stage-ring relative z-10 grid size-11 place-items-center rounded-full">
                    <StageIcon i={i} />
                  </span>
                  <div className="pt-0.5">
                    <h3 className="stage-name text-title text-night-dim">
                      <span aria-hidden="true" className="label mb-1 block text-night-dim">{`0${s.n}`}</span>
                      {s.name}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-small text-pretty text-night-dim">{s.line}</p>
                    {s.artifact && (
                      // phones and tablets (and every size without the scroll frame): the sketch sits under its stage
                      <div className="relative mt-4 aspect-[3/2] max-w-[320px] overflow-hidden rounded-card [:root.js_&]:lg:hidden">
                        <Image src={s.artifact.src} alt={s.artifact.alt} fill sizes="320px" className="object-cover" />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-12 pl-16 lg:hidden">{cta}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
