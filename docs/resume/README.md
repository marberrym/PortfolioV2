# Résumé source

The HTML, stylesheet, and existing brand monogram produce the site's
one-page US Letter résumé. Use the repository's Node.js and pnpm versions.
Install DejaVu Sans (regular and bold) and the Chromium browser pinned by
Playwright.

From the repository root, run:

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm resume:generate
```

On Linux, use `pnpm exec playwright install --with-deps chromium` if browser
libraries are missing. The generator writes
`public/resume/matthew-marberry-resume.pdf`, with selectable text and links,
using the print stylesheet. Review the PDF and verify the site download after
regenerating it.
