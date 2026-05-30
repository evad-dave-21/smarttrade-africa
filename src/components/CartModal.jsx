import React from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CartModal({ onClose, onCheckout, onShowAuth }) {
  const { items, removeItem, updateQty, subtotal, tax, total } = useCart()
  const { isAuthenticated } = useAuth()

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 520, maxHeight: '90vh', overflow: 'auto' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>🛒 Shopping Cart</h2>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: '0.3rem 0.6rem' }}>✕</button>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
            <p>Your cart is empty</p>
            <button className="btn btn-secondary" onClick={onClose} style={{ marginTop: '1rem' }}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {items.map(item => (
                <div key={item.id} style={{
                  display: 'flex', gap: '1rem', alignItems: 'center',
                  padding: '0.75rem', borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)'
                }}>
                  <div style={{ fontSize: '2rem', width: 48, textAlign: 'center' }}>{item.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', fontFamily: 'var(--font-display)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.name}
                    </div>
                    <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.9rem' }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button className="btn btn-ghost" onClick={() => updateQty(item.id, item.qty - 1)}
                      style={{ padding: '0.2rem 0.5rem', fontSize: '1rem' }}>−</button>
                    <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                    <button className="btn btn-ghost" onClick={() => updateQty(item.id, item.qty + 1)}
                      style={{ padding: '0.2rem 0.5rem', fontSize: '1rem' }}>+</button>
                    <button className="btn" onClick={() => removeItem(item.id)}
                      style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem', background: 'rgba(255,86,112,0.1)', color: 'var(--error)', border: '1px solid rgba(255,86,112,0.2)' }}>
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                <span>VAT (18%)</span><span>${tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: '1.1rem', borderTop: '1px solid var(--border)', paddingTop: '0.6rem' }}>
                <span>Total</span>
                <span style={{ color: 'var(--accent-cyan)' }}>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Trust badge */}
            <div className="badge badge-secure" style={{ width: '100%', justifyContent: 'center', marginBottom: '0.75rem', padding: '0.5rem' }}>
              🔒 Secured by SmartTrade TCP — All transactions encrypted
            </div>

            {isAuthenticated ? (
              <button className="btn btn-primary" onClick={onCheckout}
                style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.85rem' }}>
                🛡️ Proceed to Secure Checkout
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => { onClose(); onShowAuth() }}
                style={{ width: '100%', justifyContent: 'center' }}>
                🔐 Sign In to Checkout
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
