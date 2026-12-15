#!/usr/bin/env python3
"""Fit scan calibrations for the typed letter pages (feedback #55).

For each page in PLAN/letter/pages/page-NN.json this script finds the typed rows on
the photo in PLAN/images/pages/ and writes a `calibration` block that
src/story/letterGeometry.ts uses to draw sentence highlights.

Method (numpy + Pillow only):
  1. Ink map: the scan minus a box-blurred copy of itself, so paper stains and
     shading drop out and the dark typed strokes remain. Pixels off the paper
     (the darker wooden table) are masked.
  2. Row peaks: the ink map is cut into narrow vertical strips. In each strip
     the horizontal projection profile has one peak per typed row.
  3. Tracks: peaks in neighbouring strips are linked into tracks that follow
     each typed row across the page, including its skew and bow.
  4. Row assignment: tracks are grouped into rows and matched in order to the
     transcribed lines by dynamic programming (spacing plus expected ink
     extent), so missing or faint rows are skipped without shifting the rest.
  5. A smooth surface y = Y(line, x) is fitted to every assigned peak, then each
     row gets its own small offset/slope correction from its own peaks.
  6. Columns: along each row, the ink profile is matched against the
     transcription's pattern of letters and spaces to find the x of column 0
     and the character pitch. A smooth page-wide model regularises the search.
  7. Rows listed in HINTS take a centre line read off the scan by hand instead
     (page 9's dateline row, page 20's curled bottom corner); their columns are
     still fitted automatically.
  8. Each row becomes a `rowAnchors` entry [line, left, centerY, charPitch,
     skewPerColumn] (centerY taken at column 0).

Usage:
  python3 scripts/calibrate-letter.py            # every page without a manual calibration
  python3 scripts/calibrate-letter.py 3 7        # only these pages
  python3 scripts/calibrate-letter.py --all      # also refit pages listed in KEEP
  python3 scripts/calibrate-letter.py --debug DIR 3   # also write character-box PNGs to DIR
  python3 scripts/calibrate-letter.py --dry --rows 3  # print detected rows, write nothing

Check the result with scripts/check-letter-calibration.py (numbers) and
scripts/letter-overlay.py (every sentence's highlight drawn over its scan).
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PAGES = ROOT / 'PLAN' / 'letter' / 'pages'

# Page 8 was calibrated by hand before this script existed; leave it alone unless --all.
KEEP = {8}

# Per-page hints for scans the automatic search gets wrong.
#   rowShift: {line: [dx, dy]} nudges applied after fitting (pixels).
#   paper: [x0, y0, x1, y1] restricts the search to this box.
#   rows: {line: [x1, y1, x2, y2]} the row's centre line, read off the scan by hand,
#         for rows the automatic search can't follow (columns are still fitted).
HINTS: dict[int, dict] = {
    # Page 9: "chen sehen." and the Delal dateline share a row that tilts less than its neighbours.
    9: {'rows': {'53': [150, 821, 600, 811]}},
    # Page 20's bottom corner curls up: the last lines climb ~40 px from left to right.
    20: {'rows': {
        '46': [40, 783, 700, 820],
        '47': [40, 795, 700, 835],
        '48': [40, 813, 700, 850],
        '49': [40, 830, 700, 868],
        '50': [40, 845, 700, 885],
        '51': [40, 865, 700, 901],
        '52': [40, 881, 700, 918],
        '53': [40, 898, 700, 935],
        '54': [40, 913, 700, 953],
        '55': [40, 928, 700, 966],
        '56': [40, 942, 700, 980],
    }},
}


def ink_text(text: str) -> str:
    """Mirror of ink() in letterGeometry.ts: the characters that were typed."""
    return re.sub(r'\[([^\]]+?)\?\]', r'\1', re.sub(r'\[(\?|\.\.\.)\]', '', text))


def reliable_text(text: str) -> str:
    """Typed text up to the first unknown gap; columns after a [?] are uncertain."""
    m = re.search(r'\[(?:\?|\.\.\.)\]', text)
    return ink_text(text[: m.start()] if m else text)


def smooth(v, sigma):
    r = int(3 * sigma) + 1
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2)
    return np.convolve(v, k / k.sum(), mode='same')


def load(path: Path, box=None):
    im = Image.open(path).convert('L')
    g = np.asarray(im, dtype=np.float32)
    bg = np.asarray(im.filter(ImageFilter.BoxBlur(10)), dtype=np.float32)
    ink = np.clip(bg - g, 0, 50)
    # Paper is much lighter than the table: threshold a heavy blur, then shrink.
    blur = np.asarray(im.filter(ImageFilter.BoxBlur(20)), dtype=np.float32)
    hist = np.histogram(blur, bins=256, range=(0, 256))[0].astype(float)
    # Otsu threshold
    w = np.cumsum(hist)
    m = np.cumsum(hist * np.arange(256))
    total = w[-1]
    between = (m[-1] * w / total - m) ** 2 / np.maximum(w * (total - w), 1)
    thr = min(int(np.argmax(between)), 118)
    paper = (blur > thr).astype(np.uint8) * 255
    paper = np.asarray(Image.fromarray(paper).filter(ImageFilter.MinFilter(15))) > 0
    if box:
        x0, y0, x1, y1 = box
        mask = np.zeros_like(paper)
        mask[y0:y1, x0:x1] = True
        paper &= mask
    ink[~paper] = 0
    return g, ink, paper


def strip_peaks(ink, paper, width=24, step=12):
    h, w = ink.shape
    cols = np.where(paper.any(axis=0))[0]
    peaks = []  # (x, y, strength)
    for x0 in range(cols.min(), cols.max() - width, step):
        prof = smooth(ink[:, x0 : x0 + width].sum(axis=1), 1.6)
        if prof.max() <= 0:
            continue
        ref = np.percentile(prof[paper[:, x0 + width // 2]], 97) if paper[:, x0 + width // 2].any() else prof.max()
        cand = (prof[1:-1] > prof[:-2]) & (prof[1:-1] >= prof[2:]) & (prof[1:-1] > 0.22 * ref)
        for y in np.where(cand)[0] + 1:
            # sub-pixel by parabola
            a, b, c = prof[y - 1], prof[y], prof[y + 1]
            den = a - 2 * b + c
            off = 0.5 * (a - c) / den if den != 0 else 0
            peaks.append((x0 + width / 2, y + off, b / ref))
    return np.array(peaks)


def build_tracks(peaks, step=12, tol=2.6, max_gap=3):
    xs = np.unique(peaks[:, 0])
    by_x = {x: peaks[peaks[:, 0] == x] for x in xs}
    tracks = []  # list of lists of (x,y,s)
    active = []
    for x in xs:
        pts = by_x[x]
        used = np.zeros(len(pts), bool)
        pairs = []
        for ti in active:
            t = tracks[ti]
            lx, ly = t[-1][0], t[-1][1]
            if (x - lx) / step > max_gap + 0.5:
                continue
            if len(t) >= 3:
                arr = np.array(t[-6:])
                slope = np.polyfit(arr[:, 0], arr[:, 1], 1)[0]
                slope = float(np.clip(slope, -0.12, 0.12))
            else:
                slope = 0.0
            py = ly + slope * (x - lx)
            d = np.abs(pts[:, 1] - py)
            for j in np.argsort(d):
                if d[j] > tol:
                    break
                pairs.append((d[j], ti, j))
        pairs.sort()
        taken_t = set()
        for dist, ti, j in pairs:
            if ti in taken_t or used[j]:
                continue
            tracks[ti].append(tuple(pts[j]))
            taken_t.add(ti)
            used[j] = True
        for j in np.where(~used)[0]:
            tracks.append([tuple(pts[j])])
            active.append(len(tracks) - 1)
        active = [ti for ti in active if (x - tracks[ti][-1][0]) / step <= max_gap + 0.5]
    return [np.array(t) for t in tracks]


def fit_rows(tracks, min_len=5):
    """Group track fragments into rows. Returns list of point arrays, top to bottom."""
    long = [t for t in tracks if len(t) >= min_len]
    if not long:
        return [], 14.0, 0.0
    slopes = [np.polyfit(t[:, 0], t[:, 1], 1)[0] for t in long if np.ptp(t[:, 0]) >= 250]
    skew = float(np.median(slopes)) if slopes else 0.0

    def line_fit(t):
        # short fragments take the page's skew; their own slope is too noisy to extrapolate
        if np.ptp(t[:, 0]) >= 250:
            return np.polyfit(t[:, 0], t[:, 1], 1)
        xm, ym = np.median(t[:, 0]), np.median(t[:, 1])
        return np.array([skew, ym - skew * xm])

    info = [(t, line_fit(t)) for t in long]
    xc = np.median(np.concatenate([t[:, 0] for t in long]))
    # Pitch: from the longest tracks
    big = sorted(info, key=lambda ia: -len(ia[0]))[: max(8, len(info) // 2)]
    ys = np.sort([np.polyval(a, xc) for _, a in big])
    diffs = np.diff(ys)
    diffs = diffs[(diffs > 8) & (diffs < 24)]
    pitch = float(np.median(diffs)) if len(diffs) else 14.0
    # Merge: process tracks by length; a fragment joins a row if it agrees where they meet.
    rows = []
    for t, a in sorted(info, key=lambda ia: -len(ia[0])):
        best, bestd = None, None
        for r in rows:
            ra = r['a']
            xm = np.clip(np.median(t[:, 0]), r['pts'][:, 0].min() - 300, r['pts'][:, 0].max() + 300)
            d = abs(np.polyval(ra, xm) - np.polyval(a, xm))
            overlap = np.isin(t[:, 0], r['pts'][:, 0]).mean()
            if d < 0.3 * pitch and overlap < 0.3 and (bestd is None or d < bestd):
                best, bestd = r, d
        if best is None:
            rows.append({'pts': t, 'a': a})
        else:
            best['pts'] = np.concatenate([best['pts'], t])
            best['a'] = line_fit(best['pts'])
    for r in rows:
        r['yc'] = float(np.polyval(r['a'], xc))
        r['x0'] = float(r['pts'][:, 0].min())
        r['x1'] = float(r['pts'][:, 0].max())
        r['n'] = len(r['pts'])
    rows.sort(key=lambda r: r['yc'])
    return rows, pitch, xc


TEXTNESS = 0.42


def textness(ink, row):
    """Typed rows break into letters and words; paper edges and folds run unbroken."""
    xs = np.arange(int(row['x0']) - 6, int(row['x1']) + 18)
    xs = xs[(xs >= 0) & (xs < ink.shape[1])]
    a = row['a']
    prof = np.array([ink[max(0, int(np.polyval(a, x)) - 4): int(np.polyval(a, x)) + 5, x].sum() for x in xs])
    if prof.mean() <= 0:
        return 0.0
    return float(np.abs(prof - smooth(prof, 6)).mean() / prof.mean())


BLANKS = (0, 0.5, 1, 1.5, 2, 2.5, 3)


def assign_rows(rows, lines, pitch):
    """Monotone DP aligning detected rows to transcribed lines."""
    K, N = len(rows), len(lines)
    leads = [len(t) - len(t.lstrip(' ')) for t in map(ink_text, lines)]
    lens = [len(ink_text(t).rstrip()) for t in lines]
    # rough x mapping from the long rows
    strong = [r for r in rows if r['n'] >= 12]
    if not strong:
        strong = rows
    x0 = np.percentile([r['x0'] for r in strong], 15)
    x1 = np.percentile([r['x1'] for r in strong], 85)
    cp = (x1 - x0) / max(1, np.percentile([l for l in lens if l > 20] or [70], 85))
    INF = 1e18
    # blank transcribed lines mark paragraph breaks; they take no typed row of their own
    eff = np.cumsum([1 if t.strip() else 0 for t in lines])
    skip_row = 6.0
    skip_line = 2.0
    cost = np.full((K, N), INF)
    back = np.full((K, N, 2), -1, int)

    def ext_cost(r, j):
        ex0 = x0 + cp * leads[j]
        ex1 = x0 + cp * lens[j]
        c = min(1.0, max(0.0, abs(r['x0'] - ex0) - 3 * cp) / (8 * cp))
        c += min(1.0, max(0.0, r['x1'] - ex1 - 3 * cp) / (8 * cp))  # ink beyond line end is bad
        c += 0.5 * min(1.0, max(0.0, ex1 - r['x1'] - 12 * cp) / (20 * cp))
        return 2.0 * c

    for k in range(K):
        for j in range(N):
            if not lines[j].strip():
                continue  # blank transcribed line: nothing typed to detect
            base = ext_cost(rows[k], j)
            best = k * skip_row + j * skip_line + (0 if j < 3 else 5)
            arg = (-1, -1)
            for kp in range(max(0, k - 4), k):
                for jp in range(max(0, j - 6), j):
                    if cost[kp, jp] >= INF:
                        continue
                    dy = (rows[k]['yc'] - rows[kp]['yc']) / pitch
                    # paragraphs and the dateline add half or whole blank lines
                    gap = min(8 * (dy - (eff[j] - eff[jp]) - g) ** 2 + 1.5 * g for g in BLANKS)
                    c = cost[kp, jp] + gap + (k - kp - 1) * skip_row + (j - jp - 1) * skip_line
                    if c < best:
                        best, arg = c, (kp, jp)
            cost[k, j] = best + base
            back[k, j] = arg
    total = cost + (K - 1 - np.arange(K))[:, None] * skip_row + (N - 1 - np.arange(N))[None, :] * skip_line
    k, j = np.unravel_index(np.argmin(total), total.shape)
    out = {}
    while k >= 0:
        out[int(j)] = rows[k]
        k, j = back[k, j]
    return out, (x0, cp)


def warp_terms(yc, x, xc, H, W):
    """Bend of a row relative to its height yc at x = xc (zero at xc)."""
    u = np.asarray(yc, float) / H * 2 - 1
    v = (np.asarray(x, float) - xc) / W * 2
    terms = []
    for q in (1, 2, 3):
        for p in range(4 - q + 1):
            terms.append(u**p * v**q)
    return np.stack(terms, axis=-1)


def robust_lstsq(A, y, wts):
    keep = np.ones(len(y), bool)
    coef = np.zeros(A.shape[1])
    for _ in range(4):
        sw = np.sqrt(wts[keep])
        coef = np.linalg.lstsq(A[keep] * sw[:, None], y[keep] * sw, rcond=None)[0]
        res = y - A @ coef
        s = 1.4826 * np.median(np.abs(res[keep])) + 0.3
        keep = np.abs(res) < 3 * s
    return coef


def char_weights(text):
    w = np.zeros(len(text))
    for c, ch in enumerate(text):
        if ch == ' ':
            w[c] = 0
        elif ch in '.,:;\'"-':
            w[c] = 0.35
        else:
            w[c] = 1
    return w


def row_profile(ink, yfun, xs, half=3.5):
    h = ink.shape[0]
    prof = np.zeros(len(xs))
    for n, x in enumerate(xs):
        yc = yfun(x)
        y0 = int(max(0, np.floor(yc - half)))
        y1 = int(min(h, np.ceil(yc + half) + 1))
        if y1 > y0:
            prof[n] = ink[y0:y1, int(x)].sum()
    return prof


def match_columns(prof, text, a_grid, b_grid, skip=0):
    """Score every (left, pitch); returns score matrix. Columns before `skip` are ignored."""
    w = char_weights(text)
    n = len(text)
    lead = len(text) - len(text.lstrip(' '))
    cols = np.arange(max(0, lead - 4, skip), n + 4)
    tw = np.where(cols < n, np.concatenate([w, np.zeros(8)])[np.minimum(cols, n + 7)], 0.0)
    tw = np.where(cols < lead, 0.0, tw)
    tw = tw - tw.mean()
    # box-averaged profile via cumulative sum, sample char centres
    cs = np.concatenate([[0], np.cumsum(prof)])
    L = len(prof)
    A = a_grid[:, None, None]
    B = b_grid[None, :, None]
    C = cols[None, None, :]
    xc = A + B * (C + 0.5)
    half = 0.32 * B
    lo = np.clip(np.round(xc - half).astype(int), 0, L)
    hi = np.clip(np.round(xc + half).astype(int) + 1, 0, L)
    val = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
    return (val * tw).sum(-1) / max(1, (np.abs(tw) > 0).sum())


def calibrate(page_no, debug_dir=None, verbose=True):
    path = PAGES / f'page-{page_no:02d}.json'
    data = json.loads(path.read_text())
    lines = data['lines']
    N = len(lines)
    hints = HINTS.get(page_no, {})
    g, ink, paper = load(ROOT / data['image'], hints.get('paper'))
    H, W = ink.shape
    peaks = strip_peaks(ink, paper)
    tracks = build_tracks(peaks)
    rows, pitch, xc = fit_rows(tracks)
    for r in rows:
        r['text'] = textness(ink, r)
    if verbose and '--rows' in sys.argv:
        for r in rows:
            print(f"  row y={r['yc']:.0f} x={r['x0']:.0f}-{r['x1']:.0f} n={r['n']} text={r['text']:.2f}")
    rows = [r for r in rows if r["text"] >= TEXTNESS]
    assigned, (x0_guess, cp_guess) = assign_rows(rows, lines, pitch)
    # Each line has a height yc at x = xc; a smooth warp field gives its bend.
    eff = np.cumsum([1 if t.strip() else 0 for t in lines])
    yc = np.full(N, np.nan)
    for j, r in assigned.items():
        yc[j] = r['yc']
    known = np.where(~np.isnan(yc))[0]
    for j in range(N):
        if np.isnan(yc[j]):
            lo = known[known < j]
            hi = known[known > j]
            if len(lo) and len(hi) and eff[hi[0]] > eff[lo[-1]]:
                yc[j] = yc[lo[-1]] + (yc[hi[0]] - yc[lo[-1]]) * (eff[j] - eff[lo[-1]]) / (eff[hi[0]] - eff[lo[-1]])
            elif len(lo):
                yc[j] = yc[lo[-1]] + pitch * (eff[j] - eff[lo[-1]])
            else:
                yc[j] = yc[hi[0]] - pitch * (eff[hi[0]] - eff[j])
    ii, xx, yy, ww = [], [], [], []
    for j, r in assigned.items():
        ii += [j] * len(r['pts'])
        xx += list(r['pts'][:, 0])
        yy += list(r['pts'][:, 1])
        ww += list(np.minimum(r['pts'][:, 2], 2))
    ii, xx, yy, ww = np.array(ii, int), np.array(xx), np.array(yy), np.array(ww)
    coef = robust_lstsq(warp_terms(yc[ii], xx, xc, H, W), yy - yc[ii], ww)
    # ICP over every peak: assign each to the nearest line, re-estimate heights and warp
    for _ in range(4):
        bend = np.stack([warp_terms(np.full(len(peaks), yc[j]), peaks[:, 0], xc, H, W) @ coef for j in range(N)], 1)
        pred = yc[None, :] + bend
        d = np.abs(pred - peaks[:, 1:2])
        d[:, [j for j in range(N) if not lines[j].strip()]] = np.inf
        best = d.argmin(1)
        ok = d[np.arange(len(peaks)), best] < 0.3 * pitch
        for j in range(N):
            m = ok & (best == j)
            if m.sum() >= 2:
                yc[j] = float(np.median(peaks[m, 1] - bend[m, j]))
        pi = best[ok]
        coef = robust_lstsq(warp_terms(yc[pi], peaks[ok, 0], xc, H, W), peaks[ok, 1] - yc[pi], np.minimum(peaks[ok, 2], 2))
    pi, px, py = best[ok], peaks[ok, 0], peaks[ok, 1]

    def Y(i, x):
        x = np.asarray(x, float)
        return yc[i] + warp_terms(np.full(x.shape, yc[i]), x, xc, H, W) @ coef

    # Per-row correction (slope), shrunk towards the warp field
    corr = {}
    for i in range(N):
        m = pi == i
        if m.sum() < 6 or np.ptp(px[m]) < 60:
            corr[i] = (0.0, 0.0, 0.0)
            continue
        res = py[m] - Y(i, px[m])
        xm = px[m].mean()
        b, a = np.polyfit(px[m] - xm, res, 1)
        k = m.sum() / (m.sum() + 6)
        corr[i] = (float(a * k), float(b * k), float(xm))

    def row_y(i):
        if str(i) in hints.get('rows', {}):
            x1, y1, x2, y2 = hints['rows'][str(i)]
            return lambda x: y1 + (y2 - y1) * (x - x1) / (x2 - x1)
        a, b, xm = corr[i]
        return lambda x: float(Y(i, [x])[0]) + a + b * (x - xm)

    # Columns
    xs = np.arange(W)
    fits = {}
    for i, text in enumerate(lines):
        typed = reliable_text(text).rstrip()
        if len(typed.strip()) < 18:
            continue
        prof = row_profile(ink, row_y(i), xs)
        a_grid = np.arange(max(0, x0_guess - 90), min(W, x0_guess + 90), 1.0)
        b_grid = np.arange(max(4.5, cp_guess * 0.8), cp_guess * 1.2, 0.04)
        sc = match_columns(prof, typed, a_grid, b_grid)
        ai, bi = np.unravel_index(np.argmax(sc), sc.shape)
        fits[i] = (a_grid[ai], b_grid[bi], sc[ai, bi], len(typed.strip()))
    # Smooth page model of left(i), pitch(i), robust
    ks = np.array(sorted(fits))
    A = np.array([fits[k][0] for k in ks])
    B = np.array([fits[k][1] for k in ks])
    keep = np.ones(len(ks), bool)
    for _ in range(4):
        ca = np.polyfit(ks[keep], A[keep], 2)
        cb = np.polyfit(ks[keep], B[keep], 2)
        ra = A - np.polyval(ca, ks)
        rb = (B - np.polyval(cb, ks)) * 60  # pitch error over a line, in px
        s = 1.4826 * np.median(np.abs(np.concatenate([ra[keep], rb[keep]]))) + 0.8
        keep = (np.abs(ra) < 3 * s) & (np.abs(rb) < 3 * s)
    # Second pass: every row, searched near the page model
    final = {}
    for i, text in enumerate(lines):
        typed = reliable_text(text).rstrip()
        ga, gb = float(np.polyval(ca, i)), float(np.polyval(cb, i))
        lead = len(typed) - len(typed.lstrip(' '))
        nchar = len(typed.strip())
        if nchar < 4:
            final[i] = (ga, gb, None)
            continue
        prof = row_profile(ink, row_y(i), xs)
        # The first line opens with the page number ("9) Die ..."), typed out in the
        # margin with spacing the transcription doesn't record: match only the text after it.
        number = re.match(r'\d+\)\s*', typed) if i == 0 else None
        skip = number.end() if number else 0
        loose = lead > 8 or number
        span = (6.0 if loose else 2.0) * gb
        a_grid = np.arange(ga - span, ga + span, 0.25)
        b_grid = np.arange(gb * 0.97, gb * 1.03, 0.01) if nchar >= 30 else np.array([gb])
        sc = match_columns(prof, typed, a_grid, b_grid, skip)
        # gentle prior towards the page model
        pen = (0.02 if loose else 0.08) * sc.max() * (((a_grid[:, None] - ga) / gb) ** 2 + ((b_grid[None, :] - gb) / gb * 40) ** 2)
        sc2 = sc - pen
        ai, bi = np.unravel_index(np.argmax(sc2), sc2.shape)
        final[i] = (float(a_grid[ai]), float(b_grid[bi]), float(sc[ai, bi]))
    for i, (dx, dy) in hints.get('rowShift', {}).items():
        a, b, s = final[int(i)]
        final[int(i)] = (a + dx, b, s)
        ca_, cb_, xm = corr[int(i)]
        corr[int(i)] = (ca_ + dy, cb_, xm)  # not combined with 'rows'

    anchors = []
    bows = []
    for i, text in enumerate(lines):
        a, b, _ = final[i]
        typed = ink_text(text).rstrip()
        lead = len(typed) - len(typed.lstrip(' '))
        x_from, x_to = a + b * lead, a + b * max(lead + 1, len(typed))
        sx = np.linspace(x_from, x_to, 12)
        f = row_y(i)
        sy = np.array([f(x) for x in sx])
        k1, k0 = np.polyfit(sx, sy, 1)
        bows.append(float(np.max(np.abs(sy - (k0 + k1 * sx)))))
        cy = k0 + k1 * a
        anchors.append([i, round(a, 1), round(float(cy), 1), round(b, 3), round(float(k1 * b), 4)])

    calibration = {
        'width': W,
        'height': H,
        'left': round(float(np.median([r[1] for r in anchors])), 1),
        'top': round(anchors[0][2] - pitch / 2, 1),
        'linePitch': round(pitch, 2),
        'charPitch': round(float(np.median([r[3] for r in anchors])), 3),
        'rowAnchors': anchors,
    }
    report = {
        'page': page_no,
        'rows_detected': len(rows),
        'lines': N,
        'assigned': len(assigned),
        'pitch': round(pitch, 2),
        'max_bow': round(max(bows), 2),
        'weak': [i for i in range(N) if final[i][2] is not None and final[i][2] < 0.25 * np.median([v[2] for v in final.values() if v[2] is not None])],
    }
    if verbose:
        print(json.dumps(report))
    if debug_dir:
        draw_debug(page_no, data, calibration, peaks, assigned, Path(debug_dir))
    return data, calibration, report


def draw_debug(page_no, data, cal, peaks, assigned, out: Path):
    out.mkdir(parents=True, exist_ok=True)
    im = Image.open(ROOT / data['image']).convert('RGB')
    d = ImageDraw.Draw(im, 'RGBA')
    for x, y, s in peaks:
        d.point((x, y), fill=(0, 0, 255, 255))
    for i, a, cy, b, sl in cal['rowAnchors']:
        typed = ink_text(data['lines'][i]).rstrip()
        for c, ch in enumerate(typed):
            if ch == ' ':
                continue
            x = a + b * c
            y = cy + sl * c
            d.rectangle([x, y - 4, x + b - 1, y + 4], outline=(255, 0, 0, 140))
        d.text((max(0, a - 22), cy - 6), str(i), fill=(200, 0, 0, 255))
    im.save(out / f'cal-{page_no:02d}.png')


def write(path: Path, data, calibration):
    """Insert/replace the calibration block, keeping the file's layout and key order."""
    ordered = {}
    for k, v in data.items():
        if k == 'calibration':
            continue
        ordered[k] = v
        if k == 'image':
            ordered['calibration'] = calibration
    text = json.dumps(ordered, ensure_ascii=False, indent=2)
    # rowAnchors one per line, like page 8
    text = re.sub(
        r'\[\n\s+(-?[\d.]+),\n\s+(-?[\d.]+),\n\s+(-?[\d.]+),\n\s+(-?[\d.]+),\n\s+(-?[\d.]+)\n\s+\]',
        lambda m: '[' + ', '.join(m.groups()) + ']',
        text,
    )
    path.write_text(text + '\n')


def main(argv):
    debug = None
    if '--debug' in argv:
        k = argv.index('--debug')
        debug = argv[k + 1]
        argv = argv[:k] + argv[k + 2 :]
    refit_all = '--all' in argv
    argv = [a for a in argv if a != '--all']
    dry = '--dry' in argv
    argv = [a for a in argv if a not in ('--dry', '--rows')]
    wanted = [int(a) for a in argv] or sorted(int(p.stem[5:]) for p in PAGES.glob('page-*.json'))
    for n in wanted:
        if n in KEEP and not refit_all and not argv:
            continue
        data, cal, _ = calibrate(n, debug)
        if not dry:
            write(PAGES / f'page-{n:02d}.json', data, cal)


if __name__ == '__main__':
    main(sys.argv[1:])
