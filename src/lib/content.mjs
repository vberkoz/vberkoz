import yaml from "js-yaml";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function calculateReadTime(text, wordsPerMinute = 225) {
  const cleanText = String(text).replace(/<\/?[^>]+(>|$)/g, " ");
  const words = cleanText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} min read`;
}

function splitFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return [{}, content];
  const data = yaml.load(match[1]) ?? {};
  return [data, match[2]];
}

function slugify(fileName) {
  return fileName.replace(/\.md$/, "");
}

export { calculateReadTime, formatDate, slugify, splitFrontmatter };
