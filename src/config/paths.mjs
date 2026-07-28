import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_ROOT = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));
const CONTENT_ROOT_DIR = path.join(PROJECT_ROOT, "content");
const POSTS_DIR = path.join(CONTENT_ROOT_DIR, "posts");
const CONTENT_PAGES_DIR = path.join(CONTENT_ROOT_DIR, "pages");
const SHARED_CONTENT_DIR = path.join(CONTENT_ROOT_DIR, "shared");
const AUTHORS_FILE_PATH = path.join(SHARED_CONTENT_DIR, "authors.yaml");
const PRIVACY_POLICY_PAGE_PATH = path.join(CONTENT_PAGES_DIR, "privacy-policy.md");
const PUBLIC_ASSETS_DIR = path.join(PROJECT_ROOT, "public");
const SOURCE_ROOT_DIR = path.join(PROJECT_ROOT, "src");
const STYLES_SOURCE_DIR = path.join(SOURCE_ROOT_DIR, "styles");
const GENERATED_SITE_DIR = path.join(PROJECT_ROOT, "dist");

const WATCHED_SOURCE_DIRECTORIES = [
  CONTENT_ROOT_DIR,
  STYLES_SOURCE_DIR,
  PUBLIC_ASSETS_DIR,
];

export {
  AUTHORS_FILE_PATH,
  CONTENT_PAGES_DIR,
  CONTENT_ROOT_DIR,
  GENERATED_SITE_DIR,
  POSTS_DIR,
  PRIVACY_POLICY_PAGE_PATH,
  PROJECT_ROOT,
  PUBLIC_ASSETS_DIR,
  SHARED_CONTENT_DIR,
  SOURCE_ROOT_DIR,
  STYLES_SOURCE_DIR,
  WATCHED_SOURCE_DIRECTORIES,
};
