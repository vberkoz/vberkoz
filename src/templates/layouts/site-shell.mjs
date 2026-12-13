import {
  DEFAULT_PAGE_TITLE_SUFFIX,
  GOOGLE_ANALYTICS_MEASUREMENT_ID,
  SELF_HOSTED_ANALYTICS_SCRIPT_URL,
  SITE_NAME,
  SITE_URL,
} from "../../config/site.mjs";
import { navigationLinks, socialLinks } from "../../data/navigation.mjs";
import { escapeAttr, escapeHtml } from "../../lib/html.mjs";

function renderSiteDocument({ pathname, title, description, keywords, seo = {}, content }) {
  const activePath = pathname.replace(/\/+$/, "") || "/";
  const canonicalUrl = new URL(pathname.replace(/\/?$/, ""), `${SITE_URL}/`).toString();
  const nav = navigationLinks.map((link) => {
    const cleanLink = link.href.replace(/\/+$/, "") || "/";
    const active = cleanLink === "/"
      ? activePath === "/"
      : cleanLink === "/blog"
        ? activePath === "/blog" || activePath.startsWith("/blog/") || activePath.startsWith("/posts/")
        : activePath === cleanLink || activePath.startsWith(`${cleanLink}/`);
    return `<a href="${link.href}"${active ? ' aria-current="page"' : ""}>${escapeHtml(link.label)}</a>`;
  }).join("\n");
  const social = socialLinks.map((link) =>
    `<a href="${link.href}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
  ).join("\n");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="generator" content="custom-static-generator">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <title>${escapeHtml(title)} | ${DEFAULT_PAGE_TITLE_SUFFIX}</title>
    <meta name="description" content="${escapeAttr(description)}">
    <meta name="keywords" content="${escapeAttr(keywords)}">
    <meta name="author" content="${SITE_NAME}">
    <meta property="og:title" content="${escapeAttr(seo.title ?? title)}">
    <meta property="og:description" content="${escapeAttr(seo.description ?? description)}">
    <meta property="og:type" content="${escapeAttr(seo.type ?? "website")}">
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}">
    <meta property="og:site_name" content="${SITE_NAME}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeAttr(seo.title ?? title)}">
    <meta name="twitter:description" content="${escapeAttr(seo.description ?? description)}">
    <link rel="canonical" href="${escapeAttr(canonicalUrl)}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/styles.css">
    <script data-project="vberkoz" data-source="multipage" src="${SELF_HOSTED_ANALYTICS_SCRIPT_URL}"></script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_MEASUREMENT_ID}"></script>
    <script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GOOGLE_ANALYTICS_MEASUREMENT_ID}');</script>
  </head>
  <body>
    <div class="shell">
    <header class="topbar">
      <a class="brand" href="/"><span class="brand-mark"></span><span>${SITE_NAME}</span></a>
      <nav class="topnav" aria-label="Global">
        ${nav}
      </nav>
    </header>
    <main class="layout">${content}</main>
    <footer class="footer">
      <p class="footer-copy">&copy; ${new Date().getFullYear()} ${SITE_NAME}. Built for the open web.</p>
      <nav class="footer-links" aria-label="Footer">
        <a href="/privacy-policy">Privacy</a>
        <a href="mailto:vberkoz@gmail.com">Email</a>
        <a href="https://github.com/vberkoz" target="_blank" rel="noopener noreferrer">GitHub</a>
      </nav>
    </footer>
    </div>
  </body>
</html>`;
}

export { renderSiteDocument };
