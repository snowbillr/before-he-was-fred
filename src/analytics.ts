import type { CaptureResult, PostHog } from 'posthog-js'

/**
 * Visitor analytics through PostHog, so we can see how far readers get, which Field Notes they
 * open and whether they read the letter. The project key is public by design (it can only send
 * events); set it as VITE_POSTHOG_KEY, for example in `.env.production`. Without a key, and in
 * dev builds, nothing is loaded or sent: dev builds log events to the console instead.
 *
 * The routes are hashes (`#/chapter/4/erzurum`), which PostHog's automatic pageviews don't follow,
 * so pageviews are sent here on every hash change. Scrolling between cards doesn't change the hash;
 * the story sends `step_viewed` for that. Web analytics groups pages by path, which never changes
 * here, so every event's `$pathname` is rewritten from the hash: `#/chapter/4/erzurum` reads as
 * `/before-he-was-fred/chapter/4/erzurum`.
 */

const key = import.meta.env.VITE_POSTHOG_KEY as string | undefined
const host = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com'
const enabled = import.meta.env.PROD && !!key && typeof window !== 'undefined'

export type AnalyticsEvent =
  /** A story card became the active one. */
  | 'step_viewed'
  /** The reader reached the last card of a chapter. */
  | 'chapter_finished'
  /** `via` says how: 'button', 'mention' (a mouse click on one), 'preview', 'stamp' or 'recap'. */
  | 'journal_opened'
  /** A mention's preview was shown on a card, `by` a 'press' (tap or keyboard) or a 'hover' of at least a second. */
  | 'journal_entry_previewed'
  /** A journal entry was shown, whether chosen in the journal or opened from the story. */
  | 'journal_entry_viewed'
  /** The reader accepted the one-time spoiler warning, to open `entry` before the story reached it. */
  | 'journal_spoilers_accepted'
  | 'letter_opened'
  /** A letter page stayed the current page long enough to have been read, not just scrolled past. */
  | 'letter_page_viewed'
  /** A reader first used a demo in an engineering blog `article`, once per visit to it; `demo` is the demo's title. */
  | 'blog_demo_used'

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
    // Stamped now: events sent before PostHog loads are captured later, perhaps on another route.
    const stamped = { ...properties, route: currentPath() }
    if (client) client.capture(event, stamped)
    else queue?.push([event, stamped])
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

/** The path a hash route reads as in PostHog: the site's base path, then the route. */
export function virtualPath(url: string, base: string) {
  const hash = url.includes('#') ? url.slice(url.indexOf('#') + 1) : ''
  const route = hash.replace(/^\/+|\/+$/g, '')
  return route ? `${base.replace(/\/+$/, '')}/${route}` : base
}

/** The virtual path of the last pageview, for the "previous page" PostHog records with the next one. */
let pagePath: string | undefined

const currentPath = () => virtualPath(window.location.href, import.meta.env.BASE_URL)

/**
 * Gives every event its route's path. PostHog drops the hash from `$current_url`, so events it
 * captures itself (page leaves, clicks) take the route the page is on now; ours carry the `route`
 * they were sent from.
 */
function rewritePaths(event: CaptureResult | null): CaptureResult | null {
  const properties = event?.properties
  if (!event || !properties) return event
  properties.$pathname = typeof properties.route === 'string' ? properties.route : currentPath()
  if (event.event === '$pageview') {
    if ('$prev_pageview_pathname' in properties) properties.$prev_pageview_pathname = pagePath
    pagePath = properties.$pathname
  } else if (event.event === '$pageleave' && '$prev_pageview_pathname' in properties) {
    properties.$prev_pageview_pathname = pagePath
  }
  return event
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
      before_send: rewritePaths,
    })
    client = posthog
    for (const [event, properties] of queue ?? []) posthog.capture(event, properties)
    queue = undefined
    resolveLoaded()
  }).catch(() => { queue = undefined }) // blocked by an ad blocker: carry on without it
}
