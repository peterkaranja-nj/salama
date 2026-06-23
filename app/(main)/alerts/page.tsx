'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { Warning, Bell, MapPin, Clock, ArrowUpRight, Shield } from '@phosphor-icons/react'

const ALERTS = [
  {
    id: 'a1', level: 'high', title: 'Flash Flood Warning — Mathare River',
    area: 'Mathare, Kasarani', ward: 'Mathare Ward', time: '2 hours ago',
    body: 'Water levels in Mathare River are critically high following heavy rainfall overnight. Residents in low-lying areas are urged to evacuate immediately. Avoid crossing the river at all points.',
    actions: ['Evacuate low-lying areas', 'Avoid the river banks', 'Call 999 if trapped'],
    icon: '🌊', color: '#2563EB', bg: '#EFF6FF',
  },
  {
    id: 'a2', level: 'medium', title: 'Road Closure — Ngong Road (CBD–Karen)',
    area: 'Ngong Road', ward: 'Dagoretti North Ward', time: '5 hours ago',
    body: 'A sinkhole has appeared on Ngong Road near the Karen roundabout. The road is partially closed to traffic. Use Langata Road or the Southern Bypass as alternative routes.',
    actions: ['Use alternative routes', 'Reduce speed near area', 'Report further damage'],
    icon: '🚧', color: '#F59E0B', bg: '#FFFBEB',
  },
  {
    id: 'a3', level: 'medium', title: 'Power Outage — Eastleigh Sections I–III',
    area: 'Eastleigh', ward: 'Kamukunji Ward', time: '8 hours ago',
    body: 'Kenya Power reports an unplanned outage affecting Eastleigh Sections I, II, and III. Technicians are on site. Estimated restoration: 18:00 EAT.',
    actions: ['Secure sensitive equipment', 'Use backup power if available', 'Track restoration on KPLC app'],
    icon: '⚡', color: '#7C3AED', bg: '#F5F3FF',
  },
  {
    id: 'a4', level: 'low', title: 'Security Advisory — Gikomba Area',
    area: 'Gikomba, Pumwani', ward: 'Kamukunji Ward', time: '1 day ago',
    body: 'Community reports indicate increased petty theft incidents in Gikomba Market after 20:00. Officers have increased patrols. Stay alert and travel in groups if possible.',
    actions: ['Avoid the area after 20:00', 'Keep valuables secure', 'Report suspicious activity to 999'],
    icon: '🔒', color: '#E8680A', bg: '#FFF4EC',
  },
  {
    id: 'a5', level: 'low', title: 'Air Quality Notice — Industrial Area',
    area: 'Industrial Area', ward: 'Makadara Ward', time: '2 days ago',
    body: 'Air quality readings in the Industrial Area are elevated due to a nearby factory fire that has since been contained. People with respiratory conditions should limit outdoor exposure.',
    actions: ['Limit outdoor time if sensitive', 'Wear a mask outdoors', 'Keep windows closed'],
    icon: '🌫️', color: '#6B7280', bg: '#F9FAFB',
  },
]

const levelLabel: Record<string, string> = { high: 'Critical', medium: 'Warning', low: 'Advisory' }
const levelBg: Record<string, string> = { high: '#FEE2E2', medium: '#FFFBEB', low: '#F5F5F3' }
const levelText: Record<string, string> = { high: '#991B1B', medium: '#92400E', low: '#374151' }

export default function AlertsPage() {
  useEffect(() => { document.title = 'Salama | Safety Alerts' }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>

      {/* Hero */}
      <div style={{ background: '#111111', padding: '52px 0 56px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: '#E8680A', opacity: 0.06, pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: 99, padding: '5px 14px', marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#EF4444', display: 'inline-block' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#EF4444', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Active alerts</span>
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,52px)', fontWeight: 800, color: 'white', marginBottom: 14, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            Nairobi Safety Alerts
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)', maxWidth: 480, lineHeight: 1.65 }}>
            Real-time safety notices, road closures, and emergency advisories across all 85 wards.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>

        {/* Alert count summary */}
        <div className="alert-summary" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 40 }}>
          {[
            { label: 'Critical', count: ALERTS.filter(a => a.level === 'high').length, color: '#EF4444', bg: '#FEE2E2' },
            { label: 'Warnings', count: ALERTS.filter(a => a.level === 'medium').length, color: '#F59E0B', bg: '#FFFBEB' },
            { label: 'Advisories', count: ALERTS.filter(a => a.level === 'low').length, color: '#6B7280', bg: '#F5F5F3' },
            { label: 'Total active', count: ALERTS.length, color: '#111111', bg: 'white' },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.color}30`, borderRadius: 14, padding: '16px 20px' }}>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 800, color: s.color, lineHeight: 1, marginBottom: 4 }}>{s.count}</p>
              <p style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Alerts list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {ALERTS.map(alert => (
            <div key={alert.id} style={{ background: 'white', border: `1px solid ${alert.color}30`, borderLeft: `4px solid ${alert.color}`, borderRadius: '0 16px 16px 0', padding: '24px 28px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: alert.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{alert.icon}</div>
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: levelText[alert.level], background: levelBg[alert.level], borderRadius: 99, padding: '3px 10px' }}>{levelLabel[alert.level]}</span>
                    <span style={{ fontSize: 12, color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} />{alert.time}</span>
                    <span style={{ fontSize: 12, color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} />{alert.area}</span>
                  </div>
                  <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, color: '#111111', marginBottom: 10, lineHeight: 1.3 }}>{alert.title}</h2>
                  <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.75, marginBottom: 16 }}>{alert.body}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {alert.actions.map(a => (
                      <span key={a} style={{ fontSize: 12, fontWeight: 600, color: alert.color, background: alert.bg, borderRadius: 99, padding: '4px 12px' }}>✓ {a}</span>
                    ))}
                  </div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <Link href={`/report?category=${alert.id}`} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#6B7280', textDecoration: 'none', padding: '8px 14px', borderRadius: 8, border: '1px solid #E5E5E0', background: 'white' }}>
                    Report <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subscribe banner */}
        <div style={{ marginTop: 48, background: '#111111', borderRadius: 20, padding: '32px 36px', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, background: 'rgba(232,104,10,0.15)', border: '1px solid rgba(232,104,10,0.3)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Bell size={22} color="#E8680A" weight="bold" />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: 'white', marginBottom: 4 }}>Get alerts for your ward</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>Sign in to receive SMS notifications for your area.</p>
            </div>
          </div>
          <Link href="/auth" className="btn btn-amber" style={{ fontSize: 14, padding: '12px 22px' }}>
            <Shield size={16} weight="bold" /> Sign in to subscribe
          </Link>
        </div>
      </div>
    </div>
  )
}
