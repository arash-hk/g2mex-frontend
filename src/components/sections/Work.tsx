import { work } from "@/content/site";
import { featuredSlugs, projectBySlug, type Project } from "@/content/work";
import { WorkGrid, AllWorkLink } from "@/components/work/WorkGrid";

const featured = featuredSlugs.map((s) => projectBySlug(s)).filter((p): p is Project => !!p);

/**
 * 06a · Selected work (DESIGN.md › Components › Selected work).
 * Real products, large: the proof a founder looks for before the call.
 */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-[var(--section-y)]">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="work-title" className="display-l max-w-[14ch] text-balance">
              {work.headline}
            </h2>
            <p className="mt-5 max-w-[48ch] text-body text-ink-500 text-pretty">{work.lead}</p>
          </div>
          <div className="hidden shrink-0 md:block">
            <AllWorkLink />
          </div>
        </div>
        <WorkGrid items={featured} big={[0]} className="mt-12" />
        <div className="mt-12 md:hidden">
          <AllWorkLink />
        </div>
      </div>
    </section>
  );
}
