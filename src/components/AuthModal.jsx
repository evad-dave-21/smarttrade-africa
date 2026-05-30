import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const TABS = ['login', 'register', 'reset']

export default function AuthModal({ onClose }) {
  const { login, register, loginBiometric, resetPassword } = useAuth()
  const { addToast } = useToast()

  const [tab,      setTab]      = useState('login')
  const [loading,  setLoading]  = useState(false)
  const [bioEmail, setBioEmail] = useState('')
  const [showBio,  setShowBio]  = useState(false)

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '', newPassword: ''
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await login({ email: form.email, password: form.password })
      addToast('Welcome back! Signed in securely. 🔐', 'success')
      onClose()
    } catch (err) {
      addToast(err.message, 'error')
    } finally { setLoading(false) }
  }

  async function handleRegister(e) {
    e.preventDefault()
    if (form.password !== form.confirmPassword) return addToast('Passwords do not match.', 'error')
    if (form.password.length < 8) return addToast('Password must be at least 8 characters.', 'error')
    setLoading(true)
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password })
      addToast('Account created! Please sign in. ✅', 'success')
      setTab('login')
    } catch (err) {
      addToast(err.message, 'error')
    } finally { setLoading(false) }
  }

  async function handleBiometric(e) {
    e.preventDefault()
    if (!bioEmail) return addToast('Enter your email for biometric login.', 'error')
    setLoading(true)
    try {
      await loginBiometric(bioEmail)
      addToast('Biometric authentication successful! 👆', 'success')
      onClose()
    } catch (err) {
      addToast(err.message || 'Biometric authentication failed.', 'error')
    } finally { setLoading(false) }
  }

  async function handleReset(e) {
    e.preventDefault()
    if (form.newPassword.length < 8) return addToast('Password must be at least 8 characters.', 'error')
    setLoading(true)
    try {
      await resetPassword({ email: form.email, newPassword: form.newPassword })
      addToast('Password reset successfully! Please sign in. ✅', 'success')
      setTab('login')
    } catch (err) {
      addToast(err.message, 'error')
    } finally { setLoading(false) }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 440 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 4 }}>
              {tab === 'login' ? 'Welcome Back' : tab === 'register' ? 'Create Account' : 'Reset Password'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              {tab === 'login' ? 'Secure sign-in powered by TCP' : tab === 'register' ? 'Join SmartTrade Africa securely' : 'Set a new secure password'}
            </p>
          </div>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: '0.3rem 0.6rem', fontSize: '1.1rem' }}>✕</button>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
          <span className="badge badge-secure">🔒 256-bit Encrypted</span>
          <span className="badge badge-info">🛡️ TCP Verified</span>
          <span className="badge badge-ghost">👆 Biometric Ready</span>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem', background: 'var(--bg-elevated)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{
                flex: 1, padding: '0.5rem', border: 'none', cursor: 'pointer',
                borderRadius: 'calc(var(--radius-md) - 2px)',
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.8rem',
                background: tab === t ? 'var(--accent-ghost)' : 'transparent',
                color: tab === t ? '#fff' : 'var(--text-muted)',
                textTransform: 'capitalize', transition: 'var(--transition)',
              }}>{t === 'reset' ? 'Forgot PW' : t}</button>
          ))}
        </div>

        {/* ── LOGIN ── */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label>Email</label>
              <input className="input" type="email" required placeholder="you@example.com"
                value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input className="input" type="password" required placeholder="••••••••"
                value={form.password} onChange={e => set('password', e.target.value)} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? '🔄 Signing in...' : '🔐 Sign In Securely'}
            </button>

            <div className="divider">or</div>

            {/* Biometric login */}
            {!showBio ? (
              <button type="button" className="btn btn-secondary" onClick={() => setShowBio(true)}
                style={{ width: '100%', justifyContent: 'center' }}>
                👆 Sign In with Fingerprint
              </button>
            ) : (
              <form onSubmit={handleBiometric} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="input-group">
                  <label>Your Email (for biometric)</label>
                  <input className="input" type="email" placeholder="you@example.com"
                    value={bioEmail} onChange={e => setBioEmail(e.target.value)} />
                </div>
                <button className="btn btn-secondary" type="submit" disabled={loading}
                  style={{ width: '100%', justifyContent: 'center', background: 'var(--bg-elevated)' }}>
                  {loading ? '🔄 Authenticating...' : '👆 Authenticate Biometrically'}
                </button>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Uses your device's fingerprint / Face ID sensor (WebAuthn FIDO2)
                </p>
              </form>
            )}
          </form>
        )}

        {/* ── REGISTER ── */}
        {tab === 'register' && (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div className="input-group">
              <label>Full Name</label>
              <input className="input" required placeholder="Your name"
                value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input className="input" type="email" required placeholder="you@example.com"
                value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Phone</label>
              <input className="input" type="tel" placeholder="+255 7XX XXX XXX"
                value={form.phone} onChange={e => set('phone', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Password (min. 8 characters)</label>
              <input className="input" type="password" required minLength={8} placeholder="••••••••"
                value={form.password} onChange={e => set('password', e.target.value)} />
            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input className="input" type="password" required placeholder="••••••••"
                value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} />
            </div>

            {/* Password strength indicator */}
            {form.password && (
              <div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: 4 }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{
                      flex: 1, height: 4, borderRadius: 2,
                      background: getStrength(form.password) >= i
                        ? ['','var(--error)','var(--warning)','var(--accent-cyan)','var(--success)'][getStrength(form.password)]
                        : 'var(--border-subtle)',
                      transition: 'background 0.3s'
                    }} />
                  ))}
                </div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {['','Weak','Fair','Good','Strong'][getStrength(form.password)]} password
                </p>
              </div>
            )}

            <button className="btn btn-primary" type="submit" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem' }}>
              {loading ? '🔄 Creating account...' : '✅ Create Secure Account'}
            </button>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Your password is hashed with SHA-256. We never store plain-text credentials.
            </p>
          </form>
        )}

        {/* ── RESET ── */}
        {tab === 'reset' && (
          <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label>Email</label>
              <input className="input" type="email" required placeholder="you@example.com"
                value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
            <div className="input-group">
              <label>New Password</label>
              <input className="input" type="password" required minLength={8} placeholder="••••••••"
                value={form.newPassword} onChange={e => set('newPassword', e.target.value)} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}
              style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? '🔄 Resetting...' : '🔑 Reset Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

function getStrength(pw) {
  let s = 0
  if (pw.length >= 8)  s++
  if (/[A-Z]/.test(pw)) s++
  if (/[0-9]/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return s
}
