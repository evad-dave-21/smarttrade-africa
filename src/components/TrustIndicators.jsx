import React from 'react'
import { Shield, Lock, Eye, CreditCard, Fingerprint } from 'lucide-react'

const items = [
  { icon:<Lock size={12}/>,        label:'HTTPS Encrypted' },
  { icon:<Shield size={12}/>,      label:'TCP Verified' },
  { icon:<Eye size={12}/>,         label:'Privacy Protected' },
  { icon:<CreditCard size={12}/>,  label:'PCI Compliant' },
  { icon:<Fingerprint size={12}/>, label:'WebAuthn Biometric' },
]

export default function TrustIndicators({ compact }) {
  if (compact) return (
    <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
      {items.map((it,i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:4,
          padding:'3px 9px', borderRadius:20,
          background:'rgba(106,173,138,0.08)', border:'1px solid rgba(106,173,138,0.15)',
          fontSize:'0.7rem', color:'var(--green)' }}>
          {it.icon} {it.label}
        </div>
      ))}
    </div>
  )
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:8 }}>
      {items.map((it,i) => (
        <div key={i} className="glass" style={{ padding:'10px 14px', borderRadius:10,
          display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ color:'var(--accent)' }}>{it.icon}</span>
          <span style={{ fontSize:'0.78rem', color:'var(--text-secondary)' }}>{it.label}</span>
        </div>
      ))}
    </div>
  )
}
