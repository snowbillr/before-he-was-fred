#!/bin/bash
# Records new and changed lines. The first run downloads the voices (about 450 MB) into .tools/.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .tools/models
[ -x .tools/venv/bin/python ] || { python3 -m venv .tools/venv; .tools/venv/bin/pip -q install 'sherpa-onnx==1.12.40' soundfile numpy scipy; }
for model in kokoro-multi-lang-v1_0 vits-piper-de_DE-thorsten-high; do
  [ -d .tools/models/$model ] || curl -fL "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$model.tar.bz2" | tar xj -C .tools/models
done
node scripts/export-lines.mjs | .tools/venv/bin/python scripts/voice.py "$@"
