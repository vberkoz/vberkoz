import { readdir } from "node:fs/promises";
import path from "node:path";
import { AUTHORS_FILE_PATH, POSTS_DIR, PRIVACY_POLICY_PAGE_PATH } from "../config/paths.mjs";
import {
  validateAuthors,
  validatePageFrontmatter,
  validatePostFrontmatter,
} from "../content/schema.mjs";
import { calculateReadTime, formatDate, slugify } from "../lib/content.mjs";
import { renderMarkdownToHtml } from "../render/markdown.mjs";
import { readMarkdownDocument } from "./read-markdown.mjs";
import { readYamlDocument } from "./read-yaml.mjs";

async function findMarkdownFilePaths(directory) {
  const directoryEntries = await readdir(directory, { withFileTypes: true });
  const markdownFiles = [];

  for (const entry of directoryEntries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      markdownFiles.push(...(await findMarkdownFilePaths(entryPath)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      markdownFiles.push(entryPath);
    }
  }

  return markdownFiles;
}

function createPostRecord(document, authors) {
  const slug = slugify(path.basename(document.filePath));
  const frontmatter = validatePostFrontmatter(document.frontmatter, {
    authorIds: new Set(Object.keys(authors)),
    filePath: document.filePath,
  });
  const displayDate = frontmatter.updatedAt ?? frontmatter.publishedAt;
  const sortDate = new Date(displayDate).getTime();

  return {
    body: document.body,
    file: document.filePath,
    formattedDate: formatDate(displayDate),
    frontmatter,
    html: renderMarkdownToHtml(document.body),
    readTime: calculateReadTime(document.body),
    slug,
    sortDate,
  };
}

function assertUniquePostSlugs(posts) {
  const seenSlugs = new Set();
  for (const post of posts) {
    if (seenSlugs.has(post.slug)) {
      throw new Error(`Duplicate post slug: ${post.slug}`);
    }
    seenSlugs.add(post.slug);
  }
}

async function loadAuthors() {
  return validateAuthors(await readYamlDocument(AUTHORS_FILE_PATH), AUTHORS_FILE_PATH);
}

async function loadPosts(authors) {
  const markdownFiles = await findMarkdownFilePaths(POSTS_DIR);
  const documents = await Promise.all(markdownFiles.map(readMarkdownDocument));
  const posts = documents
    .map((document) => createPostRecord(document, authors))
    .sort((left, right) => right.sortDate - left.sortDate);
  assertUniquePostSlugs(posts);
  return posts;
}

async function loadPageDocument(filePath) {
  const document = await readMarkdownDocument(filePath);
  return {
    ...document,
    frontmatter: validatePageFrontmatter(document.frontmatter, { filePath }),
  };
}

async function loadSiteContent() {
  const authors = await loadAuthors();
  const [posts, privacyPolicy] = await Promise.all([
    loadPosts(authors),
    loadPageDocument(PRIVACY_POLICY_PAGE_PATH),
  ]);

  return { authors, posts, privacyPolicy };
}

export {
  assertUniquePostSlugs,
  createPostRecord,
  findMarkdownFilePaths,
  loadAuthors,
  loadPageDocument,
  loadPosts,
  loadSiteContent,
};
