# Agent Guide

This repository builds a static site with a custom Node-based generator. The safe editing goal is simple: content lives in `content/`, rendering logic lives in `src/`, stable commands live in `scripts/`, deploy logic lives in `infra/` and `scripts/deploy.sh`, and generated output lives only in `dist/`.

If you are new to the repo, you should be able to orient in under 5 minutes by reading:

1. `AGENTS.md` for edit rules and the quick ownership map.
2. `README.md` for stable commands and the repo overview.
3. `docs/file-ownership.md` for folder-by-folder ownership.
4. `docs/naming-conventions.md` for the shared naming vocabulary and explicit exceptions.
5. `docs/architecture.md` for the build flow and extension points.

## 5-minute repo map

- `content/` is the main human-editable surface for posts, pages, and shared records.
- `public/` holds static files copied to the built site unchanged.
- `src/config/` owns global constants and filesystem path definitions.
- `src/data/` owns structured site data that is authored as code rather than Markdown.
- `src/build/` owns filesystem reads, route planning, output planning, writing `dist/`, and watch mode orchestration.
- `src/render/` owns pure source-to-source transforms such as Markdown rendering and sitemap generation.
- `src/templates/` owns pure HTML composition for layouts, components, and individual page families.
- `src/lib/` owns reusable side-effect-free helpers.
- `src/styles/` owns editable source styles; `src/styles/vendor/` is reserved for intentionally checked-in vendor CSS.
- `scripts/` exposes stable entry points for build, preview, content validation, and deploy.
- `infra/` owns deployment infrastructure definitions.
- `docs/` explains the repo; it is not deployed unless the build is explicitly taught to do that.
- `dist/` is disposable generated output and must never be treated as source of truth.

## File ownership map

- `content/posts/`: authored posts. One Markdown file becomes one public post route.
- `content/pages/`: standalone authored Markdown pages. Adding a file here does not create a route by itself.
- `content/shared/`: reusable content records, currently `authors.yaml`.
- `public/`: browser-served assets and verification files with no build-time transformation.
- `src/config/site.mjs`: canonical site identity, metadata defaults, analytics settings.
- `src/config/paths.mjs`: absolute paths and watched source locations.
- `src/data/*.mjs`: structured portfolio data such as navigation, home, contact, projects, and tools.
- `src/content/schema.mjs`: source-of-truth content schema and validation rules.
- `src/build/*.mjs`: build orchestration, content loading, output planning, file writing, and watch mode.
- `src/render/*.mjs`: rendering transforms only; no filesystem writes.
- `src/templates/layouts/`: document shell and page framing.
- `src/templates/components/`: reusable page fragments.
- `src/templates/pages/`: one module per page or page family.
- `src/lib/*.mjs`: deterministic shared helpers.
- `src/styles/*.css`: authored styles.
- `scripts/build.mjs`: stable build/watch entry point.
- `scripts/serve.mjs`: serves `dist/` for local preview.
- `scripts/validate-content.mjs`: metadata and content-model sanity checks.
- `scripts/deploy.sh`: deployment orchestration only.

## Where to put new work

- Add a new post in `content/posts/`.
- Add a new static Markdown page in `content/pages/`, then register its route in the build.
- Add shared authorable records in `content/shared/`.
- Add content images in `public/images/content/<slug>/`.
- Add structured non-Markdown site data in a focused module under `src/data/`.
- Add a reusable helper in `src/lib/` if it has no side effects and does not belong to one page family.
- Add a renderer in `src/render/` if it transforms content but should not touch the filesystem.
- Add a page template in `src/templates/pages/` if it owns route-specific HTML.
- Add layout chrome in `src/templates/layouts/` and shared fragments in `src/templates/components/`.
- Add build orchestration in `src/build/` only when the change truly involves reading sources, planning outputs, or writing files.
- Add source styles in `src/styles/`.
- Add executable wrappers in `scripts/`; keep reusable logic in `src/`.

## Edit rules

- Keep source and generated files separate. Never hand-edit `dist/`.
- Keep filesystem side effects inside `src/build/` and `scripts/`.
- Keep templates and renderers pure so agents can reason about them safely.
- Prefer explicit modules with one responsibility over multi-purpose files.
- Centralize repo-wide constants in `src/config/`.
- Do not add new authored content under `src/`; authored content belongs in `content/` or `public/`.
- Do not add generated output beside source files.
- Treat `.astro/`, `node_modules/`, caches, logs, and OS metadata as disposable local state.

## Change checklist

1. Identify the edit surface before changing files: content, data, templates, render, build, styles, or deploy.
2. Confirm whether the change belongs in `content/`, `public/`, `src/`, `scripts/`, or `infra/`.
3. Keep pure logic separate from file IO when touching build code.
4. Update docs if you add a new folder, entry point, or authoring rule.
5. Run the smallest relevant validation commands before handing off.

## Validation commands

- `npm run content:check`: validate frontmatter, authors, dates, image paths, and duplicate slugs.
- `npm run build`: rebuild `dist/` from source of truth.
- `npm run dev`: watch source files and rebuild on change.
- `npm run preview`: serve `dist/` locally for browser verification.
- `npm run deploy`: build and deploy the generated site to AWS.

## Generated and local-only paths

- Never edit `dist/`; the build recreates it.
- Never treat `.astro/`, `node_modules/`, `.DS_Store`, or editor temp files as source.
- Do not copy generated HTML, XML, or CSS back into source directories.
- If a file looks generated but must stay checked in, document it in `docs/architecture.md`.
