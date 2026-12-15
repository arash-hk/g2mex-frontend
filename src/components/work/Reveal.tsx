"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, ease, dur } from "@/lib/motion";

/** Each [data-reveal] inside rises 16px and fades in once at 85% (Settle). Reduced motion: shown as is. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();
      gsap.utils.toArray<HTMLElement>("[data-reveal]", root.current).forEach((el) => {
        gsap.set(el, { y: 16, opacity: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(el, { y: 0, opacity: 1, duration: dur.medium, ease: ease.settle }),
        });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
