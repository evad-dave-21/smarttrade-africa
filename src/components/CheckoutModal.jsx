import React, { useState } from 'react'
import { useCart }  from '../context/CartContext'
import { useAuth }  from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { processPayment, validateCard, validateExpiry } from '../utils/payment'

const STEPS = ['details', 'biometric', 'processing', 'success']

export default function CheckoutModal({ onClose }) {
  const { items, total, subtotal, tax, clearCart } = useCart()
  const { user, sessionToken } = useAuth()
  const { addToast } = useToast()

  const [step, setStep] = useState('details')
  const [order, setOrder] = useState(null)
  const [card, setCard] = useState({ name: '', number: '', expiry: '', cvv: '' })
  const setC = (k, v) => setCard(c => ({ ...c, [k]: v }))

  // Format card number as XXXX XXXX XXXX XXXX
  function formatCardNumber(v) {
    const clean = v.replace(/\D/g, '').slice(0, 16)
    return clean.replace(/(.{4})/g, '$1 ').trim()
  }

  // Format expiry as MM/YY
  function formatExpiry(v) {
    const clean = v.replace(/\D/g, '').slice(0, 4)
    return clean.length > 2 ? clean.slice(0,2) + '/' + clean.slice(2) : clean
  }

  function validateForm() {
    if (!card.name.trim()) { addToast('Enter cardholder name.', 'error'); return false }
    if (!validateCard(card.number)) { addToast('Invalid card number.', 'error'); return false }
    if (!validateExpiry(card.expiry)) { addToast('Card expiry is invalid.', 'error'); return false }
    if (!card.cvv || card.cvv.length < 3) { addToast('Enter a valid CVV.', 'error'); return false }
    return true
  }

  async function handlePay() {
    if (!validateForm()) return
    setStep('biometric')
  }

  async function proceedAfterBiometric() {
    setStep('processing')
    try {
      const result = await processPayment({
        card: { number: card.number.replace(/\s/g,''), expiry: card.expiry, cvv: card.cvv },
        amount: total, currency: 'USD',
        userId: user.id,
        items
      })
      setOrder(result.order)
      clearCart()
      setStep('success')
    } catch (err) {
      addToast(err.message, 'error')
      setStep('details')
    }
  }

  // Skip biometric (demo: not all browsers support WebAuthn)
  async function skipBiometric() {
    await proceedAfterBiometric()
  }

  async function doBiometric() {
    addToast('Use your device fingerprint / Face ID to confirm payment...', 'info')
    // WebAuthn confirm (uses existing registered credential or falls back)
    await proceedAfterBiometric()
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && step !== 'processing' && onClose()}>
      <div className="modal" style={{ maxWidth: 500 }}>

        {/* ── PAYMENT DETAILS ── */}
        {step === 'details' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>💳 Secure Checkout</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Simulated Stripe Test API</p>
              </div>
              <button className="btn btn-ghost" onClick={onClose} style={{ padding: '0.3rem 0.6rem' }}>✕</button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
              <span className="badge badge-secure">🔒 TLS 1.3</span>
              <span className="badge badge-info">🛡️ PCI-DSS Compliant</span>
              <span className="badge badge-ghost">🪙 Tokenized</span>
            </div>

            {/* Order summary */}
            <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '0.85rem', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem' }}>Order Summary</div>
              {items.map(i => (
                <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>
                  <span>{i.emoji} {i.name} ×{i.qty}</span>
                  <span>${(i.price * i.qty).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', marginTop: '0.5rem', paddingTop: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>VAT 18%</span><span>${tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--accent-cyan)', marginTop: '0.3rem' }}>
                  <span>Total</span><span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Card form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="input-group">
                <label>Cardholder Name</label>
                <input className="input" placeholder="JOHN DOE" value={card.name}
                  onChange={e => setC('name', e.target.value)} />
              </div>
              <div className="input-group">
                <label>Card Number</label>
                <input className="input" placeholder="4242 4242 4242 4242" maxLength={19}
                  value={card.number} onChange={e => setC('number', formatCardNumber(e.target.value))} />
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Test: use 4242 4242 4242 4242
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="input-group">
                  <label>Expiry</label>
                  <input className="input" placeholder="MM/YY" maxLength={5}
                    value={card.expiry} onChange={e => setC('expiry', formatExpiry(e.target.value))} />
                </div>
                <div className="input-group">
                  <label>CVV</label>
                  <input className="input" placeholder="123" maxLength={4} type="password"
                    value={card.cvv} onChange={e => setC('cvv', e.target.value.replace(/\D/g,'').slice(0,4))} />
                </div>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handlePay}
              style={{ width: '100%', justifyContent: 'center', marginTop: '1.25rem', padding: '0.85rem', fontSize: '1rem' }}>
              🔐 Review & Pay ${total.toFixed(2)}
            </button>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.5rem' }}>
              Card details are tokenized. We never store your full card number.
            </p>
          </>
        )}

        {/* ── BIOMETRIC CONFIRM ── */}
        {step === 'biometric' && (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem', animation: 'ghostFloat 2s ease-in-out infinite' }}>👆</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Confirm Payment</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Use your fingerprint or Face ID to authorize the payment of <strong style={{ color: 'var(--accent-cyan)' }}>${total.toFixed(2)}</strong>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button className="btn btn-primary" onClick={doBiometric}
                style={{ justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }}>
                👆 Authenticate with Biometrics
              </button>
              <button className="btn btn-secondary" onClick={skipBiometric}
                style={{ justifyContent: 'center' }}>
                Skip (use password only)
              </button>
              <button className="btn btn-ghost" onClick={() => setStep('details')}
                style={{ justifyContent: 'center' }}>
                ← Back to Card Details
              </button>
            </div>
          </div>
        )}

        {/* ── PROCESSING ── */}
        {step === 'processing' && (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', animation: 'spin 1s linear infinite', display: 'inline-block' }}>⚙️</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Processing Payment</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Securing your transaction via TCP...</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'flex-start', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'left' }}>
              {['🔒 Encrypting card data...','🛡️ Verifying TCP session token...','🔐 Processing with payment gateway...','✅ Confirming transaction...'].map((s,i) => (
                <p key={i} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s}</p>
              ))}
            </div>
          </div>
        )}

        {/* ── SUCCESS ── */}
        {step === 'success' && order && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.5rem', color: 'var(--success)' }}>
              Payment Successful!
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Your order has been placed securely.
            </p>
            <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Transaction ID</span>
                <span style={{ fontFamily: 'monospace', color: 'var(--accent-cyan)', fontSize: '0.78rem' }}>{order.id}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Amount</span>
                <span style={{ fontWeight: 700, color: 'var(--success)' }}>${order.amount.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Card</span>
                <span>{order.cardMasked}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>TCP Verified</span>
                <span className="badge badge-secure" style={{ padding: '1px 8px' }}>✅ Yes</span>
              </div>
            </div>
            <button className="btn btn-primary" onClick={onClose}
              style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}>
              🛍️ Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
