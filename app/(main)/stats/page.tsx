'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { ChartBar, TrendUp, Clock, CheckCircle, DownloadSimple, ArrowUpRight } from '@phosphor-icons/react'
import { WARD_STATS, PLACEHOLDER_INCIDENTS } from '@/lib/data'
import { IncidentsSection } from '@/components/sections/IncidentsSection'

const KPI = [
  { label: 'Reports filed', value: '3,841', sub: 'all time', icon: ChartBar, color: '#E8680A', bg: '#FFF4EC' },
  { label: 'Resolved', value: '2,571', sub: '66.9% rate', icon: CheckCircle, color: '#10B981', bg: '#ECFDF5' },
  { label: 'Avg response', value: '42m', sub: '↓ 18m vs last month', icon: Clock, color: '#3B82F6', bg: '#EFF6FF' },
  { label: 'Active wards', value: '85/85', sub: '100% coverage', icon: TrendUp, color: '#7C3AED', bg: '#F5F3FF' },
]

const medalColor = (i: number) => ['#F59E0B', '#9CA3AF', '#CD7C2F'][i] ?? '#D1D5DB'

export default function StatsPage() {
  useEffect(() => { document.title = 'Salama | Nairobi Safety Dashboard' }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>

      {/* ── Hero ── */}
      <div style={{ position: 'relative', overflow: 'hidden', paddingTop: 64, paddingBottom: 72, background: '#111111' }}>
        <img src="/images/nairobi-skyline.jpg" alt="" aria-hidden
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(to bottom, transparent, #111111)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(232,104,10,0.18)', border: '1px solid rgba(232,104,10,0.4)', borderRadius: 99, padding: '5px 14px', marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E8680A' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#E8680A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Public accountability</span>
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(32px,5vw,60px)', fontWeight: 800, color: 'white', marginBottom: 14, lineHeight: 1.06, letterSpacing: '-0.03em' }}>
            Nairobi Safety<br /><span style={{ color: '#E8680A' }}>Dashboard</span>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.55)', maxWidth: 480, lineHeight: 1.65 }}>
            Live resolution rates, ward response times, and open civic data — updated nightly.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 48, paddingBottom: 72 }}>

        {/* ── KPI strip ── */}
        <div className="kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 40 }}>
          {KPI.map(k => {
            const Icon = k.icon
            return (
              <div key={k.label} style={{ background: 'white', border: '1px solid #E5E5E0', borderRadius: 16, padding: '20px 22px', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: k.color, borderRadius: '16px 16px 0 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <span style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>{k.label}</span>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={16} color={k.color} weight="bold" />
                  </div>
                </div>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 800, color: '#111111', lineHeight: 1, marginBottom: 4 }}>{k.value}</p>
                <p style={{ fontSize: 12, color: '#9CA3AF' }}>{k.sub}</p>
              </div>
            )
          })}
        </div>

        {/* ── Bento grid ── */}
        <style>{`
          .stats-bento { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14; margin-bottom: 14px; }
          .stats-leaderboard { grid-column: span 7; }
          .stats-right { grid-column: span 5; display: flex; flex-direction: column; gap: 14px; }
          @media (max-width: 900px) {
            .stats-bento { grid-template-columns: 1fr !important; }
            .stats-leaderboard { grid-column: span 1 !important; }
            .stats-right { grid-column: span 1 !important; }
          }
        `}</style>
        <div className="stats-bento">

          {/* Ward leaderboard */}
          <div className="stats-leaderboard" style={{ background: 'white', border: '1px solid #E5E5E0', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, color: '#111111', marginBottom: 2 }}>Ward Leaderboard</h2>
                <p style={{ fontSize: 12, color: '#9CA3AF' }}>Resolution rates across Nairobi</p>
              </div>
              <button style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: '#E8680A', background: '#FFF4EC', border: '1px solid #FDDCBB', borderRadius: 8, padding: '6px 12px', cursor: 'pointer' }}>
                <DownloadSimple size={13} weight="bold" /> CSV
              </button>
            </div>
            <div>
              {WARD_STATS.map((w, i) => {
                const rateColor = w.rate >= 80 ? '#10B981' : w.rate >= 60 ? '#F59E0B' : '#EF4444'
                const rateBg = w.rate >= 80 ? '#ECFDF5' : w.rate >= 60 ? '#FFFBEB' : '#FEF2F2'
                return (
                  <div key={w.ward} style={{ padding: '13px 24px', borderBottom: i < WARD_STATS.length - 1 ? '1px solid #F9F9F8' : 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: i < 3 ? medalColor(i) + '20' : '#F5F5F3', border: `1.5px solid ${i < 3 ? medalColor(i) : '#E5E5E0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, color: i < 3 ? medalColor(i) : '#9CA3AF' }}>#{i + 1}</span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 14, fontWeight: 600, color: '#111111' }}>{w.ward}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontSize: 11, color: '#9CA3AF' }}>{w.responseHrs}h avg</span>
                          <span style={{ fontSize: 12, fontWeight: 800, color: rateColor, background: rateBg, borderRadius: 99, padding: '2px 8px', fontFamily: "'Space Grotesk',sans-serif" }}>{w.rate}%</span>
                        </div>
                      </div>
                      <div style={{ height: 5, background: '#F3F4F6', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{ width: `${w.rate}%`, height: '100%', background: rateColor, borderRadius: 99 }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right column */}
          <div className="stats-right">

            {/* Recently Resolved */}
            <div style={{ background: 'white', border: '1px solid #E5E5E0', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', flex: 1 }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6' }}>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, color: '#111111', marginBottom: 2 }}>Recently Resolved</h2>
                <p style={{ fontSize: 12, color: '#9CA3AF' }}>Latest closed incidents</p>
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {PLACEHOLDER_INCIDENTS.filter(i => i.status === 'resolved').map(inc => (
                  <Link key={inc.id} href={`/reports/${inc.id}`}
                    style={{ display: 'flex', gap: 12, textDecoration: 'none', alignItems: 'center', padding: '10px 8px', borderRadius: 10, transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#F9F9F8')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    {inc.image && <img src={inc.image} alt="" style={{ width: 52, height: 42, objectFit: 'cover', borderRadius: 7, flexShrink: 0 }} />}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: '#111111', lineHeight: 1.35, marginBottom: 4, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{inc.title}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#10B981', background: '#ECFDF5', borderRadius: 99, padding: '2px 7px' }}>Resolved</span>
                        <span style={{ fontSize: 11, color: '#9CA3AF' }}>{inc.ward}</span>
                      </div>
                    </div>
                    <ArrowUpRight size={13} color="#D1D5DB" style={{ flexShrink: 0 }} />
                  </Link>
                ))}
              </div>
            </div>

            {/* Weekly highlight */}
            <div style={{ background: '#E8680A', borderRadius: 20, padding: '24px', position: 'relative', overflow: 'hidden', boxShadow: '0 8px 24px rgba(232,104,10,0.25)' }}>
              <div style={{ position: 'absolute', top: -24, right: -24, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
              <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>This week</p>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 44, fontWeight: 800, color: 'white', lineHeight: 1, marginBottom: 4 }}>142</p>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 }}>new reports filed</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <TrendUp size={14} color="rgba(255,255,255,0.9)" weight="bold" />
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>+12 vs last week</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Live feed ── */}
      <IncidentsSection />

      {/* ── Open data CTA ── */}
      <div className="container" style={{ paddingBottom: 80 }}>
        <div style={{ background: '#111111', borderRadius: 20, padding: 'clamp(28px,4vw,52px)', display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#E8680A', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Open data</p>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(20px,2.5vw,28px)', fontWeight: 700, color: 'white', marginBottom: 8 }}>All data is public.</h3>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', maxWidth: 400, lineHeight: 1.65 }}>Download the full incident dataset in CSV for research, journalism, or civic advocacy.</p>
          </div>
          <button className="btn btn-amber" style={{ fontSize: 15, padding: '14px 28px' }}>
            <DownloadSimple size={18} weight="bold" /> Download dataset
          </button>
        </div>
      </div>
    </div>
  )
}
