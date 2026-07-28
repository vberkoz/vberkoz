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
      return `<a href="${link.href}" class="text-sm font-medium transition-colors hover:text-primary relative py-2 ${active ? "text-primary" : "text-muted-foreground"}">${escapeHtml(link.label)}${active ? '<span class="absolute inset-x-0 -bottom-px h-px bg-primary"></span>' : ""}</a>`;
    })
    .join("");

  const social = socialLinks
    .map(
      (link) =>
        `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="text-muted-foreground hover:text-foreground transition-colors" aria-label="${escapeAttr(link.label)}">${renderIcon(link.icon, "h-5 w-5")}</a>`
    )
    .join("");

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
    <script>
      (function() {
        const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
        document.documentElement.classList.toggle('dark', !!(mq && mq.matches));
      })();
    </script>
    <link rel="preload" href="/styles/global.css" as="style">
    <link rel="stylesheet" href="/styles/global.css">
    ${includeMarkdownCss ? '<link rel="stylesheet" href="/styles/markdown.css">' : ""}
    <link rel="stylesheet" href="/styles/tailwind-runtime.css">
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
  <body class="${escapeAttr(bodyClass)} antialiased">
    <div class="relative flex min-h-screen w-full flex-col">
      <header class="fixed w-full backdrop-blur-sm bg-background/80 border-b z-50" data-mobile-nav>
        <nav class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div class="flex">
            <a href="/" class="-m-1.5 p-1.5 flex items-center">
              <span class="sr-only">${SITE_NAME}</span>
              <span class="text-xl font-semibold">${SITE_NAME}</span>
            </a>
          </div>

          <div class="hidden lg:flex lg:gap-x-8">${nav}</div>

          <div class="hidden lg:flex items-center space-x-6">
            ${social}
          </div>

          <button
            type="button"
            class="inline-flex items-center justify-center rounded-md p-4 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden"
            aria-controls="${mobileMenuId}"
            aria-expanded="false"
            aria-label="Open menu"
            data-mobile-nav-button
          >
            <span data-mobile-nav-open>${renderIcon("menu", "h-6 w-6")}</span>
            <span data-mobile-nav-close hidden>${renderIcon("x", "h-6 w-6")}</span>
          </button>
        </nav>
        <div id="${mobileMenuId}" class="border-t bg-background/95 backdrop-blur-sm lg:hidden" hidden data-mobile-nav-panel>
          <div class="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6">
            <nav class="flex flex-col gap-4" aria-label="Mobile">
              ${nav
                .replaceAll('class="text-sm font-medium transition-colors hover:text-primary relative py-2 ', 'class="text-base font-medium transition-colors hover:text-primary relative py-2 ')
                .replaceAll('absolute inset-x-0 -bottom-px h-px bg-primary', 'absolute inset-x-0 -bottom-px h-px bg-primary')}
            </nav>
            <div class="flex items-center space-x-6">
              ${social}
            </div>
          </div>
        </div>
      </header>
      <main class="site-main flex-1">${content}</main>
      <footer class="border-t bg-muted/40 mt-auto">
        <div class="max-w-7xl mx-auto py-12 px-6 lg:px-8">
          <div class="flex flex-col md:flex-row items-center justify-between">
            <div class="flex flex-col items-center md:items-start">
              <p class="text-muted-foreground text-sm">
                &copy; ${new Date().getFullYear()} Vasyl Berkoz. All rights reserved.
                <a href="/privacy-policy" class="hover:text-foreground transition-colors underline" aria-label="Privacy Policy">
                  Privacy Policy
                </a>
              </p>
            </div>
            <div class="flex space-x-6 mt-4 md:mt-0">
              ${social}
            </div>
          </div>
        </div>
      </footer>
    </div>
  </body>
</html>`;
}

export { renderSiteDocument };
