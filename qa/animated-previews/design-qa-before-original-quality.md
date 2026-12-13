# Animated Coinask and FATRA previews — 13 December 2026

final result: passed

## Scope and source material

User supplied `Coinask_Portfolio_Insight_Web.mp4` and `FATRA_Showcase_Dribbble_Preview.mp4` in the workspace root, requested Coinask in the first left/tall slot and FATRA in the second right/wide slot, and approved Coinask/FATRA/ICTools as the mobile homepage selection.

- Placement screenshot preserved as `qa/animated-previews/placement-reference.png`.
- Both full video timelines were inspected with Video Understanding: Coinask 0–15s (six overview frames), FATRA 0–36.8s (eight overview frames). Source material confirms portfolio health/allocation/diversification/idle capital for Coinask and the SME-credit platform website/model/investor content for FATRA.
- Coinask delivery: H.264, 1080 × 1620, 60fps, 15s, no audio, 1,014,840 bytes. Runtime copy matches the user's web file byte for byte.
- FATRA delivery: H.264, yuv420p, 960 × 720, 30fps, 36.8s, no audio, fast-start, 2,103,904 bytes. Original remains unchanged at 1920 × 1440 and 19,358,159 bytes. Timeline and full frame preserved.
- Local posters extracted from Coinask 5.5s and FATRA 0s. No generated substitutes.

## Visual evidence

- Browser: in-app preview at `http://127.0.0.1:8765/index.html?lang=ru#work`.
- Desktop CSS viewport 1920 × 1538, host DPR 1.3; raw capture `qa/animated-previews/desktop-ru-full.jpg` (1908 × 4765). The host changes painted capture scale, compensated by 1.3 when isolating the 1400 × 1505 grid in `desktop-grid.jpg`.
- Combined layout reference and implementation: `qa/animated-previews/layout-comparison.jpg` (1400 × 793). The reference retains old placeholder labels; the user's marked slots, rather than those labels, determine the new project assignments.
- Focused actual-source/rendered-frame comparison: `qa/animated-previews/frame-comparison.jpg` (1200 × 490). Coinask starts with the supplied frame; FATRA's full 4:3 frame fits inside the wide slot without distortion or lost content. Controls are visible in the rendered samples.
- Mobile raw capture `qa/animated-previews/mobile-ru-full.jpg`; measured desktop and mobile geometry in `verification.json`.

## Findings and fidelity surfaces

No remaining actionable P0/P1/P2 findings.

- Typography/copy: existing Geist and card styles retained, including 12px metadata-to-heading and 8px heading-to-description gaps. Titles, descriptions and types move with their project. Coinask's bilingual copy now describes the shown portfolio analytics; FATRA's description identifies the site, financing model and investor information. No outcome metrics added.
- Layout: Coinask first left, tall 452:678; FATRA second right, wide 452:254. Tribe moves to the top middle and QuivAR below Coinask, preserving every project. ICTools and Vprognoze remain medium, Element360 wide. All three cover ratios and 32px grid gaps remain.
- Colors/assets: original video colors retained. Coinask uses sampled #f5f5f5 and FATRA white around contained media. FATRA's supplied 4:3 aspect differs from the wide slot; full-frame contain fitting is the intentional adaptation described to the user. Source-frame comparison confirms complete framing.
- Playback affordance: each video has a localized pause/play button. Decorative video elements are hidden from assistive technology; the controls and project headings remain accessible. Static posters cover loading/reduced-motion states.

## Functional verification

- Both videos reached readyState 4 with no media error and played with advancing currentTime while in view. Observed native dimensions: Coinask 1080 × 1620, FATRA 960 × 720. Muted and loop flags confirmed.
- Coinask Pause changed paused to true; Play resumed the same timeline.
- Scrolling to the end of the page placed both previews outside the viewport; both paused automatically. Playback also checks document visibility.
- Source review confirms no autoplay fetch while reduced motion is requested; explicit Play remains available. That preference was not emulated through browser settings.
- Language switch rebuilds localized cards and controls. Old videos and observers are disposed during a rebuild; two video elements remain rather than duplicated players.
- At mobile widths 402 and 320, the homepage DOM contains exactly Coinask, FATRA and ICTools, followed by its catalog link. No document or CTA overflow. Cover measurements preserve 452:678, 452:254 and 452:516.
- Crossed the 768px breakpoint in browser verification: desktop composition restores seven selected projects; mobile rebuilds the approved three in order.
- Clicked the mobile catalog link: standalone catalog contains all nine projects and both video previews. Locale is preserved.
- Browser console inspection returned no warnings or errors.
- JavaScript syntax, Git whitespace checks, local asset existence, media metadata and Coinask byte-copy checks passed.

## Limits and history

Physical phones and reduced-motion/browser autoplay policies beyond this in-app browser were not tested. If autoplay is declined, the poster and explicit Play action remain available. No production deployment was requested or performed.

Previous format-only QA is archived at `qa/grid-formats/design-qa-before-animated-previews.md`.
