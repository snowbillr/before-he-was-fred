import { chapterHref } from '../../../story/model'
import { ExternalLink } from '../../../story/ExternalLink'
import { Code } from '../../parts'
import { CameraDemo } from './CameraDemo'
import { CutOutDemo } from './CutOutDemo'
import { GreatCircleDemo } from './GreatCircleDemo'
import { ZoomDemo } from './ZoomDemo'
import './camera.css'

const pull = (number: number) => `https://github.com/snowbillr/before-he-was-fred/pull/${number}`

export default function Article() {
  return (
    <>
      <p>
        Readers can’t drag or zoom the map behind this story. They scroll, and the map goes where the text goes.
        In <a href={chapterHref(3, 'tahir-crossing')}>Chapter 3</a> it shows one crossing of a mountain pass, in a view about 100 km wide.
        In <a href={chapterHref(6, 'the-atlantic')}>Chapter 6</a> it has to fit the Atlantic Ocean.
        For every card, something has to decide what the map should show, and then get there from wherever it was. We think of that as the camera, although it is only a few numbers and the rules for changing them.
      </p>

      <h2>A globe seen from far away</h2>
      <p>
        Imagine looking at a globe through a telescope from very far off. You see one half of it. Places in the middle look right, and places
        near the rim are squashed because you see them edge-on. Drawing the Earth this way is called an orthographic projection. (A projection is any
        rule for putting places on the round Earth onto a flat screen.)
      </p>
      <p>Three things describe such a picture completely:</p>
      <ol>
        <li>The place the globe turns toward you.</li>
        <li>The scale, which is the globe’s radius in pixels.</li>
        <li>Where on the screen that place sits.</li>
      </ol>
      <p>
        Turning the globe slides the map sideways, which is what other maps call panning. Making the globe bigger is zooming in. The map never leaves the globe
        for a flat map. When it shows a town, the globe is simply enormous, about 69,000 pixels from side to side in a laptop-sized window,
        and the 1,440 pixels you can see are close enough to flat.
      </p>
      <p>We use the <ExternalLink href="https://d3js.org/d3-geo">d3-geo</ExternalLink> library for the geometry, and it takes the three things almost as they are:</p>
      <Code file="src/story/Globe.tsx">{`
const projection = geoOrthographic()
  .rotate([-view.center[0], -view.center[1]])
  .scale(view.scale)
  .translate(view.offset)
`}</Code>
      <CameraDemo />

      <h2>From a card to a view</h2>
      <p>
        The story is a column of cards, one for each stop or stretch of the journey. As the page scrolls, the site looks for the
        card whose section crosses a fixed line. On a wide window that line is the middle of the screen. On a phone, where the map is a strip pinned
        to the top, it is the lower edge of the map, so the map moves on as soon as the next card touches it.
      </p>
      <p>
        That card names one place, or several for a stretch of travel. A function called <code>frameMap</code> turns them into a view. It faces the globe toward the
        middle of the places, measures how much room they take up, and enlarges the globe until they fill the free part of the
        screen. With cards at the left of a wide window, the free part is roughly the right half. This is why the third number exists: the place the camera faces is
        usually not in the middle of the window.
      </p>
      <p>
        Two rules keep this sensible. A single stop has no size, so filling the screen with it would mean zooming in forever. Views of a stop
        therefore end at 2.4 degrees wide. (A degree is a 360th of the way around the Earth, about 111 km, so that is some 270 km.) That limit is too far out
        for the shortest trips, though. The <a href={chapterHref(2, 'border-crossing')}>border crossing</a> from Bazargan to Gürbulak is
        only about 4 km, and its two pins and names used to pile up on each other. Short trips may now zoom in further, until
        the route is long enough to read.
      </p>

      <h2>The shortest way across a globe</h2>
      <p>
        When the active card changes, the map has an old view and a new one, and it needs all the views in between. First, what path should the place it faces take across the globe?
      </p>
      <p>
        Take a real globe and a piece of string. Hold one end on Naples and the other on New York, and pull the string tight. It settles on the shortest path
        between them over the surface. If you carried the same line on around the Earth, it would come back to Naples and cut the globe into two equal
        halves. A circle that does this is called a great circle. The equator is one. The other circles of latitude are not, because they cut off less than half.
      </p>
      <p>
        Naples and New York are almost equally far north, so on a flat map the obvious line between them runs straight west. The string doesn’t. It climbs to about 50° north,
        level with the south coast of England, and comes down again. It looks like a detour only because the flat map stretches the north. In the demo’s flat map every degree
        of longitude has the same width, but on the ground at New York’s latitude it is only about three quarters as wide as at the equator, and it goes on shrinking toward the pole.
        So the way north is shorter.
      </p>
      <GreatCircleDemo />
      <p>
        The great circle is about 7,080 km and the flat map’s line about 7,440 km. (Neither is the ship’s route, which went by way of Gibraltar.) The globe’s
        centre always moves along a great circle, using d3’s <code>geoInterpolate</code>, which gives the point any fraction of the way along.
      </p>
      <p>
        For most of this story you could never tell. Half of the map’s moves are 50 km or less, and on a hop like that, averaging the longitudes and latitudes instead would
        put the halfway point about 40 metres away. Outside Chapter 6 the longest move is 565 km, where the difference is under 6 km. On the Atlantic it reaches 220 km. We use the great
        circle everywhere, since it costs only one function call.
      </p>

      <h2>Zooming by ratio</h2>
      <p>
        The scale needs in-between values too. In a 1440 × 900 window, the opening view of Chapter 6 is 123 degrees wide and the view of New York is 2.4,
        so flying from one to the other makes the globe about 51 times larger. The simple way is to add the same amount of scale at every moment. Halfway through, the
        globe is then about 26 times larger than at the start. The second half only doubles it.
      </p>
      <p>
        What we notice in a zoom is how many times bigger things get. So the map multiplies instead. Every equal share of the flight enlarges the globe
        by the same ratio: about 7 times in the first half and 7 times in the second.
      </p>
      <ZoomDemo />
      <p>
        The share of the flight is not quite the share of the time. A flight lasts 1.1 seconds, and it starts gently, moves fastest in the middle and
        slows down to land. This is called easing. Here is the whole rule, where <code>tEased</code> is the time after easing:
      </p>
      <Code file="src/story/mapGeometry.ts">{`
if (t >= 1) return target
const tEased = easeInOut(t)
return {
  center: interpolate(tEased),
  scale: from.scale * (target.scale / from.scale) ** tEased,
  offset: [
    from.offset[0] + (target.offset[0] - from.offset[0]) * tEased,
    from.offset[1] + (target.offset[1] - from.offset[1]) * tEased,
  ],
}
`}</Code>
      <p>
        The first line makes the last frame the target itself, not a calculated value very close to it. The map can then tell that it has landed, and
        swaps the half-resolution mountain shading it uses in flight for the sharp version. If you scroll on before it lands, the next flight starts from
        wherever the map is. If your device asks for less motion, there is no flight and the map goes straight to the new view.
      </p>
      <p>
        One thing still isn’t ideal. Turning and zooming share the same timing, so on the longest flights the map closes in before its destination is on
        screen, and you cross some empty sea. There is a{' '}
        <ExternalLink href="https://d3js.org/d3-interpolate/zoom">known method</ExternalLink> that plans both together, backing away before it moves in. We haven’t tried it.
      </p>

      <h2>Keeping later stops off the map</h2>
      <p>
        A map can give away a story. This one used to draw a faint line of the entire journey and a white pin on every stop to come, so a reader in eastern Turkey
        could see the route run on toward Europe. Now the faint line covers only earlier chapters, and a pin appears when the story reaches it or is travelling to it.
        The one exception is the view behind a chapter’s title, which shows that chapter’s route.
      </p>
      <p>
        Names are placed again for every frame. The places the card is about go first. Each name tries up to six positions around its pin, and one that would run off
        the map or into a name already placed is left out, because a pin without a name is easier to read than two names on top of each other.
      </p>

      <h2>Drawing less of the world</h2>
      <p>
        Every frame of a flight is a new picture, and at first each one was made from the whole world. The coastlines, borders, rivers and lakes are lists of
        points, about 91,000 of them. The browser worked out the screen position of every one, for each frame, and then drew the few that were in view.
      </p>
      <p>
        Close to a stop, only about 1,250 points matter. So for any view up to 25 degrees of longitude and latitude, the map now cuts out a piece of the atlas and draws from that.
        The piece reaches past the view on every side by a little more than the view’s own size, so one piece lasts for many frames. The map cuts a new one only when
        the view reaches the edge of the old.
      </p>
      <CutOutDemo />
      <p>
        Cutting left a problem that the great circle explains. The top and bottom of the piece run along lines of latitude. If you give d3 only the two corners, it
        joins them the shortest way, along a great circle, and that bows north just as the string did. Around Erzurum the piece is about 13.5 degrees wide, and the middle of its lower edge
        would bulge inward by about 20 km, or more than 110 pixels. A strip of land would be missing if the view came near that edge, which reusing the piece allows. So the cut adds a point
        every half degree, and the bow between neighbours shrinks to about 30 metres. The sides need no extra points, because lines of longitude are great circles already.
      </p>
      <p>
        To see what the cut-out is worth, we built the site with it and without it, and counted how often the map redrew itself during seven flights through Chapter 4. This was in Chromium
        without a graphics card, on a cloud machine. A perfectly smooth flight at 60 frames a second would be 66 redraws.
      </p>
      <ul>
        <li>In a 1440 × 900 window, the typical flight went from 14 redraws to 48.</li>
        <li>At phone size, with the processor slowed to a quarter of its speed, it went from 6 to 63.</li>
      </ul>
      <p>
        <ExternalLink href={pull(102)}>The pull request</ExternalLink> that added it reported much the same: 18 to between 35 and 48, and 5 to about 60. We haven’t counted on real
        phones. The widest views, the Atlantic among them, still use the whole atlas.
      </p>
      <p>
        One effect was cheap from the start. The fine lines that follow the coast, like those on an engraved chart, are not separate shapes. They are
        the outline of the land, worked out once per frame and reused with wide strokes. A 22-pixel stroke in the line’s colour with a 20.8-pixel stroke in the sea’s colour
        on top leaves a thin line on each side, and the land covers the inner one. Three pairs make three rings:
      </p>
      <Code file="src/story/Globe.tsx">{`
{[3, 2, 1].map((ring) => (
  <g key={ring} className={\`map-ripple map-ripple-\${ring}\`}>
    <use href={\`#\${landId}\`} className="map-ripple-line" />
    <use href={\`#\${landId}\`} className="map-ripple-gap" />
  </g>
))}
<use href={\`#\${landId}\`} className="map-land" />
`}</Code>
      <p>To watch all of it at work, <a href={chapterHref(6)}>scroll through Chapter 6</a>.</p>
    </>
  )
}
