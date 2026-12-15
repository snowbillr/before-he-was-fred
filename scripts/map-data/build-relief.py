"""Build the hillshade textures the chapter maps blend over the land.

Source: Natural Earth 1:50m "Shaded Relief" raster (public domain, naturalearthdata.com),
10800 x 5400 pixels, 1/30 degree per pixel, equirectangular. Natural Earth's CDN is not
reachable from every build machine, so this reads the identical file that the PyPI package
`basemap-data` ships as `mpl_toolkits/basemap_data/shadedrelief.jpg`:

    pip download --no-deps basemap-data==2.0.0 -d /tmp/bm
    unzip -j /tmp/bm/basemap_data-2.0.0-py3-none-any.whl '*/shadedrelief.jpg' -d /tmp/bm
    python3 -I scripts/map-data/build-relief.py /tmp/bm/shadedrelief.jpg src/assets/map

The raster mixes hillshading with hypsometric colour (green lowlands, tan highlands). We keep
only the shading: luminance divided by its own heavily blurred local mean, so flat ground of
any colour becomes neutral grey (128) and slopes go lighter or darker around it. Water is set
to neutral too. The map blends the result with `soft-light`, which leaves 128 untouched.

Two greyscale JPEGs come out:
  relief-detail.jpg  full 1/30 degree, Greece to Iran (where the story crosses mountains)
  relief-wide.jpg    1/10 degree, the whole route from New York to Tehran
Their bounds are written to relief.json for the app.
"""
import json
import sys
from pathlib import Path

from PIL import Image
import numpy as np

Image.MAX_IMAGE_PIXELS = None
SOURCE_PX_PER_DEG = 30

REGIONS = {
    # name: (west, south, east, north, pixels per degree, JPEG quality)
    'detail': (-10, 30, 56, 48, 30, 72),
    'wide': (-100, 5, 80, 72, 10, 72),
}


def crop(image, west, south, east, north):
    x0 = round((west + 180) * SOURCE_PX_PER_DEG)
    x1 = round((east + 180) * SOURCE_PX_PER_DEG)
    y0 = round((90 - north) * SOURCE_PX_PER_DEG)
    y1 = round((90 - south) * SOURCE_PX_PER_DEG)
    return image.crop((x0, y0, x1, y1))


def shading(rgb):
    a = np.asarray(rgb, dtype=np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    water = (b - r > 14) & (b > g)
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    land = (~water).astype(np.float32)

    def blur(values, radius):
        # Three box blurs approximate a Gaussian (Pillow can't blur float images).
        width = max(1, round(radius))
        out = values.astype(np.float32)
        for _ in range(3):
            for axis in (0, 1):
                pad = [(0, 0), (0, 0)]
                pad[axis] = (width + 1, width)
                padded = np.pad(out, pad, mode='edge').cumsum(axis=axis, dtype=np.float64)
                hi = np.take(padded, np.arange(2 * width + 1, padded.shape[axis]), axis=axis)
                lo = np.take(padded, np.arange(0, padded.shape[axis] - 2 * width - 1), axis=axis)
                out = ((hi - lo) / (2 * width + 1)).astype(np.float32)
        return out

    # Local mean of the land only, so the coast doesn't pull in the sea's colour.
    radius = 12
    mean = blur(lum * land, radius) / np.maximum(blur(land, radius), 1e-3)
    ratio = lum / np.maximum(mean, 1)
    value = 128 + (ratio - 1) * 340
    value = np.where(water, 128, value)
    # Soften the coast so no hard ring shows where land meets the neutral sea.
    value = 128 + (value - 128) * np.clip(blur(land, 1), 0, 1)
    return Image.fromarray(np.clip(value, 0, 255).astype(np.uint8), mode='L')


def main(source, out_dir):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    image = Image.open(source).convert('RGB')
    manifest = {}
    for name, (west, south, east, north, ppd, quality) in REGIONS.items():
        region = shading(crop(image, west, south, east, north))
        if ppd != SOURCE_PX_PER_DEG:
            size = ((east - west) * ppd, (north - south) * ppd)
            region = region.resize(size, Image.Resampling.LANCZOS)
        path = out / f'relief-{name}.jpg'
        region.save(path, quality=quality, optimize=True, progressive=True)
        manifest[name] = {'file': path.name, 'west': west, 'south': south, 'east': east, 'north': north}
        print(path, region.size, path.stat().st_size)
    (out / 'relief.json').write_text(json.dumps(manifest, indent=2) + '\n')


if __name__ == '__main__':
    main(*sys.argv[1:3])
