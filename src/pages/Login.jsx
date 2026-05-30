import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Fingerprint, Eye, EyeOff, Shield, ArrowRight, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TrustIndicators from '../components/TrustIndicators'

export default function Login() {
  const { login, biometricLogin, notify, webauthn } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('demo@smarttrade.africa')
  const [password, setPassword] = useState('password')
  const [showPw, setShowPw] = useState(false)
  const [tab, setTab] = useState('password')
  const [loading, setLoading] = useState(false)
  const [bioState, setBioState] = useState('idle') // idle | scanning | success | error
  const [bioError, setBioError] = useState('')
  const bioSupported = webauthn.supported()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login({ email, password })
      notify('Secure session established', 'success')
      navigate('/shop')
    } catch (err) { notify(err.message, 'error') }
    finally { setLoading(false) }
  }

  const handleBiometric = async () => {
    if (!email) { notify('Enter your email first', 'warn'); return }
    setBioState('scanning'); setBioError('')
    try {
      // This triggers the REAL device biometric prompt (fingerprint / Face ID)
      await biometricLogin(email)
      setBioState('success')
      notify('Biometric verified — welcome back!', 'success')
      setTimeout(() => navigate('/shop'), 600)
    } catch (err) {
      setBioState('error')
      setBioError(err.message)
      notify(err.message, 'error')
      setTimeout(() => setBioState('idle'), 3000)
    }
  }

  const bioIcon = { idle:'🫆', scanning:'🫆', success:'✅', error:'❌' }
  const bioColors = {
    idle:    'var(--text-secondary)',
    scanning:'var(--accent)',
    success: 'var(--green)',
    error:   'var(--red)',
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:440 }}>
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ fontSize:'2.2rem', marginBottom:12 }}>🔐</div>
          <h1 style={{ fontFamily:'Syne', fontSize:'1.75rem', fontWeight:800, marginBottom:6 }}>Welcome Back</h1>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem' }}>Sign in to your SmartTrade account</p>
        </div>

        {/* Demo hint */}
        <div style={{ background:'rgba(138,180,180,0.08)', border:'1px solid rgba(138,180,180,0.18)',
          borderRadius:10, padding:'9px 14px', marginBottom:18, fontSize:'0.79rem', color:'var(--accent)',
          display:'flex', alignItems:'center', gap:7 }}>
          <Shield size={12}/>
          Demo: <strong>demo@smarttrade.africa</strong> / <strong>password</strong>
        </div>

        <div className="glass" style={{ padding:28, borderRadius:22 }}>
          {/* Tab switcher */}
          <div style={{ display:'flex', gap:4, background:'var(--dark)', borderRadius:10, padding:3, marginBottom:22 }}>
            {['password','biometric'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ flex:1, padding:'8px', borderRadius:8, border:'none', cursor:'pointer',
                  fontFamily:'DM Sans', fontWeight:500, fontSize:'0.85rem', transition:'var(--t)',
                  background: tab===t ? 'var(--surface)' : 'transparent',
                  color: tab===t ? 'var(--ghost-0)' : 'var(--text-secondary)' }}>
                {t === 'password' ? '🔑 Password' : '🫆 Biometric'}
              </button>
            ))}
          </div>

          {/* Email — shared between tabs */}
          <div style={{ marginBottom:14 }}>
            <label>Email Address</label>
            <div style={{ position:'relative' }}>
              <Mail size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
              <input type="email" value={email} required
                onChange={e => setEmail(e.target.value)} style={{ paddingLeft:34 }}/>
            </div>
          </div>

          {tab === 'password' ? (
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom:10 }}>
                <label>Password</label>
                <div style={{ position:'relative' }}>
                  <Lock size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
                  <input type={showPw?'text':'password'} value={password} required
                    onChange={e => setPassword(e.target.value)} style={{ paddingLeft:34, paddingRight:38 }}/>
                  <button type="button" onClick={()=>setShowPw(v=>!v)}
                    style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
                      background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', display:'flex' }}>
                    {showPw ? <EyeOff size={14}/> : <Eye size={14}/>}
                  </button>
                </div>
              </div>
              <div style={{ textAlign:'right', marginBottom:18 }}>
                <Link to="/forgot-password" style={{ fontSize:'0.79rem', color:'var(--accent)', textDecoration:'none' }}>
                  Forgot password?
                </Link>
              </div>
              <button type="submit" className="btn btn-accent" disabled={loading}
                style={{ width:'100%', justifyContent:'center', padding:12, fontSize:'0.92rem' }}>
                {loading ? 'Verifying…' : <><Shield size={14}/> Secure Sign In</>}
              </button>
            </form>

          ) : (
            <div style={{ textAlign:'center' }}>
              {!bioSupported ? (
                <div style={{ padding:'20px', background:'rgba(184,154,90,0.08)',
                  border:'1px solid rgba(184,154,90,0.2)', borderRadius:12, marginBottom:16 }}>
                  <AlertCircle size={28} style={{ color:'var(--amber)', marginBottom:10 }}/>
                  <p style={{ fontSize:'0.85rem', color:'var(--text-secondary)', lineHeight:1.6 }}>
                    WebAuthn is not supported on this browser.<br/>
                    Try Chrome, Safari, or Edge on a device with a fingerprint sensor or Face ID.
                  </p>
                </div>
              ) : (
                <>
                  <div style={{ margin:'8px 0 14px' }}>
                    <p style={{ color:'var(--text-muted)', fontSize:'0.8rem' }}>
                      Your device will prompt for fingerprint or Face ID.
                    </p>
                  </div>

                  {/* Big fingerprint button */}
                  <button onClick={handleBiometric} disabled={bioState==='scanning'}
                    style={{ background:'none', border:'none', cursor:'pointer',
                      fontSize:'4.5rem', display:'block', margin:'0 auto 14px',
                      transition:'var(--t)', filter: bioState==='scanning' ? 'brightness(1.4)' : 'none',
                      animation: bioState==='scanning' ? 'shimmer 1s ease-in-out infinite' : bioState==='idle' ? 'float 3.5s ease-in-out infinite' : 'none',
                    }}>
                    {bioIcon[bioState]}
                  </button>

                  <p style={{ fontSize:'0.83rem', marginBottom:20, color:bioColors[bioState], fontWeight:500, minHeight:20 }}>
                    {bioState==='idle'    && 'Tap the fingerprint to authenticate'}
                    {bioState==='scanning'&& 'Waiting for biometric verification…'}
                    {bioState==='success' && 'Identity verified!'}
                    {bioState==='error'   && (bioError || 'Authentication failed')}
                  </p>

                  <button className="btn btn-primary" onClick={handleBiometric}
                    disabled={bioState==='scanning'}
                    style={{ width:'100%', justifyContent:'center', padding:12 }}>
                    <Fingerprint size={15}/>
                    {bioState==='scanning' ? 'Authenticating…' : 'Authenticate with Biometric'}
                  </button>

                  <p style={{ marginTop:12, fontSize:'0.75rem', color:'var(--text-muted)', lineHeight:1.6 }}>
                    Uses WebAuthn (W3C standard). Your biometric data never leaves your device.
                  </p>
                </>
              )}
            </div>
          )}

          <p style={{ textAlign:'center', marginTop:20, color:'var(--text-secondary)', fontSize:'0.85rem' }}>
            New to SmartTrade?{' '}
            <Link to="/register" style={{ color:'var(--accent)', textDecoration:'none', fontWeight:500 }}>
              Create account <ArrowRight size={12} style={{display:'inline'}}/>
            </Link>
          </p>
        </div>

        <div style={{ marginTop:14 }}>
          <TrustIndicators compact />
        </div>
      </div>
    </div>
  )
}
