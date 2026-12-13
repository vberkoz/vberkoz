# Vasyl Berkoz

Frontend-focused full-stack developer specializing in modern web applications. I build scalable UIs using **React, TanStack, and Vite,** and have experience with back-end technologies like **Node.js, Express.js, and NestJS**. My work on projects in logistics, healthcare, and e-commerce leverages **AWS infrastructure** to deliver robust solutions.

🚀 [vberkoz.com](https://vberkoz.com/)
📧 vberkoz@gmail.com
💼 [LinkedIn](https://www.linkedin.com/in/vasyl-berkoz-224a8bb0/)
📷 [Instagram](https://www.instagram.com/vasylberkoz/)

## Deployment

This site is published with [`scripts/deploy.sh`](scripts/deploy.sh).
The script uses `AWS_PROFILE` (default: `basil`), resolves the existing production CloudFront distribution by the `vberkoz.com` alias, syncs the generated `dist/` output into that distribution's S3 origin bucket, and then creates a CloudFront invalidation.
[`infra/cloudformation/site.yaml`](infra/cloudformation/site.yaml) is retained as infrastructure reference, but the production deploy path does not create new infra.

Local builds use a custom Node generator:

- `npm run build` renders Markdown into static HTML in `dist/`
- `npm run content:check` validates frontmatter, dates, authors, and post slugs without writing output
- `npm run dev` rebuilds on file changes
- `npm run preview` serves the generated site from `dist/`
- `npm run deploy` builds and deploys the site to AWS

## Agent quickstart

If you are opening this repository for the first time, read these in order:

1. [`AGENTS.md`](AGENTS.md) for edit rules, ownership boundaries, and the change checklist.
2. [`docs/file-ownership.md`](docs/file-ownership.md) for a folder-by-folder ownership map.
3. [`docs/naming-conventions.md`](docs/naming-conventions.md) for the shared naming vocabulary and explicit exceptions.
4. [`docs/architecture.md`](docs/architecture.md) for the build flow and extension rules.
5. [`content/README.md`](content/README.md) before changing posts, pages, or shared content.

Use this quick routing rule:

- Change copy or metadata in `content/`.
- Change static assets in `public/`.
- Change structured data in `src/data/`.
- Change render logic in `src/render/`.
- Change page HTML in `src/templates/`.
- Change file IO and build orchestration in `src/build/`.
- Change stable commands in `scripts/`.
- Change deploy infrastructure in `infra/`.

## Repository map

- `content/` — human-authored posts, pages, and shared records; see `content/README.md`
- `public/` — static assets copied to the generated site unchanged
- `src/config/` — shared paths, site identity, URLs, and analytics constants
- `src/data/` — structured site data split by domain, such as navigation, projects, tools, and biography
- `src/build/` — content loading, output planning, filesystem writing, and watch orchestration
- `src/lib/` — framework-independent shared helpers
- `src/render/` — transformations such as Markdown to HTML
- `src/templates/` — focused page, component, and layout templates that produce final HTML
- `src/templates/` — semantic, classless HTML templates
- `scripts/` — stable build, preview, and deploy entry points
- `infra/` — deployment infrastructure definitions
- `docs/` — architecture, operating notes, and planning documents
- `dist/` — generated output; never edit it directly

## Validation

- `npm run content:check` validates content schema, dates, authors, image paths, and slug uniqueness.
- `npm run build` regenerates `dist/`.
- `npm run dev` rebuilds on file changes.
- `npm run preview` serves `dist/` locally for verification.
- `npm run deploy` builds and deploys the generated site to AWS.

See [`AGENTS.md`](AGENTS.md) for read/write boundaries, [`docs/file-ownership.md`](docs/file-ownership.md) for folder ownership, [`docs/naming-conventions.md`](docs/naming-conventions.md) for vocabulary and exceptions, and [`docs/architecture.md`](docs/architecture.md) for the build flow.
