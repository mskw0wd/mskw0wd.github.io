# Portfolio grid QA — 12 December 2026

final result: passed

## Evidence and comparison target

- Source visual truth: `/Users/sitovmaksim/Desktop/Desktop.png`, 1920 × 1927 pixels, light theme, Russian, selected-work grid. This local file contains the supplied grid composition; `/Users/sitovmaksim/Desktop/Main.png` contains FATRA.
- Implementation: `http://127.0.0.1:8765/?lang=ru#work`.
- Browser-rendered source capture: `qa/grid/desktop-ru-full.jpg`, 1908 × 5003 pixels from the in-app browser.
- CSS viewport for desktop comparison: 1920 × 1927; host device pixel ratio 1.3. The capture tool temporarily changes its rendering scale. Raw captures were retained. The selected-work region was cropped and its painted scale compensated by 1.3 to produce `qa/grid/desktop-ru.jpg`, 1920 × 1927. This is a composition comparison, not a pixel-difference claim.
- Combined full-view evidence: `qa/grid/comparison.jpg`, 1920 × 1004; source and implementation shown together at half size.
- Focused text evidence: `qa/grid/detail-comparison.jpg`, 904 × 164, first-card metadata/title/description. Both sides are readable at normal size.
- Mobile visual evidence: `qa/grid/mobile-check.jpg`, an unscaled crop of `qa/grid/mobile-ru-full.jpg` (390 × 6571). Single-column previews and text were visually inspected.
- Language and theme evidence: `qa/grid/desktop-en-full.jpg`, `qa/grid/mobile-en-full.jpg`, `qa/grid/mobile-dark-full.jpg`, plus inspected live DOM and theme controls.

## Findings and fixes

No remaining actionable P0/P1/P2 findings.

1. [Resolved P2] FATRA preview originally ended with a clipped heading from the next section. Re-extracted the asset before that heading, preserving the hero and credit-gap section. The revised desktop capture and combined comparison show the corrected edge.
2. Initial screenshot comparison used mismatched host capture scale and section crop. Corrected evidence normalization before assessing layout; this was a capture issue, not an app layout defect.

## Required fidelity surfaces

- Typography: existing Geist retained. Computed card title is 500 20px/26px; metadata 14px/20px; description 15px/21px. The focused comparison preserves the source's hierarchy. Final titles and descriptions deliberately replace the repeated Blum placeholders.
- Spacing/layout: desktop grid max-width 1400px, three tracks with 22px horizontal gaps, 32px vertical spacing, 14px cover radii. Column assignments and cover proportions match the reference: QuivAR/FATRA left, Coinask/Vprognoze/Element360 middle, ICTools/Tribe/all-projects right. Natural text wrapping changes later vertical positions slightly. Tablets use two columns, phones one, maintaining source reading order.
- Colors/tokens: existing semantic page, text and cover tokens retained. Descriptions/metadata use the existing stronger secondary text tone for readability. Dark mode follows the existing semantic theme; no dark reference was supplied.
- Images: supplied covers retained; FATRA extracted from the provided local design, Tribe from PDF page 5. No generated or approximate artwork. Crops serve the source's different cover proportions. Source preview UI is illustrative and not advertised as an interactive case study.
- Copy: all seven named projects have RU/EN titles and descriptions. Types are English in both locales. FATRA says tokenized SME credit platform/GCC; Tribe explicitly says concept. No invented outcomes, launch claims or metrics. User confirmed the scope of QuivAR, Tribe and Element360.

## Functional verification

- All seven selected projects appear without a horizontal carousel.
- All-projects opens a native modal dialog with nine distinct projects; the count is derived from the collection. ReachGoals and JuicyBet remain available. Vprognoze web/mobile are grouped into one project and the mobile cover is preserved.
- Dialog close button, Escape, initial close-button focus, native focus containment, focus return to the opener and mobile dialog sizing were checked.
- EN/RU controls change the project texts, catalog, titles, accessible labels, query string and CV language.
- Light/dark controls work with the grid and dialog.
- Measured document scroll width equals client width at CSS widths 320, 402, 768 and 1024. The 1920 comparison has the expected centered 1400px grid. No horizontal project scrolling remains.
- Main and catalog images loaded with no broken images; all nine referenced source assets exist locally.
- In-app browser console inspection returned no errors or warnings during the checked session.
- JavaScript syntax checks (`script.js`, `theme.js`) and `git diff --check` passed.

## Open questions and follow-up polish

- Full case-study destinations are not provided; no fictitious case links were added. The existing JuicyBet Medium link is retained.
- [P3] QuivAR's original raster is only 422 × 557. A higher-resolution original would improve sharpness on large displays; no substitute was invented.
- Responsive browser testing only; physical phone hardware was not tested.
- Screenshots are local review evidence. No production deployment was requested or performed.

## Implementation checklist

- [x] Replace carousel with supplied composition.
- [x] Add source-grounded bilingual card copy and real source assets.
- [x] Preserve all-projects card and its working catalog.
- [x] Resolve FATRA crop and inspect revised full/focused comparisons.
- [x] Check languages, themes, dialogs, breakpoints, assets and syntax.
