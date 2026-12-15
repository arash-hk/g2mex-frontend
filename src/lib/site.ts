/**
 * Site-wide settings for metadata, the sitemap and robots.
 * TODO launch (ROADMAP 9): confirm the domain (or set SITE_URL) and set PRELAUNCH to false.
 */
export const SITE_URL = process.env.SITE_URL ?? "https://g2mex.com";

/** While true, search engines are kept out (robots.txt and the robots meta tag): copy still has TODOs. */
export const PRELAUNCH = true;
