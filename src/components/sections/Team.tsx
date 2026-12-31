import Image from "next/image";
import { team } from "@/content/site";

const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

/**
 * 06d · Team (DESIGN.md › Components › Team; option 2 of design/team, picked by Omid 28 Dec 2026). Four portraits in
 * full colour, each one a link to the person's LinkedIn profile.
 * Off the live site until every member has a role (content/site.ts › team).
 */
export function Team() {
  const preview = team.members.length === 0 || team.members.some((m) => !m.role);
  if (preview && process.env.NODE_ENV === "production") return null;

  return (
    <section id="team" aria-labelledby="team-title" className="py-[var(--section-y)]">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="team-title" className="display-l max-w-[14ch] text-balance lg:col-span-7">{team.headline}</h2>
          <p className="max-w-[44ch] text-body text-ink-500 text-pretty lg:col-span-5">{team.lead}</p>
        </div>

        <ul role="list" className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {team.members.map((m) => (
            <li key={m.name}>
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${m.name}, ${m.role || "role to confirm"}, on LinkedIn (opens in a new tab)`}
                className="group block rounded-card"
              >
                <span className="relative block aspect-square overflow-hidden rounded-card bg-mist">
                  {m.photo ? (
                    <Image src={m.photo} alt="" fill sizes="(min-width: 1200px) 266px, (min-width: 1024px) 23vw, 47vw" className="object-cover" />
                  ) : (
                    <span aria-hidden="true" className="grid size-full place-items-center bg-[radial-gradient(circle,var(--color-ink-300)_1.2px,transparent_1.5px)] bg-[length:12px_12px]">
                      <span className="figure grid size-24 place-items-center rounded-full bg-white text-[32px] text-blue-500">{initials(m.name)}</span>
                    </span>
                  )}
                </span>
                <h3 className="mt-4 text-[16px] leading-[1.2] font-semibold tracking-[-0.015em] md:text-[18px]">
                  {m.name}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="ml-2 hidden transition-transform duration-short ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:inline-block">
                    <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
                  </svg>
                </h3>
                <p className="text-small text-ink-500">{m.role || "Role to confirm"}</p>
              </a>
            </li>
          ))}
        </ul>
        {preview && <p className="label mt-8 text-ink-500">Preview only · hidden on the live site until every role is added</p>}
      </div>
    </section>
  );
}
