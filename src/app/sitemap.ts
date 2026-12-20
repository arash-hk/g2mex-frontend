import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { projects } from "@/content/work";
import { agents } from "@/content/agents";

/** /sitemap.xml: the home page, the archive, every case study, and the agents pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: `${SITE_URL}/agents`, changeFrequency: "monthly", priority: 0.8 },
    ...agents.map((a) => ({ url: `${SITE_URL}/agents/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
