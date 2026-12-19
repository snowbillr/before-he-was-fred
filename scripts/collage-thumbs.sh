#!/usr/bin/env bash
# Builds the small prints for the Fred finale collage (feedback #65) from every photograph and
# image the site uses or has retired. Re-run after adding images: bash scripts/collage-thumbs.sh
# Needs ImageMagick with WebP support. Output: src/assets/collage/*.webp (about 360px wide).
set -euo pipefail
cd "$(dirname "$0")/.."
out=src/assets/collage
rm -rf "$out" && mkdir -p "$out"
find src/chapters src/journal src/assets/unused src/assets/fritz-riesenfeld-1940.webp -type f \
  \( -name '*.jpg' -o -name '*.jpeg' -o -name '*.png' -o -name '*.webp' \) | sort | while read -r file; do
  name=$(echo "${file#src/}" | sed 's#/#-#g; s#\.[a-z]*$##')
  convert "$file" -auto-orient -resize '360x360>' -strip -quality 62 "$out/$name.webp"
done
echo "Wrote $(ls "$out" | wc -l) prints ($(du -sh "$out" | cut -f1)) to $out"
