'use client'
import Link from 'next/link'
import { Warning, Lock, Clock, CheckCircle, MapPin } from '@phosphor-icons/react'

const GUARANTEES = [
  { icon: Lock, label: 'Phone hashed — never exposed' },
  { icon: Clock, label: 'Ward notified within 60 seconds' },
  { icon: CheckCircle, label: 'Public resolution trail created' },
]

const TIMELINE = [
  { label: 'Submitted', done: true },
  { label: 'Acknowledged', done: true },
  { label: 'In Progress', done: true },
  { label: 'Resolved', done: false },
]

export function ReportCTASection() {
  return (
    <section style={{ padding: '96px 0', background: 'white' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'center' }}>

          {/* Left: copy */}
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 20, display: 'flex' }}>Take action</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 700, color: '#111111', lineHeight: 1.12, letterSpacing: '-0.02em', marginBottom: 20 }}>
              See a problem?<br />Report it now.
            </h2>
            <p style={{ fontSize: 17, color: '#6B7280', lineHeight: 1.7, marginBottom: 32 }}>
              Your report goes directly to your ward officer with a public accountability trail. Every submission creates pressure for change.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36 }}>
              {GUARANTEES.map(({ icon: Icon, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, background: '#FFF0E0', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={17} color="#E8680A" />
                  </div>
                  <span style={{ fontSize: 15, color: '#374151', fontWeight: 500 }}>{label}</span>
                </div>
              ))}
            </div>
            <Link href="/report" className="btn btn-amber" style={{ fontSize: 16, padding: '14px 32px' }}>
              <Warning size={18} weight="bold" /> Report an Incident
            </Link>
          </div>

          {/* Right: incident report card */}
          <div style={{ position: 'relative' }}>
            {/* Stacked decorative layers */}
            <div style={{ position: 'absolute', inset: -14, background: '#F3F0EC', borderRadius: 28, zIndex: 0, transform: 'rotate(2.5deg)' }} />
            <div style={{ position: 'absolute', inset: -7, background: '#E8E4DE', borderRadius: 24, zIndex: 0, transform: 'rotate(-1.2deg)' }} />

            {/* Main card */}
            <div style={{
              position: 'relative', zIndex: 1,
              maxWidth: 420, margin: '0 auto',
              borderRadius: 20, overflow: 'hidden',
              boxShadow: '0 24px 64px rgba(0,0,0,0.13), 0 4px 16px rgba(0,0,0,0.07)',
              border: '1px solid rgba(0,0,0,0.08)',
              background: 'white',
            }}>

              {/* Dark header */}
              <div style={{ background: '#111111', padding: '24px 28px 20px', position: 'relative', overflow: 'hidden' }}>
                {/* Ambient glow */}
                <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: '#E8680A', opacity: 0.18, filter: 'blur(40px)', pointerEvents: 'none' }} />

                {/* Top row: label + severity */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, position: 'relative' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Incident Report</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#FCA5A5', background: 'rgba(239,68,68,0.18)', border: '1px solid rgba(239,68,68,0.35)', padding: '3px 10px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    ⚡ High
                  </span>
                </div>

                {/* Title */}
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: 'white', lineHeight: 1.2, marginBottom: 6, position: 'relative' }}>
                  Pothole on Ngong Road
                </p>

                {/* Location */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, position: 'relative' }}>
                  <MapPin size={12} color="rgba(255,255,255,0.4)" weight="fill" />
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Dagoretti North, Ward 7</span>
                </div>

                {/* Category pill */}
                <div style={{ marginTop: 16, position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(232,104,10,0.18)', border: '1px solid rgba(232,104,10,0.35)', borderRadius: 99, padding: '5px 12px', fontSize: 12, fontWeight: 600, color: '#FFA85C' }}>
                  🛣️ Road &amp; Infrastructure
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '22px 28px 24px' }}>

                {/* Progress timeline */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                    {TIMELINE.map((step, i) => (
                      <div key={step.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                        <div style={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                          {i > 0 && <div style={{ flex: 1, height: 2, background: TIMELINE[i - 1].done && step.done ? '#10B981' : '#F3F4F6' }} />}
                          <div style={{ width: 22, height: 22, borderRadius: '50%', background: step.done ? '#10B981' : '#F3F4F6', border: step.done ? 'none' : '2px solid #E5E5E0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s' }}>
                            {step.done
                              ? <CheckCircle size={14} color="white" weight="fill" />
                              : <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#D1D5DB' }} />
                            }
                          </div>
                          {i < TIMELINE.length - 1 && <div style={{ flex: 1, height: 2, background: step.done && TIMELINE[i + 1].done ? '#10B981' : '#F3F4F6' }} />}
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 600, color: step.done ? '#059669' : '#9CA3AF', marginTop: 5, textAlign: 'center', lineHeight: 1.2 }}>{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: '#F3F4F6', marginBottom: 18 }} />

                {/* Info rows */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  {[
                    { label: 'Reference', value: 'SAL-2024-4821' },
                    { label: 'Reported by', value: 'Verified Member' },
                    { label: 'Submitted', value: '3 June 2024, 14:32' },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 500 }}>{label}</span>
                      <span style={{ fontSize: 13, color: '#111111', fontWeight: 600 }}>{value}</span>
                    </div>
                  ))}
                </div>

                {/* Ward notified banner */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 12, background: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)', border: '1px solid #A7F3D0' }}>
                  <div style={{ width: 38, height: 38, background: '#10B981', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}>
                    <CheckCircle size={20} color="white" weight="bold" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#065F46', marginBottom: 2 }}>Ward officer notified</p>
                    <p style={{ fontSize: 12, color: '#059669' }}>Response tracking active</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700, color: '#059669' }}>&lt;60s</p>
                    <p style={{ fontSize: 10, color: '#6EE7B7', fontWeight: 500 }}>response</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
