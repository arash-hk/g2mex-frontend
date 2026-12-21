import { agentsSection } from "@/content/agents";
import { AgentShowcase } from "@/components/agents/AgentShowcase";
import { SecondaryLink } from "@/components/agents/parts";

/**
 * 03b · Agents (DESIGN.md › Agents › Home section; COPY.md › Agents · marketing leads). White section after
 * the FDE bento (third on the page; Process and FDE stay first because the thread runs through them). The header follows Selected work (heading and lead on the left, "See all" on the right, at the
 * bottom on phones); then a row of every agent above the console, which plays the picked agent's run.
 */
export function Agents() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="py-[var(--section-y)]">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="agents-title" className="display-l max-w-[18ch] text-balance">{agentsSection.headline}</h2>
            <p className="mt-5 max-w-[48ch] text-body text-ink-500 text-pretty">{agentsSection.lead}</p>
          </div>
          <div className="hidden shrink-0 md:block">
            <SecondaryLink href={agentsSection.all.href}>{agentsSection.all.label}</SecondaryLink>
          </div>
        </div>
        <div className="mt-12">
          <AgentShowcase />
        </div>
        <div className="mt-12 md:hidden">
          <SecondaryLink href={agentsSection.all.href}>{agentsSection.all.label}</SecondaryLink>
        </div>
      </div>
    </section>
  );
}
