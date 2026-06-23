'use client'
import { useEffect, useState } from 'react'
import { PLACEHOLDER_INCIDENTS, CATEGORY_CONFIG } from '@/lib/data'
import { statusBadgeClass, statusLabel } from '@/lib/utils'
import { Warning, CheckCircle, Clock, ChartBar, Funnel, Bell, List, X } from '@phosphor-icons/react'
import Link from 'next/link'

export default function AdminPage() {
  useEffect(() => { document.title = 'Salama | Admin Dashboard' }, [])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pending = PLACEHOLDER_INCIDENTS.filter(i => i.status === 'pending')

  const NAV = [
    ['Dashboard', '#'],
    ['All Reports', '/admin/reports'],
    ['Ward Officers', '/admin/wards'],
    ['Moderation', '/admin/moderation'],
    ['Analytics', '/admin/analytics'],
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#111111', color: 'white', fontFamily: "'DM Sans',sans-serif" }}>
      <style>{`
        @media (max-width: 767px) {
          .admin-sidebar { display: none !important; }
          .admin-sidebar.open { display: flex !important; position: fixed; inset: 0; z-index: 50; width: 260px !important; }
          .admin-overlay { display: block !important; }
          .admin-main { padding: 24px 16px !important; }
          .admin-header { flex-wrap: wrap; gap: 12px; }
        }
        .admin-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 49; }
      `}</style>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="admin-overlay" onClick={() => setSidebarOpen(false)} />}

      <div style={{ display: 'flex', minHeight: '100vh' }}>

        {/* Sidebar */}
        <aside className={`admin-sidebar${sidebarOpen ? ' open' : ''}`} style={{ width: 240, background: '#0A0A0A', borderRight: '1px solid #1F1F1F', padding: '24px 0', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', flexShrink: 0 }}>
          <div style={{ padding: '0 20px 24px', borderBottom: '1px solid #1F1F1F', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, background: '#E8680A', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>📍</div>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 16 }}>Salama Admin</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', padding: 4 }} className="admin-close">
              <X size={16} />
            </button>
          </div>
          {NAV.map(([l, h]) => (
            <Link key={l} href={h} onClick={() => setSidebarOpen(false)} style={{ padding: '10px 20px', fontSize: 14, textDecoration: 'none', display: 'block', transition: 'all 0.15s', borderLeft: `2px solid ${l === 'Dashboard' ? '#E8680A' : 'transparent'}`, background: l === 'Dashboard' ? 'rgba(232,104,10,0.08)' : 'transparent', color: l === 'Dashboard' ? 'white' : 'rgba(255,255,255,0.6)', fontWeight: l === 'Dashboard' ? 600 : 400 }}>{l}</Link>
          ))}
        </aside>

        {/* Main */}
        <main className="admin-main" style={{ flex: 1, padding: 'clamp(24px,4vw,48px)', overflowY: 'auto', minWidth: 0 }}>
          <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button onClick={() => setSidebarOpen(true)} style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', cursor: 'pointer', display: 'none', alignItems: 'center', justifyContent: 'center' }} className="admin-menu-btn">
                <List size={16} />
              </button>
              <div>
                <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(20px,3vw,28px)', fontWeight: 700, marginBottom: 4 }}>Dashboard</h1>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>Platform overview · All 85 Nairobi wards</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button style={{ padding: '8px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.7)', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Bell size={14} /> {pending.length} pending
              </button>
              <Link href="/" style={{ padding: '8px 14px', background: '#E8680A', border: 'none', borderRadius: 8, color: 'white', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>← Site</Link>
            </div>
          </div>

          {/* KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 40 }}>
            {[
              { label: 'Total Reports', value: '3,841', icon: ChartBar, color: '#E8680A' },
              { label: 'Pending Action', value: pending.length.toString(), icon: Warning, color: '#F59E0B' },
              { label: 'Resolved (7d)', value: '142', icon: CheckCircle, color: '#10B981' },
              { label: 'Avg Response', value: '42m', icon: Clock, color: '#3B82F6' },
            ].map(c => {
              const Icon = c.icon
              return (
                <div key={c.label} style={{ background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: 12, padding: '18px 20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 500 }}>{c.label}</p>
                    <div style={{ width: 30, height: 30, background: c.color + '20', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={15} color={c.color} />
                    </div>
                  </div>
                  <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: 'white' }}>{c.value}</p>
                </div>
              )
            })}
          </div>

          {/* Table */}
          <div style={{ background: '#1A1A1A', border: '1px solid #2A2A2A', borderRadius: 14, overflow: 'hidden', marginBottom: 32 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #2A2A2A', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700 }}>Priority queue</h2>
              <button style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.5)', background: 'none', border: 'none', cursor: 'pointer' }}>
                <Funnel size={14} weight="bold" /> Filter
              </button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2A2A2A' }}>
                    {['Incident', 'Category', 'Ward', 'Severity', 'Upvotes', 'Reported', 'Status'].map(h => (
                      <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PLACEHOLDER_INCIDENTS.map((inc, i) => {
                    const cat = CATEGORY_CONFIG[inc.category]
                    return (
                      <tr key={inc.id} style={{ borderBottom: i < PLACEHOLDER_INCIDENTS.length - 1 ? '1px solid #1F1F1F' : 'none' }}>
                        <td style={{ padding: '13px 16px', fontSize: 13, color: 'white', fontWeight: 500, maxWidth: 200 }}>
                          <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{inc.title}</div>
                        </td>
                        <td style={{ padding: '13px 16px', whiteSpace: 'nowrap' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, background: cat.bg, color: cat.color, padding: '3px 8px', borderRadius: 99, fontWeight: 600 }}>
                            {cat.emoji} {cat.label}
                          </span>
                        </td>
                        <td style={{ padding: '13px 16px', fontSize: 12, color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap' }}>{inc.ward}</td>
                        <td style={{ padding: '13px 16px', whiteSpace: 'nowrap' }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: inc.severity === 'high' ? '#EF4444' : inc.severity === 'medium' ? '#F59E0B' : '#6B7280', textTransform: 'uppercase' }}>{inc.severity}</span>
                        </td>
                        <td style={{ padding: '13px 16px', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{inc.upvotes}</td>
                        <td style={{ padding: '13px 16px', fontSize: 12, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>{inc.timeAgo}</td>
                        <td style={{ padding: '13px 16px' }}>
                          <span className={statusBadgeClass(inc.status)} style={{ fontSize: 10 }}>{statusLabel(inc.status)}</span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .admin-menu-btn { display: flex !important; }
          .admin-close { display: block !important; }
        }
        @media (min-width: 768px) {
          .admin-sidebar { display: flex !important; position: sticky !important; }
          .admin-close { display: none !important; }
        }
      `}</style>
    </div>
  )
}
