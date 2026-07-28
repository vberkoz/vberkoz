import { createGeneratedSiteFiles } from "./create-generated-files.mjs";
import { loadSiteContent } from "./load-content.mjs";
import {
  copyStaticSourceFiles,
  resetGeneratedSiteDirectory,
  writeGeneratedFiles,
} from "./write-generated-files.mjs";

async function buildSite() {
  await resetGeneratedSiteDirectory();
  await copyStaticSourceFiles();

  const siteContent = await loadSiteContent();
  const generatedFiles = createGeneratedSiteFiles(siteContent);
  await writeGeneratedFiles(generatedFiles);
}

export { buildSite };
