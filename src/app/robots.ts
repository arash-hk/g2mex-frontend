import type { MetadataRoute } from "next";
import { PRELAUNCH, SITE_URL } from "@/lib/site";

/** /robots.txt: closed before launch, open with the sitemap after (src/lib/site.ts › PRELAUNCH). */
export default function robots(): MetadataRoute.Robots {
  if (PRELAUNCH) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
