# Portfolio design tokens

The [global stylesheet](../src/styles/global.css) defines the brand palette,
semantic colors, typography, and spacing. The foundation page uses the type and
spacing tokens at the existing Tailwind responsive breakpoint.

| Type role            | Size              | Line height            |
| -------------------- | ----------------- | ---------------------- |
| Introductory text    | 1.125 rem (18 px) | 1.75 rem (28 px)       |
| Display heading      | 2.25 rem (36 px)  | 2.5 rem (40 px)        |
| Wide display heading | 3.75 rem (60 px)  | 1 (60 px at this size) |

Rem values assume a 16 px root for the pixel equivalents. Stack spacing is
1 rem. Page gutters are 1.5 rem and 2.5 rem on wide layouts. Section spacing is
5 rem and 7 rem on wide layouts.

## Contrast

Ratios use WCAG relative luminance. Each background pair reports the lower
ratio across the page background and elevated surface in its theme.

| Pair                                      | Light | Dark  |
| ----------------------------------------- | ----- | ----- |
| Primary text on background or surface     | 17.54 | 14.13 |
| Muted text on background or surface       | 6.92  | 6.01  |
| Accent or focus on background or surface  | 6.00  | 4.79  |
| Control boundary on background or surface | 4.34  | 3.25  |
| Primary action text on accent             | 6.57  | 5.95  |

The checked text pairs exceed 4.5:1 and non-text pairs exceed 3:1. Verify
interaction states when their controls are implemented.

## Theme preference

The sun/moon switch toggles the current page between Light and Dark. The
separate Use system action restores the browser preference, including changes
made while a page is open. The controls use a static Astro render of the
[shadcn/ui Button pattern](https://ui.shadcn.com/docs/components/button).

Explicit choices are stored on the current origin and applied by the inline
head script before the page renders. With storage blocked, choices still work
for the current page. With JavaScript disabled, the controls stay hidden and
CSS follows the system preference. Theme changes use no motion.

## Typeface distribution

Use Syncopate Bold for the outlined wordmark, Satoshi for headings and body,
and JetBrains Mono for technical content. The two local Satoshi WOFF2 files
matched the official Fontshare download byte for byte. Its bundled ITF Free Font
License permits self-hosting for the licensee’s own site and restricts
redistribution. Keep the binaries out of public Git history.

Use `pnpm build:pages` to build for the portfolio’s own site. It fetches the
official upright and italic WOFF2 files from Fontshare, checks their SHA-256
digests, and prepares local `@font-face` rules before Astro runs. The browser
loads the fonts from the built site. For local development with Satoshi, run
`pnpm fonts:prepare` before starting Astro.

A fresh checkout can run `pnpm build` without fetching Satoshi. This is the
build used by pull-request CI for its downloadable preview, where the
sans-serif fallback applies. Keep the self-hosted output out of downloadable
CI previews.
[Fontshare Satoshi](https://www.fontshare.com/fonts/satoshi)

## UI primitives

Use `Button` for actions and `Link` for navigation. Button variants are
`primary`, `outline`, and `ghost`. Text links are underlined, and the
`plain` link variant is available for artwork such as the home wordmark.
Both use the global focus ring.

Use `Container` for shared page widths and responsive gutters.
`SectionHeading` renders an h2 or h3 according to the surrounding hierarchy
and accepts an optional description. `Card` provides a surface for an
article or generic group. `Tag` labels content with an inline span.
