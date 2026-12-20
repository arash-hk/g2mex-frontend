import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { share } from "@/components/agents/share";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/sections/Contact";
import { AgentConsole } from "@/components/agents/AgentConsole";
import { ProspectDemo } from "@/components/agents/ProspectDemo";
import { SourcesHub } from "@/components/agents/SourcesHub";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { MiniRun } from "@/components/agents/MiniRun";
import { Arrow, PrimaryLink, SecondaryLink } from "@/components/agents/parts";
import { agentBySlug, agentsInStage, agentsPage as copy, stages } from "@/content/agents";
import { flagshipRun } from "@/content/agent-runs";

export const metadata: Metadata = {
  title: `${copy.title} · G2MEX`,
  description: copy.lead,
  openGraph: { title: `${copy.title} · G2MEX`, description: copy.lead, images: [share] },
};

const review = agentBySlug("business-review")!;

/** /agents: the dot-market hero, every agent as a card, one run in the console, and how it all fits (DESIGN.md › Agents › Page). */
export default function AgentsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        {/* hero: the panel's dot grid is the market; the prospect finder runs over it */}
        <section aria-labelledby="agents-title" className="mx-[var(--panel-inset)] mt-[var(--panel-inset)]">
          <div data-nav-theme="dark" data-demo-host className="relative overflow-hidden rounded-panel bg-night text-bone lg:min-h-[max(720px,calc(100svh-24px))]">
            <div className="pointer-events-none relative z-[1] pt-[calc(var(--panel-pad)+88px)] lg:absolute lg:inset-0 lg:flex lg:items-center lg:pt-0">
              <div className="wrap w-full lg:grid lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-10">
                <div data-demo-text className="pointer-events-auto">
                  <h1 id="agents-title" className="display-xl max-w-[13ch] text-balance">{copy.h1}</h1>
                  <p className="mt-6 max-w-[44ch] text-lead text-night-dim text-pretty">{copy.lead}</p>
                  <span data-hero-cta className="mt-8 inline-block">
                    <PrimaryLink href={copy.cta.href} dark>{copy.cta.label}</PrimaryLink>
                  </span>
                </div>
              </div>
            </div>
            <ProspectDemo />
          </div>
        </section>

        {/* the catalog: every agent as a card, grouped by the job it does on the way to a lead */}
        <section aria-labelledby="catalog-title" className="py-[var(--section-y)]">
          <div className="wrap">
            <h2 id="catalog-title" className="display-l">{copy.catalog.title}</h2>
            <p className="mt-4 max-w-[56ch] text-lead text-ink-500 text-pretty">{copy.catalog.lead}</p>
            <div className="mt-12 grid gap-12 lg:gap-14">
              {stages.map((s) => (
                <div key={s.id} className="grid gap-5 border-t border-ink-200 pt-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <h3 className="text-title">{s.name}</h3>
                    <p className="mt-2 max-w-[34ch] text-small text-ink-500 text-pretty">{s.line}</p>
                  </div>
                  <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                    {agentsInStage(s.id).map((a) => (
                      <li key={a.slug}>
                        <Link href={`/agents/${a.slug}`} className="group flex h-full flex-col rounded-card bg-mist p-[var(--card-pad)] transition-colors duration-short ease-settle hover:bg-ink-100">
                          <span className="flex items-center justify-between gap-3">
                            <span className="grid size-11 place-items-center rounded-[12px] bg-white text-blue-500"><AgentIcon name={a.icon} className="size-5" /></span>
                            <MiniRun icons={[a.steps[0].icon, a.steps[1].icon]} />
                          </span>
                          <span className="mt-5 text-title">{a.name}</span>
                          <span className="mt-2 text-small text-ink-500 text-pretty">{a.line}</span>
                          <span className="mt-5 flex items-center gap-2 border-t border-ink-200 pt-4">
                            <span className="label text-ink-500">{copy.detail.resultLabel}</span>
                            <span className="label rounded-tag bg-white px-1.5 py-[2px] text-ink-500">{copy.sample}</span>
                          </span>
                          <span className="mt-1.5 text-small font-medium text-ink-900">{a.result}</span>
                          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-small font-medium text-blue-500">{copy.detail.open}<Arrow /></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* one run, end to end */}
        <section aria-labelledby="watch-title" className="pb-[var(--section-y)]">
          <div className="wrap">
            <h2 id="watch-title" className="display-l">{copy.watch.title}</h2>
            <p className="mt-4 max-w-[56ch] text-lead text-ink-500 text-pretty">{copy.watch.lead}</p>
            <AgentConsole run={flagshipRun} className="mt-10" />
          </div>
        </section>

        {/* the flagship pair: from names to a reason to talk */}
        <section aria-labelledby="flagship-title" className="pb-[var(--section-y)]">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-5">
              <h2 id="flagship-title" className="display-l text-balance">{copy.flagship.title}</h2>
              <p className="mt-6 max-w-[48ch] text-body text-ink-500 text-pretty">{copy.flagship.body}</p>
              <SecondaryLink href={`/agents/${review.slug}`} className="mt-8">{copy.flagship.more}</SecondaryLink>
            </div>
            <figure className="relative rounded-panel bg-mist p-6 sm:p-10 lg:col-span-7">
              <span className="label absolute top-5 right-5 rounded-tag bg-white px-2 py-[3px] text-ink-500">{copy.sample}</span>
              <div className="mx-auto max-w-[440px] rotate-[-1.2deg] rounded-[14px] bg-white p-7 sm:p-9">
                <div className="flex items-center justify-between border-b border-ink-200 pb-4">
                  <span className="label text-blue-500">{copy.flagship.pdf.title}</span>
                  <span className="label text-ink-500">PDF · 1 page</span>
                </div>
                <p className="mt-5 text-title">{copy.flagship.pdf.company}</p>
                <div className="mt-5 grid gap-4">
                  {copy.flagship.pdf.sections.map((s) => (
                    <div key={s.h}>
                      <p className="label text-ink-500">{s.h}</p>
                      <p className="mt-1 text-small text-ink-700">{s.p}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 flex items-center gap-2 border-t border-ink-200 pt-4 text-[12px] text-ink-500">
                  <AgentIcon name="check" className="size-4 text-blue-500" />
                  Every point re-checked on the live site
                </p>
              </div>
              <figcaption className="sr-only">A sample one-page business review the agent writes for a prospect.</figcaption>
            </figure>
          </div>
        </section>

        {/* what comes from where */}
        <section aria-labelledby="hub-title" className="mx-[var(--panel-inset)]">
          <div data-nav-theme="dark" className="rounded-panel bg-night py-[var(--panel-pad)] text-bone">
            <div className="wrap">
              <h2 id="hub-title" className="display-l max-w-[16ch] text-balance">{copy.hub.title}</h2>
              <p className="mt-5 max-w-[48ch] text-body text-night-dim text-pretty">{copy.hub.lead}</p>
              <div className="mt-14">
                <SourcesHub />
              </div>
            </div>
          </div>
        </section>

        {/* control and setup */}
        <section aria-labelledby="control-title" className="py-[var(--section-y)]">
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="control-title" className="display-l">{copy.control.title}</h2>
              <ul role="list" className="mt-8 border-t border-ink-200">
                {copy.control.items.map((c) => (
                  <li key={c} className="flex min-h-14 items-center gap-4 border-b border-ink-200 py-3 text-body">
                    <AgentIcon name="check" className="size-5 shrink-0 text-blue-500" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="display-l">{copy.setup.title}</h2>
              <ol role="list" className="relative mt-8 grid gap-8 pl-10">
                <span aria-hidden="true" className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-[radial-gradient(circle,var(--color-ink-300)_1.2px,transparent_1.5px)] bg-[length:2px_8px]" />
                {copy.setup.steps.map((s, i) => (
                  <li key={s.name} className="relative">
                    <span aria-hidden="true" className="absolute top-1 -left-10 grid size-6 place-items-center rounded-full border-[1.5px] border-blue-500 bg-white text-[11px] font-semibold text-blue-500">{i + 1}</span>
                    <h3 className="text-title">{s.name}</h3>
                    <p className="mt-1 text-body text-ink-500 text-pretty">{s.line}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
