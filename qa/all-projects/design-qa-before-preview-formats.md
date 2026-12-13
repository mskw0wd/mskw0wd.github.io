# All-projects page QA — 12 December 2026

final result: passed

## Scope and evidence

The catalog card now navigates to a standalone `projects.html` page with the shared header, a bilingual introduction and all nine projects in the existing grid. The homepage retains seven selected projects and the catalog link. No catalog modal remains.

- Source: Figma file `VuiGUGfvO27ovUKclY1731`, frame `559:8923`; introduction `570:9799`. Read with design context and screenshot tools.
- Source screenshot: `qa/all-projects/figma-reference.png`, 1920 × 2097.
- Implementation: `http://127.0.0.1:8765/projects.html?lang=ru`.
- Raw implementation: `qa/all-projects/desktop-ru-full.jpg`, 1908 × 2747. CSS viewport 1920 × 1200, host device ratio 1.3. As in the original grid check, the browser capture changes painted scale; a crop compensated by 1.3 creates the normalized 1920 × 1200 `desktop-ru.jpg`. This comparison assesses layout and content, not pixel-perfect equality.
- Combined comparison: `qa/all-projects/comparison.jpg`, 1920 × 640, source and implementation top 1200px shown at half size.
- Focused comparison: `qa/all-projects/intro-comparison.jpg`, 1400 × 200, readable introduction typography and alignment.
- Mobile: `qa/all-projects/mobile-ru.jpg`, inspected crop of the full browser-rendered mobile capture. EN and dark captures are also retained in the same directory.

## Comparison history and findings

No remaining actionable P0/P1/P2 findings.

- First comparison found the introduction inset farther than the first grid column. The live Figma introduction had changed from the initial design context; a fresh focused design context and metadata confirmed its current left edge at x260 (72 + 188). The introduction now shares the grid width and left edge. Final live measurement: both x254.23 with the host scrollbar; normalized screenshot aligns both at x260. The revised combined and focused comparisons show the fix.
- Project headings on the new page were adjusted to H2 beneath the page H1; homepage cards remain H3 under Selected Work.

## Fidelity surfaces

- Typography: existing Geist and text tokens retained. Page H1 uses 500 38px/1.24, two lines; mobile 30px/1.2. Intro description uses 15px/1.4 with 16px separation. Card metadata/title/description styles are shared with home, including the approved 12px and 8px gaps.
- Layout: same centered 1400px grid, approved 32px horizontal/vertical spacing, original column assignments for the first seven projects. Additional projects occupy available columns. Intro starts at desktop y222 with 146px section spacing. Tablet has two columns; phone one.
- Colors: existing semantic page/text/surface tokens. Both themes inspected. No new palette or icon system.
- Assets: all nine original local project covers retained; mobile Vprognoze cover retained. Existing moon/sun icons and navigation assets are reused at their existing sizes. Files are nonempty; browser inspection found no broken project images.
- Copy: new RU/EN introduction replaces the Figma experience-title placeholder as requested. Existing source-grounded project copy is unchanged. The mock's placeholder covers, generic Blum copy, provisional count 12 and Coming soon tags were not introduced into the existing portfolio. Nine real projects are shown; no launch status is invented.

## Functional verification

- Clicked the homepage catalog link; verified real navigation to `projects.html?lang=ru`, nine cards and zero dialogs.
- Opened the new route directly and reloaded successfully.
- Switched EN/RU: introduction, project copy, document title, labels, CV, language query and home links update.
- Clicked desktop Home: returned to `index.html?lang=en#work` with seven cards and a language-preserving catalog link. Browser Back restored the catalog.
- Opened/closed the mobile menu, including Escape; inspected Experience/About targets with the current language and correct homepage anchors.
- Checked dark/light changes on the new page.
- At CSS widths 320, 402, 768 and 1024, document scroll width equals client width. Desktop 1920 has the expected centered grid. The new introduction remains within the viewport.
- Confirmed one H1 and nine H2 headings on the catalog page.
- No browser warnings/errors during checked sessions.
- `node --check script.js`, `node --check theme.js` and `git diff --check` passed.

## Remaining limits

- QuivAR uses its original low-resolution cover. Physical phone hardware was not tested.
- Full case-study destinations are still unspecified; no fictitious case links were added. Existing JuicyBet Medium link remains.
- No production deployment was requested or performed.

Earlier grid-only QA is archived at `qa/grid/design-qa-before-projects-page.md`.
