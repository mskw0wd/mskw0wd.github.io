# Preview formats and mobile grid QA — 13 December 2026

final result: passed

## Scope and evidence

Updated the three cover ratios and homepage catalog card from Figma; limited the mobile homepage to three projects and its catalog link. Shared card formats also apply to the standalone catalog.

- Source: Figma file `VuiGUGfvO27ovUKclY1731`, homepage `559:8664`, Preview component set `561:9267`, focused Grid `576:9922`.
- High-fidelity design context confirmed cover dimensions 452 × 678, 452 × 516, 452 × 254; catalog card 452 × 254, padding 32, description 15/1.4, action 20px and arrow 20 × 20.
- Source screenshot: `qa/grid-formats/figma-grid.png`, 1400 × 1505.
- Browser implementation: `http://127.0.0.1:8765/index.html?lang=ru#work`, CSS viewport 1920 × 1200, DPR 1.
- Raw implementation: `qa/grid-formats/desktop-ru-full.jpg`, 1905 × 4795. Full-page capture hides the scrollbar during painting; focused crops use the painted card boundary.
- Compared source and implementation together in `qa/grid-formats/comparison.jpg` (1400 × 793, both grid regions at half size). Focused card comparison: `qa/grid-formats/cta-comparison.jpg` (904 × 254). Source card is 452 × 254; implementation was normalized to that size for comparison.
- Mobile: `qa/grid-formats/mobile-402-full.jpg`, `mobile-320-full.jpg`, and readable CTA crop `mobile-cta.jpg`. EN mobile capture retained separately.
- Measurements: `qa/grid-formats/verification.json` and `mobile-geometry.json`.

## Findings and comparison history

No remaining actionable P0/P1/P2 findings.

The first review replaced the legacy 452:338 and 452:546 slots and minimum-height catalog card with the exact current variants. After implementation, live browser measurements at 320, 375, 402, 767, 768, 1024 and 1920 showed maximum cover-height rounding error below 0.016 CSS px. CTA height follows 452:254 at every checked width and its content does not overflow. Revised source/implementation comparisons were inspected.

The 32px column/vertical gaps previously approved by the user are retained; Figma uses 22px horizontal gaps. Accordingly cards are approximately 445.33px wide in the 1400px desktop grid instead of nominal 452px. Heights scale proportionally. Existing project images, source-grounded copy, nine-project count and “projects” terminology are retained in place of Figma's placeholder covers, generic Blum copy and provisional count 12. Existing case-status behavior was not changed.

## Fidelity surfaces

- Typography: existing Geist and semantic text tokens retained. Catalog description now matches 15px/1.4 desktop; action 500 20px/1. The source's top description and bottom action/arrow layout are reproduced. Responsive description/action sizing fits the smaller card without breaking its ratio.
- Layout: three exact ratios are centralized; no mobile override changes the image proportions. Original project column assignments retained. Approved 12px metadata-to-heading and 8px heading-to-description gaps retained.
- Colors: light surface updated to source #f4f4f4; existing dark surface retained. CTA description uses secondary text and count uses inactive text.
- Images/assets: existing covers remain with object-fit cover. The new arrow is the exact downloaded Figma SVG with nonempty file and 20 × 20 root dimensions; rendered at 20 × 20 in the bottom-right slot. No custom replacement artwork. New cover preparation specifications are in `content/preview-formats.md`.
- Copy: approved RU/EN project content retained. The CTA keeps its approved wording and computes its actual count.

## Functional verification

- Homepage: seven visible projects on desktop/tablet; exactly QuivAR, Coinask and ICTools below 768px, followed by the catalog link. The grid bottom matches the last visible card with less than 1px rounding slack; hidden cards leave no empty rows.
- Resizing across the mobile breakpoint restores all desktop cards and preserves cover ratios.
- Clicked the mobile CTA; separate catalog route opened with all nine projects.
- Catalog at 320px: full email and Home link visible, no overlap with each other or the menu. Opened menu; language and theme controls are available and work. Returned to homepage through Home with the selected language preserved.
- Both RU/EN variants checked; no CTA content overflow. Arrow is decorative with empty alt; entire card remains a normal accessible link.
- Document scroll width equals client width at all measured sizes.
- Browser console inspection returned no warnings or errors.
- JavaScript syntax and Git whitespace checks passed.

## Limits and history

Browser testing only; physical phones were not tested. No deployment requested or performed. Existing low-resolution QuivAR artwork remains until the owner supplies new previews.

Earlier catalog-page QA is archived at `qa/all-projects/design-qa-before-preview-formats.md`.
