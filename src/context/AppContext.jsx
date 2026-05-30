import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

/* ══════════════════════════════════════════
   PRODUCT CATALOG — 56 real electronics
══════════════════════════════════════════ */
const PRODUCTS = [
  // ── Laptops ──
  { id:1,  cat:'Laptops',      name:'Apple MacBook Pro 16" M3 Max',      brand:'Apple',    price:3499, rating:4.9, reviews:2841, stock:8,  img:'💻', badge:'Best Seller', desc:'M3 Max chip, 36GB unified memory, 1TB SSD, Liquid Retina XDR display, 22-hr battery.' },
  { id:2,  cat:'Laptops',      name:'Dell XPS 15 OLED 2024',             brand:'Dell',     price:1899, rating:4.8, reviews:1633, stock:14, img:'💻', badge:'Top Rated',   desc:'Intel Core Ultra 9, 32GB DDR5, RTX 4070, 3.5K OLED touch display, 86Wh battery.' },
  { id:3,  cat:'Laptops',      name:'Lenovo ThinkPad X1 Carbon Gen 12',  brand:'Lenovo',   price:1649, rating:4.7, reviews:988,  stock:20, img:'💻', badge:null,          desc:'Intel Core Ultra 7, 32GB LPDDR5, 1TB SSD, 14" IPS 2.8K display, 57Wh battery.' },
  { id:4,  cat:'Laptops',      name:'ASUS ROG Zephyrus G14 2024',        brand:'ASUS',     price:1799, rating:4.8, reviews:1204, stock:11, img:'💻', badge:'Gaming',       desc:'AMD Ryzen 9 8945HS, RTX 4070, 32GB DDR5, 1TB SSD, 2.5K 165Hz OLED display.' },
  { id:5,  cat:'Laptops',      name:'Microsoft Surface Pro 10',          brand:'Microsoft',price:1299, rating:4.6, reviews:742,  stock:18, img:'💻', badge:'New',          desc:'Intel Core Ultra 5, 16GB RAM, 512GB SSD, 13" PixelSense 2880×1920 touchscreen.' },
  { id:6,  cat:'Laptops',      name:'HP Spectre x360 14 2024',           brand:'HP',       price:1549, rating:4.7, reviews:876,  stock:15, img:'💻', badge:null,          desc:'Intel Core Ultra 7, 32GB LPDDR5, 2TB SSD, 2.8K OLED 120Hz, 2-in-1 convertible.' },

  // ── Smartphones ──
  { id:7,  cat:'Smartphones',  name:'Apple iPhone 16 Pro Max',           brand:'Apple',    price:1199, rating:4.9, reviews:5621, stock:30, img:'📱', badge:'Best Seller', desc:'A18 Pro chip, titanium frame, 48MP Fusion camera, 6.9" ProMotion XDR, Action button.' },
  { id:8,  cat:'Smartphones',  name:'Samsung Galaxy S24 Ultra',          brand:'Samsung',  price:1299, rating:4.8, reviews:4412, stock:25, img:'📱', badge:'Top Rated',   desc:'Snapdragon 8 Gen 3, 200MP camera, built-in S Pen, 6.8" QHD+ Dynamic AMOLED 2X.' },
  { id:9,  cat:'Smartphones',  name:'Google Pixel 9 Pro XL',             brand:'Google',   price:1099, rating:4.8, reviews:2198, stock:22, img:'📱', badge:'New',          desc:'Google Tensor G4, 50MP camera with AI features, 6.8" LTPO OLED, 7 years updates.' },
  { id:10, cat:'Smartphones',  name:'OnePlus 12 5G',                     brand:'OnePlus',  price:799,  rating:4.7, reviews:1876, stock:35, img:'📱', badge:'Sale',         desc:'Snapdragon 8 Gen 3, 50MP Hasselblad camera, 100W SUPERVOOC charging, 6.82" AMOLED.' },
  { id:11, cat:'Smartphones',  name:'Sony Xperia 1 VI',                  brand:'Sony',     price:1299, rating:4.6, reviews:934,  stock:12, img:'📱', badge:null,          desc:'Snapdragon 8 Gen 3, 52MP telephoto, 6.5" 4K HDR OLED, 3.5mm jack, 5000mAh.' },
  { id:12, cat:'Smartphones',  name:'Xiaomi 14 Ultra',                   brand:'Xiaomi',   price:999,  rating:4.7, reviews:1543, stock:18, img:'📱', badge:'Top Rated',   desc:'Snapdragon 8 Gen 3, Leica Summilux quad camera, 90W wireless charging, 6.73" AMOLED.' },

  // ── Audio ──
  { id:13, cat:'Audio',        name:'Sony WH-1000XM5',                   brand:'Sony',     price:349,  rating:4.8, reviews:8923, stock:45, img:'🎧', badge:'Best Seller', desc:'Industry-leading ANC, 30hr battery, multipoint, LDAC hi-res audio, foldable design.' },
  { id:14, cat:'Audio',        name:'Apple AirPods Pro 2nd Gen',         brand:'Apple',    price:249,  rating:4.8, reviews:7612, stock:60, img:'🎧', badge:'Top Rated',   desc:'H2 chip, Adaptive Audio, Personalised Spatial Audio, USB-C, 30hrs total battery.' },
  { id:15, cat:'Audio',        name:'Bose QuietComfort Ultra Headphones', brand:'Bose',    price:429,  rating:4.7, reviews:3241, stock:28, img:'🎧', badge:null,          desc:'Immersive Audio, CustomTune tech, 24hr ANC battery, premium comfort ear cushions.' },
  { id:16, cat:'Audio',        name:'Sennheiser HD 660S2',               brand:'Sennheiser',price:499, rating:4.9, reviews:1876, stock:14, img:'🎧', badge:'Audiophile',  desc:'Open-back, 300Ω impedance, hi-res certified, hand-selected transducers, detachable cable.' },
  { id:17, cat:'Audio',        name:'JBL Charge 5 Wi-Fi',                brand:'JBL',      price:199,  rating:4.7, reviews:4312, stock:50, img:'🔊', badge:'New',          desc:'JBL Pro Sound, Wi-Fi + Bluetooth 5.3, 20hr playtime, IP67 waterproof, powerbank feature.' },
  { id:18, cat:'Audio',        name:'Marshall Emberton III',             brand:'Marshall', price:149,  rating:4.6, reviews:2987, stock:40, img:'🔊', badge:null,          desc:'360-degree sound, 32hr playtime, IP67, True Wireless Stereo pairing, USB-C charging.' },

  // ── Smartwatches & Wearables ──
  { id:19, cat:'Wearables',    name:'Apple Watch Ultra 2',               brand:'Apple',    price:799,  rating:4.9, reviews:3312, stock:15, img:'⌚', badge:'Best Seller', desc:'Titanium case, S9 chip, dual-frequency GPS, 36hr battery, 100m water resistance.' },
  { id:20, cat:'Wearables',    name:'Samsung Galaxy Watch 7',            brand:'Samsung',  price:299,  rating:4.7, reviews:2187, stock:30, img:'⌚', badge:'New',          desc:'Exynos W1000, body composition, advanced sleep coaching, 40mm sapphire crystal.' },
  { id:21, cat:'Wearables',    name:'Garmin Fenix 8 Solar',              brand:'Garmin',   price:999,  rating:4.8, reviews:1432, stock:10, img:'⌚', badge:'Top Rated',   desc:'Solar charging, 24-day battery, multi-band GPS, topographic maps, dive computer.' },
  { id:22, cat:'Wearables',    name:'Fitbit Charge 6',                   brand:'Fitbit',   price:159,  rating:4.5, reviews:5621, stock:55, img:'⌚', badge:'Sale',         desc:'Built-in GPS, Google Maps, ECG app, 7-day battery, 40+ exercise modes.' },
  { id:23, cat:'Wearables',    name:'Oura Ring Gen 4',                   brand:'Oura',     price:349,  rating:4.7, reviews:987,  stock:20, img:'💍', badge:'New',          desc:'Advanced sleep tracking, readiness score, 8-day battery, titanium, IPX8 waterproof.' },

  // ── Cameras ──
  { id:24, cat:'Cameras',      name:'Sony A7R V Mirrorless',             brand:'Sony',     price:3899, rating:4.9, reviews:876,  stock:5,  img:'📷', badge:'Pro',          desc:'61MP BSI CMOS, 8-stop IBIS, 4K 60p video, AI AF subject recognition, dual CFexpress.' },
  { id:25, cat:'Cameras',      name:'Canon EOS R5 Mark II',              brand:'Canon',    price:4299, rating:4.9, reviews:643,  stock:4,  img:'📷', badge:'Pro',          desc:'45MP stacked CMOS, 8K RAW video, 30fps burst, Dual Pixel CMOS AF II, IBIS.' },
  { id:26, cat:'Cameras',      name:'Fujifilm X100VI',                   brand:'Fujifilm', price:1599, rating:4.8, reviews:2341, stock:3,  img:'📷', badge:'Sold Out Soon',desc:'40MP X-Trans V, 6.2-stop IBIS, in-body ND filter, film simulations, retro rangefinder.' },
  { id:27, cat:'Cameras',      name:'DJI Osmo Pocket 3',                 brand:'DJI',      price:519,  rating:4.8, reviews:3124, stock:22, img:'📷', badge:'Top Rated',   desc:'1-inch CMOS, 4K 120fps, 3-axis gimbal, ActiveTrack 6.0, flip touchscreen.' },
  { id:28, cat:'Cameras',      name:'GoPro HERO13 Black',                brand:'GoPro',    price:399,  rating:4.7, reviews:4521, stock:35, img:'📷', badge:null,          desc:'5.3K60 video, HyperSmooth 6.0, 10-bit colour, magnetic mounting, 27m waterproof.' },

  // ── Gaming ──
  { id:29, cat:'Gaming',       name:'PlayStation 5 Pro',                 brand:'Sony',     price:699,  rating:4.8, reviews:6234, stock:6,  img:'🎮', badge:'Hot',          desc:'Custom AMD Ryzen CPU+GPU, 2TB SSD, 8K output support, PlayStation Spectral Resolution.' },
  { id:30, cat:'Gaming',       name:'Xbox Series X 2TB',                 brand:'Microsoft',price:599,  rating:4.7, reviews:4312, stock:9,  img:'🎮', badge:null,          desc:'12 teraflops, 2TB NVMe SSD, 4K 120fps, Quick Resume, Xbox Game Pass compatible.' },
  { id:31, cat:'Gaming',       name:'ASUS ROG Ally X',                   brand:'ASUS',     price:899,  rating:4.7, reviews:1876, stock:12, img:'🎮', badge:'New',          desc:'AMD Z1 Extreme, 24GB LPDDR5X, 1TB SSD, 7" FHD 120Hz, 80Wh battery, Windows 11.' },
  { id:32, cat:'Gaming',       name:'Razer DeathAdder V3 HyperSpeed',    brand:'Razer',    price:99,   rating:4.8, reviews:5421, stock:80, img:'🖱️', badge:'Best Seller', desc:'Razer Focus Pro 30K optical, 90hr battery, HyperSpeed wireless, ultra-lightweight 64g.' },
  { id:33, cat:'Gaming',       name:'SteelSeries Arctis Nova Pro',       brand:'SteelSeries',price:349,rating:4.8, reviews:3187, stock:25, img:'🎧', badge:'Top Rated',   desc:'Hi-res audio, ANC, dual-wireless + Bluetooth, hot-swap battery, 22hr per charge.' },
  { id:34, cat:'Gaming',       name:'LG UltraGear 27" 4K OLED 240Hz',   brand:'LG',       price:1299, rating:4.9, reviews:1543, stock:8,  img:'🖥️', badge:'Top Rated',  desc:'27" WOLED, 4K 240Hz, 0.03ms GTG, VESA DisplayHDR 400, G-Sync + FreeSync Premium.' },

  // ── Tablets ──
  { id:35, cat:'Tablets',      name:'Apple iPad Pro 13" M4',             brand:'Apple',    price:1299, rating:4.9, reviews:3421, stock:18, img:'📱', badge:'Best Seller', desc:'M4 chip, Ultra Retina XDR OLED, tandem OLED, Apple Pencil Pro support, Nano-texture glass.' },
  { id:36, cat:'Tablets',      name:'Samsung Galaxy Tab S9 Ultra',       brand:'Samsung',  price:1199, rating:4.7, reviews:2187, stock:14, img:'📱', badge:null,          desc:'Snapdragon 8 Gen 2, 14.6" Dynamic AMOLED 2X, S Pen included, 12,000mAh, IP68.' },
  { id:37, cat:'Tablets',      name:'Microsoft Surface Pro 11',          brand:'Microsoft',price:1099, rating:4.6, reviews:876,  stock:16, img:'📱', badge:'New',          desc:'Snapdragon X Elite, 16GB RAM, 256GB SSD, 13" PixelSense Flow 2880×1920, LTE option.' },

  // ── Smart Home ──
  { id:38, cat:'Smart Home',   name:'Amazon Echo Hub',                   brand:'Amazon',   price:179,  rating:4.6, reviews:3412, stock:40, img:'🏠', badge:'New',          desc:'8" touchscreen smart home control panel, Alexa built-in, Matter + Zigbee hub, PoE.' },
  { id:39, cat:'Smart Home',   name:'Philips Hue Gradient Strip 2m',     brand:'Philips',  price:129,  rating:4.7, reviews:5621, stock:60, img:'💡', badge:'Best Seller', desc:'Full gradient colour, 16M colours, Zigbee, Matter, sync with TV via Hue Sync Box.' },
  { id:40, cat:'Smart Home',   name:'Nest Learning Thermostat 4th Gen',  brand:'Google',   price:279,  rating:4.8, reviews:7812, stock:35, img:'🌡️', badge:'Top Rated',  desc:'AI learning schedule, Farsight display, energy history, Matter compatible, 3rd party HVAC.' },
  { id:41, cat:'Smart Home',   name:'Arlo Pro 5S 2K Spotlight',          brand:'Arlo',     price:199,  rating:4.6, reviews:2341, stock:28, img:'📷', badge:null,          desc:'2K HDR, colour night vision, built-in spotlight, 2-way audio, 180° FOV, wire-free.' },
  { id:42, cat:'Smart Home',   name:'Roborock S8 MaxV Ultra',            brand:'Roborock', price:1599, rating:4.8, reviews:1243, stock:7,  img:'🤖', badge:'Hot',          desc:'60N suction, FlexiArm side brush, dual camera, self-empty/wash/dry, AI obstacle avoid.' },

  // ── Networking ──
  { id:43, cat:'Networking',   name:'ASUS ZenWiFi Pro ET12',             brand:'ASUS',     price:599,  rating:4.8, reviews:987,  stock:12, img:'📡', badge:'Top Rated',  desc:'WiFi 6E tri-band mesh, AXE11000, 2.5G WAN/LAN, 6GHz band, covers 5,500 sq ft per node.' },
  { id:44, cat:'Networking',   name:'TP-Link Archer BE800 WiFi 7',       brand:'TP-Link',  price:449,  rating:4.7, reviews:765,  stock:18, img:'📡', badge:'New',          desc:'WiFi 7 BE19000, 2x10G + 2x2.5G ports, 320MHz channels, MLO technology, MU-MIMO.' },
  { id:45, cat:'Networking',   name:'Synology DS923+ NAS',               brand:'Synology', price:599,  rating:4.9, reviews:543,  stock:9,  img:'💾', badge:'Pro',          desc:'AMD Ryzen R1600, 4-bay, expandable to 9 bays, 10GbE ready, DSM 7.2, Docker support.' },

  // ── Monitors ──
  { id:46, cat:'Monitors',     name:'Dell UltraSharp 32 6K U3224KBA',    brand:'Dell',     price:2199, rating:4.8, reviews:432,  stock:6,  img:'🖥️', badge:'Pro',         desc:'31.5" IPS Black, 6K resolution, built-in 4K webcam+mic+speakers, USB-C 140W, KVM.' },
  { id:47, cat:'Monitors',     name:'Samsung Odyssey G9 57" OLED',       brand:'Samsung',  price:2499, rating:4.7, reviews:876,  stock:4,  img:'🖥️', badge:'Gaming',      desc:'57" QD-OLED, dual 4K (7680×2160), 240Hz, 0.03ms, VESA DisplayHDR 1000, USB-C.' },
  { id:48, cat:'Monitors',     name:'BenQ SW272U PhotoVue 27"',          brand:'BenQ',     price:849,  rating:4.8, reviews:654,  stock:11, img:'🖥️', badge:null,          desc:'27" IPS, 4K UHD, 99% Adobe RGB, hardware calibration, Palette Master Ultimate, USB-C.' },

  // ── Accessories & Peripherals ──
  { id:49, cat:'Accessories',  name:'Anker 200W GaN Charger 6-Port',     brand:'Anker',    price:89,   rating:4.8, reviews:9871, stock:120,img:'🔌', badge:'Best Seller', desc:'200W total, 3× USB-C PD + 3× USB-A, foldable prongs, ActiveShield 2.0 safety.' },
  { id:50, cat:'Accessories',  name:'Keychron Q5 Max QMK Wireless',      brand:'Keychron', price:199,  rating:4.9, reviews:3421, stock:30, img:'⌨️', badge:'Top Rated',  desc:'96% layout, Gateron G Pro switches, CNC aluminium, gasket-mounted, QMK/VIA, Bluetooth 5.1.' },
  { id:51, cat:'Accessories',  name:'Logitech MX Master 3S',             brand:'Logitech', price:99,   rating:4.8, reviews:12341,stock:80, img:'🖱️', badge:'Best Seller', desc:'8K DPI Darkfield sensor, MagSpeed scroll, USB-C, 70-day battery, multi-device, silent.' },
  { id:52, cat:'Accessories',  name:'CalDigit TS4 Thunderbolt 4 Dock',  brand:'CalDigit', price:349,  rating:4.8, reviews:2187, stock:22, img:'🔌', badge:'Top Rated',   desc:'18 ports, 98W host charging, 2.5GbE, dual 4K display, Thunderbolt 4 40Gbps, USB-A 10Gbps.' },
  { id:53, cat:'Accessories',  name:'Samsung T9 Portable SSD 4TB',       brand:'Samsung',  price:349,  rating:4.8, reviews:4312, stock:45, img:'💾', badge:'Sale',         desc:'2,000MB/s read/write, USB 3.2 Gen 2×2, dynamic thermal guard, IP65 dust/water resist.' },
  { id:54, cat:'Accessories',  name:'Elgato Stream Deck XL',             brand:'Elgato',   price:249,  rating:4.8, reviews:6543, stock:30, img:'🎛️', badge:'Creator',     desc:'32 customisable LCD keys, multi-action macros, 6 plugins, Stream Deck Studio software.' },

  // ── Drones ──
  { id:55, cat:'Drones',       name:'DJI Air 3S',                        brand:'DJI',      price:1099, rating:4.8, reviews:1876, stock:10, img:'🚁', badge:'New',          desc:'1-inch CMOS, 4K 120fps, omnidirectional obstacle sensing, 46-min flight, 20km transmission.' },
  { id:56, cat:'Drones',       name:'DJI Mini 4K',                       brand:'DJI',      price:299,  rating:4.6, reviews:3421, stock:25, img:'🚁', badge:'Best Starter', desc:'4K 30fps, 3-axis gimbal, 34-min flight, under 249g (no registration), QuickShots, 10km.' },
]

