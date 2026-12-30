"""Build tahir-elevation.bin, the elevation around the Tahir Pass for the article's first demo.

Source: the same "terrarium" elevation tiles as scripts/map-data/build-terrain.py (Terrain Tiles by
Mapzen/Tilezen, s3.amazonaws.com/elevation-tiles-prod, zoom 9). Credits for the data behind them are
in src/assets/map/terrain/CREDITS.md. Run it from the repo's root:

    pip install numpy pillow
    python3 -I src/eng-blog/articles/shading-mountains-in-the-browser/build-elevation.py

The file is a crop of the source's pixels with nothing lost: each pixel's red, green and blue make
one 24-bit number, 256 x (metres + 32768). To make them compress well, each is stored as its
difference from its neighbours (across, then down), all the high bytes first, then the middle and
low ones, and the whole is gzipped. shading.ts reads it and holds the crop's position.
"""
import gzip
import io
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image

SOURCE = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/9'
# In the pixels of the whole world at zoom 9 (512 tiles of 256 across). Must match SOURCE_CROP in shading.ts.
LEFT, TOP, WIDTH, HEIGHT = 80747, 49488, 482, 398


def main():
    x0, y0 = LEFT // 256, TOP // 256
    x1, y1 = (LEFT + WIDTH - 1) // 256, (TOP + HEIGHT - 1) // 256
    mosaic = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256, 3), np.int64)
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1):
            data = urllib.request.urlopen(f'{SOURCE}/{x}/{y}.png', timeout=30).read()
            mosaic[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = Image.open(io.BytesIO(data)).convert('RGB')
    top, left = TOP - y0 * 256, LEFT - x0 * 256
    rgb = mosaic[top:top + HEIGHT, left:left + WIDTH]
    values = rgb[..., 0] << 16 | rgb[..., 1] << 8 | rgb[..., 2]
    steps = np.diff(np.diff(values, axis=1, prepend=0), axis=0, prepend=0) & 0xffffff
    planes = np.stack([steps >> 16, steps >> 8 & 255, steps & 255]).astype(np.uint8)
    out = Path(__file__).with_name('tahir-elevation.bin')
    out.write_bytes(gzip.compress(planes.tobytes(), 9, mtime=0))
    print(out, WIDTH, HEIGHT, out.stat().st_size)


if __name__ == '__main__':
    main()
