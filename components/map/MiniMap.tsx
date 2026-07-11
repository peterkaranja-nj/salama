'use client'
import { useEffect, useRef } from 'react'
import 'leaflet/dist/leaflet.css'

interface MiniMapProps {
  lat: number
  lng: number
  zoom?: number
  height?: number
  markerColor?: string
  markerEmoji?: string
  interactive?: boolean
}

export function MiniMap({
  lat, lng,
  zoom = 14,
  height = 220,
  markerColor = '#E8680A',
  markerEmoji = '📍',
  interactive = false,
}: MiniMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)

  useEffect(() => {
    if (!containerRef.current) return
    if ((containerRef.current as HTMLDivElement & { _leaflet_id?: number })._leaflet_id) return

    import('leaflet').then((L) => {
      if (!containerRef.current) return
      if ((containerRef.current as HTMLDivElement & { _leaflet_id?: number })._leaflet_id) return

      const map = L.map(containerRef.current, {
        center: [lat, lng],
        zoom,
        zoomControl: interactive,
        attributionControl: false,
        dragging: interactive,
        scrollWheelZoom: false,
        touchZoom: interactive,
        doubleClickZoom: interactive,
        keyboard: false,
      })

      L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 20,
      }).addTo(map)

      const icon = L.divIcon({
        html: `
          <div style="position:relative;width:36px;height:36px">
            <div style="
              position:absolute;inset:-4px;border-radius:50%;
              background:${markerColor};opacity:0.2;
            "></div>
            <div style="
              position:absolute;top:4px;left:4px;
              width:28px;height:28px;
              border-radius:50% 50% 50% 0;
              background:${markerColor};
              transform:rotate(-45deg);
              display:flex;align-items:center;justify-content:center;
              box-shadow:0 3px 10px rgba(0,0,0,0.35);
              border:2.5px solid rgba(255,255,255,0.7);
            ">
              <span style="transform:rotate(45deg);font-size:10px;line-height:1;">${markerEmoji}</span>
            </div>
          </div>
        `,
        className: '',
        iconSize: [36, 36],
        iconAnchor: [18, 32],
      })

      L.marker([lat, lng], { icon }).addTo(map)
      mapRef.current = map
    })

    return () => {
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [lat, lng, zoom, interactive, markerColor, markerEmoji])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height, borderRadius: 'inherit' }}
    />
  )
}
