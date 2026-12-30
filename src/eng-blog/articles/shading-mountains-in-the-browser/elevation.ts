import { useEffect, useState } from 'react'
import { unpack } from './shading'
import elevationUrl from './tahir-elevation.bin?url'

async function load() {
  const response = await fetch(elevationUrl)
  if (!response.ok || !response.body) throw new Error(`Could not load the elevation: ${response.status}`)
  const planes = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  return unpack(new Uint8Array(planes))
}

let loading: ReturnType<typeof load> | undefined

/** The source's own numbers around the Tahir Pass, loaded once for the demos that use them. */
export function useSource(near: boolean) {
  const [source, setSource] = useState<Awaited<ReturnType<typeof load>>>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!near) return
    let mounted = true
    loading ??= load()
    loading.then((values) => { if (mounted) setSource(values) }, (error: Error) => {
      loading = undefined
      console.warn(error.message)
      if (mounted) setFailed(true)
    })
    return () => { mounted = false }
  }, [near])
  return { source, failed }
}
