# AGENTS.md — Matthew Marberry | Portfolio V2

## 1. Mission

Build a premium, fast, accessible professional portfolio for Matthew Marberry, a Senior Software Engineer based in the Atlanta area. The portfolio should demonstrate proven engineering judgment, system design, technical ownership, product thinking, and leadership — not merely familiarity with programming languages.

The primary audience is technical hiring managers, engineering leaders, recruiters, and potential collaborators. Position Matthew as an experienced Senior Engineer with credible Staff-level demonstrations and a trajectory toward broader technical leadership. Never present an aspirational title as a title he has held.

The existing domain is **https://matthew-marberry.com/**. Portfolio V2 is a rebuild; preserve the existing live site until the replacement is approved for production.

### Success criteria

- A visitor can understand Matthew's professional identity, specialties, and strongest work within 30 seconds.
- Case studies demonstrate decisions, tradeoffs, ownership, and outcomes rather than lists of technologies.
- The site itself demonstrates craftsmanship through accessibility, performance, maintainability, and restrained design.
- Content is easy to update without a backend or a code rewrite.
- All public professional claims are accurate, attributable, and cleared for external disclosure.

## 2. Technical direction

| Concern | Preferred approach |
| --- | --- |
| Framework | Astro, static output |
| Interactive UI | React islands, only where interaction warrants hydration |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS with semantic CSS custom properties |
| Content | Astro content collections and MDX |
| Package manager | pnpm; commit the lockfile |
| Motion | CSS first; Motion only if justified |
| Unit testing | Vitest |
| Browser testing | Playwright |
| CI/CD | GitHub Actions |
| Hosting | GitHub Pages, existing custom domain |
| Backend, database, authentication | Out of scope for V2 MVP |

Use mutually compatible, supported package versions. Do not assume any specific version is installed; inspect the manifests and lockfile first. Use the existing repository conventions when they are compatible with this document. Record significant deviations as architecture decisions and obtain approval before changing hosting or introducing a server runtime.

### Architecture principles

- Prefer static HTML and Astro components for content; use React only for stateful interactions.
- Render all meaningful professional content without JavaScript.
- Keep dependencies lean. Prefer platform capabilities to packages for trivial features.
- Centralize content, theme tokens, reusable primitives, and shared layouts.
- Use typed, validated content schemas. Avoid duplicating the same career facts across pages.
- Keep public content and private evidence repositories separate. Do not fetch or bundle the private archive at runtime or build time.
- Avoid client-side routing when native navigation is sufficient. Do not add a database, CMS, authentication, or server-side API without a demonstrated need and explicit approval.

### Suggested repository layout

Adapt to the actual Astro version and existing repository structure; this is a proposed convention, not a mandate to reorganize working code.

```text
src/
  components/
    ui/                  # Reusable accessible primitives
    layout/              # Header, footer, navigation
    sections/            # Portfolio-specific sections
    case-studies/        # Diagrams, decision and outcome components
  layouts/
  pages/                 # Static routes
  content/               # Approved public MDX and structured content
  content.config.ts      # Content collection schemas (version-dependent)
  data/                  # Typed public career and project metadata
  styles/                # Global styles, tokens, themes
  lib/                   # Small reusable utilities
  assets/                # Optimized source images and brand assets
public/
  brand/                  # Public monogram and wordmark SVG variants
  favicon.svg
  resume/                # Approved public résumé only
  CNAME                  # If required by the chosen Pages configuration
  .nojekyll              # If required by the chosen Pages configuration
tests/
  e2e/
.github/
  workflows/
AGENTS.md
README.md
```

## 3. Brand and visual direction

The personal brand should feel architectural, modern, premium, precise, and approachable. It should be distinct from Stratyra's product identity.

Use the selected compact, interlocking **MM negative-space monogram** as the visual direction. The reference is inspiration, not automatically a licensed final asset. Verify usage rights or create an independently original mark before publishing. Favor a standalone monochrome lettermark, without the old double-ring emblem. Produce clean SVGs, light/dark variants, wordmark, and legible favicons.

### Brand palette

| Name | Hex | Intended role |
| --- | --- | --- |
| Obsidian | `#0B0F14` | Primary dark background; primary light-mode text |
| Graphite | `#1C2530` | Dark elevated surfaces; secondary light-mode text |
| Steel | `#98A2B3` | Muted text and subtle details on dark backgrounds |
| Platinum | `#F1F5F9` | Primary dark-mode text; light elevated surfaces |
| Electric Blue | `#5B8DEF` | Brand accent, interactions, diagrams, and selected highlights |

