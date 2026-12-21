import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { share } from "@/components/agents/share";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/sections/Contact";
import { AgentConsole } from "@/components/agents/AgentConsole";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { MiniRun } from "@/components/agents/MiniRun";
import { Arrow, PrimaryLink } from "@/components/agents/parts";
import { agentBySlug, agents, agentsInSegment, agentsPage, areaById, segmentById } from "@/content/agents";
import { runFor } from "@/content/agent-runs";

const copy = agentsPage.detail;

export const dynamicParams = false;
export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/agents/[slug]">): Promise<Metadata> {
  const a = agentBySlug((await params).slug);
  if (!a) return {};
  const title = `${a.name} · G2MEX`;
  return { title, description: a.line, openGraph: { title, description: a.line, images: [share] } };
}

/** /agents/[slug]: one agent, a sample run of it in the console (DESIGN.md › Agents › Agent page). */
export default async function AgentPage({ params }: PageProps<"/agents/[slug]">) {
  const { slug } = await params;
  const a = agentBySlug(slug);
  if (!a) notFound();
  const segment = segmentById(a.segment);
  const area = areaById(segment.area);
  const related = agentsInSegment(a.segment).filter((x) => x.slug !== a.slug);
  const more = related.length ? related : agents.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <>
      <Nav />
      <main id="main">
        <header className="pt-[calc(var(--panel-pad)+88px)]">
          <div className="wrap">
            <nav aria-label="Breadcrumb">
              <ol role="list" className="flex flex-wrap items-center gap-2 text-small text-ink-500">
                <li><Link href="/agents" className="transition-colors duration-micro hover:text-ink-900">{copy.back}</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={`/agents#${area.id}`} className="transition-colors duration-micro hover:text-ink-900">{area.name}</Link></li>
                <li aria-hidden="true">/</li>
                <li>{segment.name}</li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-900">{a.name}</li>
              </ol>
            </nav>
            <h1 className="mt-6 display-xl max-w-[16ch] text-balance">{a.name}</h1>
            <p className="mt-6 max-w-[48ch] text-lead text-ink-500 text-pretty">{a.line}</p>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-card bg-ink-200 sm:grid-cols-2">
              <div className="bg-mist p-[var(--card-pad)]">
                <dt className="label flex items-center gap-2 text-ink-500">
                  {copy.resultLabel}
                  <span className="rounded-tag bg-white px-2 py-[3px]">{agentsPage.sample}</span>
                </dt>
                <dd className="mt-3 text-title">{a.result}</dd>
              </div>
              <div className="bg-mist p-[var(--card-pad)]">
                <dt className="label flex items-center gap-2 text-ink-500"><AgentIcon name="person" className="size-4 text-blue-500" />{copy.personLabel}</dt>
                <dd className="mt-3 text-title">{a.person}</dd>
              </div>
            </dl>
          </div>
        </header>

        <section aria-labelledby="how-title" className="py-[var(--section-y)]">
          <div className="wrap">
            <h2 id="how-title" className="display-l">{copy.how}</h2>
            <div className="mt-10">
              <AgentConsole run={runFor(a)} />
            </div>
          </div>
        </section>

        <section aria-labelledby="tools-title" className="mx-[var(--panel-inset)]">
          <div data-nav-theme="dark" className="rounded-panel bg-night py-[var(--panel-pad)] text-bone">
            <div className="wrap">
              <h2 id="tools-title" className="display-l max-w-[18ch] text-balance">{copy.tools}</h2>
              <div className="mt-10 grid gap-10 md:grid-cols-2">
                {([[copy.reads, a.reads], [copy.writes, a.writes]] as const).map(([h, list]) => (
                  <div key={h}>
                    <p className="label text-night-dim">{h}</p>
                    <ul role="list" className="mt-4 flex flex-wrap gap-2">
                      {list.map((t) => <li key={t} className="flex h-11 items-center rounded-[12px] border border-night-line px-4 text-small">{t}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related-title" className="py-[var(--section-y)]">
          <div className="wrap">
            <h2 id="related-title" className="display-l">{copy.related}</h2>
            <ul role="list" className="mt-10 grid gap-3 md:grid-cols-2">
              {more.map((x) => (
                <li key={x.slug}>
                  <Link href={`/agents/${x.slug}`} className="group flex h-full flex-col gap-3 rounded-card bg-mist p-[var(--card-pad)] transition-colors duration-short ease-settle hover:bg-ink-100">
                    <MiniRun icons={[x.steps[0].icon, x.steps[1].icon]} />
                    <span className="text-title">{x.name}</span>
                    <span className="text-small text-ink-500 text-pretty">{x.line}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 text-small font-medium text-blue-500">{copy.open}<Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <PrimaryLink href="#contact">{agentsPage.cta.label}</PrimaryLink>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
