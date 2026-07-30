import { contactPage } from "../../data/contact.mjs";
import { renderIcon } from "../components/icons.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderContactPage() {
  return renderSiteDocument({
    pathname: "/contact",
    ...contactPage,
    content: `
      <div class="page-shell">
        <section class="page-header">
          <p class="eyebrow">Get in touch</p>
          <h1 class="page-title">Let’s make something useful.</h1>
          <p class="page-intro">Have a product to build, a frontend system to improve, or an interesting technical problem? Send me a note.</p>
        </section>
        <div class="contact-grid">
          <section class="contact-card" aria-labelledby="contact-channels">
            <h2 id="contact-channels">Contact channels</h2>
            <div class="contact-list">
              <div class="contact-row">
                <span class="contact-icon">${renderIcon("mail", "h-4 w-4")}</span>
                <div><strong>Email</strong><a href="mailto:vberkoz@gmail.com">vberkoz@gmail.com</a></div>
              </div>
              <div class="contact-row">
                <span class="contact-icon">${renderIcon("linkedin", "h-4 w-4")}</span>
                <div><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/vasyl-berkoz-224a8bb0/" target="_blank" rel="noopener noreferrer">linkedin.com/in/vasyl-berkoz</a></div>
              </div>
              <div class="contact-row">
                <span class="contact-icon">${renderIcon("github", "h-4 w-4")}</span>
                <div><strong>GitHub</strong><a href="https://github.com/vberkoz" target="_blank" rel="noopener noreferrer">github.com/vberkoz</a></div>
              </div>
            </div>
          </section>
          <section class="contact-card" aria-labelledby="languages-title">
            <h2 id="languages-title">Languages</h2>
            <div class="language-list">
              <div class="language-row"><strong>English</strong><span>Proficient</span></div>
              <div class="language-row"><strong>Ukrainian</strong><span>Native</span></div>
              <div class="language-row"><strong>Polish</strong><span>B1 level</span></div>
            </div>
          </section>
        </div>
      </div>
    `,
  });
}

export { renderContactPage };
