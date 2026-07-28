import { SITE_URL } from "../config/site.mjs";
import { renderMarkdownToHtml } from "../render/markdown.mjs";
import {
  createSitemapEntries,
  renderSitemapIndex,
  renderSitemapUrlSet,
} from "../render/sitemap.mjs";
import {
  renderBlogArchivePage,
  renderContactPage,
  renderHomePage,
  renderPostPage,
  renderPrivacyPolicyPage,
  renderProjectsPage,
  renderToolsPage,
} from "../templates/index.mjs";

function createGeneratedFile(relativePath, contents) {
  return { contents, relativePath };
}

function createPageFiles(posts, privacyPolicy) {
  const privacyPolicyHtml = renderMarkdownToHtml(privacyPolicy.body);

  return [
    createGeneratedFile("index.html", renderHomePage()),
    createGeneratedFile("contact/index.html", renderContactPage()),
    createGeneratedFile("projects/index.html", renderProjectsPage()),
    createGeneratedFile("tools/index.html", renderToolsPage()),
    createGeneratedFile("blog/index.html", renderBlogArchivePage(posts)),
    ...posts.map((post) =>
      createGeneratedFile(`posts/${post.slug}/index.html`, renderPostPage(post, post.html))
    ),
    createGeneratedFile(
      "privacy-policy/index.html",
      renderPrivacyPolicyPage(privacyPolicy.frontmatter, privacyPolicyHtml)
    ),
  ];
}

function createDiscoveryFiles(posts, buildDate) {
  const sitemapUrl = `${SITE_URL}/sitemap-0.xml`;
  const robotsText = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap-index.xml\n`;

  return [
    createGeneratedFile("sitemap-0.xml", renderSitemapUrlSet(createSitemapEntries(posts, buildDate))),
    createGeneratedFile("sitemap-index.xml", renderSitemapIndex([sitemapUrl])),
    createGeneratedFile("robots.txt", robotsText),
  ];
}

function createGeneratedSiteFiles(siteContent, buildDate = new Date()) {
  return [
    ...createPageFiles(siteContent.posts, siteContent.privacyPolicy),
    ...createDiscoveryFiles(siteContent.posts, buildDate),
  ];
}

export {
  createDiscoveryFiles,
  createGeneratedFile,
  createGeneratedSiteFiles,
  createPageFiles,
};
