import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, Sun, Moon, LogOut, User, Lock, Shield } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { theme, setTheme, user, logout, cartCount, trustScore } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  const links = user
    ? [{ to:'/shop', label:'Shop' }, { to:'/orders', label:'Orders' }]
    : []

  return (
    <nav style={{
      position:'sticky', top:0, zIndex:500,
      background:'rgba(13,15,15,0.9)',
      borderBottom:'1px solid var(--card-border)',
      backdropFilter:'blur(18px)',
    }}>
      <div style={{ maxWidth:1240, margin:'0 auto', padding:'0 20px',
        display:'flex', alignItems:'center', justifyContent:'space-between', height:60 }}>

        {/* Logo */}
        <Link to={user?'/shop':'/'} style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10 }}>
          <div style={{
            width:34, height:34, borderRadius:9,
            background:'linear-gradient(135deg, var(--surface), var(--accent-dim))',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:16, border:'1px solid var(--divider)',
          }}>🛡️</div>
          <div>
            <div style={{ fontFamily:'Syne', fontWeight:800, fontSize:'1rem', color:'var(--ghost-0)', lineHeight:1.1 }}>SmartTrade</div>
            <div style={{ fontSize:'0.6rem', color:'var(--accent)', letterSpacing:'0.12em', textTransform:'uppercase' }}>Africa · Secure</div>
          </div>
        </Link>

        {/* Right side */}
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{
              padding:'5px 13px', borderRadius:7, fontSize:'0.88rem', fontWeight:500,
              color: location.pathname.startsWith(l.to) ? 'var(--ghost-0)' : 'var(--text-secondary)',
              textDecoration:'none',
              background: location.pathname.startsWith(l.to) ? 'var(--mid)' : 'transparent',
              transition:'var(--t)',
            }}>{l.label}</Link>
          ))}

          {user && (
            <div style={{ display:'flex', alignItems:'center', gap:5, padding:'4px 10px',
              background:'rgba(106,173,138,0.1)', border:'1px solid rgba(106,173,138,0.18)',
              borderRadius:20, fontSize:'0.72rem', color:'var(--green)' }}>
              <Shield size={11}/> {trustScore}%
            </div>
          )}

          {user && (
            <Link to="/cart" style={{ position:'relative', padding:7, borderRadius:7,
              color:'var(--text-secondary)', textDecoration:'none', display:'flex', transition:'var(--t)' }}>
              <ShoppingCart size={18}/>
              {cartCount > 0 && (
                <span style={{
                  position:'absolute', top:1, right:1,
                  background:'var(--accent-dim)', color:'#fff',
                  fontSize:'0.62rem', fontWeight:700,
                  width:15, height:15, borderRadius:'50%',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>{cartCount}</span>
              )}
            </Link>
          )}

          {/* Theme toggle */}
          <button onClick={() => setTheme(t => t==='dark'?'light':'dark')}
            style={{ background:'transparent', border:'1px solid var(--card-border)',
              borderRadius:7, padding:6, cursor:'pointer', color:'var(--text-secondary)',
              display:'flex', transition:'var(--t)' }}>
            {theme==='dark' ? <Sun size={16}/> : <Moon size={16}/>}
          </button>

          {user ? (
            <>
              <Link to="/profile" style={{ display:'flex', alignItems:'center', gap:6,
                padding:'5px 11px', background:'var(--mid)', border:'1px solid var(--card-border)',
                borderRadius:8, textDecoration:'none', color:'var(--text-primary)', fontSize:'0.85rem' }}>
                <User size={13}/> {user.name.split(' ')[0]}
              </Link>
              <button onClick={() => { logout(); navigate('/login') }} className="btn btn-ghost"
                style={{ padding:'5px 11px', fontSize:'0.85rem' }}>
                <LogOut size={13}/>
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding:'6px 16px', fontSize:'0.85rem' }}>
              <Lock size={13}/> Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
