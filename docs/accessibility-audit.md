# Accessibility audit

**Scope and environment.** Audited the December 3, 2026 static Pages build,
including the self-hosted Satoshi font, in Playwright Chromium. The scope
covered Home, Work, all five case studies, Experience, Projects, About,
Contact, and the 404 page. The target was [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/).

## Results

- **Automated checks.** Ran axe-core 4.14.1 with the WCAG 2, 2.1, and 2.2 A/AA
  tags in light and dark themes at 320 and 1440 CSS px. Tested the homepage
  accordions expanded and the mobile menu open. The baseline flagged the
  accessible names of the full Work cards in four configurations. Updated the
  ARIA naming so each link's name now includes its visible title
  and summary. The repeat audit had zero violations across 54 primary scans
  and 24 follow-up contrast scans.
- **Contrast.** Axe could not infer the background behind some desktop text
  because the layout uses decorative pseudo-elements. Verified that both
  patterns stay outside the content bounds and reran contrast with the
  decoration hidden. All 24 contrast follow-up scans passed. With the mobile
  menu open, axe also flagged the home heading for manual review because the
  menu overlays part of it. The menu has an opaque, contrasting background,
  and the uncovered heading keeps its normal contrast. Keyboard focus
  remained visible through the menu and into the rest of the page. Across
  the page and panel backgrounds, the lowest measured token contrasts were
  4.79:1 for focus outlines and 3.25:1 for control borders.
- **Keyboard and focus.** Activated the skip link and verified that it moved
  focus to main content. Traversed the open mobile menu, social links, theme
  switch, and homepage actions with Tab. Focus outlines remained visible.
  Opened and closed the homepage accordion with Enter and Space.
- **Reflow and text resizing.** Verified each audited route at 320 CSS px with
  no horizontal overflow. Checked the same routes at 1280 CSS px with the
  root text size set to 200%. This checks CSS reflow and enlarged text.
- **Browser accessibility tree.** Checked main landmarks, page headings,
  the named theme switch, and the native expanded state of the accordion.
  The existing browser tests cover professional links, projects, case-study
  navigation, and résumé downloads.
- **Reduced motion and résumé.** Verified that accordion motion is disabled
  with reduced motion enabled. The résumé PDF has a tag tree, extractable
  text in expected section order, and three contact link annotations.

## Remaining verification

This audit used Chromium and its accessibility tree. Actual assistive
technology announcements and navigation still need a pass with a screen
reader, ideally NVDA on Windows and VoiceOver on Apple hardware. The zoom
coverage used CSS viewport and text-size checks. Verify actual browser zoom
during cross-browser release testing. PDF/UA conformance was outside the
scope of the résumé spot check.
