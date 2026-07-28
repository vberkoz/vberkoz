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
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <section class="text-center space-y-4 mb-12 animate-slide-down">
          <h1 class="text-4xl font-bold">Blog</h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">Thoughts, tutorials and insights on web development and technology.</p>
        </section>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${posts
            .map(
              (post) => `
                <article class="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
                  <div class="flex flex-col md:flex-row grow">
                    <div class="flex flex-col px-6 py-6 grow">
                      <div class="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                        <span>${escapeHtml(post.formattedDate)}</span>
                        <span>${escapeHtml(post.readTime)}</span>
                      </div>
                      <div class="flex flex-col justify-between grow">
                        <h2 class="w-fit text-xl font-semibold mb-2 hover:underline"><a href="/posts/${escapeAttr(post.slug)}/">${escapeHtml(post.frontmatter.title)}</a></h2>
                        <p class="text-muted-foreground line-clamp-3">${escapeHtml(post.frontmatter.description)}</p>
                      </div>
                    </div>
                  </div>
                </article>`
            )
            .join("")}
        </div>
      </div>
    `,
  });
}

export { renderBlogArchivePage };
