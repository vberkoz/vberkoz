import { contactPage } from "../../data/contact.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderContactPage() {
  return renderSiteDocument({
    pathname: "/contact",
    ...contactPage,
    content: `
      <div class="page">
        <section class="section-heading">
          <p class="eyebrow">Get in touch</p>
          <h1>Let’s make something useful.</h1>
          <p class="section-copy">Have a product to build, a frontend system to improve, or an interesting technical problem? Send me a note.</p>
        </section>
        <div class="panel-grid">
          <section class="panel info-card" aria-labelledby="contact-channels">
            <h2 id="contact-channels">Contact channels</h2>
            <div>
              <p>
                <strong>Email</strong>
                <a href="mailto:vberkoz@gmail.com">vberkoz@gmail.com</a>
              </p>
              <p>
                <strong>LinkedIn</strong>
                <a href="https://www.linkedin.com/in/vasyl-berkoz-224a8bb0/" target="_blank" rel="noopener noreferrer">linkedin.com/in/vasyl-berkoz</a>
              </p>
              <p>
                <strong>GitHub</strong>
                <a href="https://github.com/vberkoz" target="_blank" rel="noopener noreferrer">github.com/vberkoz</a>
              </p>
            </div>
          </section>
          <section class="panel info-card" aria-labelledby="languages-title">
            <h2 id="languages-title">Languages</h2>
            <ul>
              <li><strong>English</strong> — Proficient</li>
              <li><strong>Ukrainian</strong> — Native</li>
              <li><strong>Polish</strong> — B1 level</li>
            </ul>
          </section>
        </div>
      </div>
    `,
  });
}

export { renderContactPage };
