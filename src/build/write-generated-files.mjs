import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  GENERATED_SITE_DIR,
  PUBLIC_ASSETS_DIR,
  STYLES_SOURCE_DIR,
} from "../config/paths.mjs";

const GENERATED_STYLE_FILES = [
  { source: path.join(STYLES_SOURCE_DIR, "global.css"), target: "styles/global.css" },
  { source: path.join(STYLES_SOURCE_DIR, "markdown.css"), target: "styles/markdown.css" },
  {
    source: path.join(STYLES_SOURCE_DIR, "vendor", "tailwind-utilities.css"),
    target: "styles/tailwind-runtime.css",
  },
];

async function resetGeneratedSiteDirectory() {
  await rm(GENERATED_SITE_DIR, { recursive: true, force: true });
  await mkdir(GENERATED_SITE_DIR, { recursive: true });
}

async function copyStaticSourceFiles() {
  await cp(PUBLIC_ASSETS_DIR, GENERATED_SITE_DIR, { recursive: true });

  for (const generatedStyleFile of GENERATED_STYLE_FILES) {
    const destination = path.join(GENERATED_SITE_DIR, generatedStyleFile.target);
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(generatedStyleFile.source, destination);
  }
}

async function writeGeneratedFile(file) {
  const destination = path.join(GENERATED_SITE_DIR, file.relativePath);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, file.contents, "utf8");
}

async function writeGeneratedFiles(files) {
  for (const file of files) {
    await writeGeneratedFile(file);
  }
}

export {
  GENERATED_STYLE_FILES,
  copyStaticSourceFiles,
  resetGeneratedSiteDirectory,
  writeGeneratedFile,
  writeGeneratedFiles,
};
