'use client'

import Link from 'next/link'
import { MapPin, Phone, Envelope, Globe } from '@phosphor-icons/react'

export function Footer() {
  return (
    <footer style={{ background: '#111111', color: 'white', paddingTop: 64, paddingBottom: 40 }}>
      <div className="container">
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 56 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: '#E8680A', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MapPin size={16} color="white" weight="fill" />
              </div>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18 }}>Salama</span>
            </div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: 260 }}>
              Bridging Nairobi&apos;s citizens and ward authorities through transparent, accountable civic technology.
            </p>
            <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
              {[Phone, Envelope, Globe].map((Icon, i) => (
                <div key={i} style={{ width: 36, height: 36, border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Icon size={15} color="rgba(255,255,255,0.5)" />
                </div>
              ))}
            </div>
          </div>

          {[
            { title: 'Platform', links: [['Incident Map', '/map'], ['Report Incident', '/report'], ['Statistics', '/stats'], ['Safety Alerts', '/alerts']] },
            { title: 'Community', links: [['About Salama', '/about'], ['Ward Leaderboard', '/stats'], ['Open Data', '/stats'], ['Press', '/about']] },
            { title: 'Legal', links: [['Privacy Policy', '/privacy'], ['Terms of Use', '/terms'], ['Anonymity Guarantee', '/privacy'], ['Contact', '/about']] },
          ].map(col => (
            <div key={col.title}>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#E8680A', marginBottom: 16 }}>{col.title}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(([label, href]) => (
                  <Link key={label} href={href} style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.15s ease' }}
                    onMouseEnter={e => (e.target as HTMLAnchorElement).style.color = 'white'}
                    onMouseLeave={e => (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.5)'}
                  >{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 32, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>© {new Date().getFullYear()} Salama. A Nairobi civic technology initiative.</p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.25)' }}>Not affiliated with Nairobi City County. For emergencies call 999.</p>
        </div>
      </div>
    </footer>
  )
}
