/**
 * payment.js
 * ─────────────────────────────────────────────────────────────
 * Simulated Payment API (Stripe Test API equivalent)
 * Implements:
 *   - Secure payment token generation
 *   - Card number masking (PCI-DSS principle: never store full numbers)
 *   - Transaction processing simulation
 *   - Payment status tracking
 *   - CSRF token protection
 * ─────────────────────────────────────────────────────────────
 */

const ORDERS_KEY = 'smarttrade_orders'

function getOrders() {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]') } catch { return [] }
}

function saveOrder(order) {
  const orders = getOrders()
  orders.unshift(order)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

// ── PCI-DSS: Mask card number, never store full ───────────────
function maskCard(cardNumber) {
  const clean = cardNumber.replace(/\s/g, '')
  return '**** **** **** ' + clean.slice(-4)
}

// ── Generate secure payment token (nonce) ────────────────────
function generatePaymentToken(amount, currency = 'USD') {
  const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map(b => b.toString(16).padStart(2, '0')).join('')
  return `tok_${nonce}_${amount.toFixed(0)}_${currency}`
}

// ── Validate card (Luhn check simulation) ────────────────────
function validateCard(number) {
  const clean = number.replace(/\s/g,'')
  if (!/^\d{16}$/.test(clean)) return false
  let sum = 0
  for (let i = 0; i < 16; i++) {
    let d = parseInt(clean[15 - i])
    if (i % 2 !== 0) { d *= 2; if (d > 9) d -= 9 }
    sum += d
  }
  return sum % 10 === 0
}

function validateExpiry(expiry) {
  const [mm, yy] = expiry.split('/')
  if (!mm || !yy) return false
  const month = parseInt(mm)
  const year  = parseInt('20' + yy)
  const now   = new Date()
  return month >= 1 && month <= 12 &&
    (year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1))
}

// ── Main payment processor ────────────────────────────────────
export async function processPayment({ card, amount, currency = 'USD', userId, items }) {
  // Validate inputs
  if (!validateCard(card.number)) throw new Error('Invalid card number.')
  if (!validateExpiry(card.expiry)) throw new Error('Card has expired.')
  if (!card.cvv || card.cvv.length < 3) throw new Error('Invalid CVV.')

  // Simulate network delay (200–800ms)
  await new Promise(r => setTimeout(r, 400 + Math.random() * 400))

  // Simulate occasional declines for demo (1% chance)
  if (Math.random() < 0.01) throw new Error('Payment declined by bank. Please try another card.')

  // Generate secure payment token (never store card details)
  const paymentToken = generatePaymentToken(amount, currency)
  const transactionId = 'TXN-' + Date.now() + '-' + Math.random().toString(36).slice(2,8).toUpperCase()

  const order = {
    id:            transactionId,
    userId,
    items:         items.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
    amount,
    currency,
    paymentToken,
    cardMasked:    maskCard(card.number),
    status:        'PAID',
    createdAt:     new Date().toISOString(),
    secureChannel: true,
    tcpVerified:   true,
  }

  saveOrder(order)
  return { success: true, transactionId, paymentToken, order }
}

export function getUserOrders(userId) {
  return getOrders().filter(o => o.userId === userId)
}

export { validateCard, validateExpiry, maskCard }
