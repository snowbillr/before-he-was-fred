import type { ReactNode } from 'react'

/** Closes a step's section: the established technique behind it, and where the script differs. */
export function Known({ name, ours, children }: { name: ReactNode; ours: ReactNode; children: ReactNode }) {
  return (
    <aside className="letter-known">
      <dl>
        <div><dt>The known technique</dt><dd><cite>{name}</cite>. {children}</dd></div>
        <div><dt>What we do differently</dt><dd>{ours}</dd></div>
      </dl>
    </aside>
  )
}
