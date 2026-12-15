import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { notFound as copy } from "@/content/site";

export const metadata: Metadata = { title: `${copy.title} · G2MEX` };

/** The thread, broken: solid from its start, then dots that thin out and stop (until the desk-series image arrives). */
function BrokenThread() {
  return (
    <svg viewBox="0 0 480 160" aria-hidden="true" className="block h-auto w-full">
      <circle cx="24" cy="80" r="7" fill="var(--color-blue-500)" />
      <path d="M24 80H236" stroke="var(--color-blue-500)" strokeWidth="2.5" strokeLinecap="round" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={252 + i * 14} cy={80} r={2.2 - i * 0.12} fill="var(--color-ink-300)" opacity={1 - i * 0.065} />
      ))}
    </svg>
  );
}

/** 404 (DESIGN.md › 404): one line of explanation and the two ways back. */
export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main">
        <section aria-labelledby="nf-title" className="pt-[calc(var(--panel-pad)+88px)] pb-[var(--section-y)]">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 id="nf-title" className="display-xl max-w-[12ch] text-balance">{copy.headline}</h1>
              <p className="mt-6 max-w-[44ch] text-lead text-ink-500 text-pretty">{copy.line}</p>
              <div className="mt-10 flex flex-wrap gap-2.5">
                <Link href={copy.home.href} className="inline-flex h-[46px] items-center rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700">
                  {copy.home.label}
                </Link>
                <Link href={copy.work.href} className="inline-flex h-[46px] items-center rounded-pill border border-ink-300 bg-white px-5 text-button transition-colors duration-micro ease-settle hover:border-ink-900">
                  {copy.work.label}
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-panel bg-mist p-8 md:p-12">
              {copy.image ? (
                <Image src={copy.image.src} alt={copy.image.alt} width={copy.image.w} height={copy.image.h} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded-card" />
              ) : (
                <BrokenThread />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
