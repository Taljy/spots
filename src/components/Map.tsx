import { useEffect, useRef } from 'react'
import maplibregl from 'maplibre-gl'
import type { SpotType } from '../types'
import { ALL_SPOTS } from '../data'
import { createMarkerElement } from '../lib/markers'
import { useFilterStore } from '../store/filterStore'

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_KEY ?? 'placeholder'
const MAP_STYLE = `https://api.maptiler.com/maps/streets-v2/style.json?key=${MAPTILER_KEY}`

export function Map() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markerEls = useRef<Record<string, { el: HTMLDivElement; type: SpotType }>>({})

  const activeTypes = useFilterStore((s) => s.activeTypes)

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return

    const m = new maplibregl.Map({
      container: mapContainer.current,
      style: MAP_STYLE,
      bounds: [[5.9, 45.8], [10.5, 47.8]],
      fitBoundsOptions: { padding: 40 },
      minZoom: 7,
      maxZoom: 17,
      attributionControl: false,
    })

    m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right')
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')

    m.on('load', () => {
      // Add HTML markers for each spot
      ALL_SPOTS.forEach((spot) => {
        const el = createMarkerElement(spot.type)
        el.addEventListener('click', (e) => {
          e.stopPropagation()
          useFilterStore.getState().selectSpot(spot.id)
        })
        new maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat(spot.coordinates)
          .addTo(m)
        markerEls.current[spot.id] = { el, type: spot.type }
      })

      // Add GeoJSON cluster source + layers for low zoom levels
      const features = ALL_SPOTS.map((spot) => ({
        type: 'Feature' as const,
        properties: { id: spot.id, type: spot.type },
        geometry: { type: 'Point' as const, coordinates: spot.coordinates },
      }))

      m.addSource('spots-src', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features },
        cluster: true,
        clusterMaxZoom: 10,
        clusterRadius: 50,
      })

      m.addLayer({
        id: 'clusters',
        type: 'circle',
        source: 'spots-src',
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': '#C5382C',
          'circle-radius': 20,
          'circle-stroke-width': 1.5,
          'circle-stroke-color': '#1A1715',
          'circle-opacity': 1,
        },
      })

      m.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: 'spots-src',
        filter: ['has', 'point_count'],
        layout: {
          'text-field': '{point_count_abbreviated}',
          'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
          'text-size': 12,
        },
        paint: { 'text-color': '#F2EEE7' },
      })

      const syncZoom = () => {
        const zoom = m.getZoom()
        const showIndividual = zoom >= 10
        const store = useFilterStore.getState()

        Object.values(markerEls.current).forEach(({ el, type }) => {
          el.style.display = showIndividual && store.activeTypes.has(type) ? 'flex' : 'none'
        })

        const clusterAlpha = showIndividual ? 0 : 1
        if (m.getLayer('clusters')) {
          m.setPaintProperty('clusters', 'circle-opacity', clusterAlpha)
          m.setPaintProperty('clusters', 'circle-stroke-opacity', clusterAlpha)
        }
        if (m.getLayer('cluster-count')) {
          m.setPaintProperty('cluster-count', 'text-opacity', clusterAlpha)
        }
      }

      m.on('zoom', syncZoom)
      syncZoom()
    })

    mapRef.current = m

    return () => {
      m.remove()
      mapRef.current = null
      markerEls.current = {}
    }
  }, [])

  // Sync filter changes to marker visibility
  useEffect(() => {
    const zoom = mapRef.current?.getZoom() ?? 99
    Object.values(markerEls.current).forEach(({ el, type }) => {
      el.style.display = activeTypes.has(type) && zoom >= 10 ? 'flex' : 'none'
    })
  }, [activeTypes])

  return (
    <div className="absolute inset-0">
      <div ref={mapContainer} className="w-full h-full" />
    </div>
  )
}
