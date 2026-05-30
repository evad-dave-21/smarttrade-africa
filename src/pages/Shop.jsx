import React, { useState, useMemo } from 'react'
import { ShoppingCart, Search, Star, SlidersHorizontal, Package, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'

const BADGE_STYLE = {
  'Best Seller': { bg:'rgba(184,154,90,0.15)',  color:'var(--amber)' },
  'Top Rated':   { bg:'rgba(106,173,138,0.15)', color:'var(--green)' },
  'New':         { bg:'rgba(106,144,173,0.15)', color:'var(--blue)' },
  'Sale':        { bg:'rgba(184,106,106,0.15)', color:'var(--red)' },
  'Gaming':      { bg:'rgba(138,180,180,0.15)', color:'var(--accent)' },
  'Hot':         { bg:'rgba(184,106,106,0.15)', color:'var(--red)' },
  'Pro':         { bg:'rgba(138,138,180,0.15)', color:'#a0a0d4' },
  'Audiophile':  { bg:'rgba(180,138,180,0.15)', color:'#c0a0c0' },
  'Creator':     { bg:'rgba(138,180,138,0.15)', color:'var(--green)' },
  'Best Starter':{ bg:'rgba(106,144,173,0.15)', color:'var(--blue)' },
  'Sold Out Soon':{ bg:'rgba(184,106,106,0.15)',color:'var(--red)' },
}

export default function Shop() {
  const { products, addToCart, user, trustScore } = useApp()
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('default')
  const [brand, setBrand] = useState('All')

  const categories = ['All', ...new Set(products.map(p=>p.cat))]
  const brands = ['All', ...new Set(products.map(p=>p.brand)).values()].slice(0,16)

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (p.name.toLowerCase().includes(search.toLowerCase()) ||
       p.brand.toLowerCase().includes(search.toLowerCase()) ||
       p.cat.toLowerCase().includes(search.toLowerCase())) &&
      (cat==='All' || p.cat===cat) &&
      (brand==='All' || p.brand===brand)
    )
    if (sort==='price-asc')  list = [...list].sort((a,b)=>a.price-b.price)
    if (sort==='price-desc') list = [...list].sort((a,b)=>b.price-a.price)
    if (sort==='rating')     list = [...list].sort((a,b)=>b.rating-a.rating)
    if (sort==='reviews')    list = [...list].sort((a,b)=>b.reviews-a.reviews)
    return list
  }, [products, search, cat, brand, sort])

  return (
    <div className="page-wrap" style={{ paddingTop:24 }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:12, marginBottom:24 }}>
        <div>
          <h1 style={{ fontFamily:'Syne', fontSize:'1.6rem', fontWeight:800, marginBottom:4 }}>
            <span className="ghost-text">SecureStore</span> Electronics
          </h1>
          <p style={{ color:'var(--text-secondary)', fontSize:'0.87rem' }}>
            {filtered.length} of {products.length} products · Welcome, {user?.name?.split(' ')[0]}
          </p>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:6, padding:'5px 12px',
          background:'rgba(106,173,138,0.08)', border:'1px solid rgba(106,173,138,0.16)',
          borderRadius:20, fontSize:'0.75rem', color:'var(--green)' }}>
          <Zap size={11}/> Trust {trustScore}% · TCP Active
        </div>
      </div>

      {/* Search + sort row */}
      <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:16 }}>
        <div style={{ position:'relative', flex:'1 1 220px' }}>
          <Search size={14} style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
          <input placeholder="Search products, brands…" value={search}
            onChange={e=>setSearch(e.target.value)} style={{ paddingLeft:32 }}/>
        </div>
        <select value={brand} onChange={e=>setBrand(e.target.value)} style={{ flex:'0 1 150px', fontSize:'0.85rem' }}>
          <option value="All">All Brands</option>
          {brands.filter(b=>b!=='All').map(b=><option key={b} value={b}>{b}</option>)}
        </select>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{ flex:'0 1 170px', fontSize:'0.85rem' }}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="reviews">Most Reviewed</option>
        </select>
      </div>

      {/* Category pills */}
      <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:24 }}>
        {categories.map(c => (
          <button key={c} onClick={()=>setCat(c)}
            style={{ padding:'5px 14px', borderRadius:20, border:'1px solid', cursor:'pointer',
              fontFamily:'DM Sans', fontSize:'0.8rem', fontWeight:500, transition:'var(--t)',
              background: cat===c ? 'var(--surface)' : 'transparent',
              borderColor: cat===c ? 'var(--ghost-3)' : 'var(--card-border)',
              color: cat===c ? 'var(--ghost-0)' : 'var(--text-secondary)' }}>
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text-muted)' }}>
          <Package size={36} style={{ marginBottom:12, opacity:0.4 }}/>
          <p style={{ fontSize:'0.9rem' }}>No products match your search</p>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))', gap:16 }}>
          {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={()=>addToCart(p)}/>)}
        </div>
      )}
    </div>
  )
}

