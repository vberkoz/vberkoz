import { formatDate } from "../../lib/content.mjs";
import { escapeHtml } from "../../lib/html.mjs";
import { renderIcon } from "../components/icons.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderPostPage(post, htmlContent) {
  return renderSiteDocument({
    pathname: `/posts/${post.slug}`,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    keywords:
      "Web Development, Programming, JavaScript, React, TypeScript, Software Engineering, Coding Tutorials, Tech Blog",
    seo: {
      ...post.frontmatter.seo,
      type: post.frontmatter.seo?.type ?? "article",
    },
    includeMarkdownCss: true,
    content: `
      <div class="px-4 sm:px-6 max-w-3xl mx-auto py-16 animate-fade-in">
        <div class="mb-6">
          <a href="/blog" class="inline-flex items-center justify-center text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.95] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 h-8 gap-1.5 rounded-full px-2.5 select-none border border-input bg-background hover:bg-accent hover:text-accent-foreground">${renderIcon("arrow-left", "h-4 w-4")}Back to blog</a>
          <h1 class="text-3xl md:text-4xl font-bold mb-4 mt-4">${escapeHtml(post.frontmatter.title)}</h1>
          <div class="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-6">
            <div class="flex items-center gap-1">${renderIcon("calendar-days", "h-4 w-4")}<span>Published ${escapeHtml(formatDate(post.frontmatter.publishedAt))}</span></div>
            ${post.frontmatter.updatedAt ? `<div class="flex items-center gap-1">${renderIcon("history", "h-4 w-4")}<span>Updated ${escapeHtml(formatDate(post.frontmatter.updatedAt))}</span></div>` : ""}
            <div class="flex items-center gap-1">${renderIcon("clock", "h-4 w-4")}<span>${escapeHtml(post.readTime)}</span></div>
          </div>
        </div>
        <hr class="my-6 border-border">
        <div class="prose prose-lg max-w-none prose-p:mb-6">
          <p class="text-xl leading-relaxed mb-6">${escapeHtml(post.frontmatter.description)}</p>
          ${htmlContent}
        </div>
      </div>
    `,
  });
}

export { renderPostPage };
