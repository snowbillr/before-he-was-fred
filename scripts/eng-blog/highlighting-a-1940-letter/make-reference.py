#!/usr/bin/env python3
"""Reference results from scripts/calibrate-letter.py, for the test of the article's TypeScript port.

  python3 scripts/eng-blog/highlighting-a-1940-letter/make-reference.py

Writes reference.json beside this file, and the article's detected rows for page 6
(src/eng-blog/articles/highlighting-a-1940-letter/page-6-rows.json). Needs numpy and Pillow.
"""
import base64
import importlib.util
import json
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
spec = importlib.util.spec_from_file_location('cal', ROOT / 'scripts' / 'calibrate-letter.py')
cal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cal)


def page(n):
    return json.loads((cal.PAGES / f'page-{n:02d}.json').read_text())


def ink_reference():
    """A piece of page 12 with paper, typing and the wooden table in it."""
    with tempfile.TemporaryDirectory() as tmp:
        crop = Image.open(ROOT / page(12)['image']).convert('L').crop((0, 70, 220, 230))
        crop.save(Path(tmp) / 'crop.png')
        gray, ink, paper = cal.load(Path(tmp) / 'crop.png')
    peaks = cal.strip_peaks(ink, paper)
    b64 = lambda a: base64.b64encode(a.astype(np.uint8).tobytes()).decode()
    return {
        'width': gray.shape[1], 'height': gray.shape[0],
        'gray': b64(gray), 'ink': b64(ink), 'paper': b64(paper),
        'peaks': [[round(float(v), 6) for v in p] for p in peaks],
        'trackLengths': [len(t) for t in cal.build_tracks(peaks)],
    }


def match_reference(n, line):
    data = page(n)
    _, ink, _ = cal.load(ROOT / data['image'])
    _, left, y, pitch, skew = data['calibration']['rowAnchors'][line]
    profile = cal.row_profile(ink, lambda x: y + skew * (x - left) / pitch, np.arange(ink.shape[1]))
    text = cal.reliable_text(data['lines'][line]).rstrip()
    lefts = np.arange(max(0, left - 40), left + 40, 1.7)
    pitches = np.array([pitch * 0.95, pitch, pitch * 1.04])
    scores = cal.match_columns(profile, text, lefts, pitches)
    return {
        'page': n, 'line': line, 'profile': [int(v) for v in profile],
        'lefts': [float(v) for v in lefts], 'pitches': [float(v) for v in pitches],
        'scores': [[round(float(s), 6) for s in row] for row in scores],
    }


def row_reference(first, last):
    data = page(6)
    _, ink, paper = cal.load(ROOT / data['image'])
    rows, pitch, _ = cal.fit_rows(cal.build_tracks(cal.strip_peaks(ink, paper)))
    rows = [r for r in rows if cal.textness(ink, r) >= cal.TEXTNESS]
    whole, _ = cal.assign_rows(rows, data['lines'], pitch)
    rows = [whole[line] for line in range(first, last + 1)]
    lines = data['lines'][first:last + 1]
    cases = []
    for hidden in [[]] + [[a] for a in range(len(rows))] + [[a, b] for a in range(len(rows)) for b in range(a + 1, len(rows))]:
        kept = [r for k, r in enumerate(rows) if k not in hidden]
        found, _ = cal.assign_rows(kept, lines, pitch)
        by_row = {id(r): line for line, r in found.items()}
        cases.append({'hidden': hidden, 'lines': [by_row.get(id(r)) for r in kept]})
    keep = [{'y': round(r['yc'], 2), 'x0': r['x0'], 'x1': r['x1'], 'n': r['n']} for r in rows]
    return {'first': first, 'pitch': round(pitch, 3), 'rows': keep}, cases


rows, cases = row_reference(0, 8)
out = ROOT / 'src/eng-blog/articles/highlighting-a-1940-letter/page-6-rows.json'
out.write_text(json.dumps(rows, indent=2) + '\n')
(HERE / 'reference.json').write_text(json.dumps({
    'ink': ink_reference(),
    'match': [match_reference(12, 16), match_reference(12, 26), match_reference(20, 53)],
    'rows': cases,
}) + '\n')
wrong = [c for c in cases if c['lines'] != [k for k in range(9) if k not in c['hidden']]]
print(f'{len(cases)} ways to hide rows; {len(wrong)} matched wrongly: {[c["hidden"] for c in wrong]}')
