import { lazy, Suspense } from 'react'
import { OverlayFrame } from './OverlayFrame'
import type { OverlayState } from './useOverlay'

const Letter = lazy(() => import('./Letter'))
const Journal = lazy(() => import('../journal/Journal'))

/** The lazily loaded letter or journal inside the shared frame. */
export function OverlayHost({ state, closeLabel }: { state: OverlayState; closeLabel: string }) {
  const { overlay, used, dispatch, restoreFocus } = state
  if (!used) return null
  const close = () => dispatch({ type: 'close' })
  return (
    <Suspense fallback={null}>
      <OverlayFrame open={overlay !== null} kind={overlay?.kind} onClose={close} onClosed={restoreFocus} closeLabel={closeLabel}
        back={overlay?.kind === 'letter' && overlay.returnTo ? { label: 'Back to the journal', onClick: () => dispatch({ type: 'back' }) } : undefined}>
        {overlay?.kind === 'letter' && <Letter view={overlay.view} navigate={(view) => dispatch({ type: 'navigate', view })} />}
        {overlay?.kind === 'journal' && (
          <Journal view={overlay.view} navigate={(view) => dispatch({ type: 'navigate', view })}
            openLetter={(view, returnTo) => dispatch({ type: 'open-letter', view, returnTo })} />
        )}
      </OverlayFrame>
    </Suspense>
  )
}
