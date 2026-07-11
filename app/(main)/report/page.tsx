'use client'
import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, MapPin, Camera, CheckCircle, Warning } from '@phosphor-icons/react'
import { REPORT_CATEGORIES, CATEGORY_CONFIG, NAIROBI_WARDS, type IncidentCategory } from '@/lib/data'
import { MiniMap } from '@/components/map/MiniMap'

type Step = 'category' | 'location' | 'details' | 'verify' | 'done'

export default function ReportPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FAFAF8', fontFamily: "'DM Sans',sans-serif", color: '#6B7280' }}>Loading…</div>}>
      <ReportPageInner />
    </Suspense>
  )
}

function ReportPageInner() {
  useEffect(() => { document.title = 'Salama | Report an Incident' }, [])
  const router = useRouter()
  const params = useSearchParams()
  const [step, setStep] = useState<Step>('category')
  const [selected, setSelected] = useState<IncidentCategory | null>(
    (params.get('category') as IncidentCategory) || null
  )
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('medium')
  const [ward, setWard] = useState('')
  const [description, setDescription] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])

  const STEPS: Step[] = ['category', 'location', 'details', 'verify', 'done']
  const stepIdx = STEPS.indexOf(step)

  const handleOtp = (val: string, i: number) => {
    const next = [...otp]; next[i] = val.slice(-1); setOtp(next)
    if (val && i < 5) (document.getElementById(`otp-${i + 1}`) as HTMLInputElement)?.focus()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8', paddingTop: 72 }}>
      {/* Progress header */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E5E0', position: 'sticky', top: 72, zIndex: 20 }}>
        <div className="container" style={{ padding: '16px clamp(1.25rem,5vw,4rem)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => step === 'category' ? router.push('/') : setStep(STEPS[stepIdx - 1])}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: '#6B7280', fontFamily: "'DM Sans',sans-serif" }}>
            <ArrowLeft size={16} /> Back
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            {STEPS.slice(0, 4).map((s, i) => (
              <div key={s} style={{ width: i <= stepIdx ? 32 : 8, height: 4, borderRadius: 99, background: i < stepIdx ? '#10B981' : i === stepIdx ? '#E8680A' : '#E5E5E0', transition: 'all 0.3s ease' }} />
            ))}
          </div>
          <span style={{ fontSize: 13, color: '#6B7280', fontWeight: 500 }}>Step {Math.min(stepIdx + 1, 4)} of 4</span>
        </div>
      </div>

      <div className="container" style={{ padding: 'clamp(1.25rem,5vw,4rem)', maxWidth: 640 }}>

        {/* STEP 1: Category */}
        {step === 'category' && (
          <div>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 700, color: '#111111', marginBottom: 8 }}>What&apos;s the issue?</h1>
            <p style={{ color: '#6B7280', marginBottom: 32, fontSize: 16 }}>Choose the category that best describes what you&apos;re reporting.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
              {REPORT_CATEGORIES.map(cat => {
                const config = CATEGORY_CONFIG[cat.id]
                const active = selected === cat.id
                return (
                  <button key={cat.id} onClick={() => setSelected(cat.id)} style={{
                    background: active ? config.bg : 'white',
                    border: `2px solid ${active ? config.color : '#E5E5E0'}`,
                    borderRadius: 12, padding: 0, cursor: 'pointer',
                    overflow: 'hidden', textAlign: 'left',
                    transition: 'all 0.2s ease',
                    transform: active ? 'scale(1.02)' : 'scale(1)',
                  }}>
                    <img src={cat.image} alt={cat.label} style={{ width: '100%', height: 120, objectFit: 'cover', filter: active ? 'brightness(0.9)' : 'brightness(0.75)' }} />
                    <div style={{ padding: '12px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <span style={{ fontSize: 18 }}>{config.emoji}</span>
                        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, fontWeight: 700, color: active ? config.color : '#111111' }}>{cat.label}</span>
                      </div>
                      <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.4 }}>{cat.desc}</p>
                    </div>
                  </button>
                )
              })}
            </div>
            <button onClick={() => selected && setStep('location')} disabled={!selected} className="btn btn-dark"
              style={{ width: '100%', marginTop: 24, justifyContent: 'center', opacity: selected ? 1 : 0.4 }}>
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* STEP 2: Location */}
        {step === 'location' && (
          <div>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 700, color: '#111111', marginBottom: 8 }}>Where is the incident?</h1>
            <p style={{ color: '#6B7280', marginBottom: 32, fontSize: 16 }}>We use this to route your report to the right ward officer.</p>

            {/* Map — tap to set location */}
            <div style={{ height: 240, borderRadius: 16, marginBottom: 20, border: '1px solid #D1D1CC', overflow: 'hidden' }}>
              <MiniMap
                lat={-1.286}
                lng={36.817}
                zoom={12}
                height={240}
                markerColor="#E8680A"
                markerEmoji="📍"
                interactive
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Ward</label>
              <select value={ward} onChange={e => setWard(e.target.value)} className="input" style={{ appearance: 'none', cursor: 'pointer' }}>
                <option value="">Select your ward</option>
                {NAIROBI_WARDS.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Street / landmark <span style={{ fontWeight: 400, color: '#9CA3AF' }}>(optional)</span></label>
              <input type="text" placeholder="e.g. Near Westgate Mall exit" className="input" />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                <MapPin size={16} /> Use my GPS location
              </button>
              <button onClick={() => ward && setStep('details')} disabled={!ward} className="btn btn-dark" style={{ flex: 1, justifyContent: 'center', opacity: ward ? 1 : 0.4 }}>
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Details */}
        {step === 'details' && (
          <div>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 700, color: '#111111', marginBottom: 8 }}>Describe the incident</h1>
            <p style={{ color: '#6B7280', marginBottom: 32, fontSize: 16 }}>More detail = faster action. Photos are especially powerful.</p>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)}
                placeholder="Describe what you see. When did it start? Who is it affecting? What's the immediate risk?"
                className="input" style={{ minHeight: 120, resize: 'vertical', lineHeight: 1.7 }} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Severity</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {(['low', 'medium', 'high'] as const).map(s => (
                  <button key={s} onClick={() => setSeverity(s)} style={{
                    flex: 1, padding: '10px 0', borderRadius: 8, cursor: 'pointer',
                    border: `2px solid ${severity === s ? (s === 'high' ? '#DC2626' : s === 'medium' ? '#F59E0B' : '#6B7280') : '#E5E5E0'}`,
                    background: severity === s ? (s === 'high' ? '#FEE2E2' : s === 'medium' ? '#FEF3C7' : '#F3F4F6') : 'white',
                    fontSize: 14, fontWeight: 600, textTransform: 'capitalize',
                    color: severity === s ? (s === 'high' ? '#991B1B' : s === 'medium' ? '#92400E' : '#374151') : '#6B7280',
                    transition: 'all 0.2s ease',
                  }}>{s === 'high' ? '🔴' : s === 'medium' ? '🟡' : '🟢'} {s}</button>
                ))}
              </div>
            </div>

            {/* Photo upload */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Photos <span style={{ fontWeight: 400, color: '#9CA3AF' }}>(up to 3)</span></label>
              <div style={{ border: '2px dashed #E5E5E0', borderRadius: 12, padding: 32, textAlign: 'center', cursor: 'pointer', background: '#FAFAF8', transition: 'border-color 0.2s ease' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#E8680A')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#E5E5E0')}>
                <Camera size={28} color="#9CA3AF" style={{ margin: '0 auto 8px' }} />
                <p style={{ fontSize: 14, color: '#6B7280' }}>Tap to upload photos</p>
                <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>JPG, PNG up to 10MB each</p>
              </div>
            </div>

            <button onClick={() => description && setStep('verify')} disabled={!description} className="btn btn-dark"
              style={{ width: '100%', justifyContent: 'center', opacity: description ? 1 : 0.4 }}>
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* STEP 4: Verify phone */}
        {step === 'verify' && (
          <div>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 700, color: '#111111', marginBottom: 8 }}>Verify your phone</h1>
            <p style={{ color: '#6B7280', marginBottom: 8, fontSize: 16 }}>This prevents spam. Your number is hashed — never stored in plain text or shared with government.</p>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 32, background: '#FFF0E0', border: '1px solid #FDBA74', borderRadius: 10, padding: '10px 14px' }}>
              <Warning size={16} weight="bold" color="#E8680A" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: 13, color: '#92400E' }}>Your report is ready. One-time verification required.</p>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Phone number</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ background: '#F5F5F3', border: '1.5px solid #E5E5E0', borderRadius: 8, padding: '12px 14px', fontSize: 15, fontWeight: 600, color: '#374151', flexShrink: 0 }}>🇰🇪 +254</div>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="700 000 000" className="input" style={{ flex: 1 }} />
              </div>
            </div>
            {phone.length >= 9 && (
              <div style={{ marginBottom: 24, animation: 'fade-up 0.3s ease' }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 12 }}>6-digit code</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {otp.map((d, i) => (
                    <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={d} onChange={e => handleOtp(e.target.value, i)}
                      style={{ width: 48, height: 56, textAlign: 'center', fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, border: '1.5px solid #E5E5E0', borderRadius: 10, outline: 'none', background: d ? '#FFF0E0' : 'white', borderColor: d ? '#E8680A' : '#E5E5E0', transition: 'all 0.15s ease' }} />
                  ))}
                </div>
              </div>
            )}
            <button onClick={() => otp.join('').length === 6 && setStep('done')}
              disabled={otp.join('').length < 6}
              className="btn btn-amber" style={{ width: '100%', justifyContent: 'center', opacity: otp.join('').length === 6 ? 1 : 0.4, fontSize: 16 }}>
              Submit Report
            </button>
          </div>
        )}

        {/* STEP 5: Done — receipt */}
        {step === 'done' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, background: '#D1FAE5', borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle size={32} color="#059669" />
            </div>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, fontWeight: 700, color: '#111111', marginBottom: 8 }}>Report submitted</h1>
            <p style={{ color: '#6B7280', marginBottom: 40, fontSize: 16 }}>Your ward officer has been notified. A public tracking record has been created.</p>

            {/* Skeuomorphic receipt */}
            <div className="paper-card perforated-top" style={{ padding: '32px 28px', maxWidth: 380, margin: '0 auto 32px', textAlign: 'left', animation: 'receipt-in 0.45s ease' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, paddingBottom: 16, borderBottom: '1px dashed #E0DDD5' }}>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9CA3AF' }}>Reference</p>
                  <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#111111' }}>SAL-2024-7841</p>
                </div>
                <span style={{ background: '#D1FAE5', color: '#065F46', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 99, textTransform: 'uppercase' }}>Active</span>
              </div>
              {[
                { label: 'Category', value: selected ? CATEGORY_CONFIG[selected].label : '—' },
                { label: 'Ward routed to', value: ward || 'Westlands' },
                { label: 'Severity', value: severity },
                { label: 'SLA target', value: '48 hours' },
                { label: 'Submitted', value: new Date().toLocaleString('en-KE') },
              ].map(({ label, value }) => (
                <div key={label} style={{ marginBottom: 12 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>{label}</p>
                  <p style={{ fontSize: 14, color: '#111111', fontWeight: 500, textTransform: 'capitalize' }}>{value}</p>
                </div>
              ))}
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px dashed #E0DDD5', textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: '#9CA3AF' }}>Track this report at salama.co.ke/reports/SAL-2024-7841</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/" className="btn btn-outline">Back to map</Link>
              <Link href="/report" className="btn btn-amber">Report another</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
