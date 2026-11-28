import route from '../../PLAN/route.md?raw'
import type { Coordinate } from './model'

const headingCoordinates = /^## .*?([\d.]+)° ([NS]), ([\d.]+)° ([EW])/gm

export const journey: Coordinate[] = Array.from(route.matchAll(headingCoordinates), ([, lat, ns, lon, ew]) => [
  Number(lon) * (ew === 'W' ? -1 : 1),
  Number(lat) * (ns === 'S' ? -1 : 1),
])
