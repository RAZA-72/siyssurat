# SIYS / Star-60 website

Open `index.html` in a browser, or upload the whole folder to the web root (works on cPanel / LiteSpeed as plain static files).

## What's inside
- `index.html` and `web-*.html` — the public website (25 pages, rebuilt)
- `login.html`, `sitemap.html` — portal entry and list of all pages
- `admin-*`, `student-*`, `parent-*`, `faculty-*`, `donor-*`, `admission-*` — portal screens (restyled to the new brand)
- `assets/site.css`, `assets/site.js` — public site design system ("Midnight" dark luxury theme: deep indigo, pearl text, saffron and emerald accents, platinum numbers; no gold, no pure white) and behaviour (no libraries)
- `assets/style.css`, `assets/app.js`, `assets/nav.js` — portal styles and shell
- `assets/fonts/` — self-hosted Gloock, Figtree and Hind Vadodara (no Google Fonts calls)
- `assets/photos/hd/` — sharpened 1920px versions of photos used in full-width banners
- `assets/docs/star-60-brochure-2026-27.pdf` — brochure made from the STAR-60 deck

## Content still to confirm (shown with an orange "to be confirmed" tag on the pages)
- Trustee names and photos (`web-trustees.html`)
- Years for the history timeline (`web-history-since-1918.html`)
- Hostel safety measures (`web-hostel.html`)
- Scholarship criteria and amounts (`web-z-a-saiyad-scholarship.html`)
- UPSC / GPSC batch dates (`web-upsc-gpsc-academy.html`)
- 80G status for donations (`web-donate.html`)
- Full 2025 results list (`web-results-and-achievers.html`)
- Policy pages are drafts for legal review

## SEO
- `sitemap.xml` and `robots.txt` are included; portals are blocked from search engines.
- Every public page has a canonical URL on https://siyssurat.com/ and the homepage has EducationalOrganization structured data.
- The current live site is marked noindex, nofollow; remove that when this site goes live so Google can index it.

## Notes
- All forms are front-end previews with validation; connect them to CodeIgniter / PHP handlers to go live.
- The intro video (YouTube e5Hc2B50Z7c) loads only when a visitor presses play.
- The registration countdown reads the deadline from `assets/site.js` (28 Dec 2026, IST).

## Premium features (all in `assets/site.js`, no libraries)
- Opening curtain with the crest on the first page of each visit
- Scroll progress hairline, smart header that hides while reading and returns on scroll up
- Scroll reveals for headings, cards, lists and timelines; count-up numbers
- 3D tilt and light-spotlight on programme cards and pillars; magnetic primary buttons; cursor ring (mouse only)
- Hero and page-banner parallax; hero spotlight that follows the pointer
- Homepage marquee ribbon and impact counters (years since 1918 updates automatically)
- "Talk to us" concierge panel (call, office, email, directions, apply) and back-to-top with reading ring
- Drag-to-scroll photo strip, active section highlight on policy pages, dark-styled map
- Everything respects "reduce motion" settings
