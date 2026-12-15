"use client";

import Image from "next/image";
import { footer, nav } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

/** Back to the top: smooth with Lenis, then focus the page start for keyboard users. */
function toTop() {
  const done = () => document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  if (window.__lenis) window.__lenis.scrollTo(0, { onComplete: done });
  else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    done();
  }
}

/**
 * 09 · Footer (DESIGN.md › Components › Footer).
 * Light and quiet: the page ends on Contact; this just closes it.
 */
export function Footer() {
  const link = "inline-flex h-11 items-center text-button text-ink-500 transition-colors duration-micro ease-settle hover:text-ink-900";
  return (
    <footer className="py-12 max-md:py-10">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image src="/brand/g2mex-lockup.svg" alt="G2MEX" width={120} height={22} unoptimized className="h-[22px] w-auto" />
            <span className="label text-ink-500">{nav.fullName}</span>
          </div>
          <nav aria-label="Footer">
            <ul role="list" className="flex flex-wrap gap-x-7">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" onClick={toTop} className={`${link} gap-2 self-start md:self-auto`}>
            {footer.top}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 10.5V1.5M2 5.5l4-4 4 4" />
            </svg>
          </button>
        </div>
        <div className="mt-8 border-t border-ink-200 pt-6">
          <p className="text-small text-ink-500">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
