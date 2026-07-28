import { projectsPage } from "../../data/projects.mjs";
import { renderProjectCard } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderProjectsPage() {
  return renderSiteDocument({
    pathname: "/projects",
    ...projectsPage,
    content: `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <section class="text-center space-y-4 mb-12">
          <h1 class="text-4xl font-bold">Projects</h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">A selection of projects I've worked on throughout my career.</p>
        </section>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${projectsPage.items.map(renderProjectCard).join("")}
        </div>
      </div>
    `,
  });
}

export { renderProjectsPage };
