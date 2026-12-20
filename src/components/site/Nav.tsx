"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { hero, nav } from "@/content/site";
import { gsap, prefersReducedMotion, dur, ease } from "@/lib/motion";
import { goTo } from "@/lib/scroll";

/**
 * Floating pill nav (DESIGN.md › Components › Nav).
 * Hides on scroll down, returns on scroll up; marks the active section; opens a night sheet on mobile.
 */
const links = nav.links.filter((l) => !l.soon);

export function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [seen, setSeen] = useState<string | null>(null);
  const pathname = usePathname();
  // on the Work and Agents pages their link is the current page; on the home page, the section in view
  const onPage = pathname.startsWith("/work") ? "work" : pathname.startsWith("/agents") ? "agents" : null;
  const active = onPage ?? seen;
  const [open, setOpen] = useState(false);
  // While the hero's primary button is on screen, ours steps back (one blue action per view; hidden on mobile).
  const [heroCta, setHeroCta] = useState(true);
  // Over a dark panel the pill turns dark too, so it never merges with what is under it (DESIGN.md › Nav).
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let raf = 0;
    const probe = () => {
      raf = 0;
      const b = bar.current?.getBoundingClientRect();
      if (!b) return;
      const y = b.top + b.height / 2;
      const under = document.elementsFromPoint(window.innerWidth / 2, Math.max(0, y)).find((e) => !e.closest("header"));
      setDark(!!under?.closest('[data-nav-theme="dark"]'));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(probe); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const closing = useRef(false);
  // a link tapped in the sheet: followed once the sheet has closed and the page can scroll again
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const el = document.querySelector("[data-hero-cta]");
    if (!el) {
      // pages without a hero: our button is the page's action from the start
      const r = requestAnimationFrame(() => setHeroCta(false));
      return () => cancelAnimationFrame(r);
    }
    const io = new IntersectionObserver(([e]) => setHeroCta(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Close the sheet: a short exit (DESIGN.md › Nav), instant under reduced motion. */
  const close = useCallback(() => {
    const el = sheet.current;
    if (!el || prefersReducedMotion()) return setOpen(false);
    if (closing.current) return;
    closing.current = true;
    gsap.to(el, {
      clipPath: "inset(0 0 100% 0 round 24px)",
      duration: dur.micro,
      ease: ease.exit,
      onComplete: () => { closing.current = false; setOpen(false); },
    });
  }, []);

  /** On the home page the logo scrolls back to the top instead of reloading. */
  const toTop = (e: React.MouseEvent) => {
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    history.replaceState(null, "", "/");
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  // Hide on scroll down past 120px, show on any scroll up. Never hides under reduced motion,
  // while the menu is open, or while focus is inside the nav.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (bar.current?.contains(document.activeElement)) return setHidden(false);
      if (y < 120 || d < -2) setHidden(false);
      else if (d > 4) setHidden(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active link: the section under the middle of the viewport.
  useEffect(() => {
    const targets = links.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSeen(e.target.id);
          else setSeen((cur) => (cur === e.target.id ? null : cur));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  // Mobile sheet: lock scroll, trap focus, Esc closes, focus returns to the menu button.
  useEffect(() => {
    if (!open) return;
    const returnTo = menuBtn.current;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    window.__lenis?.stop();
    const el = sheet.current!;
    const focusables = () => [...el.querySelectorAll<HTMLElement>("a[href], button")];
    focusables()[1]?.focus(); // first link (index 0 is the close button)

    if (!prefersReducedMotion()) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0 round 24px)" }, { clipPath: "inset(0 0 0% 0 round 24px)", duration: dur.short, ease: ease.settle });
      gsap.from(el.querySelectorAll("[data-sheet-item]"), { yPercent: 60, opacity: 0, duration: dur.short, ease: ease.settle, stagger: dur.stagger, delay: 0.08 });
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      const f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
      window.__lenis?.start();
      returnTo?.focus();
      const id = pending.current;
      pending.current = null;
      if (id) requestAnimationFrame(() => goTo(id));
    };
  }, [open, close]);

  // Close the sheet if the viewport grows past mobile.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-2 md:pt-3">
      <div className="wrap">
        <div
          ref={bar}
          onFocus={() => setHidden(false)}
          data-theme={dark ? "dark" : "light"}
          className={`pointer-events-auto flex h-14 items-center justify-between rounded-pill border pl-5 pr-2 transition-[transform,background-color,border-color] duration-short ease-settle ${
            hidden && !open ? "-translate-y-[140%]" : "translate-y-0"
          } ${dark ? "border-bone/15 bg-night-2" : "border-ink-200 bg-white"}`}
        >
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/" onClick={toTop} aria-label={pathname === "/" ? "G2MEX, back to top" : "G2MEX, home"} className={`relative flex h-11 items-center rounded-tag ${dark ? "focus-visible:outline-blue-400" : ""}`}>
              <Image src="/brand/g2mex-lockup.svg" alt="" width={120} height={22} priority unoptimized className={`h-[22px] w-auto transition-opacity duration-micro ${dark ? "opacity-0" : ""}`} />
              <Image src="/brand/g2mex-lockup-night.svg" alt="" width={120} height={22} unoptimized className={`absolute left-0 h-[22px] w-auto transition-opacity duration-micro ${dark ? "" : "opacity-0"}`} />
            </Link>
            <span className={`label hidden transition-colors duration-micro lg:inline ${dark ? "text-night-dim" : "text-ink-500"}`}>{nav.fullName}</span>
          </div>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {links.map((l) => {
                const on = active === l.id;
                return (
                  <li key={l.id}>
                    <a
                      href={l.href}
                      aria-current={on ? (onPage ? "page" : "location") : undefined}
                      className={`flex items-center gap-2 text-button transition-colors duration-micro ease-settle ${
                        dark
                          ? `hover:text-bone focus-visible:outline-blue-400 ${on ? "text-bone" : "text-night-dim"}`
                          : `hover:text-ink-900 ${on ? "text-ink-900" : "text-ink-500"}`
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full transition-[opacity,transform] duration-short ease-settle ${dark ? "bg-blue-400" : "bg-blue-500"} ${on ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                      />
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
          <a
            href={nav.cta.href}
            className={`h-[38px] items-center rounded-pill px-4 text-sm font-medium transition-colors duration-micro ease-settle ${
              heroCta
                ? "hidden border border-ink-300 bg-white text-ink-900 hover:border-ink-900 md:inline-flex"
                : "inline-flex bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700"
            } ${dark ? "focus-visible:outline-white" : ""}`}
          >
            {nav.cta.label}
          </a>

          <button
            ref={menuBtn}
            type="button"
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            onClick={() => setOpen(true)}
            className={`grid size-11 place-items-center rounded-full border transition-colors duration-micro md:hidden ${
              dark ? "border-night-line text-bone focus-visible:outline-blue-400" : "border-ink-300 text-ink-900"
            }`}
          >
            <span className="sr-only">{nav.menu.open}</span>
            <svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M1 1h16M1 6h16M1 11h16" />
            </svg>
          </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          ref={sheet}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="pointer-events-auto fixed inset-2 z-50 flex flex-col rounded-panel bg-night p-5 text-bone"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={close}
              className="order-2 grid size-11 place-items-center rounded-full border border-night-line focus-visible:outline-white"
            >
              <span className="sr-only">{nav.menu.close}</span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M1 1l12 12M13 1L1 13" />
              </svg>
            </button>
            <div className="order-1">
              <Image src="/brand/g2mex-lockup-night.svg" alt="G2MEX" width={120} height={22} unoptimized className="h-[22px] w-auto" />
              <p className="label mt-2 text-night-dim">{nav.fullName}</p>
            </div>
          </div>

          <nav aria-label="Main" className="mt-14 flex-1">
            <ul className="grid gap-2">
              {links.map((l) => {
                const on = active === l.id;
                return (
                  <li key={l.id} data-sheet-item>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        // same page: scroll once the sheet has closed; another page: just go there
                        const [path] = l.href.split("#");
                        if (l.href.includes("#") && (path === "" || path === window.location.pathname)) {
                          e.preventDefault();
                          pending.current = l.id;
                        }
                        close();
                      }}
                      aria-current={on ? (onPage ? "page" : "location") : undefined}
                      className="display-l flex min-h-12 items-center gap-3 text-bone focus-visible:outline-blue-400"
                    >
                      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full bg-blue-400 ${on ? "" : "invisible"}`} />
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <p data-sheet-item className="mb-3 text-center text-small text-night-dim">{hero.reassurance}</p>
          <a
            data-sheet-item
            href={nav.cta.href}
            onClick={(e) => { e.preventDefault(); pending.current = nav.cta.href.slice(1); close(); }}
            className="inline-flex h-[46px] items-center justify-center rounded-pill bg-blue-500 px-5 font-medium text-white focus-visible:outline-white"
          >
            {nav.cta.label}
          </a>
        </div>
      )}
    </header>
  );
}
