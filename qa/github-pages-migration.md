# GitHub Pages migration — 13 December 2026

- Namecheap BasicDNS apex A records: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. `www` CNAME: mskw0wd.github.io.
- All five mail forwarding MX records and the existing SPF record match the pre-migration backup.
- GitHub Pages publishes `main` / root. Custom domain mxstv.work is saved; DNS check successful; TLS certificate issued; Enforce HTTPS enabled. The old pending certificate request was restarted by removing and re-saving the same domain as documented by GitHub.
- HTTPS apex: HTTP 200 from GitHub.com, normal certificate verification. HTTPS www: HTTP 301 to https://mxstv.work/. HTTP apex redirects to HTTPS.
- In-app browser loaded the site over HTTPS without a certificate interstitial. FATRA source: assets/projects/videos/fatra-preview-v2.mp4, native 1920 × 1264, readyState 4, playing with advancing currentTime and no media error.
- New local case-study and FATRA v3 changes present in the workspace are not part of this deployment and were not staged.
