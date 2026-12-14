import type { BadgeIcon } from './model'

export type BadgeState = 'collected' | 'silhouette' | 'selected'

/**
 * One journal badge: a 24×24 stroke-only icon. The data supplies only path geometry (and an
 * optional short label); the grid, stroke weight, caps and colours all live here and in the
 * `.badge` styles, so every badge section draws alike. `inline` sizes it to the surrounding text
 * for mentions in card copy.
 */
export function Badge({ icon, state = 'collected', inline = false, className = '' }: {
  icon: BadgeIcon
  state?: BadgeState
  inline?: boolean
  className?: string
}) {
  return (
    <svg className={`badge ${inline ? 'badge-inline' : ''} ${className}`.replace(/\s+/g, ' ').trim()} data-state={state}
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={icon.paths} />
      {icon.label && (
        <text x="12" y="22.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="5.5" className="badge-label">{icon.label}</text>
      )}
    </svg>
  )
}
