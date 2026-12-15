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
