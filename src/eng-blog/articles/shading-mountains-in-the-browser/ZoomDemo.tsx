import { useMemo, useState } from 'react'
import type { MapView } from '../../../story/mapGeometry'
import { useFineRelief } from '../../../story/relief'
import { TILE_DEGREES, fineReliefWeight, tileCorner, tileLevel, tilesInView } from '../../../story/terrain'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { useWidth } from '../../useWidth'
import { ReliefStage } from './MapStage'
import { ZOOM, forward, positionOf, spanAt, stageHeight, viewAcross } from './stage'
import { useNear } from './useNear'

const pass: [number, number] = [42.43, 39.86]
/** An ordinary stop card, 2.4 degrees across. */
const start = positionOf(2.4)
const acrossText = (span: number) => {
  const km = span * 111.32
  return `${span < 1 ? span.toFixed(2) : span.toFixed(1)}°, ${km < 100 ? km.toFixed(0) : (Math.round(km / 10) * 10).toLocaleString('en-US')} km`
}
const sizes = ['full', 'half', 'quarter']
const none: string[] = []
const noTiles: ReturnType<typeof useFineRelief> = new Map()

/** A tile's outline, with points along its curved northern and southern sides. */
function outline(key: string): [number, number][] {
  const [west, south] = tileCorner(key)
  const along = Array.from({ length: 9 }, (_, i) => i * TILE_DEGREES / 8)
  return [
    ...along.map((d): [number, number] => [west + d, south]),
    ...along.map((d): [number, number] => [west + TILE_DEGREES - d, south + TILE_DEGREES]),
    [west, south],
  ]
}

function Tile({ tile, view, width, height, loaded }: { tile: string; view: MapView; width: number; height: number; loaded: boolean }) {
  const points = outline(tile).map((point) => forward(view)(...point))
  const left = Math.max(0, points[0][0], points[18][0])
  const right = Math.min(width, points[8][0])
  const bottom = Math.min(height, points[0][1], points[8][1])
  const top = Math.max(0, points[9][1], points[17][1])
  return (
    <g className={loaded ? 'shading-tile' : 'shading-tile shading-tile-missing'}>
      <path d={`M${points.map((point) => point.map((v) => v.toFixed(1)).join()).join('L')}`} />
      {right - left > 76 && bottom - top > 30 && <text className="map-label" x={left + 8} y={bottom - 10}>{tile}</text>}
    </g>
  )
}

export function ZoomDemo() {
  const [near, isNear] = useNear<HTMLDivElement>()
  const [stage, width] = useWidth<HTMLDivElement>()
  const [position, setPosition] = useState(start)
  const [source, setSource] = useState<'both' | 'coarse'>('both')
  const height = stageHeight(width)
  const span = spanAt(position)
  const view = useMemo(() => viewAcross(pass, span, width, height), [span, width, height])
  const tiles = useMemo(() => isNear && width > 0 ? tilesInView(view, width, height) : none, [isNear, view, width, height])
  const loaded = useFineRelief(tiles)
  const coarse = source === 'coarse'
  const weight = coarse ? 0 : fineReliefWeight(view, width || 1)
  const drawn = tiles.filter((key) => loaded.has(key)).length
  const [x, y] = forward(view)(...pass)
  return (
    <Demo title="From far to near"
      caption={<>
        The site’s own terrain code, drawing the land around the Tahir Pass at any zoom. It starts at the width of an
        ordinary stop card, with the tiles it is using outlined. Switch to the coarse picture only to see the old blotches,
        then drag left until the two look alike. All the way to the right is the closest view in the story.
      </>}
      controls={<>
        <Slider label="Zoom: the map’s width" value={position} min={0} max={ZOOM.steps} onChange={setPosition} format={(value) => acrossText(spanAt(value))} />
        <Choices label="Relief to draw" value={source} onChange={setSource} options={[
          { value: 'both', label: 'Coarse and fine' }, { value: 'coarse', label: 'Coarse only' },
        ]} />
        <Readout items={[
          ['Fine relief in the mix', `${Math.round(weight * 100)}%`],
          ['Tiles in view', weight > 0 ? drawn === tiles.length ? String(tiles.length) : `${tiles.length}, ${drawn} here` : 'none'],
          ['Size of tile used', weight > 0 ? `${sizes[tileLevel(view, 1)]}, ${300 / 2 ** tileLevel(view, 1)} px a degree` : 'none'],
          ['Relief pixels across the map', Math.round(span * (weight > 0 ? 300 / 2 ** tileLevel(view, 1) : 30)).toLocaleString('en-US')],
        ]} />
      </>}>
      <div ref={near}>
        <div ref={stage} className="shading-stage" style={width ? { height } : undefined}>
          {isNear && width > 0 && <ReliefStage view={view} width={width} height={height} fine={coarse ? noTiles : loaded}
            label={`The map around the Tahir Pass, ${acrossText(span)} across`}>
            {weight > 0 && tiles.map((key) => <Tile key={key} tile={key} view={view} width={width} height={height} loaded={loaded.has(key)} />)}
            <circle className="map-pin visited" cx={x} cy={y} r="5" />
            <text className="map-label" x={x + 11} y={y - 8}>Tahir Pass</text>
          </ReliefStage>}
        </div>
      </div>
    </Demo>
  )
}
