"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * The mark as a real 3D object beside the contact form (DESIGN.md › Contact; 3D idea 2, picked 27 Dec 2026).
 * The 3D library loads only when the visitor gets near it. Until then, and wherever WebGL isn't there, the flat
 * mark stands in its place. Decorative: nothing on the page depends on it.
 */
export function LogoObject({ hint, className = "" }: { hint: string; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current!;
    let stop: (() => void) | undefined, gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import("./scene")
        .then(({ startLogo }) => { if (!gone) stop = startLogo(el, { still: prefersReducedMotion(), onReady: () => setReady(true) }); })
        .catch(() => el.replaceChildren()); // no WebGL: the flat mark stays
    }, { rootMargin: "700px 0px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); stop?.(); };
  }, []);

  return (
    <div aria-hidden="true" className={className}>
      <div className="relative aspect-square">
        <svg viewBox="0 0 100 100" className={`absolute inset-[18%] transition-opacity duration-short ${ready ? "opacity-0" : "opacity-100"}`}>
          <path d="M79.1 25.6A38 38 0 0 0 50 12M50 88A38 38 0 0 0 88 50H56" fill="none" stroke="var(--color-bone)" strokeWidth="12" />
          {[[27.7, 19.3], [13.9, 38.3], [13.9, 61.7], [27.7, 80.7]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="6" fill="var(--color-bone)" />)}
          <circle cx="50" cy="50" r="7" fill="var(--color-blue-500)" />
        </svg>
        <div ref={host} className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing" />
      </div>
      <p className={`-mt-2 text-center lg:-mt-6 text-small text-night-dim transition-opacity duration-medium ${ready ? "opacity-100" : "opacity-0"}`}>{hint}</p>
    </div>
  );
}
