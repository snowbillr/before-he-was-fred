import { useEffect, useMemo, useRef, useState } from 'react'
import { distanceLabel, formatDistance, formatElapsed, journeyKey, journeyProgress } from './journeyProgress'
import type { DistanceUnit } from './journeyProgress'
import type { Chapter, Step } from './model'
import { distanceUnit, useDistanceUnit } from './preferences'

const countMs = 700

/** Counts from the last value to the new one (ease-out); jumps when motion is reduced. */
function useCount(target: number, reduced: boolean) {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (reduced) { from.current = target; return }
    const start = performance.now()
    const origin = from.current
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, (now - start) / countMs)
      const value = origin + (target - origin) * (1 - (1 - t) ** 3)
      from.current = value
      setShown(value)
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, reduced])
  return reduced ? target : shown
}

/**
 * The corner ticker: the active step's date, with the journey's running time since Tehran and
 * distance so far. The distance is a button that switches miles and kilometres. Step changes
 * are announced by the chapter's live region, so nothing here is live.
 */
export function DateTicker({ chapters, chapter, step, reduced }: {
  chapters: Chapter[]
  chapter: Chapter
  step: Step
  reduced: boolean
}) {
  const journey = useMemo(() => journeyProgress(chapters), [chapters])
  const unit = useDistanceUnit()
  const point = journey.get(journeyKey(chapter.id, step.id))
  const km = useCount(point?.km ?? 0, reduced)
  const hours = useCount(point?.hours ?? 0, reduced)
  return (
    <div className="date-ticker">
      <strong aria-hidden="true">{step.date}</strong>
      <span className="date-ticker-place" aria-hidden="true">{step.kind === 'leg' ? step.transport.label : step.title}</span>
      {point && (
        <p className="journey-counters">
          <span className="journey-elapsed">
            {point.ended && <span className="journey-context journey-route">Tehran to New York<span className="journey-colon">: </span></span>}
            {point.hours === 0 && !point.ended ? 'Leaving Tehran' : formatElapsed(hours, point.approximate && point.hours < 7 * 24)}
            {point.hours > 0 && !point.ended && <span className="journey-context"> since Tehran</span>}
          </span>
          <span className="journey-sep" aria-hidden="true"> · </span>
          <UnitToggle km={point.km} shownKm={km} unit={unit} />
        </p>
      )}
    </div>
  )
}

function UnitToggle({ km, shownKm, unit }: { km: number; shownKm: number; unit: DistanceUnit }) {
  return (
    <button type="button" className="journey-distance" aria-label={distanceLabel(km, unit)}
      onClick={() => distanceUnit.set(unit === 'mi' ? 'km' : 'mi')}>
      {formatDistance(shownKm, unit)} <span className="journey-unit">{unit}</span>
    </button>
  )
}

/**
 * The journey's totals under the Fred card, for stacked layouts: there the card fills the width,
 * so a fixed corner label would sit on it. Wide layouts hide this and keep the ticker's label.
 */
export function FinaleTotals({ chapters, chapter, step }: { chapters: Chapter[]; chapter: Chapter; step: Step }) {
  const journey = useMemo(() => journeyProgress(chapters), [chapters])
  const unit = useDistanceUnit()
  const point = journey.get(journeyKey(chapter.id, step.id))
  if (!point) return null
  return (
    <p className="finale-totals">
      <span className="journey-route">Tehran to New York</span>
      <span>{formatElapsed(point.hours)}<span aria-hidden="true"> · </span><UnitToggle km={point.km} shownKm={point.km} unit={unit} /></span>
    </p>
  )
}
