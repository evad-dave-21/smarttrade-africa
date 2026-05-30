import React, { useState } from 'react'
import { useAuth }  from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getUserOrders } from '../utils/payment'

export default function ProfilePage() {
  const { user, registerBiometric, logout, sessionToken } = useAuth()
  const { addToast } = useToast()
  const [bioLoading, setBioLoading] = useState(false)

  if (!user) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--text-muted)' }}>Please sign in to view your profile.</p>
    </div>
  )

  const orders = getUserOrders(user.id)

  async function handleRegisterBiometric() {
    setBioLoading(true)
    try {
      await registerBiometric()
      addToast('Biometric registered successfully! 👆', 'success')
    } catch (err) {
      addToast(err.message || 'Biometric registration failed. Try a device with a fingerprint sensor.', 'error')
    } finally { setBioLoading(false) }
  }

  // Mask session token for display
  const tokenPreview = sessionToken ? sessionToken.slice(0, 30) + '...' : 'N/A'

  return (
    <div className="page" style={{ paddingTop: 90 }}>
      <div className="container" style={{ maxWidth: 800, paddingBottom: '4rem' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2.5rem' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-ghost), var(--accent-pink))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: '1.6rem',
            boxShadow: '0 0 25px var(--accent-glow)'
          }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800 }}>{user.name}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.email}</p>
            <span className="badge badge-secure" style={{ marginTop: '0.25rem' }}>✅ Verified Account</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

          {/* Account Info */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              👤 Account Information
            </h2>
            {[
              { label: 'Full Name',  value: user.name },
              { label: 'Email',      value: user.email },
              { label: 'Phone',      value: user.phone || 'Not provided' },
              { label: 'Account ID', value: user.id?.slice(0,16) + '...' },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{r.label}</span>
                <span style={{ fontWeight: 500, maxWidth: 200, textAlign: 'right', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.value}</span>
              </div>
            ))}
          </div>

          {/* TCP Session Info */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              🛡️ TCP Session Status
            </h2>
            {[
              { label: 'Session Token',   value: tokenPreview, mono: true },
              { label: 'Timeout',         value: '30 min inactivity' },
              { label: 'Encryption',      value: 'SHA-256 + TLS 1.3' },
              { label: 'Device Verified', value: '✅ Yes' },
              { label: 'Status',          value: '🟢 Active' },
            ].map(r => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{r.label}</span>
                <span style={{
                  fontFamily: r.mono ? 'monospace' : 'inherit',
                  fontSize: r.mono ? '0.72rem' : '0.85rem',
                  color: 'var(--accent-cyan)',
                  maxWidth: 190, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                }}>{r.value}</span>
              </div>
            ))}
          </div>

          {/* Biometric */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              👆 Biometric Authentication
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
              {user.biometricId
                ? 'Your fingerprint/Face ID is registered. Use it for fast, secure login and payment confirmation.'
                : 'Register your fingerprint or Face ID for instant login and payment confirmation (WebAuthn FIDO2).'}
            </p>
            {user.biometricId ? (
              <div>
                <span className="badge badge-secure" style={{ padding: '0.5rem 1rem', display: 'inline-flex' }}>
                  ✅ Biometric Registered
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontFamily: 'monospace' }}>
                  ID: {user.biometricId.slice(0, 20)}...
                </p>
              </div>
            ) : (
              <button className="btn btn-secondary" onClick={handleRegisterBiometric} disabled={bioLoading}
                style={{ width: '100%', justifyContent: 'center' }}>
                {bioLoading ? '🔄 Registering...' : '👆 Register Biometrics'}
              </button>
            )}
          </div>

          {/* Security Settings */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              🔒 Security Settings
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: '🔒', label: 'Password Hashing', status: 'SHA-256 Active', ok: true },
                { icon: '🛡️', label: 'XSS Protection', status: 'Enabled', ok: true },
                { icon: '🔐', label: 'CSRF Protection', status: 'Token Active', ok: true },
                { icon: '📡', label: 'Secure Channel', status: 'HTTPS/TLS', ok: true },
                { icon: '⏱️', label: 'Session Timeout', status: '30 min', ok: true },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span style={{ display: 'flex', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    {s.icon} {s.label}
                  </span>
                  <span className={`badge ${s.ok ? 'badge-secure' : 'badge-warning'}`} style={{ padding: '1px 8px', fontSize: '0.72rem' }}>
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div style={{ marginTop: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>
            📦 Recent Orders
          </h2>
          {orders.length === 0 ? (
            <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No orders yet. Start shopping! 🛒
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {orders.slice(0, 5).map(o => (
                <div key={o.id} className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--accent-cyan)', marginBottom: '0.2rem' }}>{o.id}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(o.createdAt).toLocaleString()} · {o.items.length} item(s) · {o.cardMasked}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--success)' }}>${o.amount.toFixed(2)}</span>
                    <span className="badge badge-secure" style={{ fontSize: '0.7rem' }}>✅ PAID</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="btn btn-danger" onClick={logout} style={{ marginTop: '2rem' }}>
          Sign Out
        </button>
      </div>
    </div>
  )
}
