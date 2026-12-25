"""Records the lines that are new or changed, with open synthetic voices. Run through `npm run voice`.

To use a real recording instead, save it as public/voice/<scene>/<line id>.mp3, and put its
length in seconds in voice.json beside it.
"""
import json
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np
import sherpa_onnx as so
import soundfile as sf

FILM = Path(__file__).resolve().parent.parent
MODELS = FILM / '.tools' / 'models'
KOKORO = MODELS / 'kokoro-multi-lang-v1_0'
THORSTEN = MODELS / 'vits-piper-de_DE-thorsten-high'

# How names are said is in names.txt, in Kokoro's phonetic letters (W is the vowel of “house”).
# voice: (model, speaker, speed). Kokoro speakers: 3 af_heart, 16 am_michael, 21 bf_emma, 26 bm_george ...
CAST = {'narrator': ('kokoro', 3, 0.92), 'fritz': ('kokoro', 16, 0.9), 'german': ('thorsten', 0, 0.88)}


def load(name):
    if name == 'kokoro':
        model = so.OfflineTtsModelConfig(num_threads=4, kokoro=so.OfflineTtsKokoroModelConfig(
            model=f'{KOKORO}/model.onnx', voices=f'{KOKORO}/voices.bin', tokens=f'{KOKORO}/tokens.txt',
            data_dir=f'{KOKORO}/espeak-ng-data', dict_dir=f'{KOKORO}/dict',
            lexicon=f'{FILM}/scripts/names.txt,{KOKORO}/lexicon-us-en.txt,{KOKORO}/lexicon-zh.txt'))
    else:
        model = so.OfflineTtsModelConfig(num_threads=4, vits=so.OfflineTtsVitsModelConfig(
            model=f'{THORSTEN}/de_DE-thorsten-high.onnx', tokens=f'{THORSTEN}/tokens.txt',
            data_dir=f'{THORSTEN}/espeak-ng-data', lexicon=''))
    return so.OfflineTts(so.OfflineTtsConfig(model=model))


models = {}
for scene in json.load(sys.stdin):
    folder = FILM / 'public' / 'voice' / scene['id']
    folder.mkdir(parents=True, exist_ok=True)
    manifest = folder / 'voice.json'
    done = json.loads(manifest.read_text()) if manifest.exists() else {}
    for line in scene['lines']:
        if done.get(line['id'], {}).get('key') == line['key'] and '--all' not in sys.argv:
            continue
        name, speaker, speed = CAST[line['voice']]
        tts = models.setdefault(name, None) or load(name)
        models[name] = tts
        text = line['say'].replace('’', "'")
        if line['voice'] != 'german':  # Kokoro looks words up without accents: write turkali in names.txt
            text = unicodedata.normalize('NFD', text).encode('ascii', 'ignore').decode()
        audio = tts.generate(text, sid=speaker, speed=speed)
        x = np.array(audio.samples)
        loud = np.flatnonzero(np.abs(x) > 0.01)
        x = x[max(0, loud[0] - 1200):loud[-1] + 3600]
        x *= 0.1 / np.sqrt((x[np.abs(x) > 0.01] ** 2).mean())  # the same loudness for every voice
        x = np.clip(x, -0.98, 0.98)
        sf.write('/tmp/line.wav', x, audio.sample_rate)
        out = folder / f"{line['id']}.mp3"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/line.wav', '-ar', '48000', '-b:a', '128k', out], check=True)
        done[line['id']] = {'seconds': round(len(x) / audio.sample_rate, 3), 'key': line['key']}
        print(f"{line['voice']:9}{done[line['id']]['seconds']:6.2f} s  {line['id']}")
    ids = {line['id'] for line in scene['lines']}
    manifest.write_text(json.dumps({k: v for k, v in done.items() if k in ids}, indent=1, ensure_ascii=False) + '\n')
