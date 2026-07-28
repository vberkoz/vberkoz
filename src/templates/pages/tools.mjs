import { toolsPage } from "../../data/tools.mjs";
import { renderToolCard } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderToolsPage() {
  return renderSiteDocument({
    pathname: "/tools",
    ...toolsPage,
    content: `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <section class="text-center space-y-4 mb-12 animate-slide-down">
          <h1 class="text-4xl font-bold">Tools</h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">Online tools I created to help myself and others with daily tasks.</p>
        </section>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
          ${toolsPage.items.map(renderToolCard).join("")}
        </div>
      </div>
    `,
  });
}

export { renderToolsPage };
