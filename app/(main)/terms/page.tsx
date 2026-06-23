'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { FileText, Warning, Shield, ArrowUpRight } from '@phosphor-icons/react'

const TERMS = [
  {
    title: '1. Acceptance of terms',
    body: 'By accessing or using Salama ("the Platform"), you agree to be bound by these Terms of Use. If you do not agree, do not use the Platform. These terms apply to all visitors, reporters, and users.',
  },
  {
    title: '2. Purpose and scope',
    body: 'Salama is an independent civic technology platform designed to facilitate the reporting of public safety incidents in Nairobi, Kenya. The Platform is not a government service and is not operated by Nairobi City County or the national government of Kenya.',
  },
  {
    title: '3. Accurate reporting',
    body: 'You agree to submit only truthful and accurate reports. Submitting false, misleading, or fabricated incident reports is prohibited and may constitute a criminal offence under Kenyan law. Salama reserves the right to remove reports suspected of being false and to suspend accounts associated with repeated misuse.',
  },
  {
    title: '4. Emergency disclaimer',
    body: 'Salama is not an emergency service. For life-threatening emergencies, call 999 (Police), 0800 723 223 (Kenya Red Cross), or seek immediate assistance. Reports submitted through Salama are not guaranteed to reach emergency responders in real time.',
  },
  {
    title: '5. Intellectual property',
    body: 'The software, branding, and content of Salama (excluding user-submitted reports) are owned by Salama and protected under applicable copyright law. User-submitted reports remain the property of the reporter but grant Salama a non-exclusive, royalty-free licence to display, aggregate, and publish the data for civic accountability purposes.',
  },
  {
    title: '6. Limitation of liability',
    body: 'Salama makes no warranty that ward officers will respond to reports within any specific time frame. We are not liable for any loss, injury, or damage arising from delays in government response or from the use or inability to use the Platform.',
  },
  {
    title: '7. Modifications',
    body: 'Salama may update these terms at any time. Continued use of the Platform after changes are posted constitutes acceptance of the revised terms. The effective date of the current version is shown above.',
  },
  {
    title: '8. Governing law',
    body: 'These terms are governed by the laws of the Republic of Kenya. Any disputes shall be subject to the exclusive jurisdiction of the courts of Nairobi.',
  },
]

export default function TermsPage() {
  useEffect(() => { document.title = 'Salama | Terms of Use' }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>

      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E5E0', padding: '48px 0 52px' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FFF4EC', border: '1px solid #FDDCBB', borderRadius: 99, padding: '5px 14px', marginBottom: 20 }}>
            <FileText size={12} color="#E8680A" weight="bold" />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#E8680A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Legal</span>
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, color: '#111111', marginBottom: 16, letterSpacing: '-0.03em', lineHeight: 1.1 }}>Terms of Use</h1>
          <p style={{ fontSize: 16, color: '#6B7280', lineHeight: 1.7, maxWidth: 560 }}>
            Please read these terms carefully before using Salama. They outline your rights, responsibilities, and our limitations as an independent civic platform.
          </p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 16 }}>Last updated: June 2026 · Effective immediately</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 760, paddingTop: 56, paddingBottom: 96 }}>

        {/* Emergency banner */}
        <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: 16, padding: '16px 20px', marginBottom: 48, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Warning size={18} color="#DC2626" weight="bold" style={{ flexShrink: 0, marginTop: 2 }} />
          <p style={{ fontSize: 14, color: '#991B1B', lineHeight: 1.65 }}>
            <strong>For emergencies, call 999.</strong> Salama is not an emergency response system. Reports may not reach ward officers in real time.
          </p>
        </div>

        {/* Terms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {TERMS.map(t => (
            <div key={t.title} style={{ borderBottom: '1px solid #F3F4F6', paddingBottom: 32 }}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, color: '#111111', marginBottom: 10 }}>{t.title}</h2>
              <p style={{ fontSize: 15, color: '#4B5563', lineHeight: 1.85 }}>{t.body}</p>
            </div>
          ))}
        </div>

        {/* Footer links */}
        <div style={{ marginTop: 56, padding: '24px 28px', background: '#F5F5F3', border: '1px solid #E5E5E0', borderRadius: 16, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 36, height: 36, background: 'white', border: '1px solid #E5E5E0', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={16} color="#9CA3AF" weight="bold" />
            </div>
            <p style={{ fontSize: 14, color: '#6B7280' }}>Questions about your data? See our Privacy Policy.</p>
          </div>
          <Link href="/privacy" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: '#E8680A', textDecoration: 'none' }}>
            Privacy Policy <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
