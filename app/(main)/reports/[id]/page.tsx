'use client'
import { use, useEffect } from 'react'
import Link from 'next/link'
import { MapPin, Clock, ThumbsUp, CaretLeft, ShareNetwork, Flag, CheckCircle, Circle } from '@phosphor-icons/react'
import { PLACEHOLDER_INCIDENTS, CATEGORY_CONFIG } from '@/lib/data'
import { statusBadgeClass, statusLabel, severityColor } from '@/lib/utils'
import { MiniMap } from '@/components/map/MiniMap'

export default function IncidentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const inc = PLACEHOLDER_INCIDENTS.find(i => i.id === id) ?? PLACEHOLDER_INCIDENTS[0]
  const cat = CATEGORY_CONFIG[inc.category]
  useEffect(() => { document.title = `Salama | ${inc.title}` }, [inc.title])

  const TIMELINE = [
    { label: 'Report submitted', time: inc.reportedAt, done: true, desc: 'Verified community member submitted report. Ward officer notified.' },
    { label: 'Acknowledged by ward', time: inc.status !== 'pending' ? inc.updatedAt : null, done: inc.status !== 'pending', desc: inc.govResponse || 'Awaiting acknowledgement.' },
    { label: 'In progress', time: inc.status === 'progress' || inc.status === 'resolved' ? inc.updatedAt : null, done: inc.status === 'progress' || inc.status === 'resolved', desc: 'Ward officer has assigned this to a response team.' },
    { label: 'Resolved', time: inc.status === 'resolved' ? inc.updatedAt : null, done: inc.status === 'resolved', desc: inc.status === 'resolved' ? 'Issue confirmed resolved by ward officer.' : 'Pending resolution.' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>
      {/* Back */}
      <div className="container" style={{ paddingTop: 24, paddingBottom: 0 }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#6B7280', textDecoration: 'none', marginBottom: 24, fontWeight: 500 }}>
          <CaretLeft size={18} weight="bold" /> Back to map
        </Link>
      </div>

      {/* Hero image */}
      {inc.image && (
        <div style={{ position: 'relative', height: 340, overflow: 'hidden', marginBottom: 0 }}>
          <img src={inc.image} alt={inc.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }} />
          {/* Severity stripe */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: severityColor(inc.severity) }} />
          {/* Category pill */}
          <div style={{ position: 'absolute', bottom: 24, left: 'clamp(1.25rem,5vw,4rem)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: cat.color, color: 'white', fontSize: 13, fontWeight: 700, padding: '6px 14px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {cat.emoji} {cat.label}
            </div>
            <span className={statusBadgeClass(inc.status)} style={{ fontSize: 11 }}>{statusLabel(inc.status)}</span>
          </div>
        </div>
      )}

      <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <div style={{ maxWidth: 760 }}>

          {/* Main content */}
          <div>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(22px,3.5vw,34px)', fontWeight: 700, color: '#111111', lineHeight: 1.2, flex: 1 }}>{inc.title}</h1>
              <div style={{ display: 'flex', gap: 10 }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 99, border: '1.5px solid #E5E5E0', background: 'white', fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer' }}>
                  <ThumbsUp size={15} /> {inc.upvotes}
                </button>
                <button style={{ padding: 9, borderRadius: 99, border: '1.5px solid #E5E5E0', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><ShareNetwork size={16} weight="bold" color="#6B7280" /></button>
                <button style={{ padding: 9, borderRadius: 99, border: '1.5px solid #E5E5E0', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Flag size={15} color="#6B7280" /></button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 20, marginBottom: 24, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#6B7280' }}><MapPin size={15} />{inc.area}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#6B7280' }}><Clock size={15} />Reported {inc.reportedAt}</div>
            </div>

            <p style={{ fontSize: 16, color: '#374151', lineHeight: 1.75, marginBottom: 40 }}>{inc.description}</p>

            {/* Status timeline — skeuomorphic receipt */}
            <div className="paper-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 32 }}>
              <div style={{ padding: '16px 24px', background: '#111111', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Resolution Timeline</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>REF: SAL-{inc.id}-2024</span>
              </div>
              <div style={{ padding: '8px 0' }}>
                {TIMELINE.map((t, i) => (
                  <div key={i} style={{ padding: '16px 24px', display: 'flex', gap: 16, alignItems: 'flex-start', borderBottom: i < TIMELINE.length - 1 ? '1px dashed #E0DDD5' : 'none', position: 'relative' }}>
                    {/* Connector line */}
                    {i < TIMELINE.length - 1 && (
                      <div style={{ position: 'absolute', left: 37, top: 46, bottom: -16, width: 2, background: t.done ? '#D1FAE5' : '#F3F4F6' }} />
                    )}
                    {/* Status icon */}
                    <div style={{ width: 28, height: 28, borderRadius: 99, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: t.done ? '#D1FAE5' : '#F3F4F6', border: `2px solid ${t.done ? '#10B981' : '#E5E5E0'}`, zIndex: 1 }}>
                      {t.done
                        ? <CheckCircle size={14} color="#10B981" />
                        : <Circle size={14} color="#D1D5DB" />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: t.done ? '#111111' : '#9CA3AF' }}>{t.label}</span>
                        {t.time && <span style={{ fontSize: 12, color: '#9CA3AF' }}>{t.time}</span>}
                      </div>
                      <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map — incident location */}
            <div style={{ background: 'white', border: '1px solid #E5E5E0', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ height: 200, borderRadius: '16px 16px 0 0', overflow: 'hidden' }}>
                <MiniMap
                  lat={inc.coordinates.lat}
                  lng={inc.coordinates.lng}
                  height={200}
                  markerColor={cat.color}
                  markerEmoji={cat.emoji}
                />
              </div>
              <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#374151', fontWeight: 500 }}>
                  <MapPin size={15} color="#E8680A" /> {inc.area}
                </div>
                <a href={`https://maps.google.com/?q=${inc.coordinates.lat},${inc.coordinates.lng}`} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: 14, color: '#E8680A', fontWeight: 600, textDecoration: 'none' }}>Open in Maps →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
