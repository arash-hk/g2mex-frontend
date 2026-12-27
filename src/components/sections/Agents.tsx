import { agentsSection } from "@/content/agents";
import { AgentShowcase } from "@/components/agents/AgentShowcase";
import { PrimaryLink, SecondaryLink } from "@/components/agents/parts";

/**
 * 03b · Agents (DESIGN.md › Agents › Home section; COPY.md › Agents · marketing leads). White section after the
 * offer. The heading and lead share one row, so the console (picker, story and run in one panel) starts high on
 * the screen; the two ways on (plan one, see them all) sit under it, once the visitor has seen an agent work.
 */
export function Agents() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="py-[var(--section-y)]">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="agents-title" className="display-l max-w-[18ch] text-balance lg:col-span-8">{agentsSection.headline}</h2>
          <p className="max-w-[40ch] text-body text-ink-500 text-pretty lg:col-span-4">{agentsSection.lead}</p>
        </div>
        <div className="mt-10">
          <AgentShowcase />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PrimaryLink href={agentsSection.cta.href}>{agentsSection.cta.label}</PrimaryLink>
          <SecondaryLink href={agentsSection.all.href}>{agentsSection.all.label}</SecondaryLink>
        </div>
      </div>
    </section>
  );
}
