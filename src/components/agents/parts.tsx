import Link from "next/link";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

/** Primary button (DESIGN.md › Buttons): blue pill, arrow nudges on hover. */
export function PrimaryLink({ href, children, dark = false, className = "" }: { href: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex h-[46px] items-center gap-2 rounded-pill bg-blue-500 px-5 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700 ${dark ? "focus-visible:outline-blue-400" : ""} ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Secondary button: outlined pill; `dark` for night surfaces. */
export function SecondaryLink({ href, children, dark = false, className = "" }: { href: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  const tone = dark ? "border-night-line text-bone hover:border-night-dim focus-visible:outline-blue-400" : "border-ink-300 text-ink-900 hover:border-ink-900";
  return (
    <Link href={href} className={`group inline-flex h-[46px] items-center gap-2 rounded-pill border px-5 text-button transition-colors duration-micro ease-settle ${tone} ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}
