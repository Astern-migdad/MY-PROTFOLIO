# ASTERN STUDIO — 10-Website Portfolio

Ten distinct, fictional brand websites built as a web-design portfolio demonstration.
Each is hand-coded (HTML5, CSS3, vanilla JS) — no frameworks, no build step, no tracking,
no API keys, no stock photos. All artwork is original SVG.

| # | Project | Niche | Folder | Live URL (after enabling Pages) | Status |
|---|---------|-------|--------|--------------------------------|--------|
| 1 | Maison Élan | Luxury Restaurant | `sites/maison-elan` | `…/MY-PROTFOLIO/sites/maison-elan/` | Built · pending Pages |
| 2 | FORM Atelier | Architecture Studio | `sites/form-atelier` | `…/MY-PROTFOLIO/sites/form-atelier/` | Built · pending Pages |
| 3 | FORGE Athletics | Fitness Studio | `sites/forge-athletics` | `…/MY-PROTFOLIO/sites/forge-athletics/` | Built · pending Pages |
| 4 | NOVA Dental | Dental Clinic | `sites/nova-dental` | `…/MY-PROTFOLIO/sites/nova-dental/` | Built · pending Pages |
| 5 | VELORA Estates | Luxury Real Estate | `sites/velora-estates` | `…/MY-PROTFOLIO/sites/velora-estates/` | Built · pending Pages |
| 6 | FLOWBASE | SaaS Product | `sites/flowbase` | `…/MY-PROTFOLIO/sites/flowbase/` | Built · pending Pages |
| 7 | NORTHSTAR Creative | Creative Agency | `sites/northstar-creative` | `…/MY-PROTFOLIO/sites/northstar-creative/` | Built · pending Pages |
| 8 | AURELLE Skin | Skincare E-commerce | `sites/aurelle-skin` | `…/MY-PROTFOLIO/sites/aurelle-skin/` | Built · pending Pages |
| 9 | THE SOLEN | Boutique Hotel | `sites/the-solen` | `…/MY-PROTFOLIO/sites/the-solen/` | Built · pending Pages |
| 10 | MERIDIAN LEGAL | Legal Consultancy | `sites/meridian-legal` | `…/MY-PROTFOLIO/sites/meridian-legal/` | Built · pending Pages |

## Make them live
GitHub Pages could not be enabled by the automation (the connected token lacks Pages +
repository-creation permission). **Enable it manually:** repo **Settings → Pages → Source:
Deploy from a branch → `main` / `/ (root)` → Save.** Then each site is served at the URL
above. See [DEPLOY.md](DEPLOY.md) for the exact steps and for splitting into 10 separate
repositories via `split-repos.sh`.

## v2 upgrade — real photography + enhanced responsiveness
Every site now ships with **real, CC0 / public-domain sample photography** (processed to
responsive WebP with `srcset`/`sizes`, lazy-loaded, with descriptive alt text). Sources are
verified CC0 repositories: `mindstellar/shopclass-sample-data` (CC0 1.0) and
`ivanfonin/cc0-photos` (CC0 1.0). Full attribution lives in each site's
`assets/img/ATTRIBUTION.md`. Hero sections, project/product/room grids and detail pages use
art-directed photos; icon-based SVGs (treatment icons, feature diagrams) are retained where
they communicate better than photos.

**Animations** are powered by **GSAP** (`greensock/GSAP`) — the industry-standard animation
engine — with **ScrollTrigger** and **SplitText**, all vendored locally (`assets/js/gsap.min.js`,
`ScrollTrigger.min.js`, `SplitText.min.js`). No CDN, no build step. The UX layer includes:
section fade-up reveals on scroll, **word-by-word text reveals** on headings, staggered grid-item
reveals, a choreographed hero entrance, and subtle scroll-linked **parallax** on hero imagery.
Every animation respects `prefers-reduced-motion` and falls back to CSS/IntersectionObserver if
JS or GSAP is unavailable — content is never hidden if the library fails to load.

**Responsiveness** has been substantially upgraded: a shared fluid type scale, granular
breakpoints (1024 / 980 / 880 / 768 / 720 / 560 / 520 px), grid reflow from multi-column to
single-column, 44px touch targets, full-width buttons/CTAs on mobile, stacked forms, and
overflow guards. No horizontal scrolling at 375 / 768 / 1024 / 1440 px.

## Per-site design notes
- **Maison Élan** — dark editorial, brass accents, still-life SVG, filterable sample menu, reservations demo.
- **FORM Atelier** — minimal monochrome, Space Grotesk, building-study SVGs, process steps, enquiry.
- **FORGE Athletics** — near-black + volt, Archivo, barbell motif, programs, coaches, pricing, schedule.
- **NOVA Dental** — calm teal/white, Plus Jakarta Sans, tooth/leaf SVG, treatments, team, appointment demo.
- **VELORA Estates** — deep navy + gold, Fraunces, listings grid + a property detail page, enquiry.
- **FLOWBASE** — light indigo, Sora, original product UI mockups, feature rows, pricing, FAQ accordion.
- **NORTHSTAR Creative** — dark + coral, Syne, oversized hero + marquee, services, case studies.
- **AURELLE Skin** — blush/plum, Playfair + Jost, product grid, detail page, working demo cart drawer.
- **THE SOLEN** — sand/terracotta + teal, Fraunces + Outfit, horizon hero, rooms, amenities, gallery, booking demo.
- **MERIDIAN LEGAL** — navy + gold, Libre Baskerville, stately hero, practice areas, lawyers, FAQ, consultation.

## Honesty / demo behaviour
All brands, prices, addresses, phone numbers and contact details are fictional. No testimonials
or performance claims are presented as real. Every form is a front-end demo (validated in the
browser, nothing is sent or stored); enquiry pages offer a mailto alternative. Legal pages
describe this behaviour accurately.

## Local preview
```bash
python3 -m http.server 8080
# open http://localhost:8080  (hub) or /sites/<brand>/
```
