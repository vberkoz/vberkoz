import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderPrivacyPolicyPage(frontmatter, htmlContent) {
  return renderSiteDocument({
    pathname: "/privacy-policy",
    title: frontmatter.title,
    description: frontmatter.description,
    keywords: "Privacy policy, vberkoz.com",
    seo: {
      ...frontmatter.seo,
      type: frontmatter.seo?.type ?? "article",
    },
    content: `
      <article class="panel article-shell">
        ${htmlContent}
      </article>
    `,
  });
}

export { renderPrivacyPolicyPage };
