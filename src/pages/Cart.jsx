import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Lock, Shield } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal } = useApp()
  const navigate = useNavigate()

  if (!cart.length) return (
    <div className="page-wrap" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'70vh', textAlign:'center' }}>
      <div style={{ fontSize:'3.5rem', marginBottom:14, opacity:.4 }}>🛒</div>
      <h2 style={{ fontFamily:'Syne', fontSize:'1.4rem', fontWeight:700, marginBottom:8 }}>Cart is empty</h2>
      <p style={{ color:'var(--text-secondary)', marginBottom:22, fontSize:'0.9rem' }}>Head to the store and add some products</p>
      <Link to="/shop" className="btn btn-accent" style={{ padding:'10px 24px' }}>
        <ShoppingBag size={15}/> Browse Products
      </Link>
    </div>
  )

  const tax = cartTotal * 0.16
  const total = cartTotal + tax

  return (
    <div className="page-wrap" style={{ paddingTop:24 }}>
      <h1 style={{ fontFamily:'Syne', fontSize:'1.6rem', fontWeight:800, marginBottom:4 }}>Shopping Cart</h1>
      <p style={{ color:'var(--text-secondary)', fontSize:'0.87rem', marginBottom:24 }}>
        {cart.length} item{cart.length!==1?'s':''} — TCP session active
      </p>

      <div style={{ display:'grid', gridTemplateColumns:'1fr minmax(260px,320px)', gap:22, alignItems:'start' }}>
        {/* Items */}
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {cart.map(item => (
            <div key={item.id} className="glass" style={{ padding:16, borderRadius:16,
              display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ width:62, height:62, borderRadius:12, flexShrink:0,
                background:'linear-gradient(145deg, var(--dark), var(--panel))',
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem' }}>
                {item.img}
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:'0.68rem', color:'var(--accent)', marginBottom:2 }}>{item.brand}</div>
                <h3 style={{ fontFamily:'Syne', fontWeight:700, fontSize:'0.88rem', marginBottom:4,
                  whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{item.name}</h3>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  {/* Qty controls */}
                  <div style={{ display:'flex', alignItems:'center', gap:5,
                    background:'var(--mid)', borderRadius:7, padding:'3px 6px' }}>
                    <button onClick={()=>updateQty(item.id,item.qty-1)}
                      style={{ background:'none', border:'none', cursor:'pointer',
                        color:'var(--text-secondary)', display:'flex', padding:2 }}>
                      <Minus size={12}/>
                    </button>
                    <span style={{ fontSize:'0.85rem', fontWeight:600, minWidth:18, textAlign:'center' }}>{item.qty}</span>
                    <button onClick={()=>updateQty(item.id,item.qty+1)}
                      style={{ background:'none', border:'none', cursor:'pointer',
                        color:'var(--text-secondary)', display:'flex', padding:2 }}>
                      <Plus size={12}/>
                    </button>
                  </div>
                  <span style={{ fontFamily:'Syne', fontWeight:700, fontSize:'0.95rem', color:'var(--ghost-1)' }}>
                    ${(item.price*item.qty).toLocaleString()}
                  </span>
                </div>
              </div>
              <button onClick={()=>removeFromCart(item.id)}
                style={{ background:'rgba(184,106,106,0.1)', border:'1px solid rgba(184,106,106,0.18)',
                  borderRadius:8, padding:7, cursor:'pointer', color:'var(--red)',
                  display:'flex', flexShrink:0, transition:'var(--t)' }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(184,106,106,0.22)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(184,106,106,0.1)'}>
                <Trash2 size={14}/>
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="glass" style={{ padding:22, borderRadius:18, position:'sticky', top:72 }}>
          <h3 style={{ fontFamily:'Syne', fontWeight:700, fontSize:'1rem', marginBottom:18 }}>Order Summary</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:18 }}>
            <Row label="Subtotal" val={`$${cartTotal.toFixed(2)}`}/>
            <Row label="VAT (16%)" val={`$${tax.toFixed(2)}`}/>
            <div style={{ borderTop:'1px solid var(--card-border)', paddingTop:10 }}>
              <Row label="Total" val={`$${total.toFixed(2)}`} bold/>
            </div>
          </div>
          <div style={{ marginBottom:18 }}>
            {['🔒 SSL Encrypted Checkout','🛡️ TCP Session Verified','💳 PCI-DSS Compliant'].map((t,i)=>(
              <div key={i} style={{ fontSize:'0.75rem', color:'var(--green)',
                display:'flex', alignItems:'center', gap:6, marginBottom:5 }}>{t}</div>
            ))}
          </div>
          <button className="btn btn-accent" onClick={()=>navigate('/checkout')}
            style={{ width:'100%', justifyContent:'center', padding:12, fontSize:'0.9rem' }}>
            <Lock size={14}/> Secure Checkout <ArrowRight size={14}/>
          </button>
          <Link to="/shop" style={{ display:'block', textAlign:'center', marginTop:11,
            color:'var(--text-muted)', fontSize:'0.8rem', textDecoration:'none' }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

function Row({ label, val, bold }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between' }}>
      <span style={{ color:bold?'var(--text-primary)':'var(--text-secondary)',
        fontSize:bold?'0.95rem':'0.85rem', fontWeight:bold?600:400 }}>{label}</span>
      <span style={{ fontFamily:bold?'Syne':'DM Sans', fontWeight:bold?800:500,
        color:bold?'var(--ghost-0)':'var(--text-primary)', fontSize:bold?'1.05rem':'0.88rem' }}>{val}</span>
    </div>
  )
}
