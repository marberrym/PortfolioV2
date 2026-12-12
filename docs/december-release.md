# December engineering impact release

## Decision on December 11, 2026

Hold publication for owner review. The candidate combines POR-51 with merged
main `1ae4fdf` (including POR-52). POR-48 and POR-49 are complete. POR-51 and
POR-52 still show Todo in Linear. Reconcile their status before closing POR-53.

GitHub Pages reports a successful production deployment of `8a999eb` from
PortfolioV2 with HTTPS enforced. The apex and www redirect checks reached the
HTTPS apex. A missing route and the withdrawn incident URL returned 404.
The production domain is already bound. Leave DNS and Pages settings intact.

## Disclosure and content review

- Compared the four published studies, Home, Work, About and résumé with the
  revised POR-43 approval. Consent work is co-designed, experimentation and
  subscription architecture have primary ownership, and AI application
  architecture has shared ownership. Rollout coverage applies to applicable
  users. The unsuccessful experiment remains distinct from infrastructure adoption.
  Temporary technical responsibilities remain distinct from a formal job title.
- Checked the withdrawn fifth study in an earlier preview revision. It stays
  absent from the candidate, navigation and sitemap. The historical text
  reviewed contained no incident record count.
- Screened source, tests, résumé source and PDF, generated pages, blog, feeds,
  metadata and scripts. Reviewed numeric matches including layout values,
  animation timing and comparison controls. Checked public text and PDF history
  for the Pages revisions found in GitHub (`4680747`, `3202dcc`, `d430249`,
  `8a999eb`). No restricted usage volume or production telemetry was identified
  in the reviewed material. This cannot establish what every historical cache
  served. Escalate any later finding immediately to the owner.
- Read the live sitemap routes, RSS, 404 page and résumé. The live PDF matched
  the deployed revision. The candidate PDF is one page with selectable text,
  an email link and two HTTPS links. Both local builds contain the source PDF
  byte for byte.

## Revised candidate validation on December 12, 2026

The consolidated Engineering impact section follows Technical expertise and
leadership. Verified the four whole-card links and single Work CTA, then
reviewed both themes at 320, 768 and 1440 CSS px. The local development server
and production build both showed the revised section order.

Used local static builds with self-hosted Satoshi, Node 24 and pnpm 10.
The indexable build used the root path. The Pages simulation used
`/PortfolioV2/` with indexing disabled. No hosted candidate was published.

- Lint, formatting, Astro type checking and 18 unit tests passed. Chromium
  passed 36 root tests and two subpath tests, including keyboard navigation
  from all four highlights with JavaScript disabled.
- Checked 19 HTML pages per build, 12 canonical sitemap entries, indexing
  directives, internal destinations and fragments. All resolved locally.
- Axe 4.14.1 in Chromium 159 checked 19 pages at 320 and 1440 CSS px in light
  and dark themes with reduced motion. The 76 scans reported no violations.
  For 38 incomplete contrast scans, checked that main text stayed outside the
  decorative margins and repeated contrast checks with those decorations
  hidden. All passed. Inspected keyboard focus on the new links in both themes.
  Firefox, WebKit and assistive technology review remain outside this local run.

### Lighthouse

Lighthouse 13.8.0, headless Chromium, mobile simulation with simulated
throttling, one local run per route on the indexable root build. These lab
measurements do not establish field performance or INP.

| Route         | Performance | Accessibility | Best practices | SEO |   LCP |   CLS |
| ------------- | ----------: | ------------: | -------------: | --: | ----: | ----: |
| Home          |          99 |           100 |            100 | 100 | 1.9 s | 0.062 |
| Work          |          99 |           100 |            100 | 100 | 0.9 s | 0.076 |
| Consent audit |         100 |           100 |            100 | 100 | 0.9 s | 0.029 |
| About         |         100 |           100 |            100 | 100 | 1.8 s |     0 |

## Release and smoke checks

1. After review and merge, record the exact main SHA and passing CI run.
   Run **Portfolio Pages production** with confirmation blank. Review the
   resulting artifact on loopback. Record owner sign-off for the public copy,
   PDF and that revision before publishing.
2. Recheck the current deployment and retain its source and restorable build.
   Stop if the approved main SHA or rollback baseline has changed. Only with
   explicit approval dispatch the production workflow from main with the
   production domain as confirmation.
3. Verify the deployment SHA, HTTPS and redirects in a fresh session. Check
   all four Home links, Work, study cross-links, About, Experience, Projects,
   Contact, Blog, RSS, résumé download and the custom 404. Check mobile
   navigation, themes, canonicals, robots and sitemap. Confirm the incident
   route still returns 404. Record results before closing POR-53.

## Rollback

The local rehearsal rebuilt production revision
`8a999eb09ad0d49b2eb36a6a48df22def269fcb6` with indexing enabled, checked
the Work link and PDF presence, and archived the static output. No hosted
rollback was attempted.

For a disclosure, broken critical route or unusable release, stop rollout and
alert the owner. Confirm the last safe revision is still appropriate. With
owner approval, prepare a reviewed revert of the release changes on main,
verify the resulting site against the saved baseline and pass CI. Use the
same production workflow and approval process, then repeat the smoke checks.
Keep the domain binding in place. If restricted content was exposed, coordinate
cache removal and remediation with the owner before declaring recovery.
