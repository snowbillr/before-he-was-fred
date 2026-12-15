import type { ReactNode } from 'react'

/** A link that leaves the site (a source, a license, a document): it always opens in a new tab. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}
