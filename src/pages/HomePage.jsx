import React from 'react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { PRODUCTS } from '../data/products'

export default function HomePage({ setPage, onShowAuth, isAuthenticated }) {
  const { addItem } = useCart()
  const { addToast } = useToast()

  const featured = PRODUCTS.slice(0, 4)

  function handleAdd(product) {
    addItem(product)
    addToast(`${product.emoji} ${product.name} added to cart!`, 'success')
  }

  return (
    <div className="page">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ padding: '4rem 0 5rem', textAlign: 'center', position: 'relative' }}>
        <div className="container">

          {/* Trust badge strip */}
          <div style={{ display: 'inline-flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span className="badge badge-secure">🔒 SSL Secured</span>
            <span className="badge badge-info">🛡️ TCP Protected</span>
            <span className="badge badge-ghost">👆 Biometric Auth</span>
            <span className="badge badge-warning">⚡ Instant Payments</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 6vw, 4rem)',
            fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem',
            background: 'linear-gradient(135deg, var(--text-primary) 30%, var(--accent-ghost) 60%, var(--accent-cyan) 90%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Shop Africa's Most<br />Trusted E-Commerce
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: 520, margin: '0 auto 2rem' }}>
            Military-grade security meets seamless shopping. Fingerprint authentication, encrypted payments, and verified transactions — all in one platform.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setPage('shop')}
              style={{ fontSize: '1rem', padding: '0.85rem 2rem' }}>
              🛍️ Shop Now
            </button>
            {!isAuthenticated && (
              <button className="btn btn-secondary" onClick={onShowAuth}
                style={{ fontSize: '1rem', padding: '0.85rem 2rem' }}>
                🔐 Create Account
              </button>
            )}
          </div>
        </div>

        {/* Decorative glowing orbs */}
        <div style={{
          position: 'absolute', top: '20%', left: '5%', width: 300, height: 300,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,106,247,0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '5%', width: 250, height: 250,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,212,0.07) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section style={{ padding: '2rem 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
            {[
              { value: '50K+', label: 'Happy Customers', icon: '😊' },
              { value: '99.9%', label: 'Uptime SLA', icon: '⚡' },
              { value: '256-bit', label: 'Encryption', icon: '🔒' },
              { value: '0', label: 'Security Breaches', icon: '🛡️' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--accent-ghost)' }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────── */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <div>
              <div style={{ color: 'var(--accent-ghost)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                ✦ Featured
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>Trending Products</h2>
            </div>
            <button className="btn btn-secondary" onClick={() => setPage('shop')}>View All →</button>
          </div>

          <div className="product-grid">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} onAdd={handleAdd} onClick={() => setPage('shop')} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY FEATURES (TAM: Perceived Usefulness) ────── */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Why Us</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>Built for Trust</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>TAM-aligned: Perceived Usefulness + Perceived Ease of Use</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '🔐', title: 'Biometric Auth', desc: 'WebAuthn FIDO2 fingerprint authentication. Your face or fingerprint is your password.' },
              { icon: '🛡️', title: 'Trusted Computing', desc: 'TCP session tokens and device verification prevent unauthorized access.' },
              { icon: '💳', title: 'Secure Payments', desc: 'PCI-DSS tokenized payments. Card numbers are never stored — only secure tokens.' },
              { icon: '🔒', title: 'End-to-End Encryption', desc: 'All data encrypted in transit (TLS 1.3) and at rest with AES-256.' },
              { icon: '🕵️', title: 'Fraud Detection', desc: 'Real-time transaction monitoring flags suspicious activity instantly.' },
              { icon: '✅', title: 'Privacy First', desc: 'GDPR-aligned data handling. You control your data. Full transparency.' },
            ].map(f => (
              <div key={f.title} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.4rem', fontSize: '1rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UTAUT SOCIAL PROOF ───────────────────────────────── */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ color: 'var(--accent-pink)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Social Influence</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>What Customers Say</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {[
              { name: 'Amina Hassan', loc: 'Dar es Salaam', text: 'The fingerprint login is incredibly fast. I feel completely safe shopping here!', rating: 5 },
              { name: 'Kwame Osei', loc: 'Accra', text: 'Finally an African e-commerce platform that takes security seriously. My go-to store!', rating: 5 },
              { name: 'Fatima Al-Rashid', loc: 'Nairobi', text: 'Payment confirmation was instant. Trust badges gave me confidence to complete my first order.', rating: 5 },
            ].map(r => (
              <div key={r.name} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.75rem' }}>
                  {'⭐'.repeat(r.rating)}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1rem', fontStyle: 'italic' }}>
                  "{r.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-ghost), var(--accent-cyan))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '0.85rem'
                  }}>{r.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', fontFamily: 'var(--font-display)' }}>{r.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST BAR / FOOTER ───────────────────────────────── */}
      <div className="trust-bar">
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          {['🔒 HTTPS Secured', '🛡️ TCP Verified', '💳 PCI-DSS', '🔐 SHA-256 Encrypted', '👆 WebAuthn FIDO2', '✅ GDPR Compliant'].map(t => (
            <span key={t} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product: p, onAdd, onClick }) {
  return (
    <div className="product-card" onClick={() => onAdd(p)}>
      <div className="product-img">{p.emoji}</div>
      <div style={{ padding: '1rem' }}>
        {p.badge && <span className="badge badge-ghost" style={{ marginBottom: '0.5rem', display: 'inline-flex' }}>{p.badge}</span>}
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.3rem', lineHeight: 1.3 }}>{p.name}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{p.category}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-cyan)' }}>
            ${p.price}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>⭐ {p.rating}</span>
        </div>
      </div>
    </div>
  )
}
