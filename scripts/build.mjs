import { buildSite } from "../src/build/build-site.mjs";
import { watchSite } from "../src/build/watch-site.mjs";

const isWatchMode = process.argv.includes("--watch");
const runSelectedBuildMode = isWatchMode ? watchSite : buildSite;

runSelectedBuildMode().catch((error) => {
  console.error(error);
  process.exit(1);
});
