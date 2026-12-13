# FATRA original quality and preview controls — 13 December 2026

final result: passed

## Change and evidence

- FATRA's live source is now `assets/projects/videos/fatra-original.mp4`, the exact original 19,358,159-byte MP4, 1920 × 1440. SHA-256 comparison confirmed byte identity with the file supplied by the user. No frame or audio re-encoding.
- Full-resolution poster regenerated from the original first frame.
- FATRA card now uses 4:3, matching the original video. Desktop browser measurement: 445.34375 × 334 CSS px; native videoWidth/videoHeight 1920 × 1440; no media error. Mobile measurement: 460 × 345, exact 4:3, no horizontal overflow.
- Fixed original three formats remain for the other projects; the fourth format is the user's requested FATRA exception. Placement remains second in the right column; the mobile selection remains Coinask/FATRA/ICTools.
- Pause/play button checks in the live in-app browser: hover=true/focus=false → opacity 1; hover=false/focus=false → opacity 0; hover=false/focus=true → opacity 1. Buttons retain pointer interaction only when shown.
- Media groups accept focus from touch to make the same controls reachable without a mouse. Physical touch hardware was not tested.
- Coinask's title and description were preserved exactly. No draft copy was installed.
- JavaScript syntax and Git whitespace checks passed.

## Scope

Native media playback, offscreen pause, card positioning, localization and catalog behavior were verified in the prior iteration and are unchanged. Earlier full playback/visual evidence is archived at `qa/animated-previews/design-qa-before-original-quality.md` and the adjacent screenshots. This change replaces only FATRA's source quality/aspect and the reveal behavior of both media controls. No production deployment was requested or performed.

## Updated Coinask source — 13 December 2026

- Updated user MP4 copied without re-encoding to `assets/projects/videos/coinask-preview-v2.mp4`; `cmp` confirmed byte identity (1,003,423 bytes). New first-frame poster is `assets/projects/posters/coinask-v2.jpg`.
- Live browser confirmed the new URL, duration 12.2 s, native 1080 × 1620, readyState 4, paused false, advancing currentTime, no media error.
- FATRA rechecked on screen: original source, native 1920 × 1440, readyState 4, playing without error, cover ratio 452 / 339.
- Shared renderer updates both homepage and catalog. Coinask bilingual copy remains unchanged. JavaScript syntax and Git whitespace checks passed.

## Mobile preview focus fix — 13 December 2026

- Removed media-container tabindex and the touch pointerdown handler that prevented default scrolling and forced focus, producing the reported outline. Desktop keyboard focus now targets the button itself.
- Preview controls hidden at widths below 768 px and for primary non-hover/coarse input; mouse hover reveal gated to hover/fine input.
- Browser at 530 CSS px: clicking preview and PageDown left the container unfocused with outline none, no tabindex, button display none, video playing. At 1230 CSS px, button display block; keyboard focus reveals opacity 1.
- JavaScript syntax and Git whitespace checks passed. Actual iPhone Safari touch scrolling remains a physical-device check; the reported force-focus handler is removed.

## Local FATRA replacement — 13 December 2026

- New source copied byte-identically as `assets/projects/videos/fatra-preview-v2.mp4`, 19,469,167 bytes, 1920 × 1264, 30 FPS, 36.8 seconds. Full-resolution first-frame poster regenerated.
- Browser confirmed new local URL, native 1920 × 1264, duration 36.8, readyState 4, paused false and advancing currentTime with no media error. Card measured 468 × 308.09375 CSS px, matching ratio 480 / 316 (120:79). Mobile pause button remains display none.
- Updated both shared project data and catalog snapshot. Syntax/whitespace checks passed. No commit, push or deployment performed for this replacement, per user request.
