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
      <article class="article-shell">
        <header>
          <a href="/blog" class="button article-back">${renderIcon("arrow-left", "h-4 w-4")}Back to writing</a>
          <p class="eyebrow">Article</p>
          <h1 class="article-title">${escapeHtml(post.frontmatter.title)}</h1>
          <div class="article-meta">
            <span>${renderIcon("calendar-days", "h-4 w-4")}Published ${escapeHtml(formatDate(post.frontmatter.publishedAt))}</span>
            ${post.frontmatter.updatedAt ? `<span>${renderIcon("history", "h-4 w-4")}Updated ${escapeHtml(formatDate(post.frontmatter.updatedAt))}</span>` : ""}
            <span>${renderIcon("clock", "h-4 w-4")}${escapeHtml(post.readTime)}</span>
          </div>
        </header>
        <hr class="article-divider">
        <div class="prose">
          <p class="prose-lead">${escapeHtml(post.frontmatter.description)}</p>
          ${htmlContent}
        </div>
      </article>
    `,
  });
}

export { renderPostPage };
