import { SITE_URL } from "../config/site.mjs";
import { escapeHtml } from "../lib/html.mjs";

function createSitemapEntries(posts, currentDate = new Date()) {
  const today = currentDate.toISOString().slice(0, 10);
  return [
    { loc: `${SITE_URL}/`, lastmod: today },
    { loc: `${SITE_URL}/projects`, lastmod: today },
    { loc: `${SITE_URL}/tools`, lastmod: today },
    { loc: `${SITE_URL}/blog`, lastmod: today },
    { loc: `${SITE_URL}/contact`, lastmod: today },
    { loc: `${SITE_URL}/privacy-policy`, lastmod: today },
    ...posts.map((post) => ({
      loc: `${SITE_URL}/posts/${post.slug}/`,
      lastmod: new Date(post.sortDate).toISOString().slice(0, 10),
    })),
  ];
}

function renderSitemapUrlSet(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${escapeHtml(entry.loc)}</loc>
    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>`;
}

function renderSitemapIndex(sitemapUrls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (loc) => `  <sitemap>
    <loc>${escapeHtml(loc)}</loc>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>`;
}

export { createSitemapEntries, renderSitemapIndex, renderSitemapUrlSet };
