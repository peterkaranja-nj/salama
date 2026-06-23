'use client'
import { useEffect, useRef } from 'react'
import { CheckCircle, Clock, ChartBar, Shield } from '@phosphor-icons/react'
import { WARD_STATS } from '@/lib/data'

const STEPS = [
  {
    num: '01', title: 'Verify & Submit',
    body: 'Verify your phone number with a one-time code. Your number is hashed — never stored in plain text, never shared with the government.',
    icon: Shield, img: '/images/phone.jpg',
  },
  {
    num: '02', title: 'Auto-routed to your ward',
    body: 'GPS coordinates are matched against Nairobi\'s 85 ward boundaries. Your report lands in the right officer\'s queue within seconds.',
    icon: ChartBar, img: '/images/nairobi-kicc.jpg',
  },
  {
    num: '03', title: 'Public accountability',
    body: 'Resolution times are tracked publicly. Every ward has a score. Slow response becomes community knowledge — creating real political pressure.',
    icon: CheckCircle, img: '/images/community.jpg',
  },
]

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach(e => obs.observe(e))
    return () => obs.disconnect()
  }, [])

  return (
    <section style={{ padding: '96px 0', background: '#F5F5F3' }} ref={ref}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-eyebrow" style={{ marginBottom: 16, justifyContent: 'center', display: 'flex' }}>Transparency by design</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 700, color: '#111111', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            For a Resilient Nairobi
          </h2>
          <p style={{ fontSize: 17, color: '#6B7280', marginTop: 16, maxWidth: 520, margin: '16px auto 0' }}>
            Salama is built on the belief that public safety is a shared responsibility. From report to resolution — every step is visible.
          </p>
        </div>

        {/* 3-step grid with images */}
        <div className="how-it-works-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 80 }}>
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={i} className={`reveal delay-${i + 1}`} style={{ display: 'flex', flexDirection: 'column', gap: 0, background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid #E5E5E0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-4px)'; el.style.boxShadow = '0 16px 32px rgba(0,0,0,0.10)' }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = ''; el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)' }}
              >
                {/* Image */}
                <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
                  <img src={step.img} alt={step.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8)', transition: 'transform 0.4s ease' }} />
                  <div style={{ position: 'absolute', top: 16, left: 16 }}>
                    <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 48, fontWeight: 800, color: 'rgba(255,255,255,0.15)', lineHeight: 1 }}>{step.num}</span>
                  </div>
                  <div style={{ position: 'absolute', bottom: 16, left: 16, width: 40, height: 40, background: '#E8680A', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color="white" />
                  </div>
                </div>
                {/* Content */}
                <div style={{ padding: 24 }}>
                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: '#111111', marginBottom: 10 }}>{step.title}</h3>
                  <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.7 }}>{step.body}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Ward leaderboard with glass effect over photo */}
        <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden' }} className="reveal">
          {/* Background photo */}
          <img src="/images/nairobi-mkt.jpg"
            alt="Nairobi community" style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block', filter: 'brightness(0.35) saturate(0.7)' }} />

          {/* Glass overlay content */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(24px, 5%, 56px)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
              <div style={{ color: 'white' }}>
                <span className="section-eyebrow" style={{ marginBottom: 16, display: 'flex', color: '#F59E0B' }}>Ward accountability</span>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 700, lineHeight: 1.2, marginBottom: 8 }}>
                  Ward Resolution<br />Leaderboard
                </h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', maxWidth: 280 }}>
                  Every ward's response time is public. Slow officers get noticed.
                </p>
              </div>

              {/* Glass table */}
              <div style={{
                background: 'rgba(255,255,255,0.10)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 16, overflow: 'hidden',
                minWidth: 340, flex: 1, maxWidth: 560,
              }}>
                <style>{`
                  .ward-table-header, .ward-table-row { display: grid; grid-template-columns: 1fr 80px 80px 80px; gap: 8px; }
                  @media (max-width: 600px) {
                    .ward-table-header, .ward-table-row { grid-template-columns: 1fr 60px 60px !important; }
                    .ward-table-col-avg { display: none !important; }
                  }
                `}</style>
                <div className="ward-table-header" style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  {['Ward', 'Reports', 'Rate', 'Avg time'].map((h, ci) => (
                    <span key={h} className={ci === 3 ? 'ward-table-col-avg' : ''} style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</span>
                  ))}
                </div>
                {WARD_STATS.map((w, i) => (
                  <div key={w.ward} className="ward-table-row" style={{
                    padding: '12px 20px',
                    borderBottom: i < WARD_STATS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    alignItems: 'center',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.3)', width: 16 }}>#{i + 1}</span>
                      <span style={{ fontSize: 14, fontWeight: 500, color: 'white' }}>{w.ward}</span>
                    </div>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{w.reports}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: w.rate >= 80 ? '#10B981' : w.rate >= 60 ? '#F59E0B' : '#EF4444' }}>{w.rate}%</span>
                    <span className="ward-table-col-avg" style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{w.responseHrs}h</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
