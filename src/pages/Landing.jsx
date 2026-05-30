import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, ArrowRight, Lock, Zap, Globe } from 'lucide-react'
import TrustIndicators from '../components/TrustIndicators'

const features = [
  { icon:'🔐', title:'Real WebAuthn Biometrics', desc:'Your device fingerprint sensor or Face ID authenticates you directly. No passwords needed after enrollment.' },
  { icon:'🛡️', title:'Trusted Computing Platform', desc:'Every session generates a device-bound trust token. Stolen credentials cannot be replayed from another device.' },
  { icon:'💳', title:'Simulated Payment API', desc:'Stripe Test Mode and M-Pesa sandbox integration with full PCI-DSS-compliant transaction handling.' },
  { icon:'🔒', title:'SHA-256 Password Hashing', desc:'Passwords are hashed in-browser via Web Crypto API. Plaintext never leaves your device.' },
  { icon:'⚡', title:'TAM-Optimised UX', desc:'Designed around Perceived Usefulness and Ease of Use. Fast checkout, intuitive navigation, zero friction.' },
  { icon:'🌍', title:'Africa-First Commerce', desc:'Built for East African markets. M-Pesa ready, mobile-first, optimised for varying connectivity.' },
]

const stats = [
  { val:'56', label:'Products' },
  { val:'256-bit', label:'Encryption' },
  { val:'WebAuthn', label:'Biometric Std' },
  { val:'TCP v2', label:'Trust Level' },
]

export default function Landing() {
  return (
    <div style={{ minHeight:'100vh' }}>
      {/* Hero */}
      <section style={{ padding:'80px 24px 56px', maxWidth:1100, margin:'0 auto', textAlign:'center' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'5px 14px',
          background:'rgba(138,180,180,0.1)', border:'1px solid rgba(138,180,180,0.2)',
          borderRadius:30, fontSize:'0.76rem', color:'var(--accent)',
          marginBottom:28, fontWeight:500, letterSpacing:'0.04em' }}>
          <Shield size={12}/> Course 428 · Trust Management in E-Commerce
        </div>

        <h1 style={{ fontFamily:'Syne', fontSize:'clamp(2rem,5vw,3.6rem)', fontWeight:800,
          lineHeight:1.1, marginBottom:22, color:'var(--ghost-0)' }}>
          Africa's Most{' '}
          <span className="ghost-text">Trusted</span>{' '}
          E-Commerce Platform
        </h1>

        <p style={{ color:'var(--text-secondary)', fontSize:'1.05rem', maxWidth:540, margin:'0 auto 36px', lineHeight:1.75 }}>
          SmartTrade Africa eliminates fraud with real biometric authentication,
          Trusted Computing Platform security, and PCI-compliant payments.
        </p>

        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', marginBottom:40 }}>
          <Link to="/register" className="btn btn-accent" style={{ padding:'12px 28px', fontSize:'0.95rem' }}>
            Get Started <ArrowRight size={15}/>
          </Link>
          <Link to="/login" className="btn btn-ghost" style={{ padding:'12px 28px', fontSize:'0.95rem' }}>
            Sign In
          </Link>
        </div>
        <TrustIndicators compact />
      </section>

      {/* Stats */}
      <section style={{ padding:'0 24px 56px', maxWidth:800, margin:'0 auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
          {stats.map((s,i) => (
            <div key={i} className="glass" style={{ padding:'20px', borderRadius:14, textAlign:'center' }}>
              <div style={{ fontFamily:'Syne', fontSize:'1.6rem', fontWeight:800, color:'var(--ghost-1)', marginBottom:5 }}>{s.val}</div>
              <div style={{ fontSize:'0.72rem', color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.07em' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding:'0 24px 80px', maxWidth:1100, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:40 }}>
          <h2 style={{ fontFamily:'Syne', fontSize:'1.7rem', fontWeight:700, marginBottom:8 }}>
            Security Without Compromise
          </h2>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.93rem' }}>
            Every feature guided by TAM · TCP · WebAuthn · OWASP
          </p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:16 }}>
          {features.map((f,i) => (
            <div key={i} className="glass" style={{ padding:'22px', borderRadius:16, transition:'var(--t)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor='var(--accent-dim)'}
              onMouseLeave={e => e.currentTarget.style.borderColor='var(--card-border)'}>
              <div style={{ fontSize:'1.8rem', marginBottom:12 }}>{f.icon}</div>
              <h3 style={{ fontFamily:'Syne', fontSize:'0.95rem', fontWeight:700, marginBottom:7 }}>{f.title}</h3>
              <p style={{ color:'var(--text-secondary)', fontSize:'0.83rem', lineHeight:1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:'0 24px 80px', maxWidth:620, margin:'0 auto', textAlign:'center' }}>
        <div className="glass" style={{ padding:'44px', borderRadius:22,
          background:'linear-gradient(135deg, rgba(58,66,66,0.6), rgba(37,42,42,0.8))' }}>
          <div style={{ fontSize:'2.2rem', marginBottom:14 }}>🛒</div>
          <h2 style={{ fontFamily:'Syne', fontSize:'1.5rem', fontWeight:700, marginBottom:10 }}>
            Ready to shop securely?
          </h2>
          <p style={{ color:'var(--text-secondary)', marginBottom:26, lineHeight:1.65, fontSize:'0.92rem' }}>
            Create your account in under a minute. Biometric login enrolls during registration.
          </p>
          <Link to="/register" className="btn btn-accent" style={{ padding:'12px 30px', fontSize:'0.95rem' }}>
            Create Account <ArrowRight size={15}/>
          </Link>
        </div>
      </section>
    </div>
  )
}
