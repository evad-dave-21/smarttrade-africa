import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Fingerprint, Lock, Shield, CheckCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

const STEPS = ['Payment', 'Biometric', 'Processing', 'Done']

export default function Checkout() {
  const { cart, cartTotal, processPayment, user, notify, webauthn } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [method, setMethod] = useState('card')
  const [order, setOrder] = useState(null)
  const [cardNum, setCardNum] = useState('4242 4242 4242 4242')
  const [cardName, setCardName] = useState(user?.name||'')
  const [expiry, setExpiry] = useState('12/26')
  const [cvv, setCvv] = useState('123')
  const [bioState, setBioState] = useState('idle')
  const [processingStep, setProcessingStep] = useState(0)

  const tax = cartTotal * 0.16
  const total = cartTotal + tax

  const fmt = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()

  const runBiometric = async () => {
    setBioState('scanning')
    try {
      if (webauthn.supported() && user?.biometricEnabled) {
        await webauthn.authenticate(user.biometricCredId)
      } else {
        await new Promise(r => setTimeout(r, 1800)) // graceful sim for demo
      }
      setBioState('success')
      setTimeout(() => runPayment(), 600)
    } catch (err) {
      setBioState('error')
      notify('Biometric failed — ' + err.message, 'error')
      setTimeout(() => setBioState('idle'), 3000)
    }
  }

  const runPayment = async () => {
    setStep(2)
    const msgs = [
      'Encrypting transaction data…',
      'Verifying device trust token…',
      'Connecting to payment gateway…',
      'Confirming transaction…',
    ]
    for (let i = 0; i < msgs.length; i++) {
      setProcessingStep(i)
      await new Promise(r => setTimeout(r, 580))
    }
    try {
      const result = await processPayment({ method })
      setOrder(result); setStep(3)
    } catch (err) {
      notify(err.message, 'error'); setStep(0)
    }
  }

  if (!cart.length && step !== 3) { navigate('/shop'); return null }

  const Stepper = () => (
    <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:28 }}>
      {STEPS.map((s,i) => (
        <React.Fragment key={i}>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <div style={{ width:24, height:24, borderRadius:'50%', display:'flex',
              alignItems:'center', justifyContent:'center', fontSize:'0.7rem', fontWeight:700,
              background: step>i ? 'var(--green)' : step===i ? 'var(--surface)' : 'var(--mid)',
              color: step>=i ? 'var(--ghost-0)' : 'var(--text-muted)',
              border: step===i ? '1px solid var(--accent-dim)' : '1px solid transparent',
              transition:'var(--t)' }}>
              {step>i ? <CheckCircle size={13}/> : i+1}
            </div>
            <span style={{ fontSize:'0.75rem',
              color:step===i?'var(--ghost-1)':'var(--text-muted)',
              display: window.innerWidth<500 ? 'none':'block' }}>{s}</span>
          </div>
          {i<3 && <div style={{ flex:1, height:1, transition:'var(--t)',
            background:step>i?'var(--green)':'var(--rim)' }}/>}
        </React.Fragment>
      ))}
    </div>
  )

  const Summary = () => (
    <div className="glass" style={{ padding:20, borderRadius:16, position:'sticky', top:72 }}>
      <h3 style={{ fontFamily:'Syne', fontWeight:700, fontSize:'0.92rem', marginBottom:14 }}>Order Summary</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:14 }}>
        {cart.map(i => (
          <div key={i.id} style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem' }}>
            <span style={{ color:'var(--text-secondary)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:160 }}>{i.name} ×{i.qty}</span>
            <span style={{ fontWeight:500 }}>${(i.price*i.qty).toLocaleString()}</span>
          </div>
        ))}
        <div style={{ borderTop:'1px solid var(--card-border)', paddingTop:8 }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem', marginBottom:4 }}>
            <span style={{ color:'var(--text-secondary)' }}>VAT 16%</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontFamily:'Syne', fontWeight:700 }}>Total</span>
            <span style={{ fontFamily:'Syne', fontWeight:800, color:'var(--ghost-0)', fontSize:'1.05rem' }}>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      <div style={{ padding:10, background:'rgba(106,173,138,0.07)',
        border:'1px solid rgba(106,173,138,0.15)', borderRadius:9 }}>
        <div style={{ fontSize:'0.72rem', color:'var(--green)', display:'flex', alignItems:'center', gap:6, marginBottom:3 }}>
          <Shield size={11}/> SmartTrade TCP Secured
        </div>
        <div style={{ fontSize:'0.7rem', color:'var(--text-muted)', lineHeight:1.5 }}>
          256-bit AES encryption · device trust verified
        </div>
      </div>
    </div>
  )

  return (
    <div className="page-wrap" style={{ paddingTop:24 }}>
      <h1 style={{ fontFamily:'Syne', fontSize:'1.6rem', fontWeight:800, marginBottom:20 }}>Secure Checkout</h1>
      <Stepper/>

      {/* STEP 3 — Success */}
      {step === 3 && (
        <div style={{ maxWidth:500, margin:'0 auto', textAlign:'center' }}>
          <div className="glass" style={{ padding:40, borderRadius:22 }}>
            <div style={{ fontSize:'3.5rem', marginBottom:16 }}>🎉</div>
            <h2 style={{ fontFamily:'Syne', fontSize:'1.5rem', fontWeight:800,
              color:'var(--green)', marginBottom:10 }}>Payment Confirmed!</h2>
            <p style={{ color:'var(--text-secondary)', marginBottom:24, fontSize:'0.9rem' }}>
              Your order is placed and secured on the TCP ledger.
            </p>
            <div style={{ background:'var(--mid)', borderRadius:12, padding:16,
              textAlign:'left', marginBottom:22 }}>
              {[
                ['Order ID', order?.id],
                ['Transaction', order?.txId],
                ['Amount', `$${order?.total.toFixed(2)}`],
                ['Status', '✅ Confirmed'],
                ['Device', '🛡️ TCP Verified'],
              ].map(([k,v],i) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between',
                  fontSize:'0.82rem', padding:'5px 0',
                  borderBottom: i<4 ? '1px solid var(--card-border)' : 'none' }}>
                  <span style={{ color:'var(--text-muted)' }}>{k}</span>
                  <span style={{ fontWeight:500 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
              <button className="btn btn-accent" onClick={()=>navigate('/orders')} style={{ padding:'10px 20px' }}>
                View Orders
              </button>
              <button className="btn btn-ghost" onClick={()=>navigate('/shop')} style={{ padding:'10px 20px' }}>
                Shop More
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2 — Processing */}
      {step === 2 && (
        <div style={{ maxWidth:440, margin:'0 auto', textAlign:'center' }}>
          <div className="glass" style={{ padding:44, borderRadius:22 }}>
            <div style={{ fontSize:'3rem', marginBottom:18, animation:'spin 2s linear infinite', display:'inline-block' }}>⚙️</div>
            <h2 style={{ fontFamily:'Syne', fontSize:'1.2rem', fontWeight:700, marginBottom:8 }}>Processing Payment</h2>
            <p style={{ color:'var(--text-secondary)', fontSize:'0.85rem', marginBottom:22 }}>
              Communicating securely with payment gateway…
            </p>
            {['Encrypting transaction data','Verifying device trust token','Connecting to payment API','Confirming transaction'].map((msg,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'7px 0',
                borderBottom:'1px solid var(--card-border)', fontSize:'0.8rem',
                color: i<=processingStep ? 'var(--green)' : 'var(--text-muted)' }}>
                {i<processingStep ? <CheckCircle size={12}/> :
                 i===processingStep ? <div style={{ width:12, height:12, borderRadius:'50%', border:'2px solid var(--accent)', borderTopColor:'transparent', animation:'spin 0.8s linear infinite', flexShrink:0 }}/> :
                 <div style={{ width:12, height:12, borderRadius:'50%', border:'2px solid var(--rim)', flexShrink:0 }}/>}
                {msg}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEPS 0 & 1 — Payment + Biometric */}
      {step < 2 && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr minmax(240px,300px)', gap:22, alignItems:'start' }}>
          <div>
            {/* STEP 0 — Payment details */}
            {step === 0 && (
              <div className="glass" style={{ padding:26, borderRadius:20 }}>
                <h3 style={{ fontFamily:'Syne', fontWeight:700, marginBottom:18 }}>Payment Method</h3>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:22 }}>
                  {[{id:'card',label:'Card',icon:'💳'},{id:'mpesa',label:'M-Pesa',icon:'📱'}].map(m=>(
                    <button key={m.id} onClick={()=>setMethod(m.id)}
                      style={{ padding:14, borderRadius:12, border:`1px solid`,
                        borderColor:method===m.id?'var(--accent-dim)':'var(--card-border)',
                        background:method===m.id?'rgba(138,180,180,0.1)':'transparent',
                        cursor:'pointer', display:'flex', flexDirection:'column',
                        alignItems:'center', gap:6, transition:'var(--t)' }}>
                      <span style={{ fontSize:'1.7rem' }}>{m.icon}</span>
                      <span style={{ fontSize:'0.8rem', fontWeight:500, color:'var(--text-primary)' }}>{m.label}</span>
                    </button>
                  ))}
                </div>

                {method==='card' ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                    <div>
                      <label>Card Number</label>
                      <input value={cardNum} onChange={e=>setCardNum(fmt(e.target.value))} maxLength={19}/>
                    </div>
                    <div>
                      <label>Cardholder Name</label>
                      <input value={cardName} onChange={e=>setCardName(e.target.value)}/>
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                      <div><label>Expiry (MM/YY)</label><input value={expiry} onChange={e=>setExpiry(e.target.value)} placeholder="12/26"/></div>
                      <div><label>CVV</label><input type="password" maxLength={4} value={cvv} onChange={e=>setCvv(e.target.value)}/></div>
                    </div>
                    <div style={{ padding:'8px 12px', background:'rgba(106,173,138,0.07)',
                      border:'1px solid rgba(106,173,138,0.18)', borderRadius:9,
                      fontSize:'0.75rem', color:'var(--green)', display:'flex', alignItems:'center', gap:6 }}>
                      <Lock size={11}/> Stripe Test Mode · Card data not stored
                    </div>
                  </div>
                ) : (
                  <div>
                    <label>M-Pesa Phone Number</label>
                    <input placeholder="+255 7XX XXX XXX" defaultValue="+255 712 345 678"/>
                    <p style={{ color:'var(--text-muted)', fontSize:'0.78rem', marginTop:7 }}>
                      You'll receive an STK push prompt to authorise payment.
                    </p>
                  </div>
                )}

                <button className="btn btn-primary" onClick={()=>setStep(1)}
                  style={{ width:'100%', justifyContent:'center', padding:12, marginTop:20 }}>
                  <Fingerprint size={14}/> Continue to Biometric Verification
                </button>
              </div>
            )}

            {/* STEP 1 — Biometric */}
            {step === 1 && (
              <div className="glass" style={{ padding:36, borderRadius:20, textAlign:'center' }}>
                <h3 style={{ fontFamily:'Syne', fontWeight:700, fontSize:'1.15rem', marginBottom:8 }}>
                  Biometric Verification
                </h3>
                <p style={{ color:'var(--text-secondary)', marginBottom:28, fontSize:'0.87rem', lineHeight:1.65 }}>
                  Confirm your identity to authorise payment of{' '}
                  <strong style={{ color:'var(--ghost-0)' }}>${total.toFixed(2)}</strong>
                </p>

                <button onClick={runBiometric} disabled={bioState==='scanning'}
                  style={{ background:'none', border:'none', cursor:'pointer', display:'block',
                    margin:'0 auto 14px', fontSize:'4.5rem', transition:'var(--t)',
                    animation: bioState==='scanning' ? 'shimmer 0.9s ease-in-out infinite' : 'float 3.5s ease-in-out infinite',
                    filter: bioState==='success'?'brightness(1.4)':bioState==='error'?'saturate(0)':'none' }}>
                  {bioState==='success'?'✅':bioState==='error'?'❌':'🫆'}
                </button>

                <p style={{ fontSize:'0.82rem', marginBottom:22, minHeight:20,
                  color: bioState==='error'?'var(--red)':bioState==='success'?'var(--green)':'var(--text-secondary)' }}>
                  {bioState==='idle'     && 'Tap the fingerprint to authenticate with your device'}
                  {bioState==='scanning' && 'Waiting for biometric confirmation…'}
                  {bioState==='success'  && 'Identity confirmed!'}
                  {bioState==='error'    && 'Authentication failed — tap to retry'}
                </p>

                <button className="btn btn-accent" onClick={runBiometric} disabled={bioState==='scanning'}
                  style={{ padding:'12px 28px', justifyContent:'center' }}>
                  <Fingerprint size={15}/>
                  {bioState==='scanning' ? 'Authenticating…' : 'Authenticate & Pay'}
                </button>

                {!webauthn.supported() || !user?.biometricEnabled ? (
                  <p style={{ marginTop:12, fontSize:'0.72rem', color:'var(--amber)', lineHeight:1.5 }}>
                    ⚠️ Biometric unavailable — demo mode active. Tap to proceed.
                  </p>
                ) : (
                  <p style={{ marginTop:12, fontSize:'0.72rem', color:'var(--text-muted)', lineHeight:1.5 }}>
                    WebAuthn · Your biometric data never leaves your device
                  </p>
                )}

                <button className="btn btn-ghost" onClick={()=>setStep(0)}
                  style={{ marginTop:10, width:'100%', justifyContent:'center', fontSize:'0.82rem' }}>
                  ← Back to Payment
                </button>
              </div>
            )}
          </div>
          <Summary/>
        </div>
      )}
    </div>
  )
}
