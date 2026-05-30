/**
 * products.js — SmartTrade Africa product catalog
 * Categories: Electronics, Fashion, Home, Beauty
 */

export const PRODUCTS = [
  // Electronics
  { id: 'p001', name: 'ProSound X5 Headphones', category: 'Electronics', price: 89.99, rating: 4.8, reviews: 342, emoji: '🎧', badge: 'Best Seller', description: 'Premium wireless headphones with 40hr battery, ANC, and Hi-Fi audio. Pairs instantly with any device.', stock: 45 },
  { id: 'p002', name: 'SmartWatch Ultra S3', category: 'Electronics', price: 149.99, rating: 4.7, reviews: 218, emoji: '⌚', badge: 'New', description: 'Health tracking, GPS, sleep analysis, and 7-day battery. IP68 waterproof for all conditions.', stock: 30 },
  { id: 'p003', name: 'NovaPad Pro 11"', category: 'Electronics', price: 279.99, rating: 4.6, reviews: 156, emoji: '📱', badge: null, description: 'Lightweight 11" tablet, 128GB storage, vibrant AMOLED display. Perfect for work and play.', stock: 22 },
  { id: 'p004', name: 'EchoBlast Portable Speaker', category: 'Electronics', price: 54.99, rating: 4.5, reviews: 489, emoji: '🔊', badge: 'Top Rated', description: 'Waterproof 360° speaker with 20hr playtime and deep bass. The life of every outdoor event.', stock: 60 },
  { id: 'p005', name: 'FastCharge Dock 65W', category: 'Electronics', price: 34.99, rating: 4.4, reviews: 201, emoji: '🔌', badge: null, description: '4-in-1 charging dock. Charge laptop, phone, earbuds, and watch simultaneously at full speed.', stock: 80 },
  { id: 'p006', name: 'LensKit Camera Drone', category: 'Electronics', price: 399.99, rating: 4.9, reviews: 87, emoji: '🚁', badge: 'Premium', description: '4K stabilized camera, 25min flight time, obstacle avoidance. Pro aerial photography made easy.', stock: 12 },

  // Fashion
  { id: 'p007', name: 'AfroLux Kaftan Set', category: 'Fashion', price: 64.99, rating: 4.9, reviews: 312, emoji: '👗', badge: 'Trending', description: 'Vibrant hand-dyed kaftan in 100% Ankara cotton. One-size unisex design celebrating African heritage.', stock: 35 },
  { id: 'p008', name: 'UrbanStep Sneakers', category: 'Fashion', price: 79.99, rating: 4.6, reviews: 274, emoji: '👟', badge: null, description: 'Lightweight everyday sneakers with memory foam insole. Available in 8 colours.', stock: 55 },
  { id: 'p009', name: 'Executive Leather Bag', category: 'Fashion', price: 119.99, rating: 4.7, reviews: 143, emoji: '👜', badge: 'New', description: 'Hand-stitched genuine leather briefcase. Fits 15" laptops. RFID-blocking pockets included.', stock: 20 },
  { id: 'p010', name: 'SunBlock Shades', category: 'Fashion', price: 29.99, rating: 4.3, reviews: 398, emoji: '🕶️', badge: null, description: 'UV400 polarised lenses in sleek titanium frames. Scratch-resistant and ultra-lightweight.', stock: 70 },

  // Home
  { id: 'p011', name: 'AromaMist Diffuser', category: 'Home', price: 44.99, rating: 4.8, reviews: 521, emoji: '🌸', badge: 'Best Seller', description: '300ml ultrasonic diffuser with 7-colour mood lighting and timer. Quiet enough for the bedroom.', stock: 48 },
  { id: 'p012', name: 'ChefPro Blender 1500W', category: 'Home', price: 74.99, rating: 4.6, reviews: 267, emoji: '🥤', badge: null, description: 'Professional-grade blender. Crush ice, blend smoothies, and make soups in under 60 seconds.', stock: 38 },
  { id: 'p013', name: 'ZenSleep Pillow Set', category: 'Home', price: 39.99, rating: 4.7, reviews: 183, emoji: '🛏️', badge: 'New', description: 'Ergonomic memory foam pillows (set of 2) with bamboo covers. Hypoallergenic certified.', stock: 55 },
  { id: 'p014', name: 'SolarLantern Outdoor', category: 'Home', price: 24.99, rating: 4.5, reviews: 344, emoji: '🏮', badge: null, description: 'Solar-powered LED lantern with 8hr runtime. Foldable for camping and power cuts.', stock: 90 },

  // Beauty
  { id: 'p015', name: 'GlowRich Serum 30ml', category: 'Beauty', price: 49.99, rating: 4.9, reviews: 634, emoji: '✨', badge: 'Top Rated', description: 'Vitamin C + hyaluronic acid brightening serum. Clinically tested for all African skin tones.', stock: 62 },
  { id: 'p016', name: 'NatureCurl Hair Kit', category: 'Beauty', price: 34.99, rating: 4.7, reviews: 287, emoji: '💆', badge: 'Trending', description: 'Sulfate-free curl kit with shea butter and argan oil. Defines, moisturises, and protects natural hair.', stock: 44 },
]

export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty']
