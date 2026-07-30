import { escapeAttr, escapeHtml } from "../../lib/html.mjs";
import { renderIcon } from "./icons.mjs";

function renderButtonLink(href, label, iconName, extraClass = "") {
  const icon = iconName ? renderIcon(iconName, "w-4 h-4") : "";
  return `<a href="${href}" class="button ${extraClass}">${escapeHtml(label)}${icon}</a>`;
}

function renderTechTag(label) {
  return `<span class="tag">${escapeHtml(label)}</span>`;
}

function renderProjectCard(project) {
  const externalLinks = [];
  if (project.sourceUrl) {
    externalLinks.push(
      `<a href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer" class="card-action" aria-label="View source for ${escapeAttr(project.title)}">${renderIcon("github", "w-4 h-4")}</a>`
    );
  }
  if (project.liveUrl) {
    externalLinks.push(
      `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="card-action" aria-label="Open ${escapeAttr(project.title)}">${renderIcon("arrow-right", "w-4 h-4")}</a>`
    );
  }
  return `<article class="work-card">
    <div class="card-heading">
      <div>
        <p class="card-meta">${escapeHtml(project.year)}${project.company ? ` · ${escapeHtml(project.company)}` : ""}</p>
        <h2 class="card-title">${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.title)}</a>` : `<span>${escapeHtml(project.title)}</span>`}</h2>
      </div>
      <div class="card-actions">${externalLinks.join("")}</div>
    </div>
    <p class="card-description">${escapeHtml(project.description)}</p>
    <div class="tags">${project.technologies.map((technology) => renderTechTag(technology)).join("")}</div>
  </article>`;
}

function renderToolCard(tool) {
  const externalLinks = [];
  if (tool.sourceUrl) {
    externalLinks.push(
      `<a href="${tool.sourceUrl}" target="_blank" rel="noopener noreferrer" class="card-action" aria-label="View source for ${escapeAttr(tool.title)}">${renderIcon("github", "w-4 h-4")}</a>`
    );
  }
  if (tool.liveUrl) {
    externalLinks.push(
      `<a href="${tool.liveUrl}" target="_blank" rel="noopener noreferrer" class="card-action" aria-label="Open ${escapeAttr(tool.title)}">${renderIcon("arrow-right", "w-4 h-4")}</a>`
    );
  }
  return `<article class="work-card">
    <div class="card-heading">
      <div>
        <p class="card-meta">${escapeHtml(tool.year)} · Open source</p>
        <h2 class="card-title">${tool.liveUrl ? `<a href="${tool.liveUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(tool.title)}</a>` : `<span>${escapeHtml(tool.title)}</span>`}</h2>
      </div>
      <div class="card-actions">${externalLinks.join("")}</div>
    </div>
    <p class="card-description">${escapeHtml(tool.description)}</p>
    <div class="tags">${tool.technologies.map((technology) => renderTechTag(technology)).join("")}</div>
  </article>`;
}

export { renderButtonLink, renderProjectCard, renderToolCard, renderTechTag };
