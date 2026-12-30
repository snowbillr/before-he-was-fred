"""Builds the elevation grid for the terrain shots: src/assets/tahir-terrain.png and .json.

    pip install pillow numpy scipy
    python3 scripts/build-terrain.py

Heights are the open Terrain Tiles on AWS (terrarium, zoom 12, about 29 m a pixel here; from SRTM),
https://registry.opendata.aws/terrain-tiles/. The PNG stores decimetres above `base` in red and green.
"""
import json
import math
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

OUT = Path(__file__).resolve().parent.parent / 'src' / 'assets'
Z, X0, X1, Y0, Y1 = 12, 2527, 2533, 1549, 1555
TURKALI = (42.45, 39.83)  # the site's approximate waypoint: the origin of the camera's metres


def tile(xy):
    url = f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{xy[0]}/{xy[1]}.png'
    return xy, np.array(Image.open(BytesIO(urllib.request.urlopen(url).read())).convert('RGB')).astype(float)


grid = np.zeros(((Y1 - Y0 + 1) * 256, (X1 - X0 + 1) * 256))
with ThreadPoolExecutor(8) as pool:
    for (x, y), t in pool.map(tile, [(x, y) for x in range(X0, X1 + 1) for y in range(Y0, Y1 + 1)]):
        grid[(y - Y0) * 256:(y - Y0 + 1) * 256, (x - X0) * 256:(x - X0 + 1) * 256] = t[..., 0] * 256 + t[..., 1] + t[..., 2] / 256 - 32768
grid = gaussian_filter(grid, 1.1)  # SRTM's noise would read as stubble close up

n = 2 ** Z * 256
ox = (TURKALI[0] + 180) / 360 * n - X0 * 256
oy = (1 - math.asinh(math.tan(math.radians(TURKALI[1]))) / math.pi) / 2 * n - Y0 * 256
metres = 40075016.7 * math.cos(math.radians(TURKALI[1])) / n
base = math.floor(grid.min())
v = np.round((grid - base) * 10).astype(np.uint16)
Image.fromarray(np.dstack([v >> 8, v & 255, np.zeros_like(v)]).astype(np.uint8)).save(OUT / 'tahir-terrain.png', optimize=True)
(OUT / 'tahir-terrain.json').write_text(json.dumps({'origin': [round(ox, 2), round(oy, 2)], 'metres': round(metres, 3), 'base': base}) + '\n')
print(grid.shape, grid.min(), grid.max(), metres)
