"""Makes the wind and the revolver shot from noise, so that the film owns them.

    .tools/venv/bin/python scripts/sound.py
"""
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt

OUT = Path(__file__).resolve().parent.parent / 'public' / 'sound'
RATE = 48000
rng = np.random.default_rng(1940)


def slow(n, seconds):
    """A wandering value from 0 to 1 that changes over about `seconds`, and ends where it began."""
    k = max(4, int(n / RATE / seconds))
    points = rng.random(k)
    t = np.linspace(0, k, n, endpoint=False)
    i = t.astype(int)
    f = (1 - np.cos((t - i) * np.pi)) / 2
    return points[i] * (1 - f) + points[(i + 1) % k] * f


def band(x, low, high):
    return sosfilt(butter(2, [low, high], 'band', fs=RATE, output='sos'), x)


def write(name, x):
    x = x / np.abs(x).max() * 0.8
    sf.write('/tmp/sound.wav', x, RATE)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/sound.wav', '-b:a', '160k', OUT / name], check=True)


# Wind: a low roar, a body, and howls whose pitch follows the gusts.
n = RATE * 64
stereo = []
gust = slow(n, 5) * 0.7 + slow(n, 1.7) * 0.3
for side in range(2):
    noise = rng.standard_normal(n)
    out = band(noise, 40, 180) * (0.5 + gust) * 1.1 + band(noise, 200, 900) * gust ** 1.5 * 0.5
    out += band(noise, 2500, 7000) * gust ** 3 * 0.1  # ice crystals
    for low, share in ((330, 0.5), (520, 0.35), (760, 0.2)):
        pitch = low * (1 + 0.35 * gust + 0.05 * slow(n, 0.8))
        phase = np.cumsum(pitch) / RATE * 2 * np.pi
        breath = sosfilt(butter(2, 14, 'low', fs=RATE, output='sos'), rng.standard_normal(n))
        out += np.sin(phase + side) * breath * 45 * gust ** 3 * share * 0.35
    stereo.append(out)
wind = np.stack(stereo, 1)
fade = RATE * 4  # blend the end into the start, so that it loops
ramp = np.linspace(0, np.pi / 2, fade)[:, None]
wind[:fade] = wind[:fade] * np.sin(ramp) + wind[-fade:] * np.cos(ramp)
write('wind.mp3', wind[:-fade])

# A revolver in the open, swallowed by snow: a crack, a thump and a short dull tail.
n = RATE * 3
t = np.arange(n) / RATE
crack = rng.standard_normal(n) * np.exp(-t * 55)
thump = np.sin(2 * np.pi * (70 * t + 25 * np.exp(-t * 30))) * np.exp(-t * 14)
tail = rng.standard_normal(n) * np.exp(-t * 3.2)
shot = band(crack, 150, 5000) * 1.6 + thump * 0.8 + band(tail, 80, 500) * 0.35
write('shot.mp3', np.stack([shot, np.roll(shot, 90)], 1))
