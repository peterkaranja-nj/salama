'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { Shield, MapPin, ChartBar, Users, ArrowUpRight } from '@phosphor-icons/react'

const PILLARS = [
  { icon: Shield, title: 'Anonymous by default', body: 'Your phone number is one-way hashed using bcrypt before it ever touches our database. Ward officers see "Verified Community Member" — nothing else.' },
  { icon: MapPin, title: 'Ward-accurate routing', body: 'We match GPS coordinates against a GeoJSON file of all 85 Nairobi wards. Reports land in the right queue in under 60 seconds.' },
  { icon: ChartBar, title: 'Public accountability', body: 'Resolution rates are computed nightly and published openly. Every ward officer knows their score is visible to the public.' },
  { icon: Users, title: 'Community first', body: 'Upvotes surface high-priority reports. The community decides what matters most — not algorithms designed for engagement.' },
]

const IMPACT = [
  { value: '85', label: 'Wards covered', color: '#E8680A' },
  { value: '3,841', label: 'Reports submitted', color: '#10B981' },
  { value: '67%', label: 'Resolution rate', color: '#3B82F6' },
  { value: '42m', label: 'Avg response', color: '#7C3AED' },
]

export default function AboutPage() {
  useEffect(() => { document.title = 'Salama | About' }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>

      {/* ── Hero ── */}
      <div style={{ position: 'relative', height: 500, overflow: 'hidden' }}>
        <img src="/images/nairobi-sky.jpg" alt="Nairobi aerial"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', filter: 'brightness(0.4) saturate(0.8)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 160, background: 'linear-gradient(to bottom, transparent, #FAFAF8)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div className="container" style={{ paddingBottom: 56 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(232,104,10,0.15)', border: '1px solid rgba(232,104,10,0.35)', borderRadius: 99, padding: '5px 14px', marginBottom: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#F59E0B', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Our mission</span>
            </div>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(34px,5vw,62px)', fontWeight: 800, color: 'white', lineHeight: 1.06, letterSpacing: '-0.03em', maxWidth: 680, marginBottom: 18 }}>
              Transparency for a<br /><span style={{ color: '#E8680A' }}>Resilient Nairobi</span>
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', maxWidth: 480, lineHeight: 1.65 }}>
              Connecting citizens with ward officers through radical transparency and public accountability.
            </p>
          </div>
        </div>
      </div>

      {/* ── Impact strip ── */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E5E0', borderTop: '1px solid #E5E5E0' }}>
        <div className="container">
          <div className="impact-strip" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', padding: '28px 0', gap: 0 }}>
            {IMPACT.map((s, i) => (
              <div key={s.label} style={{ padding: '4px 0', paddingLeft: i > 0 ? 28 : 0, paddingRight: 28, borderRight: i < IMPACT.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(26px,3vw,38px)', fontWeight: 800, color: s.color, lineHeight: 1, marginBottom: 4 }}>{s.value}</p>
                <p style={{ fontSize: 13, color: '#6B7280', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 80, paddingBottom: 96 }}>

        {/* ── Mission ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 64, marginBottom: 96, alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 20, display: 'flex' }}>What we believe</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(24px,3vw,38px)', fontWeight: 700, color: '#111111', lineHeight: 1.2, marginBottom: 20, letterSpacing: '-0.02em' }}>
              Public safety is a shared responsibility.
            </h2>
            <p style={{ fontSize: 16, color: '#6B7280', lineHeight: 1.85, marginBottom: 14 }}>
              Salama was built on a single conviction: when citizens can easily report problems and hold their ward officers accountable through public data, communities become safer.
            </p>
            <p style={{ fontSize: 16, color: '#9CA3AF', lineHeight: 1.85, marginBottom: 32 }}>
              We built the infrastructure. The accountability is yours.
            </p>
            <Link href="/report" className="btn btn-amber" style={{ display: 'inline-flex', fontSize: 15, padding: '12px 24px' }}>
              Report an incident <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>

          <div style={{ position: 'relative', paddingBottom: 24, paddingRight: 24 }}>
            <div style={{ borderRadius: 24, overflow: 'hidden' }}>
              <img src="/images/community.jpg" alt="Community"
                style={{ width: '100%', height: 400, objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'white', border: '1px solid #E5E5E0', borderRadius: 16, padding: '18px 24px', boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }}>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 800, color: '#E8680A', lineHeight: 1, marginBottom: 4 }}>85</p>
              <p style={{ fontSize: 13, color: '#6B7280' }}>Nairobi wards covered</p>
            </div>
          </div>
        </div>

        {/* ── Pillars ── */}
        <div style={{ marginBottom: 80 }}>
          <span className="section-eyebrow" style={{ marginBottom: 12, display: 'flex' }}>How we built it</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(22px,3vw,34px)', fontWeight: 700, color: '#111111', marginBottom: 32, letterSpacing: '-0.02em' }}>Designed for trust</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {PILLARS.map(({ icon: Icon, title, body }, i) => (
              <div key={title} style={{ background: i % 2 === 1 ? '#111111' : 'white', border: `1px solid ${i % 2 === 1 ? '#222' : '#E5E5E0'}`, borderRadius: 20, padding: 28, position: 'relative', overflow: 'hidden' }}>
                {i % 2 === 1 && <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: '#E8680A', opacity: 0.08, pointerEvents: 'none' }} />}
                <div style={{ width: 46, height: 46, background: i % 2 === 1 ? 'rgba(232,104,10,0.15)' : '#FFF4EC', border: `1px solid ${i % 2 === 1 ? 'rgba(232,104,10,0.25)' : '#FDDCBB'}`, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>
                  <Icon size={22} color="#E8680A" weight="bold" />
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, color: i % 2 === 1 ? 'white' : '#111111', marginBottom: 10, letterSpacing: '-0.01em' }}>{title}</h3>
                <p style={{ fontSize: 14, color: i % 2 === 1 ? '#6B7280' : '#9CA3AF', lineHeight: 1.75 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Legal ── */}
        <div style={{ background: '#F5F5F3', border: '1px solid #E5E5E0', borderRadius: 20, padding: '24px 28px', display: 'flex', gap: 18, alignItems: 'flex-start' }}>
          <div style={{ width: 38, height: 38, background: 'white', border: '1px solid #E5E5E0', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
            <Shield size={17} color="#9CA3AF" weight="bold" />
          </div>
          <div>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: '#9CA3AF', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Legal disclaimer</h3>
            <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.8 }}>
              Salama is an independent civic technology platform. We are not affiliated with Nairobi City County, the national government of Kenya, or any ward administration. Reports submitted through Salama do not constitute formal legal complaints. For emergencies, call <strong style={{ color: '#374151' }}>999</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
