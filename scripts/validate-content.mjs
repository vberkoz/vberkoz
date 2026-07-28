import { loadSiteContent } from "../src/build/load-content.mjs";

loadSiteContent()
  .then(({ authors, posts }) => {
    console.log(`Content valid: ${posts.length} posts, ${Object.keys(authors).length} authors`);
  })
  .catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
