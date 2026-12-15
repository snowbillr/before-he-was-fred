import { useEffect, useState } from 'react'
import { feature, mesh } from 'topojson-client'
import type { GeometryObject, Topology } from 'topojson-specification'
import worldUrl from 'world-atlas/countries-50m.json?url'
import hydroUrl from '../assets/map/hydro.json?url'

async function fetchJson<T>(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not load the map: ${response.status}`)
  return response.json() as Promise<T>
}

async function loadAtlas() {
  // Rivers and lakes are Natural Earth 1:10m (public domain), clipped to the route's region;
  // see scripts/map-data/build-hydro.sh.
  const [topology, hydro] = await Promise.all([
    fetchJson<Topology<{ land: GeometryObject; countries: GeometryObject }>>(worldUrl),
    fetchJson<Topology<{ rivers: GeometryObject; lakes: GeometryObject }>>(hydroUrl),
  ])
  return {
    land: feature(topology, topology.objects.land),
    borders: mesh(topology, topology.objects.countries, (a, b) => a !== b),
    rivers: feature(hydro, hydro.objects.rivers),
    lakes: feature(hydro, hydro.objects.lakes),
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
