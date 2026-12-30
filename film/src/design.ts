import { Easing, interpolate, continueRender, delayRender } from 'remotion'
import type { Palette } from './scenes/model.ts'
import elite from '../../public/fonts/special-elite-normal-400-latin.woff2'
import eliteExt from '../../public/fonts/special-elite-normal-400-latin-ext.woff2'
import standard from '../../public/fonts/old-standard-tt-normal-400-latin.woff2'
import standardExt from '../../public/fonts/old-standard-tt-normal-400-latin-ext.woff2'

/** The film's design language, in one place. The colors and faces are the site's (src/index.css). */
export const FPS = 30
export const WIDTH = 1920
export const HEIGHT = 1080

export const color = {
  paper: '#fdfbf7', card: '#f4efe6', ink: '#1c1917', muted: '#78716c', accent: '#991b1b', highlight: '#fde68a',
  sea: '#efe8dc', land: '#e2d6bf', border: '#c9b994', river: '#8fa3ab', ripple: '#b9a888',
}
export const face = { typewriter: '"Special Elite"', story: '"Old Standard TT"' }

type RGB = [number, number, number]
/** Light on the snow: where the sun hits, where it doesn't, contour ink, and the sky from top to horizon. */
export const palettes: Record<Palette, { lit: RGB; shade: RGB; line: RGB; top: RGB; horizon: RGB; stars: number; ambient: number }> = {
  paper: { lit: [253, 248, 236], shade: [186, 169, 143], line: [176, 118, 72], top: [226, 218, 203], horizon: [246, 239, 226], stars: 0, ambient: 0.25 },
  storm: { lit: [226, 229, 229], shade: [140, 150, 157], line: [128, 122, 116], top: [176, 184, 189], horizon: [214, 219, 220], stars: 0, ambient: 0.3 },
  night: { lit: [70, 84, 104], shade: [24, 31, 44], line: [96, 104, 118], top: [9, 13, 22], horizon: [38, 48, 66], stars: 1, ambient: 0.3 },
  dawn: { lit: [255, 233, 203], shade: [133, 130, 160], line: [173, 112, 82], top: [150, 170, 196], horizon: [252, 214, 170], stars: 0, ambient: 0.12 },
}

/** `t` from 0 to 1 over a shot, easing at both ends. */
export const ease = Easing.inOut(Easing.ease)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const ramp = (value: number, from: number, to: number, a = 0, b = 1) =>
  interpolate(value, [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
export const css = ([r, g, b]: RGB, alpha = 1) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${alpha})`
export const blend = (a: RGB, b: RGB, t: number): RGB => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]

if (typeof document !== 'undefined') {
  const handle = delayRender('fonts')
  const ext = 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+1E00-1E9F, U+20A0-20AB, U+20AD-20C4'
  Promise.all([
    new FontFace('Special Elite', `url(${elite})`), new FontFace('Special Elite', `url(${eliteExt})`, { unicodeRange: ext }),
    new FontFace('Old Standard TT', `url(${standard})`), new FontFace('Old Standard TT', `url(${standardExt})`, { unicodeRange: ext }),
  ].map(async (font) => document.fonts.add(await font.load()))).then(() => continueRender(handle))
}
