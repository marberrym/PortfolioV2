# Blog authoring

Add a Markdown or MDX file to `src/content/blog/`. Keep private evidence and
unapproved sensitive material outside the repository. Use H2 headings after
the page title, which the article layout renders as H1.

```yaml
---
title: 'A technical article'
description: 'A short summary for the index and social previews.'
slug: 'a-technical-article'
date: '2026-12-03'
updated: '2026-12-04'
draft: true
category: 'Engineering'
tags: ['Astro', 'Release engineering']
featured: false
---
```

Use a unique lowercase hyphenated slug. The optional update date must be on
or after the publication date. Category and tag labels use letters, numbers,
spaces, and hyphens. An optional cover has an image path relative to the entry
and meaningful text, for example
`cover: { image: '../../assets/example.png', alt: 'Description of the image' }`.

Review the exact copy before setting `draft: false`. Drafts have no article
route, topic filter, homepage card, feed item, or sitemap entry. Set
`featured: true` to make a published article eligible for the three latest
featured articles on Home. Article pages show a table of contents when the
body has at least three H2 sections. Related articles share a category or tag.

Run `pnpm typecheck` and `pnpm build`, then `pnpm preview`. Check the Blog
index, filter links, article, and RSS feed. A PR runs the existing GitHub
Actions checks and uploads the static preview artifact. The production
deployment follows the portfolio's approved release process. Previews retain
`noindex`, and canonicals, RSS item links, and sitemap entries use the
production domain. The visible navigation and feed links follow the build's
base path.