These are the core brand colors. Additional accessible functional colors are allowed when necessary, but should not dilute the identity. Use semantic tokens instead of scattering literal hex values across components.

### Proposed theme tokens

The following is an initial implementation baseline, subject to contrast testing and visual approval. Electric Blue is appropriate for accents on dark surfaces; use a darker derivative for text links and primary controls in light mode. Steel is not suitable for ordinary text on light backgrounds. Decorative borders are not substitutes for accessible control boundaries.

```css
:root {
  color-scheme: light;
  --brand-obsidian: #0B0F14;
  --brand-graphite: #1C2530;
  --brand-steel: #98A2B3;
  --brand-platinum: #F1F5F9;
  --brand-electric-blue: #5B8DEF;

  --color-bg: #FFFFFF;
  --color-surface: var(--brand-platinum);
  --color-surface-elevated: #FFFFFF;
  --color-text: var(--brand-obsidian);
  --color-text-muted: #475569;
  --color-border: #CBD5E1;
  --color-control-border: #64748B;
  --color-accent: #2459B8;
  --color-on-accent: #FFFFFF;
  --color-focus: #2459B8;
  --color-logo: var(--brand-obsidian);
}

[data-theme='dark'] {
  color-scheme: dark;
  --color-bg: var(--brand-obsidian);
  --color-surface: #141B24;
  --color-surface-elevated: var(--brand-graphite);
  --color-text: var(--brand-platinum);
  --color-text-muted: var(--brand-steel);
  --color-border: #344152;
  --color-control-border: #64748B;
  --color-accent: var(--brand-electric-blue);
  --color-on-accent: var(--brand-obsidian);
  --color-focus: var(--brand-electric-blue);
  --color-logo: var(--brand-platinum);
}
```

Map Tailwind utilities to semantic tokens using the configuration mechanism supported by the installed Tailwind version. Validate all foreground/background combinations, interactive states, and focus indicators in both themes. Do not assume a palette alone guarantees WCAG compliance.

### Typography

- Brand wordmark: Syncopate Bold (700), converted to SVG outlines.
- Website headings and body: Satoshi.
- Technical and code content: JetBrains Mono.

See [Brand assets and typography](docs/brand.md) for asset usage, provenance, and licensing.

### Design language

- Strong typographic hierarchy, confident headlines, readable body copy, and generous whitespace.
- Use a consistent spacing scale, responsive content widths, restrained borders, and purposeful cards. Let important content breathe.
- Prefer subtle transitions and purposeful motion. Respect `prefers-reduced-motion` and avoid scroll hijacking or animated effects that obstruct content.
- Default to the user's system color preference, allow explicit light/dark selection, persist it locally, and avoid theme flashes where practical.
- Use recognizable navigation, not a terminal-only UI. Avoid skill percentage bars, logo walls, generic AI-generated marketing copy, gratuitous gradients, and excessive glassmorphism.
- Technical diagrams should explain decisions or system behavior, not serve as decoration. Create original, sanitized diagrams with text alternatives.

## 4. Information architecture

| Route (proposed) | Purpose |
| --- | --- |
| `/` | Hero, professional value proposition, selected work, career highlights, résumé and contact CTAs |
| `/experience/` | Accessible career timeline, role progression, responsibilities, and approved impact |
| `/work/` | Engineering case study index |
| `/work/[slug]/` | Detailed technical case study |
| `/projects/` | Stratyra and other independent projects, accurately labeled by maturity |
| `/about/` | Professional story, engineering philosophy, expertise, and leadership |
| `/contact/` | Professional contact links, LinkedIn, GitHub, and résumé |
| `/404.html` | Helpful static error page |

Keep navigation compact. Expertise and leadership can be sections rather than separate pages. Prefer a coherent, useful MVP to adding routes for their own sake. Ensure static generation, internal links, and trailing-slash behavior work on GitHub Pages.

### Professional positioning

Suggested headline direction: **Building systems that scale. Leading through ownership.**

Emphasize enterprise platform engineering, scalable and maintainable architecture, legacy modernization, data integrity, operational reliability, applied AI, technical leadership, mentorship, and cross-team collaboration. Describe the actual work and its outcomes; avoid generic claims such as "world-class engineer" or unsupported assertions of distributed-system expertise.

