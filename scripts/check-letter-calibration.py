#!/usr/bin/env python3
"""Check each page's calibration against the ink on the scan.

For every typed row, the row's centre line from the calibration (as letterGeometry.ts
computes it) is compared with the ink ridge measured in 40 px windows along the row.
Rows whose centre line strays more than a few pixels from the ink are listed.

  python3 scripts/check-letter-calibration.py [page ...]
"""
import importlib.util
import json
import re
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('cal', ROOT / 'scripts' / 'calibrate-letter.py')
cal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cal)


def anchor(c, line):
    anchors = c.get('rowAnchors') or []
    for a in anchors:
        if a[0] == line:
            return a
    # same interpolation as rowMetrics() in letterGeometry.ts
    nxt = next((k for k, a in enumerate(anchors) if a[0] >= line), -1)
    if nxt == 0:
        return anchors[0]
    if nxt < 0:
        return anchors[-1]
    a, b = anchors[nxt - 1], anchors[nxt]
    t = (line - a[0]) / (b[0] - a[0])
    return [line] + [a[k] + (b[k] - a[k]) * t for k in range(1, 5)]


def check(n, limit=2.5):
    data = json.loads((cal.PAGES / f'page-{n:02d}.json').read_text())
    c = data['calibration']
    _, ink, _ = cal.load(ROOT / data['image'])
    pitch = c['linePitch']
    bad = []
    devs = []
    longest = max(len(cal.ink_text(t).rstrip()) for t in data['lines'])
    for i, text in enumerate(data['lines']):
        typed = cal.ink_text(text).rstrip()
        if not typed.strip():
            continue
        _, left, cy, cp, slope = anchor(c, i)
        lead = len(typed) - len(typed.lstrip(' '))
        row = []
        pts = []
        for col in range(lead, len(typed), max(1, int(40 / cp))):
            seg = typed[col: col + int(40 / cp)]
            if len(seg.strip()) < 3:
                continue
            x = left + cp * (col + len(seg) / 2)
            y = cy + slope * (col + len(seg) / 2)
            x0, x1 = int(max(0, x - 20)), int(min(ink.shape[1], x + 20))
            y0, y1 = int(max(1, y - pitch * 0.6)), int(min(ink.shape[0] - 1, y + pitch * 0.6))
            if x1 <= x0 or y1 <= y0 + 2:
                continue
            prof = cal.smooth(ink[:, x0:x1].sum(1), 1.5)
            win = prof[y0:y1]
            if win.max() <= 0:
                continue
            peak = y0 + int(np.argmax(win))
            # ink centre of mass around the peak is steadier than the peak alone
            lo, hi = max(0, peak - 5), peak + 6
            w = prof[lo:hi]
            yc = (np.arange(lo, hi) * w).sum() / w.sum()
            row.append(yc - y)
            pts.append((x, yc))
        # Blank check: where the transcription has no typing (indent, after a short
        # line's end) the scan should be blank too. Ink there means the row or the
        # columns are off, e.g. a highlight landing one line too high.
        density = []
        for col in range(len(typed) + 12):
            x = int(left + cp * (col + 0.5))
            y = int(round(cy + slope * (col + 0.5)))
            if 0 <= x < ink.shape[1] and 4 <= y < ink.shape[0] - 4:
                density.append((col, ink[y - 3:y + 4, max(0, x - 2):x + 3].mean()))
        typed_cols = [d for c, d in density if lead <= c < len(typed) and typed[c] != ' ']
        short = len(typed) <= longest - 10
        blank_cols = [d for c, d in density if c < lead - 1 or (short and len(typed) + 1 <= c < len(typed) + 9)]
        stray = None
        if len(typed_cols) > 3 and len(blank_cols) >= 4:
            stray = float(np.mean(blank_cols) / max(1e-6, np.mean(typed_cols)))
        unknown_gap = re.search(r'\[(?:\?|\.\.\.)\]\s*\S', text)  # columns after it are uncertain
        if stray is not None and stray > 0.35 and not unknown_gap:
            bad.append(f'{i}: ink where the line should be blank ({stray:.0%} of its text density)')
        if len(row) >= 2:
            med = float(np.median(row))
            # a lone window can lock onto the neighbouring row; look at the middle half
            q1, q3 = np.percentile(row, [25, 75])
            devs.append(abs(med))
            if abs(med) > limit or q1 < -limit - 1 or q3 > limit + 1:
                fit = ''
                if len(pts) >= 4:
                    P = np.array(pts)
                    k1, k0 = np.polyfit(P[:, 0], P[:, 1], 1)
                    xa, xb = P[0, 0], P[-1, 0]
                    fit = f' ink line [{xa:.0f}, {k0 + k1 * xa:.0f}, {xb:.0f}, {k0 + k1 * xb:.0f}]'
                bad.append(f'{i}: median {med:+.1f}px, quartiles {q1:+.1f}/{q3:+.1f}{fit}')
    print(f'page {n}: median row offset {np.median(devs):.1f}px; {len(bad)} rows flagged')
    for b in bad:
        print('   ', b)
    return bad


if __name__ == '__main__':
    pages = [int(a) for a in sys.argv[1:]] or sorted(int(p.stem[5:]) for p in cal.PAGES.glob('page-*.json'))
    for n in pages:
        check(n)
