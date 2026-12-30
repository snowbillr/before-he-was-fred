import { ExternalLink } from '../../../story/ExternalLink'
import { chapterHref } from '../../../story/model'
import { Code, Picture } from '../../parts'
import firstAttempt from './first-attempt.webp'
import { GridDemo } from './GridDemo'
import './shading.css'
import { SunDemo } from './SunDemo'
import tiles from './tiles.webp'
import { TileDemo } from './TileDemo'
import { ZoomDemo } from './ZoomDemo'

const pull = (number: number) => `https://github.com/snowbillr/before-he-was-fred/pull/${number}`

export default function Article() {
  return (
    <>
      <p>
        On January 6, 1940, Fritz Riesenfeld walked over the Tahir Pass in eastern Turkey, five days after a storm had turned
        him back below the crest. For a while, the map beside that part of our story showed his route on plain tan. The
        mountains were missing.
      </p>
      <p>
        They had been there on the wider maps. They vanished whenever the map zoomed in, because the picture we used for them
        ran out of detail. Getting them back meant starting again from the height of the ground.
      </p>

      <h2>The first attempt</h2>
      <p>
        Mapmakers show mountains by drawing the light on them: slopes facing an imaginary sun are pale, and slopes facing away
        are dark. This is called hillshading. The first version took its hillshading
        from <ExternalLink href="https://www.naturalearthdata.com/">Natural Earth</ExternalLink>, a free, public-domain
        collection of map data, as one ready-made picture of the whole world.
      </p>
      <p>
        That picture was also colored, with green lowlands and tan highlands, and we wanted to keep the map’s own paper
        colors. So a script divided the brightness of each pixel by the average brightness around it. A green plain and a
        tan plain both come out at 1, because each matches its surroundings. A slope in shadow comes out below 1 and a sunlit
        one above. Only the light and shadow remain.
      </p>
      <p>
        Its limit was size. The picture has 30 pixels for each degree. (Degrees are how positions on Earth are measured, with
        360 around the globe, so one degree at the equator is about 111 km.) A map of a whole chapter is at least 14 degrees
        across, and there it looks good. Most stops are shown 2.4 degrees across, which leaves 72 pixels to stretch over the
        whole screen. They turned into soft blotches, like stains on the paper. We <ExternalLink href={pull(54)}>faded the
        picture out</ExternalLink> on close views, and most stops became a red dot on plain tan.
      </p>
      <Picture src={firstAttempt} width={1600} height={686}
        alt="Two maps of the same area around the Tahir Pass. On the left, blurred brown blotches. On the right, plain tan with a red dot."
        caption="The same close view of the Tahir Pass twice. Left: the first shading picture, stretched. Right: what we showed instead." />

      <h2>A picture made of heights</h2>
      <p>
        A sharper picture of the shading would have run out too, only later. We went back a step to the data such pictures
        are made from: how high the ground is at each point. The <ExternalLink href="https://registry.opendata.aws/terrain-tiles/">Terrain
        Tiles</ExternalLink> dataset gives this away for the whole world, as ordinary image files with an odd use of color.
      </p>
      <p>
        An image stores three numbers from 0 to 255 for each pixel, for red, green and blue. Here the three together spell out
        a height. Red counts steps of 256 meters, green single meters, and blue 256ths of a meter, all starting from 32,768
        meters below the sea so that nothing is negative. Opened in an image viewer, such a file is a swirl of purple and green.
        Read as numbers, it is the land, with a measurement about every 230 meters on the ground at the size we use.
      </p>
      <TileDemo />

      <h2>From heights to light</h2>
      <p>
        To shade a pixel, a script compares the heights on either side of it. That gives the slope, and which way it faces.
        The more directly the slope faces the sun, the lighter it gets. Our sun is in the north-west, halfway up the sky. The real
        sun is never there at the Tahir Pass, but maps usually put it in the top left, where people tend to expect light to
        come from. Lit from below, hills can look like hollows.
      </p>
      <p>
        Real slopes are gentler than they feel, so the script exaggerates them. It also makes two versions. One is only
        slightly smoothed and keeps the gullies. The other is smoothed more and exaggerated more, so it carries the broad
        shape of the ranges. The result is half of each. In this excerpt, <code>gx</code> and <code>gy</code> are the slope
        eastward and northward:
      </p>
      <Code file="scripts/map-data/build-terrain.py">{`
for sigma, exaggeration in ((1.2, 3), (4, 5)):
    gy, gx = np.gradient(gaussian_filter(ground, sigma))
    gx, gy = gx / dx * exaggeration, -gy / dy * exaggeration
    light = (math.sin(altitude) - math.cos(altitude) * (gx * math.sin(azimuth) + gy * math.cos(azimuth))) / np.sqrt(1 + gx * gx + gy * gy)
    total = total + (light - math.sin(altitude)) / 2
return np.clip(np.round(128 + total * 165), 20, 235).astype(np.uint8)
`}</Code>
      <p>
        The last two lines subtract the light that flat ground would get, then add 128, the middle of the range from 0 to
        255. So flat ground is always 128, wherever the sun is, and so is the sea. That will matter when the shading
        meets the map’s colors.
      </p>
      <SunDemo />
      <p>
        The demo repeats the script’s arithmetic in the browser, on the same source data. On the site itself this step is
        already done, and the browser only downloads the finished shading. Neither one works out cast shadows: a
        mountain darkens its own far side, but never the valley behind it.
      </p>

      <h2>Cutting it into tiles</h2>
      <p>
        We build the shading at 300 pixels a degree, ten times finer than the first picture. A single image of the whole route
        at that size would be far too much to download for one card, so it is cut into squares two degrees on a side. Each is
        named after its south-west corner: <code>E42N38</code> starts at 42° east, 38° north, and holds the Tahir Pass. From
        any point on Earth, the browser can work out which file it needs by rounding down.
      </p>
      <Picture src={tiles} width={1600} height={505}
        alt="A map from Portugal to Iran with a grid of tiles over the parts the story passes through."
        caption="131 of the 140 tiles. The other nine are around New York." />
      <p>
        There are only 140, and together they take up 1.1 MB. They cover only the places where the story zooms in.
        A test makes sure none is missing. It goes through every card, works out what its map would show on twelve sizes of screen, from
        a small phone to a very wide monitor, and lists the tiles needed. If somebody moves a stop and a tile is missing, the
        test fails and names it.
      </p>
      <p>
        Neighboring tiles must meet without a visible line, and two margins take care of that. Smoothing a pixel needs the
        pixels around it, so the script works on an area 40 pixels larger on every side, then cuts most of that away. It
        leaves one extra pixel all round, because the browser blends neighboring pixels when it enlarges a tile, and at the
        edge it needs one from next door.
      </p>

      <h2>Deciding what to draw</h2>
      <p>
        The first picture still has a job. A map 14 degrees across would need dozens of the new tiles, to show detail too
        small to see. So the map mixes the two. Views nine degrees across or more use only the old, coarse picture. Views of
        five degrees or less use only the tiles. In between, one fades into the other as the map zooms.
      </p>
      <p>
        3D engines call this level of detail, or LOD: keep several versions of a thing, and draw the simplest one that still
        looks right at the size it has on screen. A game might swap a distant mountain for a rougher model, and fade between
        the two so the change doesn’t show. An engine often chooses for each object, because some are near and some are far. We
        look straight down from a great height, so one choice does for the whole map.
      </p>
      <p>
        A tile can also be too detailed. If several of its pixels land on one screen pixel and we pick just one of them,
        the choice changes with every small movement and the map sparkles. So the browser makes a half-size and a
        quarter-size copy of each tile when it arrives, and draws from the one whose pixels are closest to the screen’s. This is
        level of detail again, for a picture instead of a shape, and graphics programmers call the smaller copies mipmaps:
      </p>
      <Code file="src/story/terrain.ts">{`
export function tileLevel(view: MapView, resolution: number) {
  const detailRatio = 300 / (pixelsPerDegree(view) * resolution)
  return detailRatio < 1.5 ? 0 : detailRatio < 3 ? 1 : 2
}
`}</Code>
      <p>
        Each card asks for the tiles in its own view and in the next card’s, so they are usually there before the reader
        scrolls on. If one is late, its area is drawn from the coarse picture until it arrives. A slow connection shows
        blotches for a moment, but never a hole.
      </p>
      <ZoomDemo />

      <h2>Drawing it backwards</h2>
      <p>
        The tiles are flat squares of longitude and latitude, and the map is a view of a round Earth from far above. Placing
        each tile pixel on the screen would leave gaps in some places and pile pixels up in others. So we go the other way.
        For each pixel of the canvas, we ask which point on Earth it shows, then look up the shade there.
      </p>
      <p>
        Finding that point takes a square root, an arcsine and an arctangent, and a 1440 by 900 map has 1.3 million pixels.
        But two pixels side by side show almost the same place, so most of that work is wasted. We do the exact calculation
        for every eighth pixel across and down, which is one in 64. For the pixels in between, we assume the position changes evenly from
        one exact point to the next:
      </p>
      <Code file="src/story/relief.ts">{`
const fx = (col - x0) * step
const pixel = row * w + col
pixels[pixel] = shade(lonL + (lonR - lonL) * fx, latL + (latR - latL) * fx, pixel)
`}</Code>
      <p>
        On the machine we tested with, drawing the full map took 35 to 40 ms this way and 125 to 140 ms with every pixel
        exact. While the map flies from one card to the next, it is also drawn at half the resolution, which means a quarter
        of the pixels and about 10 ms for the shading. A smooth 60 frames a second allows 16 ms for everything.
      </p>
      <p>
        Even steps are not quite right on a ball, and the error is largest near the edge of the globe, where the surface
        turns away fastest. Squares that touch the edge are therefore worked out exactly, pixel by pixel.
      </p>
      <GridDemo />
      <p>
        Eight turns out to be cautious. We measured every card in the story at 1440 by 900. Only the two maps that show the
        curve of the globe are ever off by more than a hundredth of a pixel. Their worst error is 1.8 pixels, just inside
        the edge. You can go well past 8 before the squares visibly bend, and the soft relief hides
        even more. But there is little to gain. At 8, almost all the remaining time goes on looking up shades, so a coarser
        grid is hardly any faster.
      </p>

      <h2>Light on paper</h2>
      <p>
        So far the canvas holds gray shading. The browser blends it with the map’s colors below, using a CSS setting
        called <code>soft-light</code>. It darkens the paper where the shading is darker than middle gray, lightens it where
        the shading is lighter, and leaves it alone in the middle. This is why flat ground had to be 128. The plains and the
        sea keep their color, and the mountains are shades of the same tan.
      </p>
      <p>
        One last cut keeps the shading on land. The coastline is drawn separately, as a crisp outline, and the shading’s own
        idea of the coast is blurrier. We use the outline as a cutter and erase any shading outside it.
      </p>

      <h2>Why not use a map library?</h2>
      <p>
        Hillshading, tiles, level of detail and mipmaps are all established techniques, and there are libraries that package
        them. The usual choice for a site like this would be something
        like <ExternalLink href="https://maplibre.org/maplibre-gl-js/docs/">MapLibre</ExternalLink>, a free library that draws
        maps on the graphics card. It can
        show <ExternalLink href="https://maplibre.org/maplibre-gl-js/docs/examples/add-a-hillshade-layer/">hillshading</ExternalLink>,
        it can show the Earth as a globe, and it reads the same purple and green files we started from. It works out the
        light in the reader’s browser, so there would be no shading to prepare in advance.
      </p>
      <p>
        We built a small renderer of our own instead. Looking up shades, choosing tiles and fading between them takes about 350 lines of
        code, with no map library beyond the one we use for geometry. It draws one thing, the relief, on a
        canvas that sits inside the map we already had, between the land and the route. MapLibre is made to draw the whole map, so the
        coastlines, the route and its labels would have to be rebuilt as MapLibre layers.
      </p>
      <p>
        Doing it ourselves also let us make choices for this one story: two strengths of shading mixed together, a sun that
        never moves, and tiles for only the places Fritz went. The price is that the reader’s processor does work a
        graphics card would do faster. That’s why the renderer needs the shortcut of every eighth pixel and the lower resolution during
        flights. It also can’t do what we didn’t build, such as tilting the view or letting you wander off the route
        and still find sharp mountains.
      </p>
      <p>
        For a map that people explore freely, we’d start with the library. This map only goes where the story does, and that
        is what keeps a renderer this small practical.
      </p>

      <h2>What still isn’t great</h2>
      <p>
        The closest map in the story is <a href={chapterHref(3, 'tahir-whiteout')}>the whiteout below the Tahir crest</a>. It
        is about 0.14 degrees across on a 1440-pixel screen. Even at 300 pixels a degree that is only about 42 pixels of relief,
        each stretched to 34 on the screen. It is the old problem again: drag the zoom demo all the way to the right and the
        mountains dissolve into a few soft smudges. Two other cards are less than 0.3 degrees across and have the same trouble.
      </p>
      <p>
        The source has finer levels, so a third set of tiles for just those places should help. We haven’t built one. A card
        2.4 degrees across, like most stops, gets 720 pixels of relief where it used to have 72, and Fritz’s red dot has its
        mountains around it.
      </p>
      <p className="shading-credits">
        Elevation: Terrain Tiles by Mapzen/Tilezen. Its sources here include 3DEP, GMTED2010 and SRTM data courtesy of the
        U.S. Geological Survey; EU-DEM, produced using Copernicus data and information funded by the European Union; and
        ETOPO1 from the U.S. National Oceanic and Atmospheric Administration. Coarse relief, rivers and lakes: Natural Earth.
      </p>
    </>
  )
}
