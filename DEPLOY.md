# Deployment notes — ASTERN STUDIO (10 sites)

## What was built
Ten independent, fictional brand websites, each hand-coded (HTML/CSS/JS, no frameworks,
no build step, no tracking, no API keys). All imagery is original SVG. Each site lives in
`sites/<brand>/` and works from any sub-path, so it deploys unchanged to GitHub Pages.

## Status (why this is one repo, not ten)
The GitHub integration token used for this build has **`createRepository`** and
**Pages write** permissions disabled (both `gh repo create` and `gh api .../pages` return
`403 Resource not accessible by integration`). So:

- ✅ Source was pushed to this repo (`MY-PROTFOLIO`, `main`) where push/admin is allowed.
- ⚠️ GitHub Pages could not be enabled via the API. **One manual step is required** (below).
- ⚠️ Ten *separate* repositories could not be created by the agent. A ready script
  (`split-repos.sh`) creates them automatically once the permission is granted.

## Make the 10 URLs live (manual, ~1 minute)
1. Go to **Settings → Pages** in this repository (`Astern-migdad/MY-PROTFOLIO`).
2. Under **Build and deployment**, set **Source = Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
4. Wait ~30–60 s. The 10 sites become available at:
   `https://astern-migdad.github.io/MY-PROTFOLIO/sites/<brand>/`

(Enforcing HTTPS is automatic on GitHub Pages; the "force HTTPS" box is on by default.)

## Split into 10 separate repositories (optional, exact spec names)
If you reconnect GitHub with **repo creation + Pages** permission (or use a personal access
token with `repo` scope), run:

```bash
chmod +x split-repos.sh
./split-repos.sh
```

It creates `astern-maison-elan`, `astern-form-atelier`, … (the exact names from the brief),
pushes each site to its own repo and enables GitHub Pages on each. Existing sub-folder URLs
keep working until you retire them.

## Notes
- Every form is a front-end demo: nothing is transmitted or stored.
- Legal pages describe the demo behaviour honestly; brands/prices/addresses are fictional.
- `robots.txt` and `sitemap.xml` exist at the repo root and inside each site folder.
