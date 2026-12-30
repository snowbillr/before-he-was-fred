import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import page6 from '../../../letter/pages/page-06.json'
import page12 from '../../../letter/pages/page-12.json'
import page20 from '../../../letter/pages/page-20.json'
import scan6 from '../../../letter/scans/page_6.jpeg'
import scan12 from '../../../letter/scans/page_12.jpeg'
import scan20 from '../../../letter/scans/page_20.jpeg'
import type { Calibration, LetterPage } from '../../../story/letterGeometry'
import { toGray } from './calibrate'
import type { InkMap, Peak, Strip } from './calibrate'

export interface ScannedPage {
  page: LetterPage
  calibration: Calibration
  scan: string
}

function scanned(data: unknown, scan: string): ScannedPage {
  const page = data as LetterPage
  return { page, calibration: page.calibration!, scan }
}

export const pages = { 6: scanned(page6, scan6), 12: scanned(page12, scan12), 20: scanned(page20, scan20) }

/** A typed line's stored calibration; the pages used here have one for every line. */
export function storedRow({ calibration }: ScannedPage, line: number) {
  const [, left, y, pitch, skew] = calibration.rowAnchors![line]
  return { left, y, pitch, slope: skew / pitch }
}

export interface Analysis {
  map: InkMap
  /** The ink map as a picture. */
  inkImage: string
  strips: Strip[]
  tracks: Peak[][]
}

function inWorker(input: { gray: Uint8Array; width: number; height: number }) {
  const worker = new Worker(new URL('./analyse.worker.ts', import.meta.url), { type: 'module' })
  return new Promise<Omit<Analysis, 'inkImage'>>((resolve, reject) => {
    worker.onmessage = ({ data }) => resolve(data)
    worker.onerror = reject
    worker.postMessage(input)
  }).finally(() => worker.terminate())
}

async function analyse({ scan }: ScannedPage): Promise<Analysis> {
  const image = new Image()
  image.src = scan
  await image.decode()
  const canvas = document.createElement('canvas')
  const { naturalWidth: width, naturalHeight: height } = image
  Object.assign(canvas, { width, height })
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.drawImage(image, 0, 0)
  const pixels = context.getImageData(0, 0, width, height)
  const { map, strips, tracks } = await inWorker({ gray: toGray(pixels.data), width, height })

  // Ink from the site's paper colour to its ink colour; the table around the page in its line colour.
  map.ink.forEach((ink, i) => {
    const t = Math.min(1, ink / 38)
    pixels.data.set(map.paper[i] ? [253 - 225 * t, 251 - 226 * t, 247 - 224 * t] : [231, 223, 211], i * 4)
  })
  context.putImageData(pixels, 0, 0)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve))
  if (!blob) throw new Error('The ink map could not be drawn')
  return { map, inkImage: URL.createObjectURL(blob), strips, tracks }
}

const analyses = new Map<ScannedPage, Promise<Analysis>>()

/** A page's ink, peaks and links, worked out once, the first time a demo near the screen needs them. */
export function useAnalysis(page: ScannedPage, near: boolean) {
  const [result, setResult] = useState<{ page: ScannedPage; analysis?: Analysis }>()
  useEffect(() => {
    if (!near) return
    let current = true
    if (!analyses.has(page)) analyses.set(page, analyse(page))
    analyses.get(page)!.then(
      (analysis) => { if (current) setResult({ page, analysis }) },
      () => {
        analyses.delete(page)
        if (current) setResult({ page })
      },
    )
    return () => { current = false }
  }, [page, near])
  const settled = result?.page === page ? result : undefined
  return { analysis: settled?.analysis, failed: Boolean(settled && !settled.analysis) }
}

/** True from the first time the element comes within a screen of view. */
export function useNear<T extends Element>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current || near) return
    const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) setNear(true) }, { rootMargin: '100% 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [near])
  return [ref, near]
}
