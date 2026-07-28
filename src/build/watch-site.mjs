import { watch } from "node:fs";
import { WATCHED_SOURCE_DIRECTORIES } from "../config/paths.mjs";
import { buildSite } from "./build-site.mjs";

const REBUILD_DEBOUNCE_MS = 100;

function reportBuildError(error) {
  console.error(error);
  process.exitCode = 1;
}

async function watchSite() {
  await buildSite();
  let rebuildTimer = null;

  for (const directory of WATCHED_SOURCE_DIRECTORIES) {
    try {
      const directoryWatcher = watch(directory, { recursive: true }, () => {
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(() => buildSite().catch(reportBuildError), REBUILD_DEBOUNCE_MS);
      });
      directoryWatcher.on("error", reportBuildError);
    } catch (error) {
      console.warn(`Watch not enabled for ${directory}:`, error.message);
    }
  }

  console.log("Watching for changes...");
  await new Promise(() => {});
}

export { REBUILD_DEBOUNCE_MS, watchSite };
