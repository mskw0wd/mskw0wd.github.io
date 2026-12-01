# Maxim Sitov — Portfolio

Static HTML, CSS and JavaScript, published from main / root with GitHub Pages at http://mxstv.work.

## Figma synchronization — 2026-11-22

Source: https://www.figma.com/design/VuiGUGfvO27ovUKclY1731?node-id=312-1171

- Desktop 312:1172, mobile 321:1433, expanded experience 321:2289, menu 321:2096.
- tokens.css mirrors the 16 Colors variables and ten named Geist text styles. Figma AUTO line heights use the matching rendered Geist metrics.
- styles.css consumes these tokens for desktop/mobile layout, type and colors.
- Native scroll-snap carousel, all-projects view, experience and review disclosures, EN/RU, accessible full-screen menu with focus containment and Escape.
- Icons and current portrait crops exported directly from Figma; local assets only.
- Placeholder cases, the design's labels (14 projects / 6), and empty CV/social/review URLs are retained from the design. Fill SETTINGS and PROJECTS in script.js when real content is ready.

## Preview

Run python3 -m http.server 8765 --directory . and open http://localhost:8765.

## Publishing

Commit file updates to main. GitHub Pages publishes automatically. Keep the CNAME file mxstv.work.
