/** The demo's steps. Each one after the photo has a section of the article, with the same number. */
export const steps = [
  { value: 'photo', label: 'Photo' },
  { value: 'ink', label: 'Ink' },
  { value: 'peaks', label: 'Peaks' },
  { value: 'links', label: 'Links' },
  { value: 'lines', label: 'Lines' },
  { value: 'letters', label: 'Letters' },
  { value: 'sentences', label: 'Sentences' },
] as const
export type Step = (typeof steps)[number]['value']

export const stepNumber = (step: Step) => steps.findIndex(({ value }) => value === step) + 1

export const DEMO_ID = 'letter-steps'
export const sectionId = (step: Step) => `letter-step-${step}`

/** Moves the page and the keyboard's place to a heading. The address can't do it: the site's routes use the hash. */
export function goTo(id: string, reducedMotion: boolean) {
  const target = document.getElementById(id)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
}
