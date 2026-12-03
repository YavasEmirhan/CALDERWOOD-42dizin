# Calderwood Insurance Agency website (42 pages, EN / ES / TR)

Static multi-page site for calderwoodagency.com, built from the "Calderwood Insurance Agency Yeni Web Sitesi ve SEO Çalışması" plan.

## Structure
- `src/` page content and templates (`pages-*.mjs`), shared parts (`lib.mjs`), facts (`data.mjs`), styles and script (`assets/`)
- `dist/` built site: 42 HTML pages, `sitemap.xml` (with hreflang), `robots.txt`
- `qa/check.py` Playwright checks (overflow, H1, meta, links, tap size, form and menu behaviour)

## Build
```
npm run build      # writes dist/
npm run check      # needs Python Playwright and Chrome
```
Links in `dist/` are relative `.html` files so the site opens anywhere. On the live Next.js site the URLs are the clean paths (`/insurance/auto`), as used in canonical tags and the sitemap.

## Before going live
- Forms: set `data-endpoint` on each `form[data-quote-form]` to the agency's Web3Forms endpoint
- 301 redirect `/auto-insurance-mundelein` → `/insurance/auto`, and non-www → www
- Replace the text wordmark with the logo file (SVG), and the team initials with real photos
- Confirm with the agency: weekend hours, Allstate name/logo use, team roles, privacy policy text
- Spanish and Turkish copy reviewed by a native speaker
