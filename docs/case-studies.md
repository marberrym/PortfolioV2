# Case studies

Store approved public MDX in `src/content/case-studies/`. Use a lowercase, hyphenated filename, such as `consent-audit.mdx`, for the public URL suffix. Keep private evidence and sensitive drafts outside this repository regardless of publication status.

Every entry requires this frontmatter:

```yaml
---
title: 'A descriptive title'
description: 'A concise executive summary of the problem, contribution, and impact.'
date: '2026-12-02'
workPeriodEnd: '2026-11'
tags: ['Architecture', 'Reliability']
status: draft
---
```

Use `published` only after disclosure and copy approval. The Work index and static detail routes both use the same publication filter. A draft can be checked by the build but has no public route.

Use `date` for the case study's publication date. Add `timeframe` only when the period of work is verified and approved for disclosure. A year or month range is appropriate when the evidence has limited precision.

Use `workPeriodEnd` for the latest verified and approved year or month covered by the study, in `YYYY` or `YYYY-MM` format. Work sorts newest first by that field. A year-only entry follows month-specific entries in the same year. Publication date breaks ties.

Home features the approved studies selected in `HomeCaseStudies.astro` in editorial order. Each card uses the published title and the first highlight from `src/data/engineering-impact.ts`. Remove a study from the selection before withdrawing it. The build fails if a selected route has no published study.

The layout uses the title as the page's H1 and displays the description before the body. Start the body with H2 headings in this order:

- Problem and constraints
- Ownership
- Decisions and tradeoffs
- Testing and rollout
- Impact
- Retrospective

Use `CaseStudyCallout.astro` for a decision or outcome that needs emphasis. Use `CaseStudyDiagram.astro` with an imported image, succinct alt text, a caption, and a readable description of the relationships or flow. Use only original, disclosure-approved diagrams.

Run `pnpm typecheck` and `pnpm build` to validate the metadata and static routes. Use `pnpm preview` to check the Work index, the detail page, the diagram alternative, and navigation. Include only reviewed, published routes when adding links from the homepage.
