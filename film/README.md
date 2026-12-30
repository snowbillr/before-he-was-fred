# The film

A documentary made from code: a script, drawn and archival pictures, synthetic voices and public-domain music, rendered to video with [Remotion](https://www.remotion.dev). So far it is one scene, `tahir-pass`.

## Editing

Everything said and shown is in one file per scene: [`src/scenes/tahir-pass.ts`](src/scenes/tahir-pass.ts). A shot is a picture (`visual`), its lines, its pauses in seconds and how loud the wind is. Shots have no lengths of their own: each lasts as long as its recorded lines and pauses, so after an edit everything after it moves by itself. So does the music, which is placed by shot.

```sh
cd film && npm install
npm run studio     # preview with a timeline, updates as you edit
npm run voice      # record new and changed lines (the first run downloads the voices, about 450 MB)
npm run check      # quotations against the letter, recordings up to date, types
npm run stills     # contact sheet of every shot; add shot ids for full frames
npm run render     # out/tahir-pass.mp4 and .srt
```

| To change | Edit |
| --- | --- |
| Words, order, pauses, camera moves, music | the scene file |
| Colors, type, light on the snow | `src/design.ts` |
| How a kind of shot looks | `src/visuals/` |
| Who speaks, and how fast | `CAST` in `scripts/voice.py`, then `npm run voice -- --all` |
| How a name is pronounced | `scripts/names.txt`, then remove its lines from `voice.json` and run `npm run voice` |
| The wind and the shots | `scripts/sound.py` |

A real reading can replace any synthetic one: see the top of `scripts/voice.py`.

## Rules

- **Fritz only says what he wrote.** His lines, German and English, are the letter's words with their `cite`; a line may use part of a sentence. `npm run check` refuses anything else. The narrator only joins them up, and adds nothing the letter or the site doesn't say.
- **Evidence and drawing never mix.** Photographs, maps and the letter are shown whole or closer up, never retouched or animated, with a label saying what they are. What nobody photographed is drawn as plain ink silhouettes. No generated photographs, and no invented faces.
- Say so when a picture is from another place or time, or a route is approximate.

## Design language

- **Type:** the site's. Special Elite for titles, labels and Fritz's words; Old Standard for the rest.
- **On-screen words:** only Fritz is quoted, typed on a strip of paper at the bottom, with the letter page in red. The narrator is heard, not shown (the subtitles have both).
- **Color:** paper, ink and one red. Red is the road, and Fritz's sources. The storm takes the warmth out; it comes back with the gendarmes' window and the dawn.
- **The mountains** are real elevation data, drawn like the 1941 map with brown contours.
- **People** are small in the frame, and there is a lot of snow.
- **Movement** is slow and eased. Dissolve by default; cut only when the storm hits.
- **Sound:** music leaves when it matters most. While Strauss is missing there is only wind.

## Sources

| What | Source | Rights |
| --- | --- | --- |
| Letter, portrait | family papers, from `../src` | the site's |
| Sledge photograph, 1885 | George A. Frost, [Library of Congress](https://www.loc.gov/item/99615511/) | no known restrictions |
| Pasinler sheet, 1941 | War Office / U.S. Army Map Service, [University of Texas Libraries](https://maps.lib.utexas.edu/maps/ams/turkey/) | public domain |
| Heights | [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) (SRTM) | open, credit asked |
| Map | Natural Earth, as on the site | public domain |
| Schubert, D. 959 ii and D. 664 ii | Paul Pitman, piano, [Musopen Collection](https://archive.org/details/MusopenCollectionAsFlac) | public domain |
| English voices | [Kokoro 82M](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models) (`af_heart`, `am_michael`) | Apache 2.0 |
| German voice | [Thorsten](https://github.com/thorstenMueller/Thorsten-Voice), by Piper | data CC0 |
| Wind, revolver, drawings | made here | ours |

Remotion itself is free for individuals and small teams; [larger companies need a license](https://www.remotion.dev/license).
