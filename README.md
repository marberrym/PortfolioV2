# Portfolio V2

Matthew Marberry’s engineering portfolio. Astro builds a static site, with React
available for interactive islands. Local development requires Node.js 24 LTS
(24.12.0 or later within 24.x) and pnpm 10.34.9, pinned in `package.json`.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

The build writes deployable files to `dist/`.

## Repository layout

- `src/pages/` contains file-based Astro routes.
- `src/styles/` contains the global Tailwind entry point and semantic color tokens.
- `src/lib/` contains shared TypeScript logic.
- `tests/` contains Vitest unit tests and Playwright browser smoke tests.

See [case study authoring](docs/case-studies.md) for MDX metadata, publication rules, and diagrams.

Keep changes focused and reference the associated POR issue. Follow [AGENTS.md](AGENTS.md)
for architecture, content review, and release requirements. Keep credentials, employer
records, and the private evidence archive out of the repository and build inputs.
Use only approved public material in previews. Production hosting and domain changes
require owner approval.

## Local checks

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm test:e2e:pages
```

The browser tests build static output and serve it on localhost. The Pages
check builds with the `/PortfolioV2` base path and tests case study navigation.
Rerun `pnpm build` afterward to restore the root-path build for local preview. On a fresh
Linux CI runner, use `pnpm exec playwright install --with-deps chromium`.

## Preview and release

Pull requests run the quality gates and upload the tested `dist/` output as
`portfolio-static-preview` for seven days. To review it, download and extract the
artifact from the successful Actions run, then serve its directory on loopback.

```sh
python3 -m http.server 4321 --bind 127.0.0.1 --directory portfolio-static-preview
```

Open <http://127.0.0.1:4321/>. The foundation page includes a `noindex` directive.
The PR workflow uses read-only repository permissions.

### Shareable GitHub Pages preview

The **Portfolio Pages preview** workflow is manual. After it is on `main`, open
**Actions → Portfolio Pages preview → Run workflow**. Leave **Publish to the
Portfolio V2 GitHub Pages preview** off to download a build artifact.

To publish the preview, set **Settings → Pages → Source** to **GitHub Actions**
on `marberrym/PortfolioV2`, leave its custom domain empty, and run the workflow
from `main` with the publish option on. The deployment checks that its
destination is <https://marberrym.github.io/PortfolioV2/>. The build uses the
`/PortfolioV2` base path and retains `noindex`.

The deployed preview is public. Production publishing is reserved for the
owner-approved cutover in POR-37.

## Site shell

Public routes render through `src/layouts/SiteLayout.astro`. It provides the
header, theme controls, skip link, main landmark, and footer. Navigation is
defined in `src/components/layout/NavigationLinks.astro`. The mobile menu uses
native disclosure controls and works with JavaScript disabled.

## Professional links

Maintain professional destinations and their display order in
`src/config/socials.ts`. The shared `SocialLinks` component renders the
visible entries in the header, footer, About, and Contact. For Person
structured data, use the same visible entries and include HTTPS profile URLs
only.

## Experience timeline data

The approved public career history lives in `src/data/experience.ts`. Entries
are ordered newest first, and roles within each entry are written in the
order held. Use the month-precision values in HTML `time` elements and
format them as month and year for readers. An `end` of `null` means the role
is current and should be displayed as “Present.” Adjacent entries can share
a transition month. Review any new public details before adding them.

## Search indexing

Preview and CI builds emit `noindex` by default. The preview robots file allows
crawlers to read that directive and omits the sitemap hint. The sitemap lists
canonical URLs for the approved production routes and published case studies.
The 404 page is excluded.

After production cutover is authorized, set `PORTFOLIO_INDEXABLE=1` for the
production build, using the root base path. Subpath builds retain `noindex`
even with that flag. Verify production canonicals, the public social image,
`robots.txt`, and `sitemap.xml` before submitting the sitemap in Search Console.

## Technical blog

See the [blog authoring guide](docs/blog.md) for content metadata, preview,
and publishing instructions.
