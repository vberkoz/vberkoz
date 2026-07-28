const POST_FRONTMATTER_FIELDS = [
  "authorId",
  "coverImage",
  "description",
  "publishedAt",
  "seo",
  "title",
  "updatedAt",
];

const PAGE_FRONTMATTER_FIELDS = ["description", "publishedAt", "seo", "title", "updatedAt"];
const SEO_FIELDS = ["description", "title", "type"];
const COVER_IMAGE_FIELDS = ["alt", "src"];
const AUTHOR_RECORD_FIELDS = ["email", "name", "url"];

function contentError(filePath, message) {
  return new Error(`Invalid content metadata in ${filePath}: ${message}`);
}

function assertRecord(value, fieldName, filePath) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw contentError(filePath, `"${fieldName}" must be an object`);
  }
}

function assertKnownFields(record, allowedFields, filePath, parent = "frontmatter") {
  const unknownFields = Object.keys(record).filter((field) => !allowedFields.includes(field));
  if (unknownFields.length > 0) {
    throw contentError(filePath, `unknown ${parent} field(s): ${unknownFields.join(", ")}`);
  }
}

function requireText(record, fieldName, filePath) {
  const value = record[fieldName];
  if (typeof value !== "string" || value.trim() === "") {
    throw contentError(filePath, `"${fieldName}" must be a non-empty string`);
  }
  return value;
}

function optionalText(record, fieldName, filePath) {
  if (record[fieldName] === undefined) return undefined;
  return requireText(record, fieldName, filePath);
}

function requireDate(record, fieldName, filePath) {
  const value = record[fieldName];
  let date;

  if (value instanceof Date) {
    date = value;
  } else if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    date = new Date(`${value}T00:00:00.000Z`);
  }

  const sourceDate = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  if (!date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== sourceDate) {
    throw contentError(filePath, `"${fieldName}" must use YYYY-MM-DD format`);
  }
  return date;
}

function optionalDate(record, fieldName, filePath) {
  if (record[fieldName] === undefined) return undefined;
  return requireDate(record, fieldName, filePath);
}

function validateDateOrder(publishedAt, updatedAt, filePath) {
  if (updatedAt && updatedAt.getTime() < publishedAt.getTime()) {
    throw contentError(filePath, '"updatedAt" cannot be earlier than "publishedAt"');
  }
}

function validateSeo(value, filePath) {
  if (value === undefined) return undefined;
  assertRecord(value, "seo", filePath);
  assertKnownFields(value, SEO_FIELDS, filePath, "seo");
  return {
    description: optionalText(value, "description", filePath),
    title: optionalText(value, "title", filePath),
    type: optionalText(value, "type", filePath),
  };
}

function validateCoverImage(value, filePath) {
  if (value === undefined) return undefined;
  assertRecord(value, "coverImage", filePath);
  assertKnownFields(value, COVER_IMAGE_FIELDS, filePath, "coverImage");
  const src = requireText(value, "src", filePath);
  const alt = requireText(value, "alt", filePath);
  if (!src.startsWith("/images/content/")) {
    throw contentError(filePath, '"coverImage.src" must start with "/images/content/"');
  }
  return { alt, src };
}

function validatePostFrontmatter(frontmatter, { authorIds, filePath }) {
  assertRecord(frontmatter, "frontmatter", filePath);
  assertKnownFields(frontmatter, POST_FRONTMATTER_FIELDS, filePath);

  const publishedAt = requireDate(frontmatter, "publishedAt", filePath);
  const updatedAt = optionalDate(frontmatter, "updatedAt", filePath);
  const authorId = requireText(frontmatter, "authorId", filePath);
  validateDateOrder(publishedAt, updatedAt, filePath);

  if (!authorIds.has(authorId)) {
    throw contentError(filePath, `"authorId" references unknown author "${authorId}"`);
  }

  return {
    authorId,
    coverImage: validateCoverImage(frontmatter.coverImage, filePath),
    description: requireText(frontmatter, "description", filePath),
    publishedAt,
    seo: validateSeo(frontmatter.seo, filePath),
    title: requireText(frontmatter, "title", filePath),
    updatedAt,
  };
}

function validatePageFrontmatter(frontmatter, { filePath }) {
  assertRecord(frontmatter, "frontmatter", filePath);
  assertKnownFields(frontmatter, PAGE_FRONTMATTER_FIELDS, filePath);

  const publishedAt = requireDate(frontmatter, "publishedAt", filePath);
  const updatedAt = optionalDate(frontmatter, "updatedAt", filePath);
  validateDateOrder(publishedAt, updatedAt, filePath);

  return {
    description: requireText(frontmatter, "description", filePath),
    publishedAt,
    seo: validateSeo(frontmatter.seo, filePath),
    title: requireText(frontmatter, "title", filePath),
    updatedAt,
  };
}

function validateAuthors(authors, filePath) {
  assertRecord(authors, "authors", filePath);
  const normalizedAuthors = {};

  for (const [authorId, author] of Object.entries(authors)) {
    assertRecord(author, authorId, filePath);
    assertKnownFields(author, AUTHOR_RECORD_FIELDS, filePath, `author "${authorId}"`);
    normalizedAuthors[authorId] = {
      email: optionalText(author, "email", filePath),
      name: requireText(author, "name", filePath),
      url: optionalText(author, "url", filePath),
    };
  }

  return normalizedAuthors;
}

export {
  AUTHOR_RECORD_FIELDS,
  COVER_IMAGE_FIELDS,
  PAGE_FRONTMATTER_FIELDS,
  POST_FRONTMATTER_FIELDS,
  SEO_FIELDS,
  validateAuthors,
  validatePageFrontmatter,
  validatePostFrontmatter,
};