function ProductCard({ product: p, onAdd }) {
  const [added, setAdded] = useState(false)
  const bs = p.badge ? BADGE_STYLE[p.badge] : null

  const handleAdd = () => {
    onAdd(); setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="glass" style={{ borderRadius:18, overflow:'hidden',
      display:'flex', flexDirection:'column', transition:'var(--t)',
      cursor:'default' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent-dim)'; e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='var(--shadow-accent)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='var(--card-border)'; e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none' }}>

      {/* Image area */}
      <div style={{ height:130, background:'linear-gradient(145deg, var(--dark), var(--panel))',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:'3.6rem', position:'relative', flexShrink:0 }}>
        {p.img}
        {bs && (
          <span style={{ position:'absolute', top:9, right:9, padding:'2px 9px',
            borderRadius:20, fontSize:'0.67rem', fontWeight:700,
            background:bs.bg, color:bs.color, border:`1px solid ${bs.color}33` }}>
            {p.badge}
          </span>
        )}
        {p.stock <= 5 && (
          <span style={{ position:'absolute', bottom:7, left:9, padding:'2px 8px',
            borderRadius:20, fontSize:'0.64rem', fontWeight:600,
            background:'rgba(184,106,106,0.2)', color:'var(--red)', border:'1px solid rgba(184,106,106,0.3)' }}>
            Only {p.stock} left
          </span>
        )}
        <span style={{ position:'absolute', bottom:7, right:9, fontSize:'0.62rem',
          color:'var(--green)', background:'rgba(106,173,138,0.1)',
          border:'1px solid rgba(106,173,138,0.2)', borderRadius:20, padding:'1px 7px' }}>
          🔒 Secure
        </span>
      </div>

      <div style={{ padding:15, flex:1, display:'flex', flexDirection:'column' }}>
        <div style={{ fontSize:'0.68rem', color:'var(--accent)', textTransform:'uppercase',
          letterSpacing:'0.07em', marginBottom:3 }}>{p.brand} · {p.cat}</div>
        <h3 style={{ fontFamily:'Syne', fontSize:'0.9rem', fontWeight:700,
          marginBottom:5, lineHeight:1.35, color:'var(--ghost-1)' }}>{p.name}</h3>
        <p style={{ color:'var(--text-muted)', fontSize:'0.76rem', lineHeight:1.55,
          flex:1, marginBottom:10, display:'-webkit-box',
          WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{p.desc}</p>

        {/* Rating */}
        <div style={{ display:'flex', alignItems:'center', gap:5, marginBottom:12 }}>
          <Star size={11} fill="var(--amber)" color="var(--amber)"/>
          <span style={{ fontSize:'0.78rem', fontWeight:600, color:'var(--ghost-2)' }}>{p.rating}</span>
          <span style={{ fontSize:'0.72rem', color:'var(--text-muted)' }}>({p.reviews.toLocaleString()})</span>
          <span style={{ marginLeft:'auto', fontSize:'0.72rem', color:'var(--text-muted)' }}>
            {p.stock > 5 ? `${p.stock} in stock` : `${p.stock} left!`}
          </span>
        </div>

        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ fontFamily:'Syne', fontSize:'1.2rem', fontWeight:800, color:'var(--ghost-0)' }}>
            ${p.price.toLocaleString()}
          </div>
          <button onClick={handleAdd}
            style={{ display:'flex', alignItems:'center', gap:6,
              padding:'7px 14px', borderRadius:9, border:'none', cursor:'pointer',
              fontFamily:'DM Sans', fontWeight:500, fontSize:'0.8rem', transition:'var(--t)',
              background: added ? 'rgba(106,173,138,0.2)' : 'var(--surface)',
              color: added ? 'var(--green)' : 'var(--ghost-1)',
              borderWidth:1, borderStyle:'solid',
              borderColor: added ? 'rgba(106,173,138,0.35)' : 'var(--divider)' }}>
            <ShoppingCart size={13}/>
            {added ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}
