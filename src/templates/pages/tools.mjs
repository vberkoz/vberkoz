import { toolsPage } from "../../data/tools.mjs";
import { renderToolCard } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderToolsPage() {
  return renderSiteDocument({
    pathname: "/tools",
    ...toolsPage,
    content: `
      <div class="page">
        <section class="section-heading">
          <p class="eyebrow">Independent products</p>
          <h1>Small tools, carefully made.</h1>
          <p class="section-copy">Focused utilities for extracting, transforming, cleaning, and safely sharing information on the web.</p>
        </section>
        <div class="cards-grid">
          ${toolsPage.items.map(renderToolCard).join("")}
        </div>
      </div>
    `,
  });
}

export { renderToolsPage };
