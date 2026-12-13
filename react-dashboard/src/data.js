// Fictional sample data, generated from a fixed seed so every visitor sees the same shop.
const PRODUCTS = [
  { id: 'monstera', name: 'Monstera Deliciosa', price: 34 },
  { id: 'snake', name: 'Snake Plant', price: 22 },
  { id: 'fiddle', name: 'Fiddle Leaf Fig', price: 48 },
  { id: 'pothos', name: 'Pothos Hanging Basket', price: 18 },
  { id: 'pots', name: 'Ceramic Pot Set', price: 26 },
  { id: 'kit', name: 'Plant Care Kit', price: 15 },
]

const CUSTOMERS = [
  'Ava Thompson', 'Noah Patel', 'Mia Chen', 'Liam Garcia', 'Sofia Rossi', 'Ethan Nguyen',
  'Isla Murphy', 'Lucas Silva', 'Chloe Martin', 'Mateo Lopez', 'Hana Sato', 'Oliver Brown',
  'Zara Ahmed', 'Leo Fischer', 'Maya Cohen', 'Jack Wilson', 'Aria Kim', 'Samuel Okafor',
  'Nina Kowalski', 'Daniel Park', 'Emma Dubois', 'Ryan Walsh', 'Layla Haddad', 'Felix Wagner',
]

// Small deterministic PRNG (mulberry32)
function rng(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const DAY = 86_400_000

export function makeOrders(today = new Date()) {
  const rand = rng(20261213)
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const orders = []
  let n = 1042
  for (let d = 89; d >= 0; d--) {
    // a little growth over time plus busier weekends
    const date = new Date(start.getTime() - d * DAY)
    const weekend = date.getDay() === 0 || date.getDay() === 6
    const count = Math.round(1 + rand() * 3 + (90 - d) / 45 + (weekend ? 1.5 : 0))
    for (let i = 0; i < count; i++) {
      const lines = 1 + Math.floor(rand() * 3)
      const items = []
      for (let l = 0; l < lines; l++) {
        const p = PRODUCTS[Math.floor(rand() * PRODUCTS.length)]
        items.push({ product: p.id, name: p.name, qty: 1 + Math.floor(rand() * 2), price: p.price })
      }
      const r = rand()
      const age = d
      const status = r < 0.08 ? 'Refunded' : age > 4 || r > 0.6 ? 'Shipped' : 'Paid'
      orders.push({
        id: `LL-${n++}`,
        date: new Date(date.getTime() + Math.floor(rand() * 12 + 8) * 3_600_000),
        customer: CUSTOMERS[Math.floor(rand() * CUSTOMERS.length)],
        items,
        total: items.reduce((s, it) => s + it.qty * it.price, 0),
        status,
      })
    }
  }
  return orders.reverse() // newest first
}

export { PRODUCTS, DAY }
