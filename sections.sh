#!/usr/bin/env bash
set -euo pipefail
mkdir -p dist/sections
for section in hero features pricing; do
  case "$section" in
    hero) parts=(Hero Review);;
    pricing) parts=(Pricing);;
    features) parts=(Features);;
  esac
  files=(src/global.css src/ui.tsx public/{geist.woff2,sola.jpg,OFL.txt} LICENSE shadcn-LICENSE.txt)
  if [[ "$section" == hero ]]; then files+=(src/Landscape.tsx public/hero-twilight.jpg); fi
  for part in "${parts[@]}"; do
    files+=("src/sections/$part.tsx" "src/sections/${part,,}.css")
  done
  git archive --format=zip -o "dist/sections/$section.zip" HEAD -- "${files[@]}" SECTIONS.md
done
