import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, CheckCircle, Shield, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Orders() {
  const { orders } = useApp()

  if (!orders.length) return (
    <div className="page-wrap" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'70vh', textAlign:'center' }}>
      <div style={{ fontSize:'3.5rem', marginBottom:14, opacity:.4 }}>📦</div>
      <h2 style={{ fontFamily:'Syne', fontSize:'1.4rem', fontWeight:700, marginBottom:8 }}>No orders yet</h2>
      <p style={{ color:'var(--text-secondary)', marginBottom:22, fontSize:'0.9rem' }}>Complete a purchase and your orders will appear here</p>
      <Link to="/shop" className="btn btn-accent" style={{ padding:'10px 24px' }}>
        <ShoppingBag size={14}/> Start Shopping
      </Link>
    </div>
  )

  return (
    <div className="page-wrap" style={{ paddingTop:24 }}>
      <h1 style={{ fontFamily:'Syne', fontSize:'1.6rem', fontWeight:800, marginBottom:4 }}>Order History</h1>
      <p style={{ color:'var(--text-secondary)', fontSize:'0.87rem', marginBottom:24 }}>
        {orders.length} secure transaction{orders.length!==1?'s':''} · TCP verified
      </p>
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        {[...orders].reverse().map(order => (
          <div key={order.id} className="glass" style={{ padding:22, borderRadius:18 }}>
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between',
              flexWrap:'wrap', gap:10, marginBottom:16 }}>
              <div>
                <div style={{ fontFamily:'Syne', fontWeight:700, fontSize:'0.95rem', marginBottom:4 }}>{order.id}</div>
                <div style={{ display:'flex', gap:14, fontSize:'0.75rem', color:'var(--text-muted)', flexWrap:'wrap' }}>
                  <span style={{ display:'flex', alignItems:'center', gap:4 }}>
                    <Clock size={10}/> {new Date(order.timestamp).toLocaleString()}
                  </span>
                  <span style={{ display:'flex', alignItems:'center', gap:4 }}>
                    <Shield size={10}/> {order.deviceFP?.slice(0,14)}…
                  </span>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <span className="badge badge-ok">
                  <CheckCircle size={10}/> {order.status}
                </span>
                <span style={{ fontFamily:'Syne', fontWeight:800, fontSize:'1.05rem', color:'var(--ghost-0)' }}>
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </div>

            <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:14 }}>
              {order.items.map(item => (
                <div key={item.id} style={{ display:'flex', alignItems:'center', gap:7,
                  padding:'6px 11px', background:'var(--mid)', borderRadius:9 }}>
                  <span style={{ fontSize:'1.1rem' }}>{item.img}</span>
                  <div>
                    <div style={{ fontSize:'0.77rem', fontWeight:500, maxWidth:160,
                      whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{item.name}</div>
                    <div style={{ fontSize:'0.68rem', color:'var(--text-muted)' }}>×{item.qty} · ${(item.price*item.qty).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display:'flex', flexWrap:'wrap', gap:16, paddingTop:12,
              borderTop:'1px solid var(--card-border)', fontSize:'0.75rem', color:'var(--text-muted)' }}>
              <span><span style={{ color:'var(--accent)' }}>TXN: </span>{order.txId}</span>
              <span><span style={{ color:'var(--accent)' }}>Method: </span>{order.method==='card'?'💳 Card':'📱 M-Pesa'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
