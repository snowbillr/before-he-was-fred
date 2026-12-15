#!/usr/bin/env python3
"""Draw every sentence highlight over its scan, alternating colours, for visual checks.

  python3 scripts/letter-overlay.py OUT_DIR [page ...]

Writes OUT_DIR/overlay-NN.png (full page) plus 2x crops overlay-NN-a..f.png.
"""
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
COLORS = [(255, 196, 0, 90), (0, 170, 255, 90), (255, 60, 120, 90)]


def main(out, pages):
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    raw = subprocess.run(['node', str(ROOT / 'scripts' / 'letter-highlights.mjs'), *pages], capture_output=True, text=True, check=True, cwd=ROOT).stdout
    for page, info in json.loads(raw).items():
        im = Image.open(ROOT / info['image']).convert('RGB')
        layer = Image.new('RGBA', im.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        boxes = []
        for n, s in enumerate(info['sentences']):
            for poly in s['polygons']:
                pts = [tuple(map(float, p.split(','))) for p in poly.split()]
                d.polygon(pts, fill=COLORS[n % len(COLORS)], outline=COLORS[n % len(COLORS)][:3] + (220,))
                boxes += pts
        im = Image.alpha_composite(im.convert('RGBA'), layer).convert('RGB')
        im.save(out / f'overlay-{int(page):02d}.png')
        if not boxes:
            continue
        x0 = max(0, min(p[0] for p in boxes) - 10)
        x1 = min(im.width, max(p[0] for p in boxes) + 10)
        y0 = max(0, min(p[1] for p in boxes) - 10)
        y1 = min(im.height, max(p[1] for p in boxes) + 10)
        xm = (x0 + x1) / 2
        third = (y1 - y0) / 3
        for k in range(3):
            for side, (a, b) in enumerate(((x0, xm + 10), (xm - 10, x1))):
                crop = im.crop((int(a), int(y0 + k * third - 6), int(b), int(y0 + (k + 1) * third + 6)))
                crop.resize((crop.width * 2, crop.height * 2)).save(out / f'overlay-{int(page):02d}-{"abcdef"[k * 2 + side]}.png')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2:])
