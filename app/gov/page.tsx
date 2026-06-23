'use client'
import { useEffect } from 'react'
import { PLACEHOLDER_INCIDENTS, WARD_STATS, CATEGORY_CONFIG } from '@/lib/data'
import { statusBadgeClass, statusLabel } from '@/lib/utils'
import { CheckCircle, Clock, Warning, ChatText, CaretRight } from '@phosphor-icons/react'
import Link from 'next/link'

export default function GovPortalPage() {
  useEffect(() => { document.title = 'Salama | Government Portal' }, [])
  const myWardIncidents = PLACEHOLDER_INCIDENTS.filter(i => i.ward === 'Westlands' || true).slice(0, 5)
  return (
    <div style={{ minHeight:'100vh', background:'#F5F5F3', fontFamily:"'DM Sans',sans-serif" }}>
      {/* Header */}
      <div style={{ background:'white', borderBottom:'1px solid #E5E5E0', padding:'0 clamp(16px,4vw,48px)', height:64, display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <div style={{ width:32, height:32, background:'#E8680A', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>📍</div>
          <div>
            <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:15, color:'#111111' }}>Salama Ward Portal</span>
            <span style={{ fontSize:13, color:'#6B7280', marginLeft:12 }}>Westlands Ward Officer</span>
          </div>
        </div>
        <Link href="/" style={{ fontSize:14, color:'#6B7280', textDecoration:'none' }}>← Public site</Link>
      </div>

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'clamp(20px,4vw,40px) clamp(12px,3vw,24px)' }}>
        {/* Ward score — glass hero */}
        <div className="gov-ward-score" style={{ background:'#111111', borderRadius:20, padding:'32px 40px', marginBottom:32, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:24 }}>
          {[
            { label:'My ward score', value:'80.9%', sub:'Westlands', color:'#10B981' },
            { label:'Open reports', value:'9', sub:'Needs action', color:'#F59E0B' },
            { label:'Avg response', value:'18h', sub:'Target: 48h', color:'#3B82F6' },
            { label:'Resolved this week', value:'12', sub:'+3 vs last week', color:'#E8680A' },
          ].map(s => (
            <div key={s.label}>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.45)', marginBottom:6, fontWeight:500, textTransform:'uppercase', letterSpacing:'0.06em' }}>{s.label}</p>
              <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:32, fontWeight:800, color:s.color, lineHeight:1 }}>{s.value}</p>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.4)', marginTop:4 }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Priority queue */}
        <div style={{ background:'white', border:'1px solid #E5E5E0', borderRadius:16, overflow:'hidden', marginBottom:24 }}>
          <div style={{ padding:'18px 24px', borderBottom:'1px solid #F3F4F6', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:18, fontWeight:700, color:'#111111' }}>Priority queue</h2>
            <span style={{ fontSize:13, color:'#6B7280' }}>Sorted by severity + upvotes</span>
          </div>
          {myWardIncidents.map((inc, i) => {
            const cat = CATEGORY_CONFIG[inc.category]
            const slaHours = inc.status === 'pending' ? 36 : 0
            return (
              <div key={inc.id} style={{ padding:'16px 24px', borderBottom: i < myWardIncidents.length-1 ? '1px solid #F9F9F8' : 'none', display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
                {inc.image && <img src={inc.image} alt="" style={{ width:60, height:48, objectFit:'cover', borderRadius:8, flexShrink:0 }} />}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', gap:8, marginBottom:5 }}>
                    <span className={statusBadgeClass(inc.status)} style={{ fontSize:10 }}>{statusLabel(inc.status)}</span>
                    <span style={{ fontSize:10, fontWeight:700, color:inc.severity==='high'?'#EF4444':'#F59E0B', textTransform:'uppercase' }}>{inc.severity} severity</span>
                  </div>
                  <p style={{ fontSize:14, fontWeight:600, color:'#111111', lineHeight:1.4, overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis' }}>{inc.title}</p>
                  <p style={{ fontSize:12, color:'#9CA3AF', marginTop:3 }}>{inc.area} · {inc.upvotes} upvotes · {inc.timeAgo}</p>
                </div>
                {inc.status === 'pending' && (
                  <div style={{ textAlign:'right', flexShrink:0 }}>
                    <p style={{ fontSize:11, color:'#EF4444', fontWeight:700 }}>SLA: {slaHours}h remaining</p>
                    <div style={{ width:100, height:4, background:'#FEE2E2', borderRadius:99, marginTop:4, overflow:'hidden' }}>
                      <div style={{ width:`${100 - (slaHours/48*100)}%`, height:'100%', background:'#EF4444', borderRadius:99 }} />
                    </div>
                  </div>
                )}
                <div style={{ display:'flex', gap:8, flexShrink:0, flexWrap:'wrap' }}>
                  <button style={{ padding:'7px 12px', background:'#111111', color:'white', border:'none', borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:4 }}><CheckCircle size={13}/> Acknowledge</button>
                  <button style={{ padding:'7px 10px', background:'white', border:'1.5px solid #E5E5E0', borderRadius:8, fontSize:13, cursor:'pointer', display:'flex', alignItems:'center' }}><ChatText size={16} weight="bold" color="#6B7280"/></button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
