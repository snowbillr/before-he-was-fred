import type { Chapter } from './model'

export function chapterFigures(chapters: Chapter[]) {
  return chapters.flatMap(({ steps }) => steps.flatMap(({ figure }) => figure && !figure.diagram ? [figure] : []))
}
