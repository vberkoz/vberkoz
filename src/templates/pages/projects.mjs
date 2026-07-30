import { projectsPage } from "../../data/projects.mjs";
import { renderProjectCard } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderProjectsPage() {
  return renderSiteDocument({
    pathname: "/projects",
    ...projectsPage,
    content: `
      <div class="page-shell">
        <section class="page-header">
          <p class="eyebrow">Selected work</p>
          <h1 class="page-title">Products built to work in the real world.</h1>
          <p class="page-intro">A selection of web and mobile products across logistics, healthcare, finance, security, and e-commerce.</p>
        </section>
        <div class="work-grid">
          ${projectsPage.items.map(renderProjectCard).join("")}
        </div>
      </div>
    `,
  });
}

export { renderProjectsPage };
