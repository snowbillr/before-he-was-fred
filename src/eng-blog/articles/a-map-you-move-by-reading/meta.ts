import type { ArticleMeta } from '../../model'
import atlantic from './atlantic.webp'

const meta: ArticleMeta = {
  order: 2,
  title: 'A map you move by reading',
  dek: 'The map has no zoom buttons. Your place in the story moves a camera that has to show both the Atlantic and a single mountain pass.',
  image: {
    src: atlantic, width: 1200, height: 750,
    alt: 'The story’s map of the North Atlantic, with a dashed red line running from Gibraltar to New York Harbor',
  },
}

export default meta
