# Maxim Sitov — Portfolio

## FATRA case study — 13 December 2026

`fatra.html` is the first case page (copy in `case-fatra.js`, images in `assets/cases/fatra`, shared `.case*` styles). The FATRA preview on the homepage and in the catalog links to it through the project's `href`; the user approved publication.

The preview video was re-rendered from the motion source in two sizes: `fatra-preview-v3-960.mp4` and `fatra-preview-v3-1920.mp4`. `previewSource` in `script.js` picks one by the card's physical pixel width. The notes below on `fatra-preview-v2.mp4` are historical.

The case hero plays the same video; on Retina desktops it uses `assets/cases/fatra/cover-2448.mp4`, rendered from the same motion source.

Every case page must have the centered home link: `site-header--home-link` on the header and an `a.site-header__home` with `data-home-section="work"` and `data-i18n="navHome"`, as in `fatra.html` and `projects.html`.

## Pinned header, cards and favicon — 14 December 2026

The header is sticky on every page, in the page background color and without a shadow: 80px on desktop, 72px on phones. Anchors use `scroll-padding-top` to clear it. A card whose project has an `href` is clickable as a whole. FATRA and Tribe swapped places; ICTools and Vprognoze have new covers. Descriptions are one line. The favicon set and `site.webmanifest` are in the root. These changes are on `feature/homepage-redesign` and need the user's approval before going to `main`, which publishes the site.

## FATRA preview update — 13 December 2026 (historical)

Current local FATRA uses `fatra-preview-v2.mp4`, 1920 × 1264, 36.8 seconds, copied without re-encoding. Its card now matches the exact 120:79 video ratio. The user approved synchronizing this replacement to GitHub. Netlify publication remains stopped. Earlier 4:3/original-file notes below are historical.

## Publication — 13 December 2026

Production domain: https://mxstv.work. On 13 December 2026, DNS was switched from Netlify to GitHub Pages. GitHub Pages automatically publishes the root of `main` in `mskw0wd/mskw0wd.github.io`. The four apex A records point to 185.199.108.153 through 185.199.111.153; `www` points to `mskw0wd.github.io`. Namecheap BasicDNS, mail forwarding MX and SPF records are preserved. Netlify manual uploads are no longer part of the publication workflow. The custom domain is configured in GitHub Pages, its TLS certificate is issued, and Enforce HTTPS is enabled. Both HTTPS domain variants were verified; `www` redirects to the apex domain.

## Coinask updated source — 13 December 2026

The active Coinask source is `assets/projects/videos/coinask-preview-v2.mp4`, byte-identical to the updated user file: 1,003,423 bytes, 1080 × 1620, 60 FPS, 12.2 seconds. It was copied without re-encoding. Its first-frame poster is `assets/projects/posters/coinask-v2.jpg`. Bilingual copy is unchanged pending discussion.

Existing static HTML/CSS/JavaScript site. No framework, runtime packages, or build step.

## FATRA original quality and hover controls — 13 December 2026

FATRA now uses `assets/projects/videos/fatra-original.mp4`, an exact byte-for-byte copy of the user's 1920 × 1440 source (19,358,159 bytes), with no re-encoding. Its card uses the new 4:3 landscape format (452 × 339) on both pages and all breakpoints. The poster was regenerated at the full native resolution. Earlier optimized-file notes below are historical.

Pause/play buttons are hidden by default and appear on media hover or keyboard focus. Mobile/touch previews have no pause control and never force focus when scrolling; desktop keyboard focus remains on the control itself. Coinask's current title and description are unchanged pending copy discussion.

## Animated previews — 13 December 2026 (historical)

Coinask is the first left/tall card; FATRA is the second right/wide card. Tribe moves to the top middle and QuivAR to the second left slot, preserving all seven selected projects and all nine catalog entries. Project metadata and bilingual case copy travel with their project.

Source MP4s remain in the workspace root. Runtime files are under `assets/projects/videos`; posters are under `assets/projects/posters`. Coinask is the original 1,014,840-byte web MP4. FATRA is optimized from 19,358,159 bytes to 2,103,904 bytes at 960 × 720, with the original 36.8-second timeline and full 4:3 frame. The wide slot uses contain fitting with a white background.

`setupProjectMedia` loads/plays previews when visible, pauses them offscreen or in a hidden document, provides pause/play controls, and leaves posters until explicitly played when reduced motion is requested. Rebuilding the grid on language/breakpoint changes disposes old media and observers. Manual pause intent survives these same-page rebuilds. Videos are silent, looped and inline.

On the mobile homepage the three cards are explicitly ordered Coinask, FATRA, ICTools. The full catalog retains nine. See `content/preview-formats.md`, `content/project-copy.md` and `design-qa.md`.

## Preview formats — 13 December 2026

The three Preview variants are fixed ratios: 452 × 678, 452 × 516 and 452 × 254. Each project selects `coverFormat` from the shared `COVER_FORMATS` definition. Image slots retain their ratio at all breakpoints. The all-projects card uses the wide ratio, 15px description, bottom action row and the original 20px Figma arrow.

On the homepage below 768px, only Coinask, FATRA and ICTools are rendered, followed directly by the all-projects link. Hidden cards do not allocate masonry rows. The separate catalog always shows all nine projects. Approved 32px grid gaps remain. See `content/preview-formats.md` for export sizes and assignments, and `qa/grid-formats/verification.json` for measured ratios and responsive results.

