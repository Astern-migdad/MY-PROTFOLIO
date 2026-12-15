#!/usr/bin/env bash
# Splits the 10 demo sites into their own GitHub repositories and enables Pages.
# Requires: gh authenticated WITH repository creation + Pages permission
# (or a PAT with `repo` scope). Run from the repo root.
set -e
OWNER=$(gh api user --jq '.login')
SITES=(maison-elan form-atelier forge-athletics nova-dental velora-estates flowbase northstar-creative aurelle-skin the-solen meridian-legal)
NAMES=(astern-maison-elan astern-form-atelier astern-forge-athletics astern-nova-dental astern-velora-estates astern-flowbase astern-northstar-creative astern-aurelle-skin astern-the-solen astern-meridian-legal)
BASE="https://$OWNER.github.io"

for i in "${!SITES[@]}"; do
  key=${SITES[$i]}; repo=${NAMES[$i]}
  echo "== $repo =="
  gh repo create "$repo" --public --description "$key — ASTERN STUDIO portfolio demo" || echo "repo exists, continuing"
  tmp=$(mktemp -d)
  cp -r "sites/$key" "$tmp/site"
  cd "$tmp/site"
  git init -q && git config user.email "demo@astern.studio" && git config user.name "ASTERN STUDIO"
  git add -A && git commit -qm "Initial: $key demo site"
  git branch -M main
  git push -q "https://github.com/$OWNER/$repo.git" main --force
  cd "$OLDPWD"
  gh api -X POST "/repos/$OWNER/$repo/pages" -f source[branch]=main -f source[path]=/ || true
  echo "  -> $BASE/$repo/"
  rm -rf "$tmp"
done
echo "Done. Enable Pages if the API step was blocked, then verify each URL."
