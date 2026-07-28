import { readFile } from "node:fs/promises";
import { splitFrontmatter } from "../lib/content.mjs";

async function readMarkdownDocument(filePath) {
  const source = await readFile(filePath, "utf8");
  const [frontmatter, body] = splitFrontmatter(source);
  return { body, filePath, frontmatter, source };
}

export { readMarkdownDocument };