The catalog mobile header displays the full email, Home link and menu in one row on narrow screens. Language/theme controls remain available in the menu. They were checked at 320px with no text clipping or overlap.

## All-projects page — 12 December 2026

The homepage catalog card is a normal link to `projects.html?lang=ru|en`. Both pages share `script.js`, cards, theme and language settings. The catalog has its own H1, bilingual introduction and all nine projects in the same masonry composition. Its header offers a return to the homepage; mobile About/Experience links also return to the corresponding homepage section. Direct loading and browser Back work normally. The former catalog dialog and its styles/handlers were removed.

Figma source: `VuiGUGfvO27ovUKclY1731`, frame `559:8923`; current introduction alignment was confirmed from `570:9799`. Existing approved spacing is shared: 32px between cards/columns, 12px below project metadata, 8px below case titles. Review evidence is in `qa/all-projects` and `design-qa.md`.

## Portfolio grid — 12 December 2026

Selected work uses the supplied three-column composition, two columns on tablets and one on phones. On phones the homepage shows the approved Coinask, FATRA and ICTools selection plus the all-projects card; the catalog still shows all nine. The seven selected projects are QuivAR, Coinask, ICTools, FATRA, Vprognoze, Tribe and Element360. All-projects navigates to `projects.html`, a standalone page with nine distinct projects, including ReachGoals and JuicyBet. Vprognoze web and mobile are one project; the mobile cover remains available through the responsive picture.

Editable copy lives in `script.js`; `content/project-copy.json` and `content/project-copy.md` are review snapshots. `content/project-sources.md` records provenance and confirmed scope. Types remain English in both locales. No outcome metrics or case-study URLs have been invented.

Local preview: `http://127.0.0.1:8765/?lang=ru#work`; all projects: `http://127.0.0.1:8765/projects.html?lang=ru`. See `design-qa.md` for current validation. The notes below describe the previous carousel baseline and are retained as history.

## Homepage redesign — 1 December 2026 (historical)

Work branch: `feature/homepage-redesign`. Do not merge or publish to mxstv.work without approval.

The GitHub repository was behind the live Netlify Drop deployment. Commit `01ae357` preserves the current local/production baseline before the redesign. The original workspace copy in `../portfolio` is untouched.

Design references in Figma file `VuiGUGfvO27ovUKclY1731`:

- Desktop default `312:1172`; expanded photos `461:6889` / `461:6909`.
- Mobile `321:1433`; expanded experience `321:2289`; menu `321:2096`.
- Colors collection and Geist styles are reused in `tokens.css`.
- Original portrait and theme/arrow icons are downloaded into `assets/figma`.

## Run and validate

```sh
python3 -m http.server 8765 --bind 127.0.0.1
node --check script.js
node --check theme.js
git diff --check
```

Open http://127.0.0.1:8765/?lang=en or `?lang=ru`.

`netlify.toml` supplies equivalent syntax checks for future Git-connected preview builds. The existing production project currently uses Netlify Drop rather than Git continuous deployment. Pushing this feature branch does not update production.

## Photos

Figma has empty photo containers. These intentionally remain empty, as requested. Set `src`, optional `full`, and translated `alt` in `HERO_PHOTOS` in `script.js` to enable each photo's Lightbox button. Use local image paths. The avatar is never a button.

The photo row reserves 124px throughout. CSS transforms/opacity unfold the row over 350ms without moving the text or following sections. On narrow screens all five tiles fit inside the available width. First touch expands; a second touch opens the selected available photo. Mouse hover, keyboard focus, native dialog focus containment, Escape, previous/next buttons, arrow keys, backdrop dismissal and reduced motion are supported.

## Theme and language

`theme.js` is a small blocking head script before CSS. It applies the saved `portfolio-theme`, otherwise the system preference; system changes are followed until a manual choice. Storage errors are tolerated, and changes sync across tabs.

For any future case page, include the same `theme.js` before `tokens.css` and `styles.css`, and consume the semantic color tokens. There are currently no case HTML pages in this repository. Existing contact links, social URLs, CVs and the JuicyBet Medium link are retained. `portfolio-lang` and `?lang=en|ru` continue to work.

## Design gaps and deliberate adaptations

- Figma defines only Light; Dark extends the same semantic roles and needs visual approval.
- Photo containers have no image fills. Lightbox was tested with isolated local fixtures; fixture photos are not deployed.
- New desktop case covers are blank in Figma. Existing original project covers are retained inside the new 823 × 532 strip; mobile uses the existing 348 × 458 crops. No substitute artwork was generated.
- The mobile placeholder count says 6; the existing site contains 8 real projects. All 8 and their accurate count are retained.
- Case URLs are not supplied. A “Read Case Study” link appears when a project's `href` is provided. No dead case-study buttons were added. The existing Medium link remains visible.
- The closed mobile header includes a compact theme control; the open menu uses the Figma moon/sun pair, navigation order and original arrow/close assets. The two review links target the owner’s received LinkedIn Recommendations.
- Footer credit follows the desktop design, with the actual update date. Mobile also includes the footer.
- At narrow intermediate widths CTA links can wrap to preserve readable text and touch targets.

See `qa/verification.md` for checks and limitations. Screenshots are local review artifacts in `qa/screenshots` and are excluded from Git and deployment.
