#!/bin/bash
# Renders a scene to out/<scene>.mp4 at broadcast-like loudness, with subtitles beside it and inside it.
set -euo pipefail
cd "$(dirname "$0")/.."
scene=${1:-tahir-pass}
node scripts/check-script.mjs
npx remotion render "$scene" "out/$scene-raw.mp4"
node scripts/subtitles.mjs "$scene" > "out/$scene.srt"
measured=$(ffmpeg -hide_banner -i "out/$scene-raw.mp4" -af loudnorm=I=-16:TP=-1.5:LRA=14:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { node -p "JSON.parse(process.argv[1])['$1']" "$measured"; }
ffmpeg -v error -y -i "out/$scene-raw.mp4" -i "out/$scene.srt" -map 0:v -map 0:a -map 1 -c:v copy -c:s mov_text -metadata:s:s:0 language=eng \
  -af "loudnorm=I=-16:TP=-1.5:LRA=14:linear=true:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset)" \
  -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/$scene.mp4"
rm "out/$scene-raw.mp4"
echo "out/$scene.mp4"
