# Portfolio V2 production cutover

> Historical record of the initial transfer. PortfolioV2 now serves the production
> domain. For subsequent releases use the [release checklist](december-release.md).
> Do not repeat the domain transfer for a content release.

## Configuration before the initial transfer

- `marberrym/LivePortfolio` serves `matthew-marberry.com` from `master` at the repository root. The archived revision is `daa00c0f694af3d184c67803d666e8ca7c01d629`.
- `marberrym/PortfolioV2` serves the shareable preview under `/PortfolioV2/`. Its manual Pages workflow checks the preview destination and builds with indexing disabled.
- The domain uses Cloudflare nameservers, and public DNS returns Cloudflare addresses. Capture the active apex and `www` origin records, proxy state, redirect rules, and TLS mode from Cloudflare before transferring the Pages binding.
- The HTTPS apex responds successfully. HTTP on the apex and HTTPS on `www` both redirected to the HTTPS apex during preflight. GitHub Pages reports HTTPS enforcement disabled on the legacy repository. Verify origin TLS as well as browser-facing TLS.

## Before switching

1. Record the approved release commit, performance results, and the owner’s explicit approval for the domain transfer.
2. Verify GitHub domain ownership and access to the current Cloudflare configuration. Preserve the legacy branch and site files.
3. In GitHub Actions, run **Portfolio Pages production** from `main` with the confirmation field blank. Download the `portfolio-pages-production` artifact and verify key routes, canonical URLs, sitemap, robots directives, résumé, and 404. The local equivalent is `PORTFOLIO_INDEXABLE=1 pnpm build:pages --base /`.
4. Decide how to handle the legacy `/feed.xml` URL and homepage fragment links. V2 publishes `/rss.xml`. The old homepage used fragments for About and Projects.

## Transfer and verification

1. Confirm the root-path artifact is ready and choose a low-traffic window. The Pages domain transfer and deployment are separate operations, so monitor for a temporary interruption.
2. With owner approval, remove the custom domain binding from the legacy Pages site and assign it to Portfolio V2. Adjust Cloudflare only if the verified origin or redirect configuration requires it. Dispatch **Portfolio Pages production** from the approved revision on `main` and enter `matthew-marberry.com` in the confirmation field. The workflow rebuilds that revision and checks the Pages destination before publishing. Any second approval prompt depends on the `github-pages` environment's protection settings.
3. Verify the apex and `www` canonical redirect, HTTPS, Home, Work, About, Contact, Blog, the résumé, RSS, and a missing route. Confirm public HTML can be indexed, the 404 retains `noindex`, and all sitemap entries point to canonical production URLs.
4. Submit the sitemap in Search Console after confirming the site is healthy.

## Rollback

If HTTPS, critical routes, or the approved build cannot be restored within the launch window, reassign the custom domain to `marberrym/LivePortfolio`. Restore any changed Cloudflare records or rules from the capture. Keep the legacy `master` branch at its saved revision. Purge affected cache entries if Cloudflare continues serving stale content. Verify the apex, redirects, homepage assets, and legacy feed from a fresh client.

The archived legacy revision was extracted and served locally. Its homepage, JavaScript, feed, and 404 asset responded successfully. The rehearsal verified the archived files. The hosted transfer and rollback remain untested.

[GitHub Pages custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
