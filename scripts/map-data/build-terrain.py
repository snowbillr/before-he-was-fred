"""Build the close-up terrain tiles of the chapter maps: fine hillshading and contour lines.

Source: the "terrarium" elevation tiles of the Terrain Tiles open dataset (Mapzen/Tilezen, on
AWS: s3.amazonaws.com/elevation-tiles-prod), zoom 9, about 230 m per pixel here. Credits for the
data behind them are in src/assets/map/terrain/CREDITS.md.

    pip install numpy pillow scipy contourpy
    node scripts/map-data/terrain-tiles.mjs | python3 -I scripts/map-data/build-terrain.py src/assets/map/terrain

Tiles already in the folder are kept, so after moving a waypoint only the new ones are built;
delete the folder's .webp and .json files to rebuild everything. For each 2 x 2 degree tile
(`E42N38` has its south-west corner at 42 E, 38 N; see src/story/terrain.ts):
  E42N38.webp  greyscale hillshade, 300 pixels per degree plus a 1 pixel margin so neighbours
               join without a seam; 128 is flat ground or water, as in build-relief.py
  E42N38.json  contour lines every 200 m: [metres, [x, y, dx, dy, dx, dy, ...]], in 1/4096ths of
               a tile from its north-west corner
A tile that is all sea is written as a tiny flat one, so every needed tile exists.
"""
import io
import json
import math
import re
import sys
import urllib.request
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

import contourpy
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates

DEGREES = 2
UNITS = 4096
PPD = 300
PAD = 40  # pixels computed around a tile and cut off again, so blurs match across edges
ZOOM = 9
METRES_PER_DEGREE = 111320
SOURCE = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium'


def fetch(tile):
    x, y = tile
    for attempt in range(5):
        try:
            data = urllib.request.urlopen(f'{SOURCE}/{ZOOM}/{x}/{y}.png', timeout=30).read()
            break
        except OSError:
            if attempt == 4:
                raise
    rgb = np.asarray(Image.open(io.BytesIO(data)).convert('RGB')).astype(np.float32)
    return x, y, rgb[..., 0] * 256 + rgb[..., 1] + rgb[..., 2] / 256 - 32768


def elevation(lon, lat):
    """Metres above the sea (never below) on a longitude/latitude grid."""
    size = 2 ** ZOOM * 256
    px = (lon + 180) / 360 * size - 0.5
    py = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * size - 0.5
    x0, x1 = int(px.min()) // 256, int(px.max() + 1) // 256
    y0, y1 = int(py.min()) // 256, int(py.max() + 1) // 256
    mosaic = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    with ThreadPoolExecutor(8) as pool:
        for x, y, metres in pool.map(fetch, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]):
            mosaic[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = metres
    rows, columns = np.meshgrid(py - y0 * 256, px - x0 * 256, indexing='ij')
    return np.maximum(map_coordinates(mosaic, [rows, columns], order=1), 0)


def shading(ground, lat):
    """Light from the north-west: half fine texture, half the broad shape of the mountains."""
    dy = METRES_PER_DEGREE / PPD
    dx = dy * np.cos(np.radians(lat))[:, None]
    azimuth, altitude = math.radians(315), math.radians(45)
    total = 0
    for sigma, exaggeration in ((1.2, 3), (4, 5)):
        gy, gx = np.gradient(gaussian_filter(ground, sigma))
        gx, gy = gx / dx * exaggeration, -gy / dy * exaggeration
        light = (math.sin(altitude) - math.cos(altitude) * (gx * math.sin(azimuth) + gy * math.cos(azimuth))) / np.sqrt(1 + gx * gx + gy * gy)
        total = total + (light - math.sin(altitude)) / 2
    return np.clip(np.round(128 + total * 165), 20, 235).astype(np.uint8)


def simplify(points, tolerance):
    """Douglas-Peucker."""
    keep = np.zeros(len(points), bool)
    keep[[0, -1]] = True
    stack = [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        if b - a < 2:
            continue
        span = points[b] - points[a]
        length = np.hypot(*span)
        rest = points[a + 1:b] - points[a]
        distance = np.abs(rest[:, 0] * span[1] - rest[:, 1] * span[0]) / length if length > 1e-9 else np.hypot(*rest.T)
        i = int(distance.argmax())
        if distance[i] > tolerance:
            keep[a + 1 + i] = True
            stack += [(a, a + 1 + i), (a + 1 + i, b)]
    return points[keep]


def contours(ground):
    """Contours of a padded tile, cut at its edges. Pixel centres sit half a pixel off the corner."""
    smooth = gaussian_filter(ground, 2)
    side = DEGREES * PPD
    # Resample onto points that run exactly from edge to edge.
    at = PAD - 0.5 + np.arange(0, side + 1, 2)
    grid = map_coordinates(smooth, np.meshgrid(at, at, indexing='ij'), order=1)
    axis = np.linspace(0, UNITS, len(at))
    generator = contourpy.contour_generator(axis, axis, grid)
    lines = []
    for metres in range(200, 6000, 200):
        for line in generator.lines(metres):
            extent = np.ptp(line, axis=0).max()
            on_edge = ((line[[0, -1]] < 1) | (line[[0, -1]] > UNITS - 1)).any()
            if extent < 50 and not on_edge:  # specks, under about 2.5 km
                continue
            line = np.round(simplify(line, 2.5)).astype(int)
            if len(line) < 2:
                continue
            flat = np.concatenate([line[:1], np.diff(line, axis=0)]).ravel()
            lines.append([metres, flat.tolist()])
    return lines


def build(key, out):
    ew, west, ns, south = re.fullmatch(r'([EW])(\d+)([NS])(\d+)', key).groups()
    west = int(west) * (1 if ew == 'E' else -1)
    north = int(south) * (1 if ns == 'N' else -1) + DEGREES
    centres = (np.arange(DEGREES * PPD + 2 * PAD) - PAD + 0.5) / PPD
    lat = north - centres
    ground = elevation(west + centres, lat)
    cut = slice(PAD - 1, -(PAD - 1))
    Image.fromarray(shading(ground, lat)[cut, cut]).save(out / f'{key}.webp', quality=50, method=6)
    (out / f'{key}.json').write_text(json.dumps(contours(ground), separators=(',', ':')) + '\n')
    return key


def main(out_dir):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    keys = [key for key in sys.stdin.read().split() if not ((out / f'{key}.webp').exists() and (out / f'{key}.json').exists())]
    with ProcessPoolExecutor() as pool:
        for key in pool.map(build, keys, [out] * len(keys)):
            print(key, flush=True)


if __name__ == '__main__':
    main(sys.argv[1])
