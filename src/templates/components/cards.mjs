import { escapeAttr, escapeHtml } from "../../lib/html.mjs";

function renderButtonLink(href, label) {
  return `<a class="button" href="${href}">${escapeHtml(label)}</a>`;
}

function renderTechTag(label) {
  return `<span>${escapeHtml(label)}</span>`;
}

function renderActionLink(href, label, icon, ariaLabel) {
  const iconMarkup = icon === "github"
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 7.99c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.6c0 .26.18.57.69.47A10 10 0 0 0 12 2Z"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5h5v5M19 5l-9 9M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4"/></svg>`;
  return `<a class="card-action" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(ariaLabel)}">${iconMarkup}<span>${escapeHtml(label)}</span></a>`;
}

function renderProjectCard(project) {
  const externalLinks = [];
  if (project.sourceUrl) {
    externalLinks.push(renderActionLink(project.sourceUrl, "GitHub", "github", `View ${project.title} source on GitHub`));
  }
  if (project.liveUrl) {
    externalLinks.push(renderActionLink(project.liveUrl, "Open", "link", `Open ${project.title} live site`));
  }
  return `<article class="panel info-card">
    <p class="eyebrow">${escapeHtml(project.year)}${project.company ? ` · ${escapeHtml(project.company)}` : ""}</p>
    <h2>${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.title)}</a>` : escapeHtml(project.title)}</h2>
    <p>${escapeHtml(project.description)}</p>
    <p class="tag-list">${project.technologies.map((technology) => renderTechTag(technology)).join("")}</p>
    <p class="card-links">${externalLinks.join("")}</p>
  </article>`;
}

function renderToolCard(tool) {
  const externalLinks = [];
  if (tool.sourceUrl) {
    externalLinks.push(renderActionLink(tool.sourceUrl, "GitHub", "github", `View ${tool.title} source on GitHub`));
  }
  if (tool.liveUrl) {
    externalLinks.push(renderActionLink(tool.liveUrl, "Open", "link", `Open ${tool.title} live site`));
  }
  return `<article class="panel info-card">
    <p class="eyebrow">${escapeHtml(tool.year)} · Open source</p>
    <h2>${tool.liveUrl ? `<a href="${tool.liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(tool.title)}</a>` : escapeHtml(tool.title)}</h2>
    <p>${escapeHtml(tool.description)}</p>
    <p class="tag-list">${tool.technologies.map((technology) => renderTechTag(technology)).join("")}</p>
    <p class="card-links">${externalLinks.join("")}</p>
  </article>`;
}

export { renderButtonLink, renderProjectCard, renderToolCard, renderTechTag };
