import React from 'react'

export default function AboutPage() {
  return (
    <div className="page" style={{ paddingTop: 90 }}>
      <div className="container" style={{ maxWidth: 800, paddingBottom: '4rem' }}>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          About SmartTrade Africa
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Course 428 — Trust Management in E-Commerce | Group Assignment 2
        </p>

        {/* Mission */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--accent-ghost)' }}>
            🎯 Our Mission
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            SmartTrade Africa Ltd is building Africa's most trusted e-commerce platform. We solve the core trust problems — fake accounts, payment fraud, identity theft — using Trusted Computing Platform (TCP) technologies, biometric authentication, and modern trust management principles.
          </p>
        </section>

        {/* TCP */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--accent-cyan)' }}>
            🛡️ Trusted Computing Platform (TCP)
          </h2>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {[
              ['Secure Session Management', 'JWT-like tokens with device fingerprinting. Sessions expire after 30 minutes of inactivity.'],
              ['Device Trust Verification', 'Each login records a device fingerprint. Mismatched devices trigger additional verification.'],
              ['Secure Token Handling', 'Payment tokens replace sensitive card data. No full card numbers ever stored (PCI-DSS).'],
              ['Trusted Login Validation', 'SHA-256 password hashing. Plaintext credentials never leave the client.'],
              ['Secure Communication', 'All channels protected by HTTPS/TLS 1.3. CSRF tokens protect all state-changing requests.'],
            ].map(([title, desc]) => (
              <div key={title} style={{ padding: '1rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-cyan)' }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem' }}>{title}</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TAM */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--accent-pink)' }}>
            📊 Technology Acceptance Model (TAM)
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1rem' }}>
            This application is designed around TAM principles to maximize adoption:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div style={{ padding: '1.25rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--accent-pink)' }}>Perceived Usefulness (PU)</h3>
              <ul style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.8, paddingLeft: '1.2rem' }}>
                <li>Fast one-click checkout</li>
                <li>Real-time payment confirmation</li>
                <li>Order tracking dashboard</li>
                <li>Smart product search</li>
              </ul>
            </div>
            <div style={{ padding: '1.25rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--accent-ghost)' }}>Perceived Ease of Use (PEOU)</h3>
              <ul style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.8, paddingLeft: '1.2rem' }}>
                <li>One-tap fingerprint login</li>
                <li>Clear navigation structure</li>
                <li>Simple 3-step checkout</li>
                <li>Mobile-responsive design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Privacy Policy */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--success)' }}>
            🔒 Privacy Policy
          </h2>
          <div style={{ padding: '1.5rem', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
            <p><strong>Data Collection:</strong> We collect only name, email, phone, and encrypted password. No plaintext credentials are stored.</p>
            <p style={{ marginTop: '0.75rem' }}><strong>Payment Data:</strong> Card numbers are tokenized immediately. We store only masked card numbers (e.g. **** **** **** 4242) and secure tokens. Full card data is never persisted.</p>
            <p style={{ marginTop: '0.75rem' }}><strong>Biometric Data:</strong> Biometric credentials are stored on your device via WebAuthn. SmartTrade never has access to your biometric data.</p>
            <p style={{ marginTop: '0.75rem' }}><strong>Your Rights:</strong> You may request deletion of your account and data at any time. We comply with applicable data protection regulations.</p>
            <p style={{ marginTop: '0.75rem' }}><strong>Cookies:</strong> We use session-only cookies for authentication. No tracking or advertising cookies.</p>
          </div>
        </section>

        {/* Security Certs */}
        <section>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--accent-ghost)' }}>
            🏆 Security & Compliance
          </h2>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {['🔒 HTTPS/TLS 1.3', '🛡️ PCI-DSS Tokenization', '👆 FIDO2 WebAuthn', '🔐 SHA-256 Hashing', '✅ GDPR Aligned', '🚫 XSS Protected', '🛡️ CSRF Tokens', '🔑 SQL Injection Prevention'].map(b => (
              <span key={b} className="badge badge-secure" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>{b}</span>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
