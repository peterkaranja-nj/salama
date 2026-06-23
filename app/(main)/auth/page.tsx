'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Phone, ArrowRight, Shield, Eye, EyeSlash } from '@phosphor-icons/react'

export default function AuthPage() {
  useEffect(() => { document.title = 'Salama | Sign In' }, [])
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])

  const handleOtp = (val: string, i: number) => {
    const next = [...otp]; next[i] = val.slice(-1); setOtp(next)
    if (val && i < 5) (document.getElementById(`otp-${i + 1}`) as HTMLInputElement)?.focus()
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px,100%),1fr))' }}>
      {/* Left: image */}
      <div style={{ position: 'relative', minHeight: 260 }}>
        <img src="/images/nairobi-kicc.jpg" alt="Nairobi"
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(17,17,17,0.6)' }} />
        <div style={{ position: 'relative', padding: 'clamp(24px,5vw,48px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', minHeight: 260 }}>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: 'white', marginBottom: 12 }}>Join Nairobi's civic watchdog network.</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>Your identity stays private. Your voice gets heard.</p>
        </div>
      </div>

      {/* Right: form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(24px,5vw,48px)', background: 'white' }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <div style={{ marginBottom: 40 }}>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: '#111111', marginBottom: 8 }}>
              {step === 'phone' ? 'Sign in to Salama' : 'Enter your code'}
            </h1>
            <p style={{ fontSize: 15, color: '#6B7280' }}>
              {step === 'phone' ? 'Verify your phone to submit reports and track your cases.' : `We sent a 6-digit code to +254${phone}`}
            </p>
          </div>

          {step === 'phone' && (
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Phone number</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <div style={{ background: '#F5F5F3', border: '1.5px solid #E5E5E0', borderRadius: 8, padding: '12px 14px', fontSize: 15, fontWeight: 600, flexShrink: 0, color: '#374151' }}>🇰🇪 +254</div>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="700 000 000" className="input" style={{ flex: 1 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', background: '#F5F5F3', borderRadius: 10, marginBottom: 24 }}>
                <Shield size={16} color="#E8680A" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>Your phone number is hashed and never exposed publicly or to government officers.</p>
              </div>
              <button onClick={() => phone.length >= 9 && setStep('otp')} disabled={phone.length < 9}
                className="btn btn-amber" style={{ width: '100%', justifyContent: 'center', fontSize: 16, opacity: phone.length >= 9 ? 1 : 0.5 }}>
                <Phone size={16} /> Send verification code
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
                <div style={{ flex: 1, height: 1, background: '#E5E5E0' }} />
                <span style={{ fontSize: 13, color: '#9CA3AF' }}>or</span>
                <div style={{ flex: 1, height: 1, background: '#E5E5E0' }} />
              </div>
              <Link href="/" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                Continue without account
              </Link>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <div className="otp-row" style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                {otp.map((d, i) => (
                  <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={d} onChange={e => handleOtp(e.target.value, i)}
                    style={{ width: '100%', height: 56, textAlign: 'center', fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 700, border: `2px solid ${d ? '#E8680A' : '#E5E5E0'}`, borderRadius: 10, outline: 'none', background: d ? '#FFF0E0' : 'white', transition: 'all 0.15s ease' }} />
                ))}
              </div>
              <button onClick={() => otp.join('').length === 6 && (window.location.href = '/')}
                disabled={otp.join('').length < 6}
                className="btn btn-amber" style={{ width: '100%', justifyContent: 'center', fontSize: 16, marginBottom: 12, opacity: otp.join('').length === 6 ? 1 : 0.5 }}>
                Verify & Continue <ArrowRight size={16} />
              </button>
              <button onClick={() => setStep('phone')} style={{ width: '100%', textAlign: 'center', fontSize: 14, color: '#6B7280', background: 'none', border: 'none', cursor: 'pointer' }}>
                ← Change number / Resend
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
