#!/usr/bin/env bash
# Builds the small prints for the Fred finale collage (feedback #65) from every photograph and
# image the site uses or has retired. Re-run after adding images: bash scripts/collage-thumbs.sh
# Skips the images the Fred card itself shows (its papers and clippings in chapter 6), so the collage
# doesn't repeat what sits on the card, and the handwriting strips of the chapter quotes.
# Also skips the uncropped calf's head painting: only its crop, without the raw ox tongue, is shown.
# Prints already there are kept even if their original is gone: some are the only copy of a retired
# picture. If you rename or move an image, delete the print under its old name so it doesn't show twice.
# Needs ImageMagick with WebP support. Output: src/assets/collage/*.webp (about 360px wide).
set -euo pipefail
cd "$(dirname "$0")/.."
out=src/assets/collage
mkdir -p "$out"
find src/chapters src/journal src/assets/unused -type f \
  \( -name '*.jpg' -o -name '*.jpeg' -o -name '*.png' -o -name '*.webp' \) | grep -v -E 'src/chapters/06/(fritz-|fred-|reed-|army-|linns-|essay-)|caillebotte-calfs-head-full|quote-[0-9]+\.webp' | sort | while read -r file; do
  # Thin strips (such as the cropped manifest line) are only text once cropped into a print: skip them.
  read -r w h < <(identify -format '%w %h\n' "$file" | head -1)
  if (( w > 3 * h || h > 3 * w )); then echo "Skipped strip: $file"; continue; fi
  name=$(echo "${file#src/}" | sed 's#/#-#g; s#\.[a-z]*$##')
  convert "$file" -auto-orient -resize '360x360>' -strip -quality 62 "$out/$name.webp"
done
echo "Wrote $(ls "$out" | wc -l) prints ($(du -sh "$out" | cut -f1)) to $out"
