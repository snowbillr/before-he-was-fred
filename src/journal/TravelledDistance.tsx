import { chapters } from '../chapters'
import { formatDistance } from '../story/journeyProgress'
import { useDistanceUnit } from '../story/preferences'
import { legsKm } from '../story/routeDistances'

/**
 * A Getting There entry's distance, measured along the map's route from the legs it names, in the
 * reader's units (the journey counter's miles/kilometres switch). Where some of those legs change
 * transport partway at an unmarked point, it gives a range.
 */
export function TravelledDistance({ legs }: { legs: string[] }) {
  const unit = useDistanceUnit()
  const { min, max } = legsKm(chapters, legs)
  const low = formatDistance(min, unit)
  const high = formatDistance(max, unit)
  const unitName = unit === 'mi' ? 'miles' : 'km'
  if (low === high) return <p>Distance traveled this way: about {high} {unitName}, measured along the map’s route.</p>
  return (
    <p>
      Distance traveled this way: {low} to {high} {unitName}, measured along the map’s route. The higher
      figure also counts the stretches where they changed to or from another way of traveling partway,
      at a point the map doesn’t mark.
    </p>
  )
}
