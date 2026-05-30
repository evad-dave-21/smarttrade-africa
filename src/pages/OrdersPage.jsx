import React from 'react'
import { useAuth } from '../context/AuthContext'
import { getUserOrders } from '../utils/payment'

export default function OrdersPage() {
  const { user } = useAuth()
  if (!user) return null
  const orders = getUserOrders(user.id)

  return (
    <div className="page" style={{ paddingTop: 90 }}>
      <div className="container" style={{ maxWidth: 800, paddingBottom: '4rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          📦 My Orders
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{orders.length} order(s) placed</p>

        {orders.length === 0 ? (
          <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {orders.map(o => (
              <div key={o.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>{o.id}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {new Date(o.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--success)' }}>${o.amount.toFixed(2)}</span>
                    <span className="badge badge-secure">✅ PAID</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                  {o.items.map(i => (
                    <span key={i.id} className="badge badge-ghost" style={{ fontSize: '0.78rem' }}>
                      {i.name} ×{i.qty}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                  <span>💳 {o.cardMasked}</span>
                  <span>🛡️ TCP Verified: {o.tcpVerified ? '✅' : '❌'}</span>
                  <span>🔒 Secure Channel: {o.secureChannel ? '✅' : '❌'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
