'use client'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { List, X, Warning, MapPin, ArrowRight } from '@phosphor-icons/react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [count, setCount]       = useState(142)
  const pathname  = usePathname()
  const isHome    = pathname === '/'
  const solid     = scrolled || !isHome

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      if (Math.random() > 0.7) setCount(c => c + 1)
    }, 8000)
    return () => clearInterval(t)
  }, [])

  const NAV = [
    { href: '/map',    label: 'Map' },
    { href: '/stats',  label: 'Dashboard' },
    { href: '/about',  label: 'About' },
  ]

  const MENU_LINKS = [
    { href: '/map',    label: 'Map',           desc: 'View live incidents across Nairobi' },
    { href: '/stats',  label: 'Dashboard',     desc: 'Ward leaderboards and analytics' },
    { href: '/alerts', label: 'Safety Alerts', desc: 'Active warnings and advisories' },
    { href: '/about',  label: 'About',         desc: 'Our mission and how it works' },
    { href: '/auth',   label: 'Sign in',       desc: 'Verify your phone to submit reports' },
  ]

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-only  { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-only  { display: none !important; }
          .desktop-only { display: flex !important; }
        }
        .menu-link { transition: background 0.15s ease, color 0.15s ease; }
        .menu-link:hover { background: #F5F5F3 !important; }
        .menu-link:hover .menu-link-label { color: #111111 !important; }
        .menu-overlay-enter { animation: menu-in 0.2s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes menu-in  { from { opacity: 0; transform: translateY(-6px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes menu-fade { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        background: solid ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: solid ? 'blur(12px)' : 'none',
        borderBottom: solid ? '1px solid #E5E5E0' : '1px solid transparent',
        boxShadow: solid ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
      }}>
        <div className="container" style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ width: 32, height: 32, background: '#E8680A', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={16} color="white" weight="fill" />
            </div>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18, color: solid ? '#1A1A1A' : 'white', transition: 'color 0.3s ease' }}>
              Salama
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="desktop-only" style={{ alignItems: 'center', gap: 4, flex: 1, justifyContent: 'center' }}>
            {NAV.map(link => (
              <Link key={link.href} href={link.href} style={{
                fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 500,
                color: solid ? (pathname === link.href ? '#1A1A1A' : '#6B7280') : (pathname === link.href ? 'white' : 'rgba(255,255,255,0.78)'),
                textDecoration: 'none', padding: '6px 14px', borderRadius: 8,
                background: pathname === link.href ? (solid ? '#F5F5F3' : 'rgba(255,255,255,0.12)') : 'transparent',
                transition: 'color 0.2s ease, background 0.2s ease',
              }}>{link.label}</Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="desktop-only" style={{ alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: solid ? '#F5F5F3' : 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: `1px solid ${solid ? '#E5E5E0' : 'rgba(255,255,255,0.25)'}`,
              borderRadius: 99, padding: '5px 12px',
              fontSize: 13, fontWeight: 600,
              color: solid ? '#1A1A1A' : 'white',
              transition: 'all 0.3s ease',
            }}>
              <span className="live-dot" />
              <span key={count} style={{ animation: 'count-flip 0.35s cubic-bezier(0.16,1,0.3,1)' }}>{count} live</span>
            </div>

            <Link href="/auth" style={{
              fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500,
              color: solid ? '#6B7280' : 'rgba(255,255,255,0.8)',
              textDecoration: 'none', padding: '6px 12px', borderRadius: 8,
            }}>Login</Link>

            <Link href="/report" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: '#E8680A', color: 'white',
              fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600,
              textDecoration: 'none', padding: '8px 18px', borderRadius: 99,
              boxShadow: '0 2px 8px rgba(232,104,10,0.35)',
            }}>
              <Warning size={16} weight="bold" /> Report Incident
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="mobile-only" style={{ alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <Link href="/report" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 36, height: 36, borderRadius: 99,
              background: '#E8680A', color: 'white',
              boxShadow: '0 2px 8px rgba(232,104,10,0.4)',
              flexShrink: 0,
            }}>
              <Warning size={16} weight="bold" />
            </Link>
            <button onClick={() => setMenuOpen(o => !o)} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 36, height: 36, borderRadius: 10,
              background: solid ? '#F5F5F3' : 'rgba(255,255,255,0.15)',
              border: `1px solid ${solid ? '#E5E5E0' : 'rgba(255,255,255,0.25)'}`,
              color: solid ? '#1A1A1A' : 'white',
              cursor: 'pointer',
            }} aria-label="Menu">
              {menuOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && typeof document !== 'undefined' && createPortal(
        <>
          {/* Backdrop */}
          <div
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 9998,
              background: 'rgba(0,0,0,0.25)',
              backdropFilter: 'blur(2px)',
              animation: 'menu-fade 0.18s ease both',
            }}
          />

          {/* Dropdown panel */}
          <div className="menu-overlay-enter" style={{
            position: 'fixed', top: 72, left: 12, right: 12, zIndex: 9999,
            background: 'white',
            borderRadius: 20,
            boxShadow: '0 8px 40px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.06)',
            border: '1px solid #EDEDED',
            overflow: 'hidden',
          }}>
            <nav style={{ padding: 8 }}>
              {MENU_LINKS.map(l => {
                const active = pathname === l.href
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="menu-link"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '12px 14px', borderRadius: 12,
                      textDecoration: 'none',
                      background: active ? '#FFF4EC' : 'transparent',
                    }}
                  >
                    <div>
                      <p className="menu-link-label" style={{
                        fontFamily: "'Space Grotesk',sans-serif",
                        fontSize: 15, fontWeight: 600,
                        color: active ? '#E8680A' : '#111111',
                        lineHeight: 1.3,
                        transition: 'color 0.15s ease',
                      }}>{l.label}</p>
                      <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 1 }}>{l.desc}</p>
                    </div>
                    <ArrowRight size={14} weight="bold" color={active ? '#E8680A' : '#D1D5DB'} style={{ flexShrink: 0, marginLeft: 12 }} />
                  </Link>
                )
              })}
            </nav>

            <div style={{ borderTop: '1px solid #F3F4F6', padding: 12 }}>
              <Link
                href="/report"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '13px 20px', borderRadius: 12,
                  background: '#E8680A', color: 'white',
                  fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700,
                  textDecoration: 'none',
                  boxShadow: '0 4px 14px rgba(232,104,10,0.32)',
                }}
              >
                <Warning size={16} weight="bold" /> Report an Incident
              </Link>
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  )
}
