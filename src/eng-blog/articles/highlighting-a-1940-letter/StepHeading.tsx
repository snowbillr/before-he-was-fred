import type { ReactNode } from 'react'
import { useReducedMotion } from '../../../story/preferences'
import { DEMO_ID, goTo, sectionId, stepNumber, steps } from './steps'
import type { Step } from './steps'

/** Starts the section that explains one of the demo's steps, and leads back to that step. */
export function StepHeading({ step, onShow, children }: { step: Step; onShow: (step: Step) => void; children: ReactNode }) {
  const reducedMotion = useReducedMotion()
  const number = stepNumber(step)
  return (
    <div className="letter-step">
      <h2 id={sectionId(step)} tabIndex={-1}><span className="letter-step-tag">Step {number} of {steps.length}: {steps[number - 1].label}</span> {children}</h2>
      <button type="button" className="letter-jump" onClick={() => { onShow(step); goTo(DEMO_ID, reducedMotion) }}>See step {number} on the page ↑</button>
    </div>
  )
}
