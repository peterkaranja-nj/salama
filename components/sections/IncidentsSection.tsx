'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { CaretRight, ThumbsUp, MapPin, Clock } from '@phosphor-icons/react'
import { PLACEHOLDER_INCIDENTS, CATEGORY_CONFIG } from '@/lib/data'
import { statusBadgeClass, statusLabel, severityColor } from '@/lib/utils'

export function IncidentsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    const cards = ref.current?.querySelectorAll('.reveal')
    if (!cards) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    cards.forEach(c => obs.observe(c))
    return () => obs.disconnect()
  }, [filter])

  const filters = [
    { id: 'all', label: 'All Reports' },
    { id: 'pending', label: 'Pending' },
    { id: 'progress', label: 'In Progress' },
    { id: 'resolved', label: 'Resolved' },
  ]

  const shown = PLACEHOLDER_INCIDENTS.filter(i => filter === 'all' || i.status === filter)

  return (
    <section style={{ padding: '96px 0', background: 'white' }} ref={ref}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 40, flexWrap: 'wrap' }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 16, display: 'flex' }}>Community reports</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 700, color: '#111111', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Live incident feed
            </h2>
          </div>
          <Link href="/map" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#E8680A', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>
            View full map <CaretRight size={18} weight="bold" />
          </Link>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '8px 18px', borderRadius: 99, fontSize: 14, fontWeight: 600,
              cursor: 'pointer', border: '1.5px solid',
              transition: 'all 0.2s ease',
              background: filter === f.id ? '#1A1A1A' : 'white',
              color: filter === f.id ? 'white' : '#6B7280',
              borderColor: filter === f.id ? '#1A1A1A' : '#E5E5E0',
            }}>{f.label}</button>
          ))}
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
          {shown.map((inc, i) => {
            const cat = CATEGORY_CONFIG[inc.category]
            return (
              <Link
                key={inc.id}
                href={`/reports/${inc.id}`}
                className={`card reveal delay-${(i % 4) + 1}`}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
              >
                {/* Photo — gradient+emoji always visible, real photo overlaid on top */}
                <div style={{
                  position: 'relative', height: 200, overflow: 'hidden', flexShrink: 0,
                  background: `linear-gradient(135deg, ${cat.color}30 0%, ${cat.color}70 100%)`,
                }}>
                  {/* Emoji watermark — shows through if photo fails */}
                  <div style={{
                    position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 80, opacity: 0.18, pointerEvents: 'none', userSelect: 'none',
                  }}>
                    {cat.emoji}
                  </div>
                  {/* Actual photo */}
                  {inc.image && (
                    <img
                      src={inc.image}
                      alt={inc.title}
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '200px', objectFit: 'cover', zIndex: 1, transition: 'transform 0.4s ease' }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)' }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
                      onError={e => { e.currentTarget.style.display = 'none' }}
                    />
                  )}
                  {/* Severity bar */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 4, zIndex: 2,
                    background: severityColor(inc.severity),
                  }} />
                  {/* Category badge */}
                  <div style={{
                    position: 'absolute', top: 14, left: 14, zIndex: 2,
                    display: 'flex', alignItems: 'center', gap: 5,
                    background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)',
                    color: 'white', fontSize: 11, fontWeight: 700,
                    padding: '4px 10px', borderRadius: 99,
                    textTransform: 'uppercase', letterSpacing: '0.05em',
                  }}>
                    <span>{cat.emoji}</span> {cat.label}
                  </div>
                  {/* Upvotes badge */}
                  <div style={{
                    position: 'absolute', top: 14, right: 14, zIndex: 2,
                    display: 'flex', alignItems: 'center', gap: 4,
                    background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)',
                    fontSize: 12, fontWeight: 700, color: '#1A1A1A',
                    padding: '4px 10px', borderRadius: 99,
                  }}>
                    <ThumbsUp size={11} /> {inc.upvotes}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                    <span className={statusBadgeClass(inc.status)}>{statusLabel(inc.status)}</span>
                    <span style={{ fontSize: 11, color: '#9CA3AF', flexShrink: 0 }}>{inc.timeAgo}</span>
                  </div>

                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 600, color: '#111111', lineHeight: 1.4 }}>
                    {inc.title}
                  </h3>

                  <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.6, flex: 1 }}>
                    {inc.description.slice(0, 100)}…
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid #F3F4F6' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#6B7280' }}>
                      <MapPin size={13} /> {inc.ward}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#6B7280' }}>
                      <Clock size={13} /> {inc.reportedAt}
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link href="/map" className="btn btn-dark">View all incidents on map</Link>
        </div>
      </div>
    </section>
  )
}
