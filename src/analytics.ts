import type { PostHog } from 'posthog-js'

/**
 * Visitor analytics through PostHog, so we can see how far readers get, which Field Notes they
 * open and whether they read the letter. The project key is public by design (it can only send
 * events); set it as VITE_POSTHOG_KEY, for example in `.env.production`. Without a key, and in
 * dev builds, nothing is loaded or sent: dev builds log events to the console instead.
 *
 * The routes are hashes (`#/chapter/4/erzurum`), which PostHog's automatic pageviews don't follow,
 * so pageviews are sent here on every hash change. Scrolling between cards doesn't change the hash;
 * the story sends `step_viewed` for that.
 */

const key = import.meta.env.VITE_POSTHOG_KEY as string | undefined
const host = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com'
const enabled = import.meta.env.PROD && !!key && typeof window !== 'undefined'

export type AnalyticsEvent =
  /** A story card became the active one. */
  | 'step_viewed'
  /** The reader reached the last card of a chapter. */
  | 'chapter_finished'
  | 'journal_opened'
  /** A journal entry was shown, whether chosen in the journal or from a mention on a card. */
  | 'journal_entry_viewed'
  | 'letter_opened'
  /** A letter page stayed the current page long enough to have been read, not just scrolled past. */
  | 'letter_page_viewed'

type Properties = Record<string, string | number | boolean | undefined>

let client: PostHog | undefined
let queue: [AnalyticsEvent | '$pageview', Properties | undefined][] | undefined = enabled ? [] : undefined

/** Records an event. Cheap and safe to call anywhere: it never throws. */
export function track(event: AnalyticsEvent, properties?: Properties) {
  send(event, properties)
}

function send(event: AnalyticsEvent | '$pageview', properties?: Properties) {
  if (!enabled) {
    if (import.meta.env.DEV && typeof window !== 'undefined') console.debug('[analytics]', event, properties ?? '')
    return
  }
  try {
    if (client) client.capture(event, properties)
    else queue?.push([event, properties])
  } catch { /* analytics must never break the story */ }
}

/** Stops (or resumes) sending from this browser, remembered across visits. For the site's owner. */
export function setAnalyticsOptOut(optOut: boolean) {
  if (!enabled) return console.info('Before He Was Fred: analytics is not active in this build.')
  const apply = () => {
    if (optOut) client?.opt_out_capturing()
    else client?.opt_in_capturing()
    console.info(`Before He Was Fred: analytics ${optOut ? 'off' : 'on'} for this browser.`)
  }
  if (client) apply()
  else loaded.then(apply)
}

let resolveLoaded = () => {}
const loaded = new Promise<void>((resolve) => { resolveLoaded = resolve })

if (enabled) {
  send('$pageview')
  window.addEventListener('hashchange', () => send('$pageview'))
  // Loaded after the page, in its own chunk, so it never delays the story.
  import('posthog-js').then(({ default: posthog }) => {
    posthog.init(key!, {
      api_host: host,
      defaults: '2026-08-30',
      capture_pageview: false, // sent above, on hash changes too
      capture_pageleave: true,
      person_profiles: 'always',
    })
    client = posthog
    for (const [event, properties] of queue ?? []) posthog.capture(event, properties)
    queue = undefined
    resolveLoaded()
  }).catch(() => { queue = undefined }) // blocked by an ad blocker: carry on without it
}
