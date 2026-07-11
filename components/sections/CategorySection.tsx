'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { REPORT_CATEGORIES, CATEGORY_CONFIG } from '@/lib/data'

export function CategorySection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = ref.current?.querySelectorAll('.reveal')
    if (!cards) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.15 }
    )
    cards.forEach(c => obs.observe(c))
    return () => obs.disconnect()
  }, [])

  return (
    <section style={{ padding: '96px 0', background: '#FAFAF8' }} ref={ref}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 48, flexWrap: 'wrap' }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 16, display: 'flex' }}>Report categories</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 700, color: '#111111', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              What&apos;s affecting<br />your neighbourhood?
            </h2>
          </div>
          <p style={{ fontSize: 16, color: '#6B7280', lineHeight: 1.7, maxWidth: 360 }}>
            Every report goes directly to your ward officer with a tracked SLA. No report disappears without accountability.
          </p>
        </div>

        {/* 2×3 image card grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {REPORT_CATEGORIES.map((cat, i) => {
            const config = CATEGORY_CONFIG[cat.id]
            return (
              <Link
                key={cat.id}
                href={`/report?category=${cat.id}`}
                className={`cat-card reveal delay-${(i % 4) + 1}`}
                style={{ height: 280, display: 'block', textDecoration: 'none' }}
              >
                <img src={cat.image} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                {/* Overlay */}
                <div className="img-card-overlay" />
                {/* Category badge */}
                <div style={{
                  position: 'absolute', top: 16, left: 16,
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: config.color, color: 'white',
                  fontSize: 11, fontWeight: 700, padding: '5px 10px', borderRadius: 99,
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                }}>
                  <span>{config.emoji}</span>
                  {config.label}
                </div>
                {/* Bottom label */}
                <div className="cat-label">
                  <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: 'white', marginBottom: 4 }}>{cat.label}</p>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>{cat.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
