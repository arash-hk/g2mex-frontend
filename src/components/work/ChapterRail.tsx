"use client";

import { useEffect, useRef, useState } from "react";
import { THREAD_READING_LINE } from "@/lib/motion";

/**
 * The case page's chapter list, with the thread beside it: it fills as the reader passes each chapter
 * (DESIGN.md › Work pages › Chapter rail). Desktop only; the chapters follow each other below 1024.
 */
export function ChapterRail({ chapters }: { chapters: readonly { id: string; label: string }[] }) {
  const fill = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const readY = innerHeight * THREAD_READING_LINE;
      const tops = chapters.map((c) => document.getElementById(c.id)?.getBoundingClientRect().top ?? Infinity);
      let f = 0;
      for (let i = 0; i < tops.length; i++) {
        if (readY < tops[i]) break;
        const next = tops[i + 1];
        f = next === undefined ? i : i + Math.min(1, (readY - tops[i]) / Math.max(1, next - tops[i]));
      }
      const share = chapters.length > 1 ? Math.min(1, f / (chapters.length - 1)) : 1;
      if (fill.current) fill.current.style.transform = `scaleY(${share})`;
      setActive(Math.min(chapters.length - 1, Math.floor(f + 0.001)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [chapters]);

  return (
    <nav aria-label="Chapters" className="sticky top-[120px]">
      <ol role="list" className="relative grid gap-6 pl-7">
        {/* thread: dotted track, solid fill grows downward from the first dot to the last */}
        <span aria-hidden="true" className="absolute top-[9px] bottom-[9px] left-[5px] w-[2px] bg-[radial-gradient(circle,var(--color-ink-300)_1px,transparent_1.2px)] bg-[length:2px_8px]" />
        <span ref={fill} aria-hidden="true" className="absolute top-[9px] bottom-[9px] left-[5px] w-[2px] origin-top scale-y-0 rounded-full bg-blue-500" />
        {chapters.map((c, i) => {
          const reached = i <= active;
          return (
            <li key={c.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-[4px] -left-7 size-3 rounded-full border-2 transition-colors duration-short ease-settle ${reached ? "border-blue-500 bg-blue-500" : "border-ink-300 bg-white"}`}
              />
              <a
                href={`#${c.id}`}
                aria-current={i === active ? "location" : undefined}
                className={`text-button transition-colors duration-micro ease-settle hover:text-ink-900 ${i === active ? "text-ink-900" : "text-ink-500"}`}
              >
                {c.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
