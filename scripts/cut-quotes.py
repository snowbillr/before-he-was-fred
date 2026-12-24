"""Cut the paper strips of the chapter intro quotes out of the letter scans.

Each chapter's intro card shows its quote as Fritz typed it: the German sentence, cut from the
scan into short phrases that can wrap on a phone (`quoteScan` in the chapter's chapter.ts).

    pip install pillow
    python3 scripts/cut-quotes.py

writes src/chapters/NN/quote-1.webp, quote-2.webp, ... To quote another sentence, measure its
phrases on the 750 x 1000 scan, change the rows below and update `quoteScan` with the new files
and the sizes this prints. Cut between words; end a strip where the typed line ends.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SCALE = 4  # pixels written per scan pixel

# (chapter, letter page): one row per strip, in scan pixels:
# left, right, top at the left edge, top at the right edge (the lines slope), height
STRIPS = {
    ('01', 1): [
        (173.35, 337.1, 610.24, 615.13, 14.0),  # Wir verliessen Teheran
        (337.1, 465.35, 614.63, 618.47, 14.0),  # in der Dämmerung,
        (465.35, 572.1, 618.47, 621.66, 14.0),  # ich mit meinen
        (572.1, 679.35, 621.66, 624.87, 14.0),  # rückblickenden
        (175.7, 329.7, 622.61, 626.82, 14.0),  # Gedanken beschäftigt.
    ],
    ('02', 4): [
        (307.88, 476.38, 885.57, 895.22, 14.0),  # Es hatte angefangen
        (476.38, 618.88, 895.47, 903.62, 14.0),  # zu schneien und,
        (618.88, 687.88, 903.62, 907.57, 14.0),  # als wir
        (72.25, 179.25, 884.96, 891.39, 14.0),  # weiterfuhren,
        (178.75, 317.0, 891.36, 899.68, 14.0),  # wurde der Schnee
        (317.0, 444.0, 899.68, 907.32, 14.0),  # immer dichter.
    ],
    ('03', 5): [
        (623.1, 695.1, 651.76, 650.06, 14.0),  # Weit und
        (102.15, 144.9, 677.53, 676.51, 14.0),  # breit
        (144.9, 253.65, 677.01, 674.4, 14.0),  # nur Berge und
        (253.65, 388.9, 674.65, 671.42, 14.0),  # Unmengen Schnee.
    ],
    ('04', 14): [
        (342.98, 513.73, 327.3, 324.66, 14.0),  # Das Grauen stand uns
        (513.73, 713.73, 324.66, 321.58, 14.0),  # im Gesicht geschrieben,
        (85.55, 211.8, 345.61, 343.76, 14.0),  # als wir zum Zuge
        (211.8, 317.55, 343.76, 342.21, 14.0),  # zurückkamen.
    ],
    ('05', 16): [
        (666.25, 695.75, 209.3, 210.17, 14.0),  # der
        (76.25, 183.25, 207.94, 210.89, 10.5),  # Auftakt eines
        (183.25, 307.75, 210.89, 214.31, 10.5),  # unvorstellbaren
        (307.75, 437.0, 214.31, 217.87, 10.5),  # Theaters begann.
    ],
    ('06', 20): [
        (206.41, 358.91, 864.84, 873.16, 14.0),  # Die See war nur
        (358.91, 549.66, 875.16, 885.56, 14.0),  # leicht gekräuselt,
        (549.66, 663.91, 886.06, 892.29, 14.0),  # als wir uns
        (663.91, 749.66, 892.29, 896.97, 14.0),  # dem heil
        (23.5, 111.75, 870.04, 874.99, 14.0),  # gen Lande
        (111.75, 205.25, 874.99, 880.23, 14.0),  # näherten.
    ],
}

for (chapter, page), strips in STRIPS.items():
    scan = Image.open(ROOT / f'src/letter/scans/page_{page}.jpeg').convert('RGB')
    for number, (left, right, top_left, top_right, height) in enumerate(strips, 1):
        size = (round((right - left) * SCALE), round(height * SCALE))
        corners = (left, top_left, left, top_left + height, right, top_right + height, right, top_right)
        strip = scan.transform(size, Image.Transform.QUAD, corners, Image.Resampling.BICUBIC)
        path = ROOT / f'src/chapters/{chapter}/quote-{number}.webp'
        strip.save(path, quality=74)
        print(path.relative_to(ROOT), *size)
