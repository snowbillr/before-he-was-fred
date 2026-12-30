import { useMemo, useState } from 'react'
import { Globe } from '../../../story/Globe'
import type { MapView } from '../../../story/mapGeometry'
import { useReducedMotion, useStackedLayout } from '../../../story/preferences'
import { Demo, Readout } from '../../parts'
import { useWidth } from '../../useWidth'
import { cameraStops, chapterById, degreesAcross } from './camera'
import { useNear } from './useMap'

const whole = (value: number) => Math.round(value).toLocaleString('en-US')
const compass = ([lon, lat]: readonly [number, number]) =>
  `${Math.abs(lat).toFixed(1)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lon).toFixed(1)}° ${lon < 0 ? 'W' : 'E'}`

export function CameraDemo() {
  const [near, isNear] = useNear<HTMLDivElement>()
  const [stage, stageWidth] = useWidth<HTMLDivElement>()
  const reduced = useReducedMotion()
  const stacked = useStackedLayout()
  const [index, setIndex] = useState(5)
  const [shown, setShown] = useState<{ view: MapView; width: number }>()
  const stop = cameraStops[index]
  const chapter = chapterById(stop.chapter)
  const active = stop.step ? chapter.steps.findIndex(({ id }) => id === stop.step) : -1
  const title = chapter.steps[active]?.title ?? chapter.title
  // Kept as one element, so the numbers changing on every frame don't draw the map twice.
  const globe = useMemo(() => (
    <Globe chapter={chapter} active={active} reduced={reduced} onView={(view, width) => setShown({ view, width })} />
  ), [active, chapter, reduced])
  const view = shown?.view
  return (
    <Demo title="The camera and its numbers"
      caption={<>This is the story’s own map. Press “Next card” and watch the numbers as it moves. The cross marks the place the camera faces.{' '}
        {stacked ? 'On a wide window the map also leaves room for the story card beside it.' : 'The pale card stands where the story’s text would be, and the camera keeps the places to the right of it.'}</>}
      controls={<>
        <div className="mapcam-steps">
          <button type="button" className="eng-button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous card</button>
          <button type="button" className="eng-button" disabled={index === cameraStops.length - 1} onClick={() => setIndex(index + 1)}>Next card</button>
          <p aria-live="polite">Chapter {chapter.id}{active < 0 ? ', overview: ' : ': '}{title}</p>
        </div>
        <Readout items={[
          ['Faces', view ? compass(view.center) : '…'],
          ['Globe’s radius', view ? `${whole(view.scale)} px` : '…'],
          ['That place sits', view ? `${whole(view.offset[0])} px across, ${whole(view.offset[1])} px down` : '…'],
          ['The map is', shown ? `${degreesAcross(shown.view, shown.width).toFixed(1)}° wide` : '…'],
        ]} />
      </>}>
      <div ref={near}>
        <div ref={stage} className="mapcam-globe">
          {isNear && globe}
          {view && <span className="mapcam-cross" aria-hidden="true" style={{ transform: `translate(${view.offset[0]}px, ${view.offset[1]}px)` }} />}
          {!stacked && stageWidth > 0 && <div className="mapcam-card" aria-hidden="true">
            <p>{title}</p>
            <i /><i /><i /><i /><i />
          </div>}
        </div>
      </div>
    </Demo>
  )
}
