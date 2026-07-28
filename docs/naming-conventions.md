# Naming conventions

This repository uses a small set of naming rules so humans and AI agents can search and edit safely without inferring meaning from context.

## Preferred vocabulary

- Use `post` for the content type.
- Use `blog` only for the public archive route at `/blog`.
- Use `page` for route-level documents.
- Use `generated` for build artifacts written to `dist/`.
- Use `render*` for functions that return HTML or text output.
- Use `load*` for functions that read and normalize source data.
- Use `validate*` for schema and metadata checks.
- Use `*Dir` or `*Path` suffixes for filesystem constants.
- Use `seo` for search and social metadata, with nested keys such as `title`, `description`, and optional `type`.
- Use explicit structured data names such as `liveUrl`, `sourceUrl`, `technologies`, `companyUrl`, and `dateRange`.

## File naming

- Use kebab-case for filenames and folders.
- Prefer verb-noun filenames for build modules, such as `load-content.mjs` and `create-generated-files.mjs`.
- Prefer route or page-purpose filenames for page templates, such as `blog-archive.mjs`, `post-page.mjs`, and `privacy-policy.mjs`.

## Intentional exceptions

- The public archive route stays `/blog` even though the content type is called `post`. This preserves the current public navigation and avoids mixing route migration work into ordinary content edits.
- Individual article routes stay `/posts/<slug>/`. The repo deliberately separates the archive route name from the entry route name.
- Existing post filenames double as published slugs and are intentionally stable. Do not rename them unless the task explicitly includes redirects or URL migration.
- `src/styles/vendor/tailwind-utilities.css` keeps the vendor-oriented filename because it is an intentionally checked-in third-party style artifact, not hand-authored site CSS.
- `public/google6b40ddc8b583d931.html` keeps the provider-issued filename because external verification depends on it.
