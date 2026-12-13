import { homePage } from "../../data/home.mjs";
import { escapeHtml } from "../../lib/html.mjs";
import { renderButtonLink } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderHomePage() {
  return renderSiteDocument({
    pathname: "/",
    ...homePage,
    content: `
      <div class="page">
        <section class="hero section-stack">
          <div class="hero-copy">
          <p class="eyebrow">Frontend systems · Full-stack delivery</p>
          <h1>I build useful software for the web.</h1>
          <p class="lead">React-first product engineering, practical Node.js backends, and AWS infrastructure—designed as one coherent system.</p>
          <p class="hero-actions">${renderButtonLink("/projects", "Explore my work")} ${renderButtonLink("/contact", "Start a conversation")}</p>
          </div>
          <aside class="panel profile-card" aria-label="About Vasyl Berkoz">
            <img src="/vberkoz.jpg" alt="Vasyl Berkoz">
            <div><p class="eyebrow">Based in Ukraine</p><p><strong>Vasyl Berkoz</strong><br>Full-Stack Developer</p></div>
          </aside>
        </section>

        <section class="section-stack" aria-labelledby="summary-title">
          <div class="section-heading"><p class="eyebrow">Profile</p>
          <h2 id="summary-title">From interface to infrastructure.</h2>
          <p class="section-copy">${escapeHtml(homePage.summary)}</p></div>
          <div class="stats-grid">
          <ul>
            <li><strong>10+</strong> core technologies</li>
            <li><strong>3</strong> delivery surfaces</li>
            <li><strong>AWS</strong> cloud experience</li>
          </ul>
          </div>
        </section>

        <section class="section-stack" aria-labelledby="skills-title">
          <div class="section-heading"><p class="eyebrow">Capabilities</p>
          <h2 id="skills-title">A focused, modern toolkit.</h2>
          </div><div class="cards-grid">${homePage.skills.map((skill) => `<article class="panel info-card"><h3>${escapeHtml(skill.title)}</h3><p>${escapeHtml(skill.value)}</p></article>`).join("")}</div>
        </section>

        <section class="section-stack" aria-labelledby="experience-title">
          <div class="section-heading"><p class="eyebrow">Experience</p>
          <h2 id="experience-title">Recent product work.</h2>
          <p>${renderButtonLink("/projects", "View all projects")}</p></div>
          <div class="cards-grid experience-grid">${homePage.experience.map((entry) => `<article class="panel info-card"><p class="eyebrow">${escapeHtml(entry.dateRange)}</p><h3>${escapeHtml(entry.role)}</h3><p><a href="${entry.companyUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(entry.company)}</a></p><p><strong>${escapeHtml(entry.highlight)}</strong> — ${escapeHtml(entry.body)}</p></article>`).join("")}</div>
        </section>
      </div>
    `,
  });
}

export { renderHomePage };
