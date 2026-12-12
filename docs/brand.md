# Brand assets and typography

| Use                        | Typeface             |
| -------------------------- | -------------------- |
| Brand wordmark             | Syncopate Bold (700) |
| Website headings and body  | Satoshi              |
| Technical and code content | JetBrains Mono       |

The wordmark pairs the existing MM monogram with two lines of uppercase
lettering. Its outlines came from the installed `@fontsource/syncopate` 5.3.0
Latin Bold WOFF. HarfBuzz supplied glyph positioning and FontTools extracted
the paths and measured their bounds. Both lines use the same uniform scale.
Tracking gives them equal visible widths. The monogram and lettering are each
86 SVG units tall, with a 24-unit horizontal gap and a 10-unit gap between lines.
The original monogram path is preserved.

[Public brand exports](../public/brand/) include the monogram and wordmark in
currentColor, Platinum for dark surfaces, Obsidian for light surfaces, Steel,
and Electric Blue. Use the wordmark when the name needs to be visible. Use the
monogram where horizontal space is limited.

```astro
<Logo variant="wordmark" size={32} linkToHome />
<Logo variant="monogram" size={24} label="Matthew Marberry" />
```

[Logo.astro](../src/components/ui/Logo.astro) sizes by visible height in CSS
pixels. It uses the theme's logo or primary text color and the system foreground
colors in forced-colors mode.

## Favicons and raster exports

The site links to the [scalable favicon](../public/favicon.svg) and an
[ICO fallback](../public/favicon.ico) with 16, 32, and 48 px frames. The
favicon uses the approved monogram in Platinum on an Obsidian tile with a
Steel outline for visibility on light and dark browser chrome.

The [brand directory](../public/brand/) also includes transparent PNGs in
both light- and dark-mode colors. The monograms are 512 px wide, and the
wordmarks are 1200 px wide. Keep the SVGs as the source for future exports.
The PNGs preserve the source proportions and use lossless compression.

## Email signature

The [email signature logo](../public/brand/email-signature-logo.png) is a
264 × 252 transparent PNG optimized for display at 96 px wide. The dark mark
reads against light backgrounds, and its white outline defines the mark
against dark backgrounds. Set the image width and preserve its proportions
when adding it to a signature.

The stable production address is
`https://matthew-marberry.com/brand/email-signature-logo.png` after deployment.
Astro copies the file directly into the build at
`brand/email-signature-logo.png`, relative to the configured site base path.

## Provenance and approval

- The installed Syncopate package includes the Apache 2.0 license. The artwork
  uses outlines from the Bold face. [Syncopate license](https://github.com/google/fonts/blob/main/apache/syncopate/LICENSE.txt)
- The installed JetBrains Mono package includes the SIL Open Font License 1.1.
  [JetBrains Mono license](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt)
- The existing Satoshi files identify Indian Type Foundry as the copyright holder.
  Both local files match Fontshare’s official download. The bundled ITF Free
  Font License permits self-hosting on the licensee’s website and restricts
  redistribution. Keep the binaries out of public Git history. [Fontshare Satoshi](https://www.fontshare.com/fonts/satoshi)
- Matthew confirmed that the MM monogram geometry was AI-generated and approved
  including it and the derived wordmark in the public repository. The wordmark
  preserves the existing SVG path. Matthew approved the final monogram and
  wordmark after reviewing the visual approval sheet.
