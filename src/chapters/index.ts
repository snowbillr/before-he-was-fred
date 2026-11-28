import type { Chapter } from '../story/model'

const entries = import.meta.glob<Chapter>('./[0-9][0-9]/chapter.ts', { eager: true, import: 'default' })

export const chapters = Object.values(entries).sort((a, b) => a.id - b.id)
