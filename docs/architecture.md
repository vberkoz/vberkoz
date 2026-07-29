# Site architecture

This document explains how the site is built. For the faster "where should I edit?" answer, start with `AGENTS.md` and `docs/file-ownership.md`.

## Build flow

```text
content/ + src/config/ + src/data/ + src/styles/ + public/
                       |
                       v
                scripts/build.mjs
                       |
                    src/build/
                       |
          src/lib/ + src/render/ + src/templates/
                       |
                       v
                    dist/
                       |
                       v
                 scripts/deploy.sh
                       |
                       v
       infra/cloudformation/site.yaml + AWS
```

## Directory responsibilities

### `content/`

Human-authored content. `posts/` contains recursively discovered posts, `pages/` contains explicitly loaded document pages, and `shared/` contains reusable records such as authors. The canonical schemas and asset rules are documented in `content/README.md` and enforced by `src/content/schema.mjs`.

### `public/`

Static browser assets copied unchanged to `dist/`. Use subdirectories such as `images/`, `fonts/`, or `verification/` as each asset class grows.

### `src/data/`

Structured site content consumed by templates. Navigation, biography, contact metadata, projects, and tools each have a focused module.

### `src/config/`

Shared constants with repository-wide meaning. `site.mjs` owns site identity, canonical URL, and analytics identifiers; `paths.mjs` owns absolute filesystem locations and watch inputs.

### `src/build/`

The explicit build pipeline. `load-content.mjs` performs source reads, `create-generated-files.mjs` converts loaded content into pure generated-file descriptors, `write-generated-files.mjs` owns all generated filesystem mutations, and the remaining modules orchestrate build and watch behavior.

### `src/lib/`

Small reusable helpers that do not own pages or deployment. Helpers should be deterministic and have no build entry-point side effects.

### `src/render/`

Source-to-source transformations. Markdown parsing belongs here; future renderers for feeds, search indexes, or other content formats should be separate modules in this directory.

### `src/templates/`

Pure HTML composition organized into `layouts/`, reusable `components/`, and one module per page or page family under `pages/`. `index.mjs` is the stable public export surface.

### `src/styles/`

Editable style sources. Third-party or precompiled styles live under `src/styles/vendor/`; generated build output belongs in `dist/`, not beside source CSS.

### `scripts/`

Stable executable adapters. `build.mjs`, `serve.mjs`, and `deploy.sh` are invoked through `package.json`; reusable build and application logic remains under `src/`. The current production deploy script publishes into an existing CloudFront distribution and S3 origin rather than provisioning new infrastructure.

### `infra/`

Infrastructure as code, organized by provider or tool. The current AWS CloudFormation stack is `infra/cloudformation/site.yaml`.

### `docs/`

Architecture, operations, schemas, and planning material. Documentation is not deployed as site content unless explicitly wired into the builder.

### `dist/`

Disposable generated output. A build starts by deleting and recreating this directory.

## Build module flow

```text
scripts/build.mjs
  -> src/build/build-site.mjs
       -> loadSiteContent()          # filesystem reads
       -> createGeneratedSiteFiles() # pure content-to-file planning
            -> src/render/           # Markdown and sitemap transforms
            -> src/templates/        # pure HTML composition
       -> writeGeneratedFiles()      # filesystem writes under dist/
```

- `src/build/read-markdown.mjs` is the only Markdown file reader.
- `src/content/schema.mjs` validates allowed fields, required metadata, date ordering, image paths, and author references.
- `src/build/load-content.mjs` creates the normalized in-memory content model.
- `src/build/create-generated-files.mjs` returns `{ relativePath, contents }` descriptors and performs no filesystem writes.
- `src/build/write-generated-files.mjs` owns output cleanup, asset copying, directory creation, and generated file writes.
- `src/build/watch-site.mjs` owns rebuild scheduling; `scripts/build.mjs` only selects build or watch mode.
- `src/templates/index.mjs` is the stable page-template export surface.

## Artifact policy

| Path | Classification | Git policy |
| --- | --- | --- |
| `dist/` | Generated HTML, CSS, XML, and copied assets produced by `scripts/build.mjs` | Ignored; safe to delete and rebuild |
| `.astro/`, `.vite/`, `.cache/` | Framework and tool caches | Ignored; safe to delete |
| `node_modules/` | Installed dependencies | Ignored; recreate with `npm ci` |
| `.DS_Store`, `Thumbs.db`, logs, editor swap files | Local transient metadata | Ignored; safe to delete |
| `package-lock.json` | npm-generated dependency lock | Intentionally checked in as reproducible-install source of truth |
| `src/styles/vendor/tailwind-utilities.css` | Precompiled Tailwind utility bundle | Intentionally checked in until a reproducible Tailwind compilation step is restored |
| `public/google6b40ddc8b583d931.html` | Provider-issued site verification asset | Intentionally checked in and copied unchanged to `dist/` |

No generated output should be written outside `dist/`. Vendored or provider-issued files that must be retained belong under an explicitly named source directory and must be listed in this policy.

## Extension rules

- New post types: add `content/<type>/`, a focused loader, and templates for that type.
- New pages: add the page template under `src/templates/`, then register one output route in `scripts/build.mjs`.
- New build products: add a renderer under `src/render/` and write only beneath `dist/`.
- New tooling: expose a stable command in `package.json`; keep the executable adapter in `scripts/` and reusable logic in `src/`.

## Validation workflow

Use the narrowest command that proves the change:

- `npm run content:check` after editing frontmatter, shared authors, or content schema rules.
- `npm run build` after changing Markdown bodies, templates, render logic, styles, public assets, site metadata, or build orchestration.
- `npm run preview` when you need to inspect the generated site in a browser.
- `npm run dev` while iterating on repeated content or template edits.
