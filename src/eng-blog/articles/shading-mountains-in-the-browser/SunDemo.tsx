import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { HEIGHT, LAYERS, NORTH, SITE_SUN, WEST, WIDTH, crop, heights, shading, smoothedSlopes, sourceColours, unpack } from './shading'
import elevationUrl from './tahir-elevation.bin?url'
import { useNear } from './useNear'

async function load() {
  const response = await fetch(elevationUrl)
  if (!response.ok || !response.body) throw new Error(`Could not load the elevation: ${response.status}`)
  const planes = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const values = unpack(new Uint8Array(planes))
  const padded = heights(values)
  const ground = crop(padded)
  return {
    source: sourceColours(values), ground, slopes: smoothedSlopes(padded),
    low: ground.reduce((a, b) => Math.min(a, b)), high: ground.reduce((a, b) => Math.max(a, b)),
  }
}

type Elevation = Awaited<ReturnType<typeof load>>
type Look = 'source' | 'heights' | 'shading' | 'map'

const looks = [
  { value: 'source', label: 'As downloaded' },
  { value: 'heights', label: 'Heights' },
  { value: 'shading', label: 'Light and shadow' },
  { value: 'map', label: 'On the map' },
] as const

const winds = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']
const wind = (azimuth: number) => winds[Math.round(azimuth / 45) % 8]

/** Where the light comes from, seen from above: the nearer the middle, the higher the sun. */
function SunDial({ azimuth, altitude }: typeof SITE_SUN) {
  const reach = 20 * Math.cos(altitude * Math.PI / 180)
  const x = reach * Math.sin(azimuth * Math.PI / 180)
  const y = -reach * Math.cos(azimuth * Math.PI / 180)
  return (
    <svg className="shading-dial" viewBox="-36 -36 72 72" aria-hidden="true">
      <circle className="shading-dial-face" r="34" />
      <circle className="shading-dial-ring" r="20" />
      <text y="-22.5" textAnchor="middle">N</text>
      <line x1={x} y1={y} x2="0" y2="0" />
      <circle className="shading-dial-sun" cx={x} cy={y} r="5.5" />
    </svg>
  )
}

export function SunDemo() {
  const [stage, near] = useNear<HTMLDivElement>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [elevation, setElevation] = useState<Elevation>()
  const [failed, setFailed] = useState(false)
  const [look, setLook] = useState<Look>('shading')
  const [azimuth, setAzimuth] = useState(SITE_SUN.azimuth)
  const [altitude, setAltitude] = useState(SITE_SUN.altitude)
  const [boost, setBoost] = useState(1)

  useEffect(() => {
    if (!near) return
    let mounted = true
    load().then((value) => { if (mounted) setElevation(value) }).catch((error: Error) => {
      console.warn(error.message)
      if (mounted) setFailed(true)
    })
    return () => { mounted = false }
  }, [near])

  const lit = look === 'shading' || look === 'map'
  const shades = useMemo(() => elevation && lit ? shading(elevation.slopes, { azimuth, altitude }, boost) : undefined,
    [elevation, lit, azimuth, altitude, boost])

  useLayoutEffect(() => {
    const context = canvas.current?.getContext('2d')
    if (!context || !elevation) return
    const image = context.createImageData(WIDTH, HEIGHT)
    if (look === 'source') image.data.set(elevation.source)
    else {
      const { ground, low, high } = elevation
      for (let i = 0; i < WIDTH * HEIGHT; i++) {
        const v = shades ? shades[i] : (ground[i] - low) / (high - low) * 255
        image.data.fill(v, i * 4, i * 4 + 3)
        image.data[i * 4 + 3] = 255
      }
    }
    context.putImageData(image, 0, 0)
  }, [elevation, look, shades])

  const moved = azimuth !== SITE_SUN.azimuth || altitude !== SITE_SUN.altitude || boost !== 1
  return (
    <Demo title="Move the sun over the Tahir Pass"
      caption={<>
        The land around the pass, {(WIDTH / 300 * 111.32 * Math.cos(39.86 * Math.PI / 180)).toFixed(0)} km from west to
        east, shaded in your browser as you move the sliders. Step through the four buttons from left to right to follow
        the data to the map. Then swing the sun round to the south-east: many people see the valleys turn into ridges.
      </>}
      controls={<>
        <Choices label="What to show" value={look} options={looks} onChange={setLook} />
        <fieldset className="shading-sliders" disabled={!lit} aria-label="The light">
          <Slider label="Sun’s direction" value={azimuth} min={0} max={355} step={5} onChange={setAzimuth}
            format={(value) => `${wind(value)}, ${value}°`} />
          <Slider label="Sun’s height" value={altitude} min={5} max={90} step={5} onChange={setAltitude} format={(value) => `${value}°`} />
          <Slider label="Exaggeration, fine and broad" value={boost} min={0} max={3} step={.2} onChange={setBoost}
            format={(value) => LAYERS.map(({ exaggeration }) => `${+(exaggeration * value).toFixed(1)}×`).join(', ')} />
          <button type="button" className="eng-button" disabled={!moved} onClick={() => {
            setAzimuth(SITE_SUN.azimuth)
            setAltitude(SITE_SUN.altitude)
            setBoost(1)
          }}>Use the site’s light</button>
        </fieldset>
        <Readout items={[
          ['Lowest point', elevation ? `${Math.round(elevation.low).toLocaleString('en-US')} m` : '…'],
          ['Highest point', elevation ? `${Math.round(elevation.high).toLocaleString('en-US')} m` : '…'],
          ['The lowest as a colour', elevation ? rgb(elevation.low) : '…'],
        ]} />
      </>}>
      <div ref={stage} className="shading-stage shading-sun" data-look={look}
        role="img" aria-label="The mountains around the Tahir Pass, seen from above">
        <canvas ref={canvas} className={look === 'map' ? 'map-relief' : undefined} width={WIDTH} height={HEIGHT} />
        {elevation && look !== 'source' && <span className="shading-pin"
          style={{ left: `${(42.43 - WEST) * 300 / WIDTH * 100}%`, top: `${(NORTH - 39.86) * 300 / HEIGHT * 100}%` }}><span>Tahir Pass</span></span>}
        {lit && <SunDial azimuth={azimuth} altitude={altitude} />}
        {!elevation && <p className="shading-wait">{failed ? 'The elevation data could not be loaded.' : 'Loading the elevation…'}</p>}
      </div>
    </Demo>
  )
}

/** A height as the source stores it: red, green and blue, in steps of 256 m, 1 m and 1/256 m. */
function rgb(height: number) {
  const value = Math.round((height + 32768) * 256)
  return `red ${value >> 16}, green ${value >> 8 & 255}, blue ${value & 255}`
}
