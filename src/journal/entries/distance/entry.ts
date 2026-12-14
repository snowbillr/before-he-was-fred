import { chapters } from '../../../chapters'
import type { JournalEntry } from '../../model'
import { summarizeRouteDistances } from '../../../story/routeDistances'

// Measured from the chapters' own waypoints every time the site loads, so it never drifts.
const routeDistances = summarizeRouteDistances(chapters)
const formatKm = (km: number) => `${km.toLocaleString('en-US')} km`

export default {
  id: 'distance',
  section: 'notes',
  title: 'Distance',
  paragraphs: [
    'Distances in the letter: Fritz put the roadside teahouse where they found the luggage bus 100 km short of Tabriz and described Gürbulak as 4 km from Bazargan. He wrote that they covered 22 km before reaching Türkali on New Year’s Day and 18 km to Tahir on January 6. These are his figures for particular places and legs, not a tally of the whole trip.[[p02-s11]][[p04-s28]][[p08-s27]][[p10-s20]]',
    `Distance measured on the map: approximately ${formatKm(routeDistances.km)} from Tehran to New York. This is a measurement of the drawn route, not a travel record.`,
    'The estimate adds the shortest arcs between consecutive waypoints within each mapped leg, using a spherical Earth with a radius of 6,371 km. It counts backtracking where drawn, adds no distance between separate legs, and excludes Strauss’s separate route to Naples. Where a leg uses more than one mode and has no marked changeover, its distance stays in a combined category.',
    'Approximate waypoints, straight joins that omit road or rail bends, and reconstructed sea tracks all limit the estimate. Stops add no distance; movement not drawn on the map is not counted. Totals and mode figures are rounded separately to the nearest kilometer, so the displayed figures may not add up exactly.',
  ],
  items: routeDistances.chapters.map(({ title, km, modes }) => ({
    label: `${title} · ${formatKm(km)}`,
    paragraphs: [`${modes.map(({ mode, km: modeKm }) => `${mode}: ${formatKm(modeKm)}`).join('; ')}.`],
  })),
} satisfies JournalEntry