## 5. Career content and case studies

The separate `marberrym/career-portfolio` repository is the career evidence archive. It is not the website's source code, a public content feed, or an authorization to publish its contents. Treat it as private and read-only for this project unless the owner expressly requests otherwise.

### Evidence and publication rules

- Use the archive to verify claims, dates, role titles, contribution scope, and outcomes; reconcile inconsistent figures before use.
- Preserve distinctions between work owned, collaborated on, and supported. Do not turn team accomplishments into individual ownership claims.
- Do not invent metrics, experiment lift, titles, testimonials, or project maturity. Clearly qualify measurements and date ranges where permitted.
- Keep internal code, links, identifiers, documents, peer reviews, customer information, unpublished architecture, and confidential business or production metrics out of the website repository, build artifacts, screenshots, diagrams, logs, and ticket descriptions.
- An archive labeled sanitized is not automatically approved for publication. Obtain owner approval and check applicable employer confidentiality/IP restrictions before publishing employer-related material. If disclosure rights are uncertain, omit the detail or generalize it.
- Do not copy proprietary source code, internal assets, or company-branded artifacts. Use independently created examples and diagrams.
- No private evidence, credentials, environment secrets, or raw employer exports may be committed, even temporarily. A private repository is not an exemption from confidentiality obligations.

### Initial case study candidates

The following topics are planned, not preapproved public disclosures:

1. **Compliance-grade consent architecture** — transactional consistency, auditability, architectural tradeoffs, and safe rollout.
2. **Large-scale data integrity and incident response** — diagnosis, remediation, reliability, and operational ownership.
3. **AI-assisted data intelligence** — applied ML integration, feedback loops, graceful degradation, and testability.
4. **Shared experimentation infrastructure** — reusable patterns, safe release lifecycles, and cross-team leverage.
5. **Multi-channel subscription architecture** — extensible domain modeling, incremental modernization, and long-term design value.

Each case study should contain a concise executive summary, problem and constraints, personal ownership, approach and alternatives, architectural decisions, reliability/testing/rollout considerations, verified and approved outcomes, and lessons learned. Include original diagrams where they genuinely help. Where outcomes cannot be disclosed, explain the engineering value qualitatively rather than substituting invented numbers.

Use a typed content schema with fields such as title, description, slug, date, tags, featured, and draft/publication status. Keep unpublished or unapproved material outside the public repository whenever it contains sensitive content. A draft flag alone is not a confidentiality safeguard. Validate publication status and schemas during builds.

## 6. Engineering standards

- Write idiomatic Astro, React, and strict TypeScript. Avoid `any`, unnecessary type assertions, and suppressions without an explanation.
- Favor simple composition and explicit interfaces. Extract shared code when it genuinely reduces duplication.
- Use semantic HTML first; use ARIA only when native elements cannot express the intended interaction.
- Ensure full keyboard operation, visible focus, meaningful alt text, correct heading order, labeled controls, and sensible reading order.
- Target WCAG 2.2 AA, including text contrast, accessible control boundaries, reflow, and reduced-motion support. Verify with automated and manual checks.
- Optimize images with Astro's asset pipeline where appropriate; use responsive dimensions, efficient formats, and meaningful alt text. Reserve layout space for media.
- Self-host licensed fonts where practical, subset weights as appropriate, and avoid unnecessary render-blocking assets.
- Avoid shipping unnecessary JavaScript. Select hydration directives deliberately and test interactions in both themes.
- Use native links for navigation and buttons for actions. Do not rely on hover, color, or animation alone to communicate meaning.
- Maintain useful tests for business logic, content validation, and critical user journeys. Avoid brittle snapshot-heavy testing.
- Do not add analytics, tracking, external embeds, third-party scripts, or public contact forms without approval and a privacy review.
- Use least-privilege CI permissions, lock dependencies, avoid secrets in static builds, and review dependency/security findings rather than applying blind forced upgrades.

### Local validation

