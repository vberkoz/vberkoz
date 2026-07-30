import { homePage } from "../../data/home.mjs";
import { escapeHtml } from "../../lib/html.mjs";
import { renderButtonLink } from "../components/cards.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderHomePage() {
  return renderSiteDocument({
    pathname: "/",
    ...homePage,
    content: `
      <div class="page-shell">
        <section class="hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Frontend systems · Full-stack delivery</p>
            <h1 class="display-title">I build useful software for the web.</h1>
            <p class="lead">React-first product engineering, practical Node.js backends, and AWS infrastructure—designed as one coherent system.</p>
            <div class="hero-actions">
              ${renderButtonLink("/projects", "Explore my work", "arrow-right", "button-primary")}
              ${renderButtonLink("/contact", "Start a conversation", "")}
            </div>
          </div>
          <aside class="profile-panel" aria-label="About Vasyl Berkoz">
            <img src="/vberkoz.jpg" alt="Vasyl Berkoz" class="profile-image">
            <div class="profile-meta">
              <strong>Vasyl Berkoz</strong>
              <span>Full-Stack Developer · Ukraine</span>
            </div>
          </aside>
        </section>

        <section class="section" aria-labelledby="summary-title">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Profile</p>
              <h2 class="section-title" id="summary-title">From interface to infrastructure.</h2>
            </div>
          </div>
          <div class="summary-grid">
            <div class="panel">
              <div class="stats-grid">
                <div class="stat"><strong>10+</strong><span>core technologies</span></div>
                <div class="stat"><strong>3</strong><span>delivery surfaces</span></div>
                <div class="stat"><strong>AWS</strong><span>cloud experience</span></div>
              </div>
            </div>
            <div class="panel">
              <p class="summary-copy">${escapeHtml(homePage.summary)}</p>
            </div>
          </div>
        </section>

        <section class="section" aria-labelledby="skills-title">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Capabilities</p>
              <h2 class="section-title" id="skills-title">A focused, modern toolkit.</h2>
            </div>
          </div>
          <div class="skill-grid">
            ${homePage.skills
              .map(
                (skill) => `
                  <article class="skill-item">
                    <h3>${escapeHtml(skill.title)}</h3>
                    <p>${escapeHtml(skill.value)}</p>
                  </article>`
              )
              .join("")}
          </div>
        </section>

        <section class="section" aria-labelledby="experience-title">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Experience</p>
              <h2 class="section-title" id="experience-title">Recent product work.</h2>
            </div>
            ${renderButtonLink("/projects", "View all projects", "arrow-right")}
          </div>
          <div class="timeline">
            ${homePage.experience
              .map(
                (entry) => `
                <article class="timeline-item">
                  <div class="timeline-meta">${escapeHtml(entry.dateRange)}</div>
                  <div class="timeline-body">
                    <h3>${escapeHtml(entry.role)} · <a href="${entry.companyUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(entry.company)}</a></h3>
                    <p><strong>${escapeHtml(entry.highlight)}</strong> — ${escapeHtml(entry.body)}</p>
                  </div>
                </article>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `,
  });
}

export { renderHomePage };
