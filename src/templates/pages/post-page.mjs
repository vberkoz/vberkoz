import { formatDate } from "../../lib/content.mjs";
import { escapeHtml } from "../../lib/html.mjs";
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
    content: `
      <article class="panel article-shell">
        <header class="article-header">
          <a class="back-link" href="/blog">← Back to writing</a>
          <p class="eyebrow">Article</p>
          <h1>${escapeHtml(post.frontmatter.title)}</h1>
          <p>Published ${escapeHtml(formatDate(post.frontmatter.publishedAt))}${post.frontmatter.updatedAt ? ` · Updated ${escapeHtml(formatDate(post.frontmatter.updatedAt))}` : ""} · ${escapeHtml(post.readTime)}</p>
        </header>
        <hr>
        <div class="article-body">
          <p>${escapeHtml(post.frontmatter.description)}</p>
          ${htmlContent}
        </div>
      </article>
    `,
  });
}

export { renderPostPage };
