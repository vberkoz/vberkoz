# Content authoring guide

This directory is the safe editing surface for site content. Content changes should not require edits under `src/templates/` or `src/render/`.

## Layout

- `posts/` — recursively discovered posts; every `.md` file becomes `/posts/<filename>/`
- `pages/` — static Markdown pages loaded explicitly by the build
- `shared/` — reusable records referenced by content, currently authors
- `public/images/content/` — deployable images referenced from content metadata or Markdown

Post filenames must be unique kebab-case slugs. Nested post folders are allowed for organization, but the public slug is still derived from the filename, so duplicate filenames are rejected.

Existing published post filenames are treated as public URL contracts. Do not rename a post file just to "improve" the slug unless the task explicitly includes a URL migration plan.

## Post schema

```yaml
---
title: A clear human-facing title
description: A concise summary used in listings and default metadata
publishedAt: '2026-07-28'
updatedAt: '2026-08-02' # optional; omit if the post has never been updated
authorId: vasyl-berkoz
seo: # optional; only include values that intentionally differ from title/description
  title: Search and social title
  description: Search and social description
  type: article
coverImage: # optional
  src: /images/content/example/cover.webp
  alt: Meaningful image description
---
```

Required fields are `title`, `description`, `publishedAt`, and `authorId`. Dates must use `YYYY-MM-DD`; `updatedAt` cannot precede `publishedAt`. `authorId` must exist in `shared/authors.yaml`. Unknown fields fail validation.

## Static page schema

```yaml
---
title: Privacy Policy
description: A concise page summary
publishedAt: '2026-07-27'
updatedAt: '2026-08-02' # optional
seo: # optional
  title: Alternate social title
  description: Alternate social description
  type: article
---
```

Static pages use the same naming and date rules but do not require an author. Adding a file under `pages/` does not create a route automatically; register it in the build only when a corresponding page template and route are ready.

## Assets

Put deployable content images under `public/images/content/<post-slug>/`. Reference them with root-relative URLs such as `/images/content/<post-slug>/cover.webp`. Do not place binary assets beside Markdown: `public/` is the single asset-copy pipeline.

## Validation

Run `npm run content:check` after editing frontmatter or shared content. Run `npm run build` after editing Markdown bodies or assets as well.
