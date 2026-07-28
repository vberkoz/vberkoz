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
    includeMarkdownCss: true,
    content: `
      <div class="px-4 sm:px-6 max-w-3xl mx-auto py-16 animate-fade-in">
        <div class="prose prose-lg max-w-none prose-p:mb-6">
          ${htmlContent}
        </div>
      </div>
    `,
  });
}

export { renderPrivacyPolicyPage };
