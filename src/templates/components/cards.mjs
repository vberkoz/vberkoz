import { escapeAttr, escapeHtml } from "../../lib/html.mjs";
import { renderIcon } from "./icons.mjs";

function renderButtonLink(href, label, iconName, extraClass = "") {
  const icon = iconName ? renderIcon(iconName, "w-4 h-4") : "";
  return `<a href="${href}" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${extraClass}">${icon}${escapeHtml(label)}</a>`;
}

function renderTechTag(label) {
  return `<span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">${escapeHtml(label)}</span>`;
}

function renderProjectCard(project) {
  const externalLinks = [];
  if (project.sourceUrl) {
    externalLinks.push(
      `<a href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-muted-foreground rounded-md p-1 hover:text-primary hover:bg-accent" aria-label="View source">${renderIcon("github", "w-4.5 h-4.5")}</a>`
    );
  }
  if (project.liveUrl) {
    externalLinks.push(
      `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-muted-foreground rounded-md p-1 hover:text-primary hover:bg-accent" aria-label="Open site">${renderIcon("arrow-right", "w-4.5 h-4.5")}</a>`
    );
  }
  return `<article class="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
    <div class="px-6 py-6">
      <div class="flex justify-between items-start">
        <div>
          <h2 class="text-xl font-semibold">
            ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="hover:underline">${escapeHtml(project.title)}</a>` : `<span>${escapeHtml(project.title)}</span>`}
          </h2>
          <p class="text-sm text-muted-foreground mt-1">${escapeHtml(project.year)}</p>
        </div>
        <div class="flex space-x-1">${externalLinks.join("")}</div>
      </div>
      <div class="mt-4">
        <p class="text-muted-foreground mb-4">${escapeHtml(project.description)}</p>
        <div class="flex flex-wrap gap-2">${project.technologies.map((technology) => renderTechTag(technology)).join("")}</div>
      </div>
    </div>
  </article>`;
}

function renderToolCard(tool) {
  const externalLinks = [];
  if (tool.sourceUrl) {
    externalLinks.push(
      `<a href="${tool.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-muted-foreground rounded-md p-1 hover:text-primary hover:bg-accent" aria-label="View source">${renderIcon("github", "w-4.5 h-4.5")}</a>`
    );
  }
  if (tool.liveUrl) {
    externalLinks.push(
      `<a href="${tool.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-muted-foreground rounded-md p-1 hover:text-primary hover:bg-accent" aria-label="Open site">${renderIcon("arrow-right", "w-4.5 h-4.5")}</a>`
    );
  }
  return `<article class="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
    <div class="px-6 py-6">
      <div class="flex justify-between items-start">
        <div>
          <h2 class="text-xl font-semibold">
            ${tool.liveUrl ? `<a href="${tool.liveUrl}" target="_blank" rel="noopener noreferrer" class="hover:underline">${escapeHtml(tool.title)}</a>` : `<span>${escapeHtml(tool.title)}</span>`}
          </h2>
          <p class="text-sm text-muted-foreground mt-1">${escapeHtml(tool.year)}</p>
        </div>
        <div class="flex space-x-1">${externalLinks.join("")}</div>
      </div>
      <div class="mt-4">
        <p class="text-muted-foreground mb-4">${escapeHtml(tool.description)}</p>
        <div class="flex flex-wrap gap-2">${tool.technologies.map((technology) => renderTechTag(technology)).join("")}</div>
      </div>
    </div>
  </article>`;
}

export { renderButtonLink, renderProjectCard, renderToolCard, renderTechTag };
