import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { GENERATED_SITE_DIR, PUBLIC_ASSETS_DIR } from "../config/paths.mjs";

async function resetGeneratedSiteDirectory() {
  await rm(GENERATED_SITE_DIR, { recursive: true, force: true });
  await mkdir(GENERATED_SITE_DIR, { recursive: true });
}

async function copyStaticSourceFiles() {
  await cp(PUBLIC_ASSETS_DIR, GENERATED_SITE_DIR, { recursive: true });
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
  copyStaticSourceFiles,
  resetGeneratedSiteDirectory,
  writeGeneratedFile,
  writeGeneratedFiles,
};
