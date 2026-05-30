import React, { useState, useMemo } from 'react'
import { useCart }  from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { PRODUCTS, CATEGORIES } from '../data/products'

export default function ShopPage() {
  const { addItem }  = useCart()
  const { addToast } = useToast()

  const [category, setCategory] = useState('All')
  const [search,   setSearch]   = useState('')
  const [sortBy,   setSortBy]   = useState('default')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    let list = PRODUCTS
    if (category !== 'All') list = list.filter(p => p.category === category)
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    if (sortBy === 'price-asc')  list = [...list].sort((a,b) => a.price - b.price)
    if (sortBy === 'price-desc') list = [...list].sort((a,b) => b.price - a.price)
    if (sortBy === 'rating')     list = [...list].sort((a,b) => b.rating - a.rating)
    return list
  }, [category, search, sortBy])

  function handleAdd(product, e) {
    e?.stopPropagation()
    addItem(product)
    addToast(`${product.emoji} ${product.name} added to cart!`, 'success')
  }

  return (
    <div className="page" style={{ paddingTop: 90 }}>
      <div className="container">

        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800 }}>Shop</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {filtered.length} products — all transactions secured by SmartTrade TCP
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            className="input" placeholder="🔍 Search products..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: 260, flex: 1 }}
          />
          <select className="input" value={sortBy} onChange={e => setSortBy(e.target.value)}
            style={{ maxWidth: 180, cursor: 'pointer' }}>
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className="btn"
              style={{
                padding: '0.45rem 1.1rem', fontSize: '0.85rem', whiteSpace: 'nowrap',
                background: category === c ? 'var(--accent-ghost)' : 'var(--bg-elevated)',
                color: category === c ? '#fff' : 'var(--text-secondary)',
                border: `1px solid ${category === c ? 'var(--accent-ghost)' : 'var(--border-subtle)'}`,
              }}>
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <p>No products match your search.</p>
          </div>
        ) : (
          <div className="product-grid" style={{ marginBottom: '4rem' }}>
            {filtered.map(p => (
              <div key={p.id} className="product-card" onClick={() => setSelected(p)}>
                <div className="product-img">{p.emoji}</div>
                <div style={{ padding: '1rem' }}>
                  {p.badge && (
                    <span className="badge badge-ghost" style={{ marginBottom: '0.5rem', display: 'inline-flex', fontSize: '0.7rem' }}>{p.badge}</span>
                  )}
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem', lineHeight: 1.3 }}>{p.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>{p.category}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem', color: 'var(--accent-cyan)' }}>${p.price}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>⭐ {p.rating} ({p.reviews})</span>
                  </div>
                  <button className="btn btn-primary" onClick={e => handleAdd(p, e)}
                    style={{ width: '100%', justifyContent: 'center', padding: '0.5rem', fontSize: '0.85rem' }}>
                    + Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product detail modal */}
      {selected && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <div className="modal" style={{ maxWidth: 480 }}>
            <button className="btn btn-ghost" onClick={() => setSelected(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.3rem 0.6rem' }}>✕</button>

            <div style={{ fontSize: '5rem', textAlign: 'center', marginBottom: '1rem' }}>{selected.emoji}</div>
            {selected.badge && (
              <span className="badge badge-ghost" style={{ marginBottom: '0.75rem', display: 'inline-flex' }}>{selected.badge}</span>
            )}
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>{selected.name}</h2>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--accent-cyan)' }}>${selected.price}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>⭐ {selected.rating} · {selected.reviews} reviews</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem', fontSize: '0.9rem' }}>{selected.description}</p>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <span className="badge badge-info">{selected.category}</span>
              <span className="badge badge-secure">🔒 Secure Purchase</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selected.stock} in stock</span>
            </div>
            <button className="btn btn-primary" onClick={() => { handleAdd(selected); setSelected(null) }}
              style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }}>
              🛒 Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
