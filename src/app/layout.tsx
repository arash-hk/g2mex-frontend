import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { PRELAUNCH, SITE_URL } from "@/lib/site";
import "./globals.css";

// Mona Sans variable (wdth 75–125, wght 200–900), self-hosted. OFL: brand/fonts/OFL.txt.
// Latin subset as WOFF (117 KB, was a 344 KB TTF); the full font stays in brand/fonts.
const mona = localFont({
  src: "./fonts/MonaSans-Latin.woff",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute URLs for share images. TODO launch (ROADMAP 9): confirm the domain, or set SITE_URL.
  metadataBase: new URL(SITE_URL),
  // Pre-launch: keep search engines out while copy has TODOs and figures are samples (src/lib/site.ts).
  robots: PRELAUNCH ? { index: false, follow: false } : undefined,
  twitter: { card: "summary_large_image" },
  title: "G2MEX · Go To Market Experts",
  description:
    "We test your idea, prototype it with an engineer at your side, build it fast and automate the routine once it runs.",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mona.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Before paint: mark that the entrance will run, so hidden-until-revealed text never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]reduced-motion/.test(location.search))document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-pill bg-blue-500 px-5 py-3 text-button text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
