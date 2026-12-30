import type { ArticleMeta } from '../../model'
import picture from './picture.webp'

const meta: ArticleMeta = {
  order: 3,
  title: 'Shading mountains in the browser',
  dek: 'How a file of heights becomes the mountains under the story’s map: turned into light, cut into tiles, and drawn one pixel at a time.',
  image: {
    src: picture,
    alt: 'The mountains around the Tahir Pass in four strips: the downloaded colours, the heights in grey, the shading, and the finished map.',
    width: 1200,
    height: 750,
  },
}

export default meta
