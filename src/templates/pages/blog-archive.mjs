import { escapeAttr, escapeHtml } from "../../lib/html.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderBlogArchivePage(posts) {
  return renderSiteDocument({
    pathname: "/blog",
    title: "Blog",
    description:
      "Explore insightful articles and tutorials about web development, programming best practices, and emerging technologies.",
    keywords: "Web Development, Programming, JavaScript, React, TypeScript, Software Engineering, Coding Tutorials, Tech Blog",
    seo: {
      title: "Blog | Vasyl Berkoz",
      description:
        "Read articles about web development, programming tutorials, and tech insights from Vasyl Berkoz.",
      type: "website",
    },
    content: `
      <div class="page-shell">
        <section class="page-header">
          <p class="eyebrow">Notes from the work</p>
          <h1 class="page-title">Practical writing for modern web developers.</h1>
          <p class="page-intro">Tutorials and field notes on frontend architecture, serverless systems, security, and product delivery.</p>
        </section>
        <div class="post-grid">
          ${posts
            .map(
              (post) => `
                <article class="post-card">
                  <p class="card-meta">${escapeHtml(post.formattedDate)} · ${escapeHtml(post.readTime)}</p>
                  <h2 class="card-title"><a href="/posts/${escapeAttr(post.slug)}/">${escapeHtml(post.frontmatter.title)}</a></h2>
                  <p class="card-description">${escapeHtml(post.frontmatter.description)}</p>
                  <a class="post-link" href="/posts/${escapeAttr(post.slug)}/">Read article →</a>
                </article>`
            )
            .join("")}
        </div>
      </div>
    `,
  });
}

export { renderBlogArchivePage };
