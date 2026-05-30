import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Fingerprint, Eye, EyeOff, CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TrustIndicators from '../components/TrustIndicators'

const pwStrength = (pw) => {
  let s = 0
  if (pw.length >= 8) s++
  if (/[A-Z]/.test(pw)) s++
  if (/[0-9]/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return s
}

export default function Register() {
  const { register, notify, webauthn } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'', enrollBiometric: true })
  const [showPw, setShowPw] = useState(false)
  const [step, setStep] = useState('form') // form | enrolling | done
  const [loading, setLoading] = useState(false)
  const [bioSupported] = useState(() => webauthn.supported())

  const strength = pwStrength(form.password)
  const strengthMeta = [
    null,
    { label:'Weak',   color:'var(--red)' },
    { label:'Fair',   color:'var(--amber)' },
    { label:'Good',   color:'var(--accent)' },
    { label:'Strong', color:'var(--green)' },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) { notify('Passwords do not match', 'error'); return }
    if (strength < 2) { notify('Please use a stronger password', 'warn'); return }
    setLoading(true)
    try {
      if (form.enrollBiometric && bioSupported) setStep('enrolling')
      await register(form)
      setStep('done')
      setTimeout(() => navigate('/login'), 2200)
    } catch (err) {
      notify(err.message, 'error')
      setStep('form')
    } finally { setLoading(false) }
  }

  if (step === 'enrolling') return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div className="glass modal" style={{ textAlign:'center' }}>
        <div style={{ fontSize:'4rem', marginBottom:20 }} className="anim-float">🫆</div>
        <h2 style={{ fontFamily:'Syne', fontSize:'1.4rem', fontWeight:700, marginBottom:10 }}>Enrolling Biometric</h2>
        <p style={{ color:'var(--text-secondary)', marginBottom:24, fontSize:'0.9rem', lineHeight:1.6 }}>
          Your device is requesting biometric verification.<br/>
          Use your fingerprint or Face ID when prompted.
        </p>
        <div style={{ display:'flex', gap:6, justifyContent:'center' }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ width:7, height:7, borderRadius:'50%',
              background:'var(--accent)', animation:`shimmer 1.4s ease-in-out ${i*0.3}s infinite` }}/>
          ))}
        </div>
      </div>
    </div>
  )

  if (step === 'done') return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div className="glass modal" style={{ textAlign:'center' }}>
        <CheckCircle size={52} style={{ color:'var(--green)', marginBottom:16 }}/>
        <h2 style={{ fontFamily:'Syne', fontSize:'1.5rem', fontWeight:800, marginBottom:10 }}>Account Created!</h2>
        <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem' }}>Redirecting you to sign in…</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:480 }}>
        <div style={{ textAlign:'center', marginBottom:30 }}>
          <div style={{ fontSize:'2.2rem', marginBottom:12 }}>🛡️</div>
          <h1 style={{ fontFamily:'Syne', fontSize:'1.75rem', fontWeight:800, marginBottom:6 }}>Create Account</h1>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem' }}>Secure registration with optional biometric enrollment</p>
        </div>

        <div className="glass" style={{ padding:30, borderRadius:22 }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {/* Name */}
              <div>
                <label>Full Name</label>
                <div style={{ position:'relative' }}>
                  <User size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
                  <input type="text" placeholder="John Mwangi" required value={form.name}
                    onChange={e => setForm(f=>({...f,name:e.target.value}))} style={{ paddingLeft:34 }}/>
                </div>
              </div>
              {/* Email */}
              <div>
                <label>Email Address</label>
                <div style={{ position:'relative' }}>
                  <Mail size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
                  <input type="email" placeholder="john@example.com" required value={form.email}
                    onChange={e => setForm(f=>({...f,email:e.target.value}))} style={{ paddingLeft:34 }}/>
                </div>
              </div>
              {/* Password */}
              <div>
                <label>Password</label>
                <div style={{ position:'relative' }}>
                  <Lock size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
                  <input type={showPw?'text':'password'} placeholder="Min 8 chars, mixed case" required
                    value={form.password} onChange={e => setForm(f=>({...f,password:e.target.value}))}
                    style={{ paddingLeft:34, paddingRight:38 }}/>
                  <button type="button" onClick={()=>setShowPw(v=>!v)}
                    style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
                      background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', display:'flex' }}>
                    {showPw ? <EyeOff size={14}/> : <Eye size={14}/>}
                  </button>
                </div>
                {form.password && (
                  <div style={{ marginTop:7, display:'flex', gap:4, alignItems:'center' }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{ height:3, flex:1, borderRadius:2, transition:'var(--t)',
                        background: i<=strength ? strengthMeta[strength]?.color : 'var(--rim)' }}/>
                    ))}
                    {strengthMeta[strength] && (
                      <span style={{ fontSize:'0.72rem', color:strengthMeta[strength].color, marginLeft:6, minWidth:38 }}>
                        {strengthMeta[strength].label}
                      </span>
                    )}
                  </div>
                )}
              </div>
              {/* Confirm */}
              <div>
                <label>Confirm Password</label>
                <input type="password" placeholder="Repeat password" required
                  value={form.confirm} onChange={e => setForm(f=>({...f,confirm:e.target.value}))}/>
                {form.confirm && form.password !== form.confirm && (
                  <div style={{ marginTop:5, fontSize:'0.75rem', color:'var(--red)', display:'flex', alignItems:'center', gap:4 }}>
                    <AlertTriangle size={11}/> Passwords do not match
                  </div>
                )}
              </div>

              {/* Biometric enrollment */}
              <div className="glass" style={{ padding:14, borderRadius:12,
                display:'flex', alignItems:'center', gap:12,
                borderColor: form.enrollBiometric ? 'rgba(138,180,180,0.3)' : 'var(--card-border)' }}>
                <Fingerprint size={24} style={{ color: bioSupported ? 'var(--accent)' : 'var(--text-muted)', flexShrink:0 }}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:500, fontSize:'0.9rem', marginBottom:2 }}>
                    {bioSupported ? 'Enable Biometric Login' : 'Biometric Unavailable'}
                  </div>
                  <div style={{ color:'var(--text-muted)', fontSize:'0.77rem' }}>
                    {bioSupported
                      ? 'Use fingerprint or Face ID — your device will prompt you'
                      : 'WebAuthn not supported on this browser/device'}
                  </div>
                </div>
                {bioSupported && (
                  <input type="checkbox" checked={form.enrollBiometric}
                    onChange={e => setForm(f=>({...f,enrollBiometric:e.target.checked}))}
                    style={{ width:'auto', accentColor:'var(--accent)', cursor:'pointer' }}/>
                )}
              </div>

              <button type="submit" className="btn btn-accent" disabled={loading}
                style={{ padding:12, justifyContent:'center', fontSize:'0.92rem', marginTop:4 }}>
                {loading ? 'Creating account…' : <><CheckCircle size={15}/> Create Secure Account</>}
              </button>
            </div>
          </form>

          <p style={{ textAlign:'center', marginTop:18, color:'var(--text-secondary)', fontSize:'0.85rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:'var(--accent)', textDecoration:'none', fontWeight:500 }}>
              Sign in <ArrowRight size={12} style={{display:'inline'}}/>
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
