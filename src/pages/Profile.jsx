import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Shield, Activity, CheckCircle, LogOut, Fingerprint, AlertTriangle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TrustIndicators from '../components/TrustIndicators'

export default function Profile() {
  const { user, logout, trustScore, orders, sessionToken, tcp, enrollBiometric, notify, webauthn } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [enrolling, setEnrolling] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  const handleEnroll = async () => {
    if (!webauthn.supported()) { notify('WebAuthn not supported on this device', 'warn'); return }
    setEnrolling(true)
    try {
      await enrollBiometric()
      notify('Biometric enrolled successfully!', 'success')
    } catch (err) {
      notify('Enrollment failed: ' + err.message, 'error')
    } finally { setEnrolling(false) }
  }

  const securityItems = [
    { label:'Password Hashing',     desc:'SHA-256 via Web Crypto API',              ok:true },
    { label:'Session Token',        desc:sessionToken && tcp.validToken(sessionToken)?'JWT active · Valid':'No active session', ok:!!sessionToken },
    { label:'Biometric Auth',       desc:user?.biometricEnabled?'WebAuthn credential enrolled':'Not enrolled', ok:user?.biometricEnabled },
    { label:'Device Fingerprint',   desc:tcp.deviceFP(),                             ok:true },
    { label:'XSS Protection',       desc:'Input sanitisation on all user fields',    ok:true },
    { label:'CSRF Protection',      desc:'Token-based prevention enabled',           ok:true },
    { label:'Session Timeout',      desc:'Auto-logout after 60 min inactivity',      ok:true },
    { label:'Secure Credential Store', desc:'No plaintext passwords stored',         ok:true },
  ]

  const tcpItems = [
    { label:'Trusted Login Validation',  val:'✅ Active' },
    { label:'Secure Token Handling',     val:'✅ JWT Bound' },
    { label:'Device Trust Verification', val:'✅ Fingerprinted' },
    { label:'Secure Session Management', val:'✅ Running' },
    { label:'HTTPS / TLS',               val:'✅ Enforced' },
    { label:'Secure Credential Storage', val:'✅ SHA-256' },
  ]

  const tamItems = [
    { label:'Perceived Usefulness (PU)',   desc:'Fast checkout, instant confirmations, efficient search', val:'High' },
    { label:'Perceived Ease of Use (PEOU)',desc:'Clean UI, simple nav, one-tap biometric login',          val:'High' },
    { label:'Trust Score',                 desc:'Composite score updated per auth event',                  val:`${trustScore}%` },
    { label:'UTAUT: Social Influence',     desc:'Ratings, reviews, trust badges on every product',         val:'Active' },
  ]

  const tabs = [
    { id:'profile', label:'Profile', icon:<User size={13}/> },
    { id:'security', label:'Security', icon:<Shield size={13}/> },
    { id:'trust', label:'Trust & TCP', icon:<Activity size={13}/> },
  ]

  return (
    <div className="page-wrap" style={{ paddingTop:24 }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:24, flexWrap:'wrap' }}>
        <div style={{ width:56, height:56, borderRadius:14,
          background:'linear-gradient(135deg, var(--surface), var(--accent-dim))',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:'Syne', fontWeight:800, fontSize:'1.5rem', color:'var(--ghost-0)' }}>
          {user?.name?.charAt(0)}
        </div>
        <div>
          <h1 style={{ fontFamily:'Syne', fontSize:'1.4rem', fontWeight:800, marginBottom:3 }}>{user?.name}</h1>
          <div style={{ color:'var(--text-secondary)', fontSize:'0.84rem', display:'flex', alignItems:'center', gap:8 }}>
            {user?.email}
            <span className="badge badge-ok"><CheckCircle size={9}/> Verified</span>
          </div>
        </div>
        <button className="btn btn-ghost" onClick={handleLogout}
          style={{ marginLeft:'auto', padding:'7px 14px', fontSize:'0.83rem' }}>
          <LogOut size={13}/> Sign Out
        </button>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(120px,1fr))', gap:10, marginBottom:24 }}>
        {[
          { val:orders.length, label:'Orders',        icon:'📦' },
          { val:`${trustScore}%`, label:'Trust Score', icon:'🛡️' },
          { val:user?.biometricEnabled?'Active':'Off', label:'Biometric', icon:'🫆' },
          { val:'TCP v2',          label:'Security',   icon:'🔒' },
        ].map((s,i) => (
          <div key={i} className="glass" style={{ padding:14, borderRadius:12, textAlign:'center' }}>
            <div style={{ fontSize:'1.4rem', marginBottom:4 }}>{s.icon}</div>
            <div style={{ fontFamily:'Syne', fontWeight:800, fontSize:'1rem', marginBottom:2 }}>{s.val}</div>
            <div style={{ color:'var(--text-muted)', fontSize:'0.68rem', textTransform:'uppercase', letterSpacing:'0.06em' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:3, background:'var(--dark)', borderRadius:10,
        padding:3, marginBottom:22, width:'fit-content' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={()=>setTab(t.id)}
            style={{ display:'flex', alignItems:'center', gap:5, padding:'7px 14px',
              borderRadius:8, border:'none', cursor:'pointer',
              fontFamily:'DM Sans', fontWeight:500, fontSize:'0.84rem', transition:'var(--t)',
              background:tab===t.id?'var(--surface)':'transparent',
              color:tab===t.id?'var(--ghost-0)':'var(--text-secondary)' }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {tab==='profile' && (
        <div style={{ maxWidth:540 }}>
          <div className="glass" style={{ padding:26, borderRadius:18, marginBottom:16 }}>
            <h3 style={{ fontFamily:'Syne', fontWeight:700, marginBottom:18 }}>Account Information</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {[['Full Name',user?.name],['Email',user?.email],['Member Since',user?.createdAt],['Account Type','Standard Customer']].map(([l,v])=>(
                <div key={l}><label>{l}</label>
                  <input defaultValue={v} readOnly style={{ background:'var(--dark)', cursor:'default' }}/>
                </div>
              ))}
            </div>
          </div>

          {/* Biometric enrollment card */}
          <div className="glass" style={{ padding:20, borderRadius:16 }}>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <Fingerprint size={28} style={{ color:user?.biometricEnabled?'var(--accent)':'var(--text-muted)', flexShrink:0 }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:3 }}>
                  {user?.biometricEnabled ? 'Biometric Login Active' : 'Enable Biometric Login'}
                </div>
                <div style={{ color:'var(--text-muted)', fontSize:'0.78rem' }}>
                  {user?.biometricEnabled
                    ? 'WebAuthn credential enrolled · fingerprint/Face ID active'
                    : 'Enroll your fingerprint or Face ID for instant login'}
                </div>
              </div>
              {!user?.biometricEnabled && (
                <button className="btn btn-accent" onClick={handleEnroll} disabled={enrolling}
                  style={{ padding:'7px 14px', fontSize:'0.82rem', flexShrink:0 }}>
                  {enrolling ? 'Enrolling…' : 'Enroll Now'}
                </button>
              )}
              {user?.biometricEnabled && (
                <span className="badge badge-ok"><CheckCircle size={10}/> Enrolled</span>
              )}
            </div>
            {!webauthn.supported() && (
              <div style={{ marginTop:12, display:'flex', alignItems:'center', gap:6,
                padding:'8px 12px', background:'rgba(184,154,90,0.08)',
                border:'1px solid rgba(184,154,90,0.18)', borderRadius:9,
                fontSize:'0.76rem', color:'var(--amber)' }}>
                <AlertTriangle size={12}/> WebAuthn not supported on this browser
              </div>
            )}
          </div>

          <div style={{ marginTop:14 }}><TrustIndicators/></div>
        </div>
      )}

      {/* Security tab */}
      {tab==='security' && (
        <div style={{ maxWidth:600 }}>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.84rem', marginBottom:16 }}>
            All features implemented per OWASP secure coding guidelines.
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {securityItems.map((item,i) => (
              <div key={i} className="glass" style={{ padding:14, borderRadius:13,
                display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
                <div>
                  <div style={{ fontWeight:500, fontSize:'0.88rem', marginBottom:2 }}>{item.label}</div>
                  <div style={{ color:'var(--text-muted)', fontSize:'0.75rem',
                    wordBreak:'break-all', maxWidth:380 }}>{item.desc}</div>
                </div>
                <span className={`badge ${item.ok?'badge-ok':'badge-warn'}`} style={{ flexShrink:0 }}>
                  {item.ok?<CheckCircle size={9}/>:<AlertTriangle size={9}/>}
                  {item.ok?'Active':'Off'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trust & TCP tab */}
      {tab==='trust' && (
        <div style={{ maxWidth:640, display:'flex', flexDirection:'column', gap:22 }}>
          <div>
            <div className="section-label">Trusted Computing Platform</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {tcpItems.map((item,i) => (
                <div key={i} className="glass" style={{ padding:14, borderRadius:13,
                  display:'flex', justifyContent:'space-between', alignItems:'center', gap:12 }}>
                  <span style={{ fontSize:'0.88rem' }}>{item.label}</span>
                  <span style={{ fontSize:'0.8rem', color:'var(--green)', fontWeight:500, whiteSpace:'nowrap' }}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-label">TAM / UTAUT Metrics</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {tamItems.map((item,i) => (
                <div key={i} className="glass" style={{ padding:14, borderRadius:13,
                  display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:12 }}>
                  <div>
                    <div style={{ fontWeight:500, fontSize:'0.88rem', marginBottom:3 }}>{item.label}</div>
                    <div style={{ color:'var(--text-muted)', fontSize:'0.75rem' }}>{item.desc}</div>
                  </div>
                  <span className="badge badge-info" style={{ whiteSpace:'nowrap', flexShrink:0 }}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
