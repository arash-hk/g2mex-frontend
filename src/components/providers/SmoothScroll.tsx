"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/motion";
import { goTo } from "@/lib/scroll";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * No scroll-jacking: Lenis only smooths native scrolling (DESIGN.md › Motion rules).
 * With reduced motion, native scrolling is kept and Lenis never starts.
 * In-page links (#id) are handled here rather than by Lenis's `anchors`, so that after the scroll
 * the target takes focus and keyboard and screen-reader users continue from there (critique F6).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.12, autoRaf: false, anchors: false });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      const [path, id] = (link?.getAttribute("href") ?? "").split("#");
      if (!link || !id) return;
      if (path && path !== window.location.pathname) return; // another page: let it navigate
      if (goTo(decodeURIComponent(id))) e.preventDefault();
      else if (!path && window.location.pathname !== "/") {
        // a page without that section (e.g. 404): take it to the home page's
        e.preventDefault();
        window.location.href = `/#${id}`;
      }
    };
    document.addEventListener("click", onClick);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Moving between pages: start the new page at its top, or at its #section when the link named one
  // (pinned sections change the layout after load, so wait for ScrollTrigger to settle first).
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    const isFirst = first.current;
    first.current = false;
    const lenis = window.__lenis;
    if (!isFirst) {
      lenis?.scrollTo(0, { immediate: true, force: true });
      if (!lenis) window.scrollTo(0, 0);
    }
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
      else el.scrollIntoView({ block: "start" });
    }, 350);
    return () => clearTimeout(t);
  }, [pathname]);

  return <>{children}</>;
}