Inspect `package.json` and `README.md` for actual commands. Establish or use equivalent scripts during foundation work. Proposed standard commands:

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
pnpm preview
```

Do not claim a command passed unless it actually ran successfully. If a command is missing or blocked by the environment, report that explicitly. Run targeted checks while iterating and relevant full checks before declaring work complete. Do not modify unrelated files or bypass failed checks to obtain a green build.

## 7. SEO, performance, and accessibility gates

- Unique page titles/descriptions, canonical URLs, Open Graph metadata, sitemap, and accurate structured data (e.g. `Person` where appropriate).
- Use the production canonical domain `https://matthew-marberry.com/` and prevent preview indexing where practical. Robots directives are not access control; previews must not contain confidential information.
- Target Lighthouse scores of 95+ for Performance, Accessibility, Best Practices, and SEO on representative production-like routes. Record device/profile and test conditions. Treat scores as targets, not guarantees or substitutes for manual review.
- Aim for good Core Web Vitals (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile when field data is available). Distinguish lab results from real-user measurements.
- Test representative mobile and desktop widths, keyboard navigation, theme switching, reduced motion, browser compatibility (Chromium, Firefox, WebKit), links, résumé download, and error routes.
- Do not publish unresolved critical accessibility, security, confidentiality, or broken-navigation issues.

## 8. GitHub Pages and release safety

Keep GitHub Pages as the production host. Configure Astro for static output, the canonical domain, and the appropriate base path for each environment. Verify relative assets, internal navigation, and deep links in the deployed build.

Use GitHub Actions to install locked dependencies, run quality gates, build static artifacts, and deploy approved releases. Validate the deployment in a separate preview/staging environment without changing the current production domain. Confirm Pages availability and visibility for the selected repository and account plan; never make a private repository public as a workaround without approval.

Before production cutover:

- Inspect current Pages settings, deployment source, custom domain, DNS records, HTTPS status, and any existing redirects.
- Preserve a restorable copy of the current site and document rollback steps. Avoid domain downtime.
- Confirm all public content and brand assets are approved, build and test gates pass, and the owner authorizes cutover.
- Only then change production configuration. Verify DNS, HTTPS, canonical URLs, key routes, assets, links, and résumé download after deployment.
- Do not change DNS, domain settings, repository visibility, production workflow behavior, or deploy to the production domain without explicit authorization.

## 9. Linear and agent workflow

Project workspace: **PortfolioV2** — https://linear.app/mm-portfolio-v2
Team key: **POR**. Stratyra is a separate workspace; never create or modify its issues as part of portfolio work.

The initial backlog contains six projects and 33 portfolio issues (`POR-5` through `POR-37`). Verify current issue details in Linear rather than treating this file as a live status tracker.

| Project | Initial issues |
| --- | --- |
| Engineering Foundation | POR-5–POR-10 |
| Personal Brand & Design System | POR-11–POR-15 |
| Career Content & Professional Positioning | POR-16–POR-20 |
| Portfolio Website | POR-21–POR-26 |
| Engineering Case Studies | POR-27–POR-32 |
| Production Readiness & Launch | POR-33–POR-37 |

For each task:

1. Verify the correct workspace, issue scope, acceptance criteria, dependencies, and repository state. Read relevant local instructions and existing implementation.
2. Identify the smallest coherent change that satisfies the issue. Surface conflicting requirements and significant architectural decisions rather than silently expanding scope.
3. Implement and test the change; update relevant documentation and add meaningful tests where appropriate.
4. Review the diff for correctness, unnecessary changes, accessibility, and accidental disclosure. Do not overwrite unrelated or uncommitted user work.
5. Report what changed, files affected, validation performed, results, blockers, and any remaining decisions. Link the issue in branch/PR metadata where practical.
6. Update Linear status only when authorized by the task workflow and supported by actual progress. Do not mark incomplete work done or bypass dependencies.

Prefer focused branches and commits. Follow established repository conventions and do not commit, push, merge, publish, or make destructive changes unless authorized. Never fabricate test results or completion status.

## 10. Definition of done

A ticket is complete when its acceptance criteria are satisfied, relevant tests/checks pass or limitations are transparently documented, affected content is accurate and approved for the intended audience, the change works across relevant viewport sizes and themes, and the implementation remains consistent with this document.

The release is complete when the portfolio provides a polished professional narrative, accessible and responsive browsing, approved technical case studies, working contact and résumé links, verified static deployment, and a safe rollback path — while keeping the private career archive separate.

**Guiding principle:** Demonstrate engineering judgment through the product itself. Build the simplest excellent solution, not the most complicated impressive-looking one.
