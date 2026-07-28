import { contactPage } from "../../data/contact.mjs";
import { renderButtonLink } from "../components/cards.mjs";
import { renderIcon } from "../components/icons.mjs";
import { renderSiteDocument } from "../layouts/site-shell.mjs";

function renderContactPage() {
  return renderSiteDocument({
    pathname: "/contact",
    ...contactPage,
    content: `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <section class="text-center space-y-4 mb-12 animate-slide-down">
          <h1 class="text-4xl font-bold">Contact Me</h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">Have a project in mind or just want to chat? Feel free to reach out through any of the channels below.</p>
        </section>
        <div class="max-w-2xl mx-auto animate-slide-up">
          <div class="space-y-10">
            <div>
              <h2 class="text-2xl font-semibold mb-6 text-center">Get in Touch</h2>
              <div class="space-y-6 bg-card p-8 rounded-lg border shadow-sm">
                <div class="flex items-center space-x-2">
                  ${renderIcon("mail", "h-6 w-6 mr-4 text-primary")}
                  <div><p class="font-medium">Email</p><a href="mailto:vberkoz@gmail.com" class="text-muted-foreground hover:text-foreground transition-colors">vberkoz@gmail.com</a></div>
                </div>
                <div class="flex items-center space-x-2">
                  ${renderIcon("linkedin", "h-6 w-6 mr-4 text-primary")}
                  <div><p class="font-medium">LinkedIn</p><a href="https://www.linkedin.com/in/vasyl-berkoz-224a8bb0/" class="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">linkedin.com/in/vasyl-berkoz</a></div>
                </div>
                <div class="flex items-center space-x-2">
                  ${renderIcon("github", "h-6 w-6 mr-4 text-primary")}
                  <div><p class="font-medium">GitHub</p><a href="https://github.com/vberkoz" class="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">github.com/vberkoz</a></div>
                </div>
              </div>
            </div>
            <div>
              <h2 class="text-2xl font-semibold mb-6 text-center">Languages</h2>
              <div class="grid grid-cols-3 gap-4 text-center bg-card p-8 rounded-lg border shadow-sm">
                <div class="space-y-2"><p class="font-medium">English</p><p class="text-muted-foreground">Proficient</p></div>
                <div class="space-y-2"><p class="font-medium">Ukrainian</p><p class="text-muted-foreground">Native</p></div>
                <div class="space-y-2"><p class="font-medium">Polish</p><p class="text-muted-foreground">B1 Level</p></div>
              </div>
            </div>
            <div class="flex justify-center pt-6">${renderButtonLink("/", "Back to Home", "arrow-left")}</div>
          </div>
        </div>
      </div>
    `,
  });
}

export { renderContactPage };
