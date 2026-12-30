import { findStrips, inkMap, linkPeaks } from './calibrate'

/** Works out one page away from the main thread, so scrolling stays smooth. */
self.onmessage = ({ data }: MessageEvent<{ gray: Uint8Array; width: number; height: number }>) => {
  const map = inkMap(data.gray, data.width, data.height)
  const strips = findStrips(map)
  self.postMessage({ map, strips, tracks: linkPeaks(strips) })
}
