#!/usr/bin/env bash
# Build src/assets/map/hydro.json: the rivers and lakes drawn on the chapter maps.
#
# Source: Natural Earth 1:10m "Rivers + lake centerlines" and "Lakes" (public domain,
# naturalearthdata.com), from the project's GitHub mirror (nvkelso/natural-earth-vector).
# Clipped to the North Atlantic, Mediterranean and Middle East (-80..60 E, 25..62 N),
# simplified and quantized. The Caspian is left out because world-atlas already draws it as sea.
#
# Needs mapshaper: `npx -y mapshaper@0.6 ...` works without adding it to package.json.
set -euo pipefail
NE=https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson
TMP=$(mktemp -d)
curl -sfL -o "$TMP/rivers.geojson" "$NE/ne_10m_rivers_lake_centerlines.geojson"
curl -sfL -o "$TMP/lakes.geojson" "$NE/ne_10m_lakes.geojson"
MS="npx -y mapshaper@0.6"
$MS -i "$TMP/rivers.geojson" -filter "featurecla === 'River' && scalerank <= 9" -clip bbox=-80,25,60,62 \
  -simplify 12% keep-shapes -filter-fields name -rename-layers rivers -o "$TMP/rivers.json" format=geojson
$MS -i "$TMP/lakes.geojson" -filter "name !== 'Caspian Sea' && scalerank <= 6" -clip bbox=-80,25,60,62 \
  -simplify 12% keep-shapes -filter-fields name -rename-layers lakes -o "$TMP/lakes.json" format=geojson
$MS -i "$TMP/rivers.json" "$TMP/lakes.json" combine-files -o src/assets/map/hydro.json format=topojson quantization=1e5
rm -rf "$TMP"
