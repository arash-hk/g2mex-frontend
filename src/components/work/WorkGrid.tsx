"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { work } from "@/content/site";
import type { Project } from "@/content/work";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, ease, dur } from "@/lib/motion";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

/** One project: the whole card is the link; the name is its accessible name (DESIGN.md › Selected work). */
export function WorkCard({ p, big = false, heading = "h3" }: { p: Project; big?: boolean; heading?: "h2" | "h3" }) {
  const H = heading;
  const id = `work-${p.slug}`;
  return (
    <Link href={`/work/${p.slug}`} aria-labelledby={`${id}-name`} aria-describedby={`${id}-line`} className="group block rounded-card focus-visible:outline-none">
      <div className={`relative overflow-hidden rounded-card bg-mist ring-blue-500 ring-offset-4 group-focus-visible:ring-2 ${big ? "aspect-[16/10] lg:aspect-[2/1]" : "aspect-[16/10]"}`}>
        <Image
          src={p.cover.src}
          alt=""
          fill
          sizes={big ? "(min-width: 1440px) 1300px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover transition-transform duration-medium ease-settle group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <H id={`${id}-name`} className="text-title transition-colors duration-micro ease-settle group-hover:text-blue-500">{p.name}</H>
        <p id={`${id}-line`} className="max-w-[60ch] text-small text-ink-500 text-pretty">{p.line}</p>
        <ul role="list" aria-label="Services" className="mt-2 flex flex-wrap gap-2">
          {p.services.map((s) => (
            <li key={s} className="label inline-flex h-6 items-center rounded-pill bg-mist px-2.5 text-ink-500">
              {s}
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="mt-3 inline-flex items-center gap-2 text-button">
          {work.caseLabel}
          <Arrow />
        </span>
      </div>
    </Link>
  );
}

/** Two columns from 768; the listed indexes span both. Each card rises in once at 85%. */
export function WorkGrid({ items, big, className = "", heading = "h3" }: { items: readonly Project[]; big: readonly number[]; className?: string; heading?: "h2" | "h3" }) {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGsap();
      gsap.utils.toArray<HTMLElement>("[data-reveal]", root.current).forEach((card) => {
        gsap.set(card, { y: 16, opacity: 0 });
        ScrollTrigger.create({
          trigger: card,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(card, { y: 0, opacity: 1, duration: dur.medium, ease: ease.settle }),
        });
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} role="list" className={`grid gap-x-8 gap-y-14 md:grid-cols-2 ${className}`}>
      {items.map((p, i) => (
        <li key={p.slug} data-reveal className={big.includes(i) ? "md:col-span-2" : ""}>
          <WorkCard p={p} big={big.includes(i)} heading={heading} />
        </li>
      ))}
    </ul>
  );
}

export function AllWorkLink() {
  return (
    <Link
      href={work.all.href}
      className="group inline-flex h-[46px] items-center gap-2 rounded-pill border border-ink-300 bg-white px-5 text-button transition-colors duration-micro ease-settle hover:border-ink-900"
    >
      {work.all.label}
      <Arrow />
    </Link>
  );
}
