import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/sections/Contact";
import { BuildGraph } from "@/components/work/BuildGraph";
import { ChallengeRail } from "@/components/work/ChallengeRail";
import { ChapterRail } from "@/components/work/ChapterRail";
import { Reveal } from "@/components/work/Reveal";
import { WorkCard, AllWorkLink } from "@/components/work/WorkGrid";
import { workPages } from "@/content/site";
import { projects, projectBySlug } from "@/content/work";

const copy = workPages.caseStudy;
const chapters = [
  { id: "overview", label: copy.overview },
  { id: "built", label: copy.built },
  { id: "challenges", label: copy.challenges },
  { id: "product", label: copy.product },
] as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  const title = `${p.name} · G2MEX`;
  return { title, description: p.line, openGraph: { title, description: p.line, images: [{ url: p.hero.src, width: p.hero.w, height: p.hero.h, alt: p.hero.alt }] } };
}

/** /work/[slug]: one project, chapter by chapter (DESIGN.md › Work pages › Case study). */
export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <>
      <Nav />
      <main id="main">
        {/* opening: where we are, the claim, the product */}
        <header className="pt-[calc(var(--panel-pad)+88px)]">
          <div className="wrap">
            <nav aria-label="Breadcrumb">
              <ol role="list" className="flex flex-wrap items-center gap-2 text-small text-ink-500">
                <li>
                  <Link href="/work" className="transition-colors duration-micro hover:text-ink-900">{copy.back}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-900">{p.name}</li>
              </ol>
            </nav>
            <h1 className="mt-6 display-xl max-w-[22ch] text-balance">{p.headline}</h1>
            <p className="mt-6 max-w-[52ch] text-lead text-ink-500 text-pretty">{p.line}</p>
            <ul role="list" aria-label="Services" className="mt-6 flex flex-wrap gap-2">
              {p.services.map((s) => (
                <li key={s} className="label inline-flex h-6 items-center rounded-pill bg-mist px-2.5 text-ink-500">{s}</li>
              ))}
            </ul>
            <div className="mt-12 overflow-hidden rounded-panel bg-mist max-md:aspect-[4/3]">
              <Image src={p.hero.src} alt={p.hero.alt} width={p.hero.w} height={p.hero.h} priority sizes="(min-width: 1440px) 1300px, 100vw" className="h-auto w-full max-md:h-full max-md:object-cover" />
            </div>
          </div>
        </header>

        <div className="wrap grid gap-10 py-[var(--panel-pad)] lg:grid-cols-12 lg:gap-8">
          <aside className="hidden lg:col-span-3 lg:block">
            <ChapterRail chapters={chapters} />
          </aside>

          <div className="grid min-w-0 gap-[var(--panel-pad)] lg:col-span-9 [&>*]:min-w-0">
            <section id="overview" aria-labelledby="overview-title" className="scroll-mt-28">
              <h2 id="overview-title" className="display-l">{copy.overview}</h2>
              <p className="mt-8 max-w-[40ch] text-title leading-[1.4] text-pretty">{p.overview[0]}</p>
              {p.overview[1] && <p className="mt-6 max-w-[60ch] text-body text-ink-500 text-pretty">{p.overview[1]}</p>}
            </section>

            <section id="built" aria-labelledby="built-title" data-nav-theme="dark" className="scroll-mt-28 rounded-panel bg-night p-[var(--card-pad)] text-bone md:p-10">
              <h2 id="built-title" className="display-l">{copy.built}</h2>
              <p className="mt-4 text-body text-night-dim">{copy.builtLead}</p>
              <div className="mt-10">
                <BuildGraph stages={p.scope} />
              </div>
            </section>

            <section id="challenges" aria-labelledby="challenges-title" className="scroll-mt-28">
              <h2 id="challenges-title" className="display-l">{copy.challenges}</h2>
              <div className="mt-10">
                <ChallengeRail items={p.challenges} />
              </div>
            </section>

            <section id="product" aria-labelledby="product-title" className="scroll-mt-28">
              <h2 id="product-title" className="display-l">{copy.product}</h2>
              <Reveal className="mt-10 columns-1 gap-6 md:columns-2">
                {p.gallery.map((g) => (
                  <figure key={g.src} data-reveal className="mb-6 break-inside-avoid overflow-hidden rounded-card bg-mist">
                    <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
                  </figure>
                ))}
              </Reveal>
            </section>
          </div>
        </div>

        <section aria-labelledby="next-title" className="pb-[var(--panel-pad)]">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="next-title" className="display-l">{copy.next}</h2>
              <AllWorkLink />
            </div>
            <div className="mt-10">
              <WorkCard p={next} big />
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
