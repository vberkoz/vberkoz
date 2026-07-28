import { homePage } from "../../data/home.mjs";
import { escapeAttr, escapeHtml } from "../../lib/html.mjs";
import { renderIcon } from "../components/icons.mjs";
import { renderButtonLink } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderHomePage() {
  return renderSiteDocument({
    pathname: "/",
    ...homePage,
    content: `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <section class="flex flex-col items-center justify-center space-y-4 animate-slide-down">
          <img src="/vberkoz.jpg" alt="Profile Photo of Vasyl Berkoz" class="w-50 h-50 rounded-full object-cover shadow-lg">
          <h1 class="text-4xl md:text-5xl font-bold">Vasyl Berkoz</h1>
          <p class="text-xl md:text-2xl text-muted-foreground">Full-Stack Developer</p>
          <div class="flex justify-center gap-4 pt-4">
            <a href="mailto:vberkoz@gmail.com" class="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">${renderIcon("mail", "h-4 w-4")}vberkoz@gmail.com</a>
            <a href="https://www.linkedin.com/in/vasyl-berkoz-224a8bb0/" target="_blank" rel="noopener noreferrer" class="text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
          </div>
        </section>
        <section class="space-y-6 animate-slide-up">
          <h2 class="text-2xl font-semibold">Professional Summary</h2>
          <p class="text-muted-foreground leading-relaxed">${escapeHtml(homePage.summary)}</p>
        </section>
        <section class="space-y-6 animate-slide-up">
          <h2 class="text-2xl font-semibold">Technical Skills</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${homePage.skills
              .map(
                (skill) => `
                  <div class="space-y-2">
                    <h3 class="font-medium">${escapeHtml(skill.title)}</h3>
                    <p class="text-muted-foreground">${escapeHtml(skill.value)}</p>
                  </div>`
              )
              .join("")}
          </div>
        </section>
        <section class="space-y-6 animate-slide-up">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold">Recent Experience</h2>
            ${renderButtonLink("/projects", "View Projects", "arrow-right")}
          </div>
          <div class="space-y-8">
            ${homePage.experience
              .map(
                (entry) => `
                <div class="space-y-3 border-l-2 border-muted pl-6 relative">
                  <div class="absolute left-[-8px] top-1 w-3.5 h-3.5 bg-primary rounded-full"></div>
                  <div>
                    <h3 class="font-medium">${escapeHtml(entry.role)}</h3>
                    <p class="text-sm text-muted-foreground"><a href="${entry.companyUrl}" class="hover:underline" target="_blank">${escapeHtml(entry.company)}</a> | ${escapeHtml(entry.dateRange)}</p>
                  </div>
                  <p class="text-muted-foreground"><span class="highlight">${escapeHtml(entry.highlight)}</span> - ${escapeHtml(entry.body)}</p>
                </div>`
              )
              .join("")}
          </div>
        </section>
        <section class="space-y-6 animate-slide-up text-center">
          <h2 class="text-2xl font-semibold">Education</h2>
          <div>
            <h3 class="font-medium">Bachelor's Degree in Computer Science</h3>
            <p class="text-muted-foreground">Yuriy Fedkovych Chernivtsi National University | 2001 - 2006</p>
          </div>
        </section>
        <section class="space-y-6 animate-slide-up text-center">
          <h2 class="text-2xl font-semibold">Languages</h2>
          <div class="flex flex-wrap justify-center gap-6">
            <div><span class="font-medium">English</span><p class="text-sm text-muted-foreground">Proficient</p></div>
            <div><span class="font-medium">Ukrainian</span><p class="text-sm text-muted-foreground">Native</p></div>
            <div><span class="font-medium">Polish</span><p class="text-sm text-muted-foreground">B1 Level</p></div>
          </div>
        </section>
        <div class="flex justify-center pt-4">${renderButtonLink("/contact", "Get in touch", "")}</div>
      </div>
    `,
  });
}

export { renderHomePage };
