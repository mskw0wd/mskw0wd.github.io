# Homepage verification — 1 December 2026

## Passed

- JavaScript syntax checks (`node --check script.js`, `node --check theme.js`).
- Whitespace/conflict checks (`git diff --check`).
- Desktop/Mobile visual comparison with the Figma screenshots and measured Hero geometry (Desktop photo y396, title y568, work y1086).
- EN/RU content switch, translated CV targets, language query parameter and persistence.
- Light/Dark selection, reload persistence, semantic backgrounds and original Figma icons.
- Mobile menu open, Escape close; main content becomes inert.
- Project carousel next/previous, show all/show fewer, original eight covers and existing article link.
- Experience disclosures and original review content.
- Empty photo containers retained by user request; keyboard expand/collapse, 350ms CSS transition and reserved row height.
- Separate local fixture server: first synthetic touch expands without opening, second opens; previous/next and keyboard arrows, Escape, close button, click outside image, return focus.
- No production code uses temporary Figma URLs; downloaded Figma assets are non-empty.
- No browser console errors in inspected sessions.

## Scope and limitations

- Browser viewport testing, not physical iOS/Android hardware. The touch sequence uses PointerEvent fixtures on the isolated local server, not photographs in the delivered site.
- Only Light is defined in Figma. Dark is a semantic extension, not a supplied dark mockup.
- There are no case pages or internal case URLs in the repository to regression-test. Theme infrastructure is shared and ready for those pages.
- Netlify currently uses manual Drop uploads, so its project does not automatically produce PR Deploy Previews.
- Production and main must remain unchanged pending approval.

## Final viewport matrix

320, 375, 402, 600, 768, 1024, 1440, 1920 CSS px: document scroll width equals client width. CTA content stays inside its container. Desktop theme button hit areas extend 6px beyond the header without causing page overflow.

At 1920px: expanded photo positions x560/696/832/968/1104, each 124px wide; Hero height remains 542px; transition duration is 0.35s.

## Review corrections

- Moon mask color checked in rendered CSS: Light `rgb(171,171,171)` (matches EN), Dark `rgb(252,252,252)`.
- Both review CTA links and mobile author links target the owner's received Recommendations, not the reviewers' profiles. LinkedIn requires sign-in in this browser, so the destination content could not be inspected anonymously.
- At 2560px the carousel runs from x0 to x2545 (the full client width); document scroll width is also 2545. Other content keeps its existing maximum width.
- Mobile menu now matches Figma `321:2096`: theme pair on the left, EN and close on the right, titles on the left with hints on the right, About me replaces the obsolete CV row. Original menu SVGs downloaded locally. Dark arrow/close colors use semantic icon tokens.
- Mobile menu checked at 402 × 874 in Light/Dark and EN/RU; no page overflow.

## Superseded by grid verification — 12 December 2026

The carousel behavior above is historical. Current selected work uses the supplied grid and a nine-project modal catalog. See `../design-qa.md` for current visual and functional evidence.

## All-projects navigation — 12 December 2026

The former catalog dialog is superseded by `projects.html`, sharing the same cards and theme/language behavior. Current validation is in `../design-qa.md`.

## Preview formats and mobile grid — 13 December 2026

Three exact cover ratios, refreshed catalog card, three homepage projects on phones, full nine-project catalog and complete mobile header links verified. See `../design-qa.md` and `grid-formats/verification.json`.

## Animated previews — 13 December 2026

Coinask first left/tall and FATRA second right/wide, real native playback, pause/resume, offscreen pause, localized content, mobile selection Coinask/FATRA/ICTools and nine-project catalog verified. Current evidence: `../design-qa.md` and `animated-previews/verification.json`.
