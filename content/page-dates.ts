/**
 * Last meaningful content change for each indexable page (YYYY-MM-DD).
 * Used for <lastmod> in sitemap.xml - update the date when a page's
 * content changes, so search engines get an honest freshness signal.
 * Blog posts use their own `date` (or `updated`) from the post meta.
 */
export const SITE_CONTENT_DATE = "2026-11-13";

export const pageDates: Record<string, string> = {
  "/": "2026-12-02",
  "/nexus": "2026-11-17",
  "/uk-tax-deadlines": "2026-11-16",
  "/free-tools": "2026-11-16",
  "/about": "2026-11-27",
  "/services": SITE_CONTENT_DATE,
  "/why-zah-kpo": "2026-12-02",
  "/blog": SITE_CONTENT_DATE,
  "/faq": SITE_CONTENT_DATE,
  "/careers": SITE_CONTENT_DATE,
  "/contact": SITE_CONTENT_DATE,
  "/privacy": "2026-11-13",
  "/industries/restaurants-hospitality": "2026-12-16",
  "/software/sage": "2026-12-16",
  "/software/freeagent": "2026-12-16",
  "/services/year-end-accounts": "2026-12-16",
};

export function lastModifiedFor(path: string): string {
  return pageDates[path] ?? SITE_CONTENT_DATE;
}
