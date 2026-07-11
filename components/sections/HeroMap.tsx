'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Warning, ChartBar, CaretRight } from '@phosphor-icons/react'
import { PLACEHOLDER_INCIDENTS, CATEGORY_CONFIG, PLATFORM_STATS } from '@/lib/data'
import { statusBadgeClass, statusLabel } from '@/lib/utils'
import 'leaflet/dist/leaflet.css'

const MAP_PINS = [
  { id: 1, lat: -1.2800, lng: 36.7560, cat: 'road'     as const },
  { id: 2, lat: -1.2676, lng: 36.8029, cat: 'lighting' as const },
  { id: 3, lat: -1.2921, lng: 36.8219, cat: 'waste'    as const },
  { id: 4, lat: -1.3003, lng: 36.7731, cat: 'flood'    as const },
  { id: 5, lat: -1.2512, lng: 36.8583, cat: 'crime'    as const },
  { id: 6, lat: -1.3269, lng: 36.7121, cat: 'road'     as const },
  { id: 7, lat: -1.2864, lng: 36.7869, cat: 'other'    as const },
  { id: 8, lat: -1.2700, lng: 36.8200, cat: 'lighting' as const },
]

export function HeroMap() {
  const mapElRef   = useRef<HTMLDivElement>(null)
  const mapRef     = useRef<import('leaflet').Map | null>(null)
  const [loaded, setLoaded]     = useState(false)
  const [recentIdx, setRecentIdx] = useState(0)
  const recent = PLACEHOLDER_INCIDENTS.slice(0, 4)

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return

    import('leaflet').then((L) => {
      if (!mapElRef.current) return
      if ((mapElRef.current as HTMLDivElement & { _leaflet_id?: number })._leaflet_id) return

      const map = L.map(mapElRef.current, {
        center: [-1.286, 36.817],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      })

      L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 20,
      }).addTo(map)

      MAP_PINS.forEach((pin) => {
        const cat = CATEGORY_CONFIG[pin.cat]
        const icon = L.divIcon({
          html: `
            <div style="position:relative;width:36px;height:36px">
              <div style="
                position:absolute;inset:-4px;border-radius:50%;
                background:${cat.color};opacity:0.22;
                animation:pulse-ring 2.2s ease-out infinite;
              "></div>
              <div style="
                position:absolute;top:4px;left:4px;
                width:28px;height:28px;
                border-radius:50% 50% 50% 0;
                background:${cat.color};
                transform:rotate(-45deg);
                display:flex;align-items:center;justify-content:center;
                box-shadow:0 3px 10px rgba(0,0,0,0.35);
                border:2.5px solid rgba(255,255,255,0.6);
              ">
                <span style="transform:rotate(45deg);font-size:10px;line-height:1;">${cat.emoji}</span>
              </div>
            </div>
          `,
          className: '',
          iconSize: [36, 36],
          iconAnchor: [18, 32],
        })
        L.marker([pin.lat, pin.lng], { icon }).addTo(map)
      })

      mapRef.current = map
      setTimeout(() => setLoaded(true), 400)
    })

    return () => {
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const t = setInterval(() => setRecentIdx(i => (i + 1) % recent.length), 4000)
    return () => clearInterval(t)
  }, [recent.length])

  return (
    <section style={{ position: 'relative', width: '100%', height: '100vh', minHeight: 580, overflow: 'hidden' }}>
      <style>{`
        @media (max-width: 768px) {
          .hero-recent-card { display: none !important; }
          .hero-stats-strip {
            top: 72px !important;
            display: grid !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 8px !important;
            padding: 0 12px !important;
            overflow: visible !important;
          }
          .hero-stats-strip > * {
            padding: 10px 12px !important;
            min-width: 0 !important;
            width: auto !important;
          }
          .hero-stats-strip > * .stat-value { font-size: 18px !important; }
          .hero-stats-strip > * .stat-label { font-size: 10px !important; }
          .hero-bottom-wrap { padding-bottom: 36px !important; }
          .hero-headline    { max-width: 100% !important; }
          .hero-btn-row     { flex-direction: column !important; }
          .hero-btn-row a   { width: 100% !important; justify-content: center !important; }
        }
      `}</style>

      {/* ── Leaflet map ── */}
      <div ref={mapElRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }} />

      {/* Gradient overlays */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.30) 50%, transparent 72%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to right, rgba(0,0,0,0.52) 0%, transparent 60%)',
      }} />

      {/* ── Stats cards ── */}
      <div className="hero-stats-strip" style={{
        position: 'absolute', top: 88, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: 12, padding: '0 24px',
        zIndex: 10,
        opacity: loaded ? 1 : 0,
        transition: 'opacity 0.6s ease 0.3s',
      }}>
        {PLATFORM_STATS.slice(0, 3).map((stat, i) => (
          <div key={i} style={{
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.7)',
            borderRadius: 14,
            padding: '12px 20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            minWidth: 140,
          }}>
            <div className="stat-value" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, color: '#111111', lineHeight: 1.1 }}>{stat.value}</div>
            <div className="stat-label" style={{ fontSize: 11, color: '#6B7280', marginTop: 3, fontWeight: 500 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Bottom content ── */}
      <div className="hero-bottom-wrap" style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '0 0 48px', zIndex: 10,
      }}>
        <div className="container hero-bottom-grid" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>

          {/* Headline */}
          <div className="hero-headline" style={{
            maxWidth: 540,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.7s ease 0.2s',
          }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(232,104,10,0.9)', color: 'white',
              fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em',
              padding: '5px 12px', borderRadius: 99, marginBottom: 20,
            }}>
              <span className="live-dot" style={{ background: 'white' }} />
              Live System Active — Nairobi
            </div>
            <h1 style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(36px, 5.5vw, 60px)',
              fontWeight: 700, lineHeight: 1.08,
              color: 'white', marginBottom: 16, letterSpacing: '-0.02em',
            }}>
              A Safer Nairobi,<br />
              <span style={{ color: '#F59E0B' }}>Driven by Community.</span>
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.78)', lineHeight: 1.65, marginBottom: 32, maxWidth: 440 }}>
              Salama bridges citizens and ward authorities. Real-time reporting, transparent resolution tracking, and accountable local leadership.
            </p>
            <div className="hero-btn-row" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/report" className="btn btn-amber" style={{ boxShadow: '0 4px 16px rgba(232,104,10,0.5)' }}>
                <Warning size={18} weight="bold" /> Report an Incident
              </Link>
              <Link href="/stats" className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.3)', color: 'white', backdropFilter: 'blur(8px)' }}>
                <ChartBar size={18} weight="bold" /> View Dashboard
              </Link>
            </div>
          </div>

          {/* Recent reports card */}
          <div className="hero-recent-card" style={{
            width: 300, flexShrink: 0,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.7)',
            borderRadius: 16, overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.7s ease 0.4s',
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#111111' }}>Recent Reports</span>
              <span className="badge badge-live" style={{ fontSize: 10, padding: '3px 8px' }}>Live</span>
            </div>
            <div style={{ padding: '8px 0' }}>
              {recent.map((inc, i) => {
                const cat = CATEGORY_CONFIG[inc.category]
                return (
                  <div key={inc.id} style={{
                    padding: '10px 16px',
                    borderBottom: i < recent.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                    display: 'flex', gap: 10, alignItems: 'flex-start',
                    background: recentIdx === i ? 'rgba(232,104,10,0.06)' : 'transparent',
                    transition: 'background 0.3s ease',
                  }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: cat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0 }}>{cat.emoji}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ marginBottom: 3 }}>
                        <span className={statusBadgeClass(inc.status)} style={{ fontSize: 9, padding: '2px 6px' }}>{statusLabel(inc.status)}</span>
                      </div>
                      <p style={{ fontSize: 12, color: '#1A1A1A', fontWeight: 500, lineHeight: 1.4, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{inc.title}</p>
                      <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{inc.area}</p>
                    </div>
                    <span style={{ fontSize: 10, color: '#9CA3AF', flexShrink: 0, marginTop: 2 }}>{inc.timeAgo}</span>
                  </div>
                )
              })}
            </div>
            <div style={{ padding: '10px 16px', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
              <Link href="/map" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 13, fontWeight: 600, color: '#E8680A', textDecoration: 'none' }}>
                See All Activities <CaretRight size={15} weight="bold" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
