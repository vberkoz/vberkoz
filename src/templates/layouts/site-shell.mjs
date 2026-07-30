import {
  DEFAULT_PAGE_TITLE_SUFFIX,
  GOOGLE_ANALYTICS_MEASUREMENT_ID,
  SELF_HOSTED_ANALYTICS_SCRIPT_URL,
  SITE_NAME,
  SITE_URL,
} from "../../config/site.mjs";
import { navigationLinks, socialLinks } from "../../data/navigation.mjs";
import { escapeAttr, escapeHtml } from "../../lib/html.mjs";
import { renderIcon } from "../components/icons.mjs";

function renderSiteDocument({
  pathname,
  title,
  description,
  keywords,
  seo = {},
  bodyClass = "",
  includeMarkdownCss = false,
  content,
}) {
  const activePath = pathname.replace(/\/+$/, "") || "/";
  const canonicalUrl = new URL(pathname.replace(/\/?$/, ""), `${SITE_URL}/`).toString();
  const mobileMenuId = "mobile-nav-menu";
  const headScripts = `
    <script data-project="vberkoz" data-source="multipage" src="${SELF_HOSTED_ANALYTICS_SCRIPT_URL}"></script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_MEASUREMENT_ID}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GOOGLE_ANALYTICS_MEASUREMENT_ID}');
    </script>
  `;

  const nav = navigationLinks
    .map((link) => {
      const cleanLink = link.href.replace(/\/+$/, "") || "/";
      const active =
        cleanLink === "/"
          ? activePath === "/"
          : cleanLink === "/blog"
            ? activePath === "/blog" || activePath.startsWith("/blog/") || activePath.startsWith("/posts/")
            : activePath === cleanLink || activePath.startsWith(`${cleanLink}/`);
      return `<a href="${link.href}" class="nav-link"${active ? ' aria-current="page"' : ""}>${escapeHtml(link.label)}</a>`;
    })
    .join("");

  const social = socialLinks
    .map(
      (link) =>
        `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="${escapeAttr(link.label)}">${renderIcon(link.icon, "h-4 w-4")}</a>`
    )
    .join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="generator" content="custom-static-generator">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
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
    <link rel="stylesheet" href="/styles/tailwind-runtime.css">
    <link rel="preload" href="/styles/global.css" as="style">
    <link rel="stylesheet" href="/styles/global.css">
    ${includeMarkdownCss ? '<link rel="stylesheet" href="/styles/markdown.css">' : ""}
    ${headScripts}
    <script>
      document.addEventListener('DOMContentLoaded', function () {
        const header = document.querySelector('[data-mobile-nav]');
        if (!header) return;
        const button = header.querySelector('[data-mobile-nav-button]');
        const panel = header.querySelector('[data-mobile-nav-panel]');
        const openIcon = header.querySelector('[data-mobile-nav-open]');
        const closeIcon = header.querySelector('[data-mobile-nav-close]');
        const body = document.body;

        if (!button || !panel || !openIcon || !closeIcon) return;

        const setOpen = (isOpen) => {
          panel.hidden = !isOpen;
          button.setAttribute('aria-expanded', String(isOpen));
          button.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
          openIcon.hidden = isOpen;
          closeIcon.hidden = !isOpen;
          body.classList.toggle('no-scroll', isOpen);
        };

        setOpen(false);

        button.addEventListener('click', () => {
          setOpen(panel.hidden);
        });

        panel.addEventListener('click', (event) => {
          const target = event.target;
          if (target instanceof Element && target.closest('a')) {
            setOpen(false);
          }
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') {
            setOpen(false);
          }
        });
      });
    </script>
  </head>
  <body class="${escapeAttr(bodyClass)}">
    <div class="relative flex min-h-screen w-full flex-col">
      <header class="site-header" data-mobile-nav>
        <nav class="site-nav" aria-label="Global">
          <a href="/" class="brand">
            <span class="brand-mark" aria-hidden="true"></span>
            <span>${SITE_NAME}</span>
          </a>

          <div class="desktop-nav">${nav}</div>

          <div class="social-nav">${social}</div>

          <button
            type="button"
            class="menu-button"
            aria-controls="${mobileMenuId}"
            aria-expanded="false"
            aria-label="Open menu"
            data-mobile-nav-button
          >
            <span data-mobile-nav-open>${renderIcon("menu", "h-6 w-6")}</span>
            <span data-mobile-nav-close hidden>${renderIcon("x", "h-6 w-6")}</span>
          </button>
        </nav>
        <div id="${mobileMenuId}" class="mobile-panel" hidden data-mobile-nav-panel>
          <div class="mobile-panel-inner">
            <nav class="mobile-links" aria-label="Mobile">${nav}</nav>
            <div class="social-nav">${social}</div>
          </div>
        </div>
      </header>
      <main class="site-main">${content}</main>
      <footer class="site-footer">
        <div class="footer-inner">
          <p class="footer-copy">&copy; ${new Date().getFullYear()} Vasyl Berkoz. Built for the open web.</p>
          <div class="footer-links">
            <a href="/privacy-policy">Privacy</a>
            <a href="mailto:vberkoz@gmail.com">Email</a>
            <a href="https://github.com/vberkoz" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  </body>
</html>`;
}

export { renderSiteDocument };
