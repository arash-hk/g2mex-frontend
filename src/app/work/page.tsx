import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/sections/Contact";
import { WorkGrid } from "@/components/work/WorkGrid";
import { workPages } from "@/content/site";
import { projects } from "@/content/work";

const copy = workPages.archive;

export const metadata: Metadata = {
  title: `${copy.title} · G2MEX`,
  description: copy.lead,
  openGraph: { title: `${copy.title} · G2MEX`, description: copy.lead, images: [{ url: projects[0].hero.src }] },
};

/** /work: every project, same cards as the home page (DESIGN.md › Work pages). */
export default function WorkPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section aria-labelledby="work-title" className="pt-[calc(var(--panel-pad)+88px)] pb-[var(--panel-pad)]">
          <div className="wrap">
            <h1 id="work-title" className="display-xl max-w-[14ch] text-balance">
              {copy.headline}
            </h1>
            <p className="mt-6 max-w-[52ch] text-lead text-ink-500 text-pretty">{copy.lead}</p>
            <WorkGrid items={projects} big={[0, projects.length - 1]} className="mt-16" heading="h2" />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
