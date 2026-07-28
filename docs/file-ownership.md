# File ownership

This is the quick "what owns what" map for agents and humans. If you are about to edit a file and are not sure whether it is source, generated output, content, or infrastructure, start here.

## Core rule

Only `content/`, `public/`, `src/`, `scripts/`, `infra/`, and `docs/` should matter during normal work. `dist/` is generated output. `node_modules/`, `.astro/`, caches, and OS metadata are disposable local state.

## Ownership by folder

| Path | Owns | Typical edits | Avoid |
| --- | --- | --- | --- |
| `content/posts/` | Authored posts | Markdown body and post frontmatter | Rendering logic, assets, route wiring |
| `content/pages/` | Authored standalone pages | Markdown body and page frontmatter | Assuming a new file creates a route automatically |
| `content/shared/` | Reusable content records | Authors and future shared records | Page-specific copy |
| `public/` | Static assets copied unchanged | Images, favicons, verification files | Generated output or transformed source |
| `src/config/` | Global constants and path definitions | Site metadata, canonical URL, watched paths | Page-specific data |
| `src/data/` | Structured site data | Navigation, home, contact, project, tool records | Markdown post bodies or rendering helpers |
| `src/content/schema.mjs` | Content validation contract | Frontmatter rules and content discovery constraints | HTML rendering or filesystem writes |
| `src/build/` | Build pipeline with side effects | Loading content, planning outputs, writing `dist/`, watch mode | Presentation logic mixed into file writing |
| `src/render/` | Pure transforms | Markdown rendering, sitemap generation | Direct file writes |
| `src/templates/layouts/` | Shared page shell | Head tags, wrappers, global layout | Content loading |
| `src/templates/components/` | Shared view fragments | Cards, icons, reusable markup pieces | Route planning |
| `src/templates/pages/` | Route-specific HTML composition | Page templates for home, post archive, projects, contact, tools, static pages | Filesystem reads/writes |
| `src/lib/` | Pure reusable helpers | Date formatting, slug logic, HTML escaping | Build orchestration |
| `src/styles/` | Authored styles | Global and Markdown styles | Built CSS artifacts |
| `src/styles/vendor/` | Intentionally checked-in vendor CSS | Updating documented vendored assets | Hand-authored site styles if a normal source file would work |
| `scripts/` | Stable executable entry points | Build, preview, deploy, content-check wrappers | Large reusable business logic |
| `infra/` | Deployment infrastructure | CloudFormation and future infra definitions | Site templates or content |
| `docs/` | Repo operating knowledge | Architecture, ownership, migration notes | Deployed site pages unless explicitly wired in |
| `dist/` | Generated site output | Inspect only | Manual edits |

## Common decisions

- New post: `content/posts/`
- New static policy/about page body: `content/pages/`
- New author or shared content record: `content/shared/`
- New page route markup: `src/templates/pages/`
- New shared card/icon fragment: `src/templates/components/`
- New Markdown or output transform: `src/render/`
- New helper used in multiple modules: `src/lib/`
- New site-wide constant: `src/config/`
- New structured project/tool/contact data: `src/data/`
- New build step with filesystem side effects: `src/build/`
- New image or favicon: `public/`
- New deploy behavior: `scripts/deploy.sh` or `infra/`

## Safe change checklist

1. Pick the owning folder first.
2. Keep authored content out of `src/` unless it is structured code data under `src/data/`.
3. Keep file IO in `src/build/` and pure logic elsewhere.
4. Rebuild after changes that affect output.
5. Update this file or `AGENTS.md` if ownership rules change.
