import { useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Demo, Readout, Slider } from '../../parts'
import { useSource } from './elevation'
import { SOURCE_CROP, channels, metres, sourcePixel } from './shading'
import { useNear } from './useNear'

/** As many pixels as a downloaded tile, with the pass near the middle. */
const SIZE = 256
const PASS = sourcePixel(42.43, 39.86)
const LEFT = Math.max(0, Math.min(SOURCE_CROP.width - SIZE, PASS.x - 140))
const TOP = Math.max(0, Math.min(SOURCE_CROP.height - SIZE, PASS.y - 120))

const count = (value: number) => value.toLocaleString('en-US')

/** The source as an image viewer shows it, beside the heights it holds, with one pixel decoded. */
export function TileDemo() {
  const [stage, near] = useNear<HTMLDivElement>()
  const raw = useRef<HTMLCanvasElement>(null)
  const gray = useRef<HTMLCanvasElement>(null)
  const { source, failed } = useSource(near)
  const [at, setAt] = useState({ x: PASS.x - LEFT, y: PASS.y - TOP })

  useLayoutEffect(() => {
    const colors = raw.current?.getContext('2d')
    const heights = gray.current?.getContext('2d')
    if (!source || !colors || !heights) return
    const values = Array.from({ length: SIZE * SIZE }, (_, i) => source[(TOP + Math.floor(i / SIZE)) * SOURCE_CROP.width + LEFT + i % SIZE])
    const low = values.reduce((a, b) => Math.min(a, b))
    const high = values.reduce((a, b) => Math.max(a, b))
    const picture = colors.createImageData(SIZE, SIZE)
    const relief = heights.createImageData(SIZE, SIZE)
    values.forEach((value, i) => {
      const v = (value - low) / (high - low) * 255
      picture.data.set([...channels(value), 255], i * 4)
      relief.data.set([v, v, v, 255], i * 4)
    })
    colors.putImageData(picture, 0, 0)
    heights.putImageData(relief, 0, 0)
  }, [source])

  const value = source?.[(TOP + at.y) * SOURCE_CROP.width + LEFT + at.x]
  const [red, green, blue] = value === undefined ? [] : channels(value)
  function pick(event: MouseEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const place = (offset: number, length: number) => Math.max(0, Math.min(SIZE - 1, Math.floor(offset / length * SIZE)))
    setAt({ x: place(event.clientX - box.left, box.width), y: place(event.clientY - box.top, box.height) })
  }
  const mark = <span className="shading-mark" style={{ left: `${(at.x + 0.5) / SIZE * 100}%`, top: `${(at.y + 0.5) / SIZE * 100}%` }} />

  return (
    <Demo title="One pixel, one height"
      caption={<>
        Left: a piece of the source around the Tahir Pass, {SIZE} pixels square like one of its files, as an image viewer
        shows it. Right: the same pixels as heights, from black for the lowest to white for the highest. Click or tap
        either picture to choose a pixel, or use the sliders. The stripes on the left are green counting up to 255 and
        starting again, once for every 256 meters of climb.
      </>}
      controls={<>
        <Slider label="Across" value={at.x} min={0} max={SIZE - 1} format={(x) => `pixel ${x + 1}`} onChange={(x) => setAt({ ...at, x })} />
        <Slider label="Down" value={at.y} min={0} max={SIZE - 1} format={(y) => `pixel ${y + 1}`} onChange={(y) => setAt({ ...at, y })} />
        <div className="shading-sum">
          <span className="shading-swatch" aria-hidden="true" style={value === undefined ? undefined : { background: `rgb(${red} ${green} ${blue})` }} />
          <Readout items={value === undefined ? [['Height', '…']] : [
            [`Red ${red}`, `${red} × 256 = ${count(red! * 256)} m`],
            [`Green ${green}`, `+ ${green} m`],
            [`Blue ${blue}`, `+ ${blue} ÷ 256 = ${(blue! / 256).toFixed(2)} m`],
            ['Starting point', '− 32,768 m'],
            ['Height', `${count(Math.round(metres(value)))} m`],
          ]} />
        </div>
      </>}>
      <div ref={stage} className="shading-pair">
        <div data-demo-surface onClick={pick}><canvas ref={raw} width={SIZE} height={SIZE} role="img" aria-label="The source’s pixels as colors: swirling stripes of purple and green" />{source && mark}</div>
        <div data-demo-surface onClick={pick}><canvas ref={gray} width={SIZE} height={SIZE} role="img" aria-label="The same pixels as heights: pale mountain ranges and dark valleys" />{source && mark}</div>
        {!source && <p className="shading-wait">{failed ? 'The elevation data could not be loaded.' : 'Loading the elevation…'}</p>}
      </div>
    </Demo>
  )
}
