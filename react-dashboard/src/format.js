export const money = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export const shortDate = (d) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

export const pct = (n) => `${n > 0 ? '+' : ''}${n.toFixed(1)}%`