/* ══════════════════════════════════════════
   TCP Security Utilities
══════════════════════════════════════════ */
const tcp = {
  genToken: (uid) => {
    const p = { uid, iat: Date.now(), exp: Date.now()+3600000, jti: crypto.randomUUID() }
    return btoa(JSON.stringify(p))
  },
  validToken: (tok) => { try { return JSON.parse(atob(tok)).exp > Date.now() } catch { return false } },
  hashPw: async (pw) => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw))
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')
  },
  deviceFP: () => btoa([navigator.userAgent, navigator.language, screen.width, screen.height, new Date().getTimezoneOffset()].join('|')).slice(0,32),
  sanitize: (s) => s.replace(/<[^>]*>/g,'').replace(/['";<>]/g,'').trim(),
}

/* ══════════════════════════════════════════
   WebAuthn — Real biometric authentication
══════════════════════════════════════════ */
const webauthn = {
  // Check browser support
  supported: () => !!(window.PublicKeyCredential && navigator.credentials),

  // Register a credential (during account creation or biometric enrollment)
  register: async (userId, userName) => {
    if (!webauthn.supported()) throw new Error('WebAuthn not supported on this device/browser')
    const challenge = crypto.getRandomValues(new Uint8Array(32))
    const options = {
      challenge,
      rp: { name: 'SmartTrade Africa', id: location.hostname },
      user: {
        id: new TextEncoder().encode(userId.toString()),
        name: userName,
        displayName: userName,
      },
      pubKeyCredParams: [
        { alg: -7, type: 'public-key' },   // ES256
        { alg: -257, type: 'public-key' }, // RS256
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform', // use device biometrics
        userVerification: 'required',
        residentKey: 'preferred',
      },
      timeout: 60000,
      attestation: 'none',
    }
    const credential = await navigator.credentials.create({ publicKey: options })
    // Store credential ID (base64) in our user record
    const credId = btoa(String.fromCharCode(...new Uint8Array(credential.rawId)))
    return credId
  },

  // Authenticate with a stored credential
  authenticate: async (credentialId) => {
    if (!webauthn.supported()) throw new Error('WebAuthn not supported on this device/browser')
    const challenge = crypto.getRandomValues(new Uint8Array(32))
    const allowCredentials = credentialId
      ? [{ id: Uint8Array.from(atob(credentialId), c => c.charCodeAt(0)), type: 'public-key' }]
      : []
    const options = {
      challenge,
      allowCredentials,
      userVerification: 'required',
      timeout: 60000,
    }
    const assertion = await navigator.credentials.get({ publicKey: options })
    // If we get here without throwing, biometric was verified by the OS
    return assertion
  },
}

/* ══════════════════════════════════════════
   Context
══════════════════════════════════════════ */
const Ctx = createContext()

const DEMO_PW_HASH = '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8' // "password"

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark')
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([{
    id: 1, name: 'Demo User', email: 'demo@smarttrade.africa',
    passwordHash: DEMO_PW_HASH, biometricEnabled: false,
    biometricCredId: null, createdAt: '2025-01-15'
  }])
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [notification, setNotification] = useState(null)
  const [sessionToken, setSessionToken] = useState(null)
  const [trustScore, setTrustScore] = useState(80)

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme) }, [theme])

  // Session timeout 60 min
  useEffect(() => {
    if (!sessionToken) return
    const t = setTimeout(() => { setUser(null); setSessionToken(null); notify('Session expired. Please sign in again.', 'warn') }, 3600000)
    return () => clearTimeout(t)
  }, [sessionToken])

  const notify = useCallback((msg, type='info') => {
    setNotification({ msg, type, id: Date.now() })
    setTimeout(() => setNotification(null), 4000)
  }, [])

  const boostTrust = (n=5) => setTrustScore(s => Math.min(100, s+n))

  // ── Auth ──
  const register = async ({ name, email, password, enrollBiometric }) => {
    const clean = { name: tcp.sanitize(name), email: tcp.sanitize(email.toLowerCase()) }
    if (users.find(u => u.email === clean.email)) throw new Error('Email already registered')
    const passwordHash = await tcp.hashPw(password)
    let biometricCredId = null
    let biometricEnabled = false
    if (enrollBiometric) {
      try {
        biometricCredId = await webauthn.register(Date.now(), clean.name)
        biometricEnabled = true
      } catch (e) {
        // Biometric enrollment failed — continue without it
        notify('Biometric enrollment skipped: ' + e.message, 'warn')
      }
    }
    const newUser = { id: Date.now(), ...clean, passwordHash, biometricEnabled, biometricCredId, createdAt: new Date().toISOString().split('T')[0] }
    setUsers(prev => [...prev, newUser])
    return newUser
  }

  const login = async ({ email, password }) => {
    const found = users.find(u => u.email === tcp.sanitize(email.toLowerCase()))
    if (!found) throw new Error('No account found with this email')
    const hash = await tcp.hashPw(password)
    if (hash !== found.passwordHash) throw new Error('Incorrect password')
    const tok = tcp.genToken(found.id)
    setUser(found); setSessionToken(tok); boostTrust(5)
    return found
  }

  const biometricLogin = async (email) => {
    const found = users.find(u => u.email === tcp.sanitize(email.toLowerCase()))
    if (!found) throw new Error('No account found with this email')
    if (!found.biometricEnabled) throw new Error('Biometric login not enabled for this account')
    // Trigger real WebAuthn — device will prompt fingerprint/Face ID
    await webauthn.authenticate(found.biometricCredId)
    const tok = tcp.genToken(found.id)
    setUser(found); setSessionToken(tok); boostTrust(10)
    return found
  }

  const enrollBiometric = async () => {
    if (!user) throw new Error('Must be logged in')
    const credId = await webauthn.register(user.id, user.name)
    const updated = { ...user, biometricEnabled: true, biometricCredId: credId }
    setUsers(prev => prev.map(u => u.id === user.id ? updated : u))
    setUser(updated)
    boostTrust(10)
    return updated
  }

  const logout = () => { setUser(null); setSessionToken(null); setCart([]); notify('Signed out securely.') }

  // ── Cart ──
  const addToCart = (p) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id)
      return ex ? prev.map(i => i.id===p.id ? {...i, qty:i.qty+1} : i) : [...prev, {...p, qty:1}]
    })
    notify(`${p.name} added to cart`)
  }
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id))
  const updateQty = (id, qty) => qty < 1 ? removeFromCart(id) : setCart(prev => prev.map(i => i.id===id ? {...i,qty} : i))
  const cartTotal = cart.reduce((s,i) => s+i.price*i.qty, 0)
  const cartCount = cart.reduce((s,i) => s+i.qty, 0)

  // ── Payment ──
  const processPayment = async ({ method }) => {
    await new Promise(r => setTimeout(r, 2400))
    if (Math.random() < 0.04) throw new Error('Payment declined — please try again.')
    const order = {
      id: 'ORD-' + Date.now(),
      items: [...cart], total: cartTotal, method,
      status: 'Confirmed',
      timestamp: new Date().toISOString(),
      txId: 'TXN-' + Math.random().toString(36).slice(2,10).toUpperCase(),
      deviceFP: tcp.deviceFP(),
    }
    setOrders(prev => [...prev, order]); setCart([]); boostTrust(3)
    return order
  }

  return (
    <Ctx.Provider value={{
      theme, setTheme, user, users,
      register, login, biometricLogin, enrollBiometric, logout,
      cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount,
      orders, processPayment,
      notification, notify,
      sessionToken, trustScore,
      products: PRODUCTS,
      webauthn, tcp,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export const useApp = () => useContext(Ctx)
