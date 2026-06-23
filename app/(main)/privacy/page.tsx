'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { Shield, Lock, Eye, Database, ArrowUpRight } from '@phosphor-icons/react'

const SECTIONS = [
  {
    icon: Lock,
    title: 'What data we collect',
    body: [
      'When you submit a report, we collect: a one-way bcrypt hash of your phone number (never the number itself), the GPS coordinates or ward you specify, the description and category you provide, and any photos you upload.',
      'We do not collect your name, national ID, or any identity document. We do not link your reports to a social profile.',
    ],
  },
  {
    icon: Eye,
    title: 'What ward officers can see',
    body: [
      'Ward officers see the report category, description, photos, location, and the label "Verified Community Member." They cannot see your phone number, its hash, or any identifying information.',
      'This is enforced at the database level — the hashed phone is stored in a separate table with no join path accessible to officer accounts.',
    ],
  },
  {
    icon: Database,
    title: 'Data storage and retention',
    body: [
      'All data is stored on servers located in the European Union under GDPR-compliant hosting. Report data is retained for 5 years to support accountability audits.',
      'Phone number hashes are stored separately and deleted automatically after 90 days if no further reports are linked to that hash.',
      'Uploaded photos are stored on a CDN with access-controlled URLs. They are publicly visible as part of the incident report.',
    ],
  },
  {
    icon: Shield,
    title: 'Your rights',
    body: [
      'You may request deletion of reports you submitted by contacting us with the reference number (e.g. SAL-2024-7841). Because we do not store your phone number, we will ask you to verify ownership by submitting a new OTP from the same number.',
      'You have the right to request a copy of any data we hold linked to your hashed identifier.',
    ],
  },
]

export default function PrivacyPage() {
  useEffect(() => { document.title = 'Salama | Privacy Policy' }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>

      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E5E0', padding: '48px 0 52px' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FFF4EC', border: '1px solid #FDDCBB', borderRadius: 99, padding: '5px 14px', marginBottom: 20 }}>
            <Shield size={12} color="#E8680A" weight="bold" />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#E8680A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Legal</span>
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, color: '#111111', marginBottom: 16, letterSpacing: '-0.03em', lineHeight: 1.1 }}>Privacy Policy</h1>
          <p style={{ fontSize: 16, color: '#6B7280', lineHeight: 1.7, maxWidth: 560 }}>
            Salama is built on anonymity by design. We collect the minimum data necessary to route your report to the right ward officer — and nothing more.
          </p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 16 }}>Last updated: June 2026 · Effective immediately</p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 760, paddingTop: 56, paddingBottom: 96 }}>

        {/* Key commitment */}
        <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 16, padding: '20px 24px', marginBottom: 48, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <Shield size={20} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} weight="bold" />
          <div>
            <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700, color: '#065F46', marginBottom: 6 }}>Our core commitment</p>
            <p style={{ fontSize: 14, color: '#047857', lineHeight: 1.7 }}>
              Your phone number is hashed with bcrypt before it is stored. No one at Salama — and no government officer — can ever see, reverse, or share your phone number. This is a technical guarantee, not a policy promise.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {SECTIONS.map(({ icon: Icon, title, body }) => (
            <div key={title} style={{ borderBottom: '1px solid #F3F4F6', paddingBottom: 40 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ width: 40, height: 40, background: '#FFF4EC', border: '1px solid #FDDCBB', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={18} color="#E8680A" weight="bold" />
                </div>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: '#111111', lineHeight: 1.3, paddingTop: 8 }}>{title}</h2>
              </div>
              <div className="legal-body" style={{ paddingLeft: 54, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {body.map((p, i) => (
                  <p key={i} style={{ fontSize: 15, color: '#4B5563', lineHeight: 1.8 }}>{p}</p>
                ))}
              </div>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: '#111111', marginBottom: 12 }}>Contact & questions</h2>
            <p style={{ fontSize: 15, color: '#4B5563', lineHeight: 1.8, marginBottom: 16 }}>
              For privacy-related requests or questions, contact us through the About page. We aim to respond within 5 business days.
            </p>
            <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: '#E8680A', textDecoration: 'none' }}>
              Go to About page <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
