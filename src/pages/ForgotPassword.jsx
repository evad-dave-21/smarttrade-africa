import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setSent(true); setLoading(false)
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:420 }}>
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ fontSize:'2.2rem', marginBottom:12 }}>🔑</div>
          <h1 style={{ fontFamily:'Syne', fontSize:'1.75rem', fontWeight:800, marginBottom:6 }}>Reset Password</h1>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem' }}>We'll send a secure reset link to your email</p>
        </div>
        <div className="glass" style={{ padding:28, borderRadius:22 }}>
          {sent ? (
            <div style={{ textAlign:'center' }}>
              <CheckCircle size={44} style={{ color:'var(--green)', marginBottom:14 }}/>
              <h3 style={{ fontFamily:'Syne', fontWeight:700, marginBottom:8 }}>Check your inbox</h3>
              <p style={{ color:'var(--text-secondary)', fontSize:'0.86rem', marginBottom:20 }}>
                A secure reset link has been sent to <strong>{email}</strong>
              </p>
              <Link to="/login" className="btn btn-accent" style={{ justifyContent:'center', padding:'10px 22px' }}>
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom:18 }}>
                <label>Email Address</label>
                <div style={{ position:'relative' }}>
                  <Mail size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
                  <input type="email" placeholder="your@email.com" required
                    value={email} onChange={e=>setEmail(e.target.value)} style={{ paddingLeft:34 }}/>
                </div>
              </div>
              <button type="submit" className="btn btn-accent" disabled={loading}
                style={{ width:'100%', justifyContent:'center', padding:12 }}>
                {loading ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>
          )}
          <Link to="/login" style={{ display:'flex', alignItems:'center', gap:5, justifyContent:'center',
            marginTop:18, color:'var(--text-muted)', textDecoration:'none', fontSize:'0.82rem' }}>
            <ArrowLeft size={12}/> Back to login
          </Link>
        </div>
      </div>
    </div>
  )
}
