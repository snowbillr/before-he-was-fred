import { Badge } from './Badge'
import type { JournalEntry } from './model'
import { Stamp } from './Stamp'

/** An entry's small square picture: its main figure, else its stamp or badge. Decorative; the title sits beside it. */
export function EntryThumb({ entry }: { entry: JournalEntry }) {
  return (
    <span className="entry-thumb" aria-hidden="true">
      {entry.figure ? <img src={entry.figure.src} alt="" loading="lazy" style={{ objectPosition: entry.thumbPosition }} />
        : entry.stamp ? <Stamp art={entry.stamp} state="collected" decorative />
          : entry.icon ? <Badge icon={entry.icon} /> : null}
    </span>
  )
}
