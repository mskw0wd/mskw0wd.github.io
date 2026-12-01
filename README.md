# Maxim Sitov — Portfolio

Existing static HTML/CSS/JavaScript site. No framework, runtime packages, or build step.

## Homepage redesign — 1 December 2026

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
