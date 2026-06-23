'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Warning, X, MapPin, ThumbsUp, List } from '@phosphor-icons/react'
import { PLACEHOLDER_INCIDENTS, CATEGORY_CONFIG } from '@/lib/data'
import { statusBadgeClass, statusLabel } from '@/lib/utils'
import 'leaflet/dist/leaflet.css'

const MAP_PINS = PLACEHOLDER_INCIDENTS.map(inc => ({
  id: inc.id, lat: inc.coordinates.lat, lng: inc.coordinates.lng, cat: inc.category,
}))

export default function MapPage() {
  useEffect(() => { document.title = 'Salama | Nairobi Incident Map' }, [])
  const mapElRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const selectedInc = PLACEHOLDER_INCIDENTS.find(i => i.id === selected)
  const shown = PLACEHOLDER_INCIDENTS.filter(i => filter === 'all' || i.category === filter)

  useEffect(() => {
    // default sidebar open only on wide screens
    setSidebarOpen(window.innerWidth >= 768)
  }, [])

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return
    import('leaflet').then(L => {
      if (!mapElRef.current || (mapElRef.current as any)._leaflet_id) return
      const map = L.map(mapElRef.current, {
        center: [-1.286, 36.817], zoom: 12,
        zoomControl: false, attributionControl: false,
      })
      L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'], maxZoom: 20,
      }).addTo(map)
      L.control.zoom({ position: 'bottomright' }).addTo(map)

      MAP_PINS.forEach(pin => {
        const cat = CATEGORY_CONFIG[pin.cat]
        const icon = L.divIcon({
          html: `<div style="position:relative;width:36px;height:36px">
            <div style="position:absolute;inset:-4px;border-radius:50%;background:${cat.color};opacity:0.2;animation:pulse-ring 2.2s ease-out infinite;"></div>
            <div style="position:absolute;top:4px;left:4px;width:28px;height:28px;border-radius:50% 50% 50% 0;background:${cat.color};transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.35);border:2.5px solid rgba(255,255,255,0.6);">
              <span style="transform:rotate(45deg);font-size:10px;line-height:1;">${cat.emoji}</span>
            </div></div>`,
          className: '', iconSize: [36, 36], iconAnchor: [18, 32],
        })
        const marker = L.marker([pin.lat, pin.lng], { icon }).addTo(map)
        marker.on('click', () => { setSelected(pin.id); setSidebarOpen(false) })
      })
      mapRef.current = map
    })
    return () => { mapRef.current?.remove(); mapRef.current = null }
  }, [])

  return (
    <div style={{ paddingTop: 72, height: '100vh', display: 'flex', flexDirection: 'column', background: '#FAFAF8' }}>
      <style>{`
        @media (max-width: 767px) {
          .map-sidebar { position: absolute !important; top: 0; right: 0; bottom: 0; width: min(340px,90vw) !important; z-index: 15; box-shadow: -4px 0 24px rgba(0,0,0,0.12); }
          .map-filter-labels { display: none; }
        }
      `}</style>

      {/* Filter bar */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E5E0', padding: '10px clamp(0.75rem,3vw,2rem)', display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1, minWidth: 0 }}>
          <button onClick={() => setFilter('all')} style={{ padding: '6px 12px', borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: '1.5px solid', background: filter === 'all' ? '#1A1A1A' : 'white', color: filter === 'all' ? 'white' : '#6B7280', borderColor: filter === 'all' ? '#1A1A1A' : '#E5E5E0' }}>All</button>
          {Object.entries(CATEGORY_CONFIG).map(([id, cat]) => (
            <button key={id} onClick={() => setFilter(id)} style={{ padding: '6px 10px', borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: '1.5px solid', background: filter === id ? cat.color : 'white', color: filter === id ? 'white' : '#6B7280', borderColor: filter === id ? cat.color : '#E5E5E0', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span>{cat.emoji}</span>
              <span className="map-filter-labels">{cat.label}</span>
            </button>
          ))}
        </div>
        <button onClick={() => setSidebarOpen(o => !o)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: '1.5px solid #E5E5E0', background: sidebarOpen ? '#F5F5F3' : 'white', color: '#374151', flexShrink: 0 }}>
          <List size={14} weight="bold" /> {sidebarOpen ? 'Hide' : 'List'}
        </button>
      </div>

      {/* Map + sidebar */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0, position: 'relative' }}>

        {/* Map */}
        <div ref={mapElRef} style={{ flex: 1, position: 'relative' }} />

        {/* Incident detail popup */}
        {selected && selectedInc && (
          <div style={{ position: 'absolute', bottom: 80, left: '50%', transform: 'translateX(-50%)', zIndex: 20, width: 'min(340px, calc(100vw - 2rem))', background: 'white', borderRadius: 16, boxShadow: '0 16px 40px rgba(0,0,0,0.15)', border: '1px solid #E5E5E0', overflow: 'hidden' }}>
            {selectedInc.image && <img src={selectedInc.image} alt="" style={{ width: '100%', height: 120, objectFit: 'cover' }} />}
            <button onClick={() => setSelected(null)} style={{ position: 'absolute', top: 10, right: 10, width: 28, height: 28, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X size={14} color="white" weight="bold" />
            </button>
            <div style={{ padding: '12px 16px' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span className={statusBadgeClass(selectedInc.status)} style={{ fontSize: 10 }}>{statusLabel(selectedInc.status)}</span>
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>{selectedInc.timeAgo}</span>
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 700, color: '#111111', marginBottom: 6, lineHeight: 1.35 }}>{selectedInc.title}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: '#6B7280', marginBottom: 10 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} />{selectedInc.ward}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><ThumbsUp size={12} />{selectedInc.upvotes}</span>
              </div>
              <Link href={`/reports/${selectedInc.id}`} className="btn btn-dark" style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: '9px 16px', minHeight: 38 }}>
                View full report
              </Link>
            </div>
          </div>
        )}

        {/* Sidebar */}
        {sidebarOpen && (
          <div className="map-sidebar" style={{ width: 'min(340px,30vw)', background: 'white', borderLeft: '1px solid #E5E5E0', overflowY: 'auto', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid #F3F4F6', position: 'sticky', top: 0, background: 'white', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 700, color: '#111111', marginBottom: 1 }}>Incidents</h2>
                <p style={{ fontSize: 11, color: '#9CA3AF' }}>{shown.length} report{shown.length !== 1 ? 's' : ''}</p>
              </div>
              <button onClick={() => setSidebarOpen(false)} style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid #E5E5E0', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={13} color="#6B7280" weight="bold" />
              </button>
            </div>
            <div>
              {shown.map(inc => {
                const cat = CATEGORY_CONFIG[inc.category]
                return (
                  <button key={inc.id} onClick={() => { setSelected(inc.id); if (window.innerWidth < 768) setSidebarOpen(false) }} style={{ width: '100%', padding: '12px 18px', borderBottom: '1px solid #F9F9F8', display: 'flex', gap: 10, alignItems: 'flex-start', background: selected === inc.id ? '#FFF4EC' : 'white', border: 'none', borderLeft: selected === inc.id ? '3px solid #E8680A' : '3px solid transparent', cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s' }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: cat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0 }}>{cat.emoji}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 12, fontWeight: 600, color: '#111111', lineHeight: 1.35, marginBottom: 3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{inc.title}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span className={statusBadgeClass(inc.status)} style={{ fontSize: 9, padding: '2px 6px' }}>{statusLabel(inc.status)}</span>
                        <span style={{ fontSize: 10, color: '#9CA3AF' }}>{inc.timeAgo}</span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* FAB */}
      <Link href="/report" style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 30, display: 'flex', alignItems: 'center', gap: 8, background: '#E8680A', color: 'white', fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, textDecoration: 'none', padding: '11px 18px', borderRadius: 99, boxShadow: '0 4px 20px rgba(232,104,10,0.4)' }}>
        <Warning size={17} weight="bold" /> Report
      </Link>
    </div>
  )
}
