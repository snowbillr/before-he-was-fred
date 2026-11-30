import { useEffect, useState } from 'react'
import { feature, mesh } from 'topojson-client'
import type { GeometryObject, Topology } from 'topojson-specification'
import worldUrl from 'world-atlas/countries-50m.json?url'

async function loadAtlas() {
  const response = await fetch(worldUrl)
  if (!response.ok) throw new Error(`Could not load the map: ${response.status}`)
  const topology: Topology<{ land: GeometryObject; countries: GeometryObject }> = await response.json()
  return {
    land: feature(topology, topology.objects.land),
    borders: mesh(topology, topology.objects.countries, (a, b) => a !== b),
  }
}

let cachedAtlas: ReturnType<typeof loadAtlas> | undefined

export function useAtlas() {
  const [atlas, setAtlas] = useState<Awaited<ReturnType<typeof loadAtlas>>>()
  useEffect(() => {
    let mounted = true
    const request = cachedAtlas ??= loadAtlas()
    request.then((value) => { if (mounted) setAtlas(value) }).catch((error: Error) => {
      if (cachedAtlas === request) {
        cachedAtlas = undefined
        console.warn(error.message)
      }
    })
    return () => { mounted = false }
  }, [])
  return atlas
}
