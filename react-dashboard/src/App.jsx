import { useEffect, useMemo, useState } from 'react'
import { makeOrders, PRODUCTS, DAY } from './data.js'
import { money, shortDate } from './format.js'
import KpiCard from './components/KpiCard.jsx'
import RevenueChart from './components/RevenueChart.jsx'
import TopProducts from './components/TopProducts.jsx'
import OrdersTable from './components/OrdersTable.jsx'

const RANGES = [7, 30, 45]

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('leafy-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('leafy-theme', dark ? 'dark' : 'light')
  }, [dark])
  return [dark, setDark]
}

function summarize(list) {
  const sales = list.filter((o) => o.status !== 'Refunded')
  const revenue = sales.reduce((s, o) => s + o.total, 0)
  return {
    revenue,
    orders: list.length,
    aov: sales.length ? revenue / sales.length : 0,
    refundRate: list.length ? (list.filter((o) => o.status === 'Refunded').length / list.length) * 100 : 0,
  }
}

const change = (now, before) => (before ? ((now - before) / before) * 100 : 0)

export default function App() {
  const [dark, setDark] = useDarkMode()
  const [range, setRange] = useState(30)
  const orders = useMemo(() => makeOrders(), [])
  const now = Date.now()

  const { current, kpis, top, weeks } = useMemo(() => {
    const current = orders.filter((o) => now - o.date < range * DAY)
    const previous = orders.filter((o) => now - o.date >= range * DAY && now - o.date < 2 * range * DAY)
    const a = summarize(current)
    const b = summarize(previous)

    const byProduct = Object.fromEntries(PRODUCTS.map((p) => [p.id, { ...p, units: 0, revenue: 0 }]))
    current
      .filter((o) => o.status !== 'Refunded')
      .forEach((o) => o.items.forEach((it) => {
        byProduct[it.product].units += it.qty
        byProduct[it.product].revenue += it.qty * it.price
      }))
    const top = Object.values(byProduct).sort((x, y) => y.revenue - x.revenue).slice(0, 5)

    const weeks = Array.from({ length: 12 }, (_, i) => {
      const end = now - (11 - i) * 7 * DAY
      const list = orders.filter((o) => o.date <= end && end - o.date < 7 * DAY && o.status !== 'Refunded')
      const startDate = new Date(end - 6 * DAY)
      return {
        label: `Week of ${shortDate(startDate)}`,
        short: shortDate(startDate),
        revenue: list.reduce((s, o) => s + o.total, 0),
        orders: list.length,
      }
    })

    return {
      current,
      top,
      weeks,
      kpis: [
        { label: 'Revenue', value: money(a.revenue), change: change(a.revenue, b.revenue) },
        { label: 'Orders', value: a.orders, change: change(a.orders, b.orders) },
        { label: 'Average order', value: money(a.aov), change: change(a.aov, b.aov) },
        { label: 'Refund rate', value: `${a.refundRate.toFixed(1)}%`, change: change(a.refundRate, b.refundRate), lowerIsBetter: true },
      ],
    }
  }, [orders, range, now])

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <div className="bg-green-700 px-4 py-2 text-center text-sm text-white">
        Portfolio demo built with React and Tailwind CSS. Leafy Lane is a fictional shop with sample data.{' '}
        <a href="../" className="font-semibold underline underline-offset-2">All demos</a>
      </div>

      <header className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-600 text-lg font-bold text-white">L</span>
            <div>
              <p className="font-bold leading-tight">Leafy Lane</p>
              <p className="text-sm text-stone-500 dark:text-stone-400">Shop dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl bg-stone-100 p-1 dark:bg-stone-800" role="group" aria-label="Date range">
              {RANGES.map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  aria-pressed={range === r}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    range === r
                      ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-950 dark:text-white'
                      : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                  }`}
                >
                  {r}d
                </button>
              ))}
            </div>
            <button
              onClick={() => setDark(!dark)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-10 w-10 place-items-center rounded-xl border border-stone-300 text-lg dark:border-stone-700"
            >
              {dark ? '☀' : '☾'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{greeting()}, Priya</h1>
          <p className="mt-1 text-stone-500 dark:text-stone-400">
            Here is how the shop did in the last {range} days, compared with the {range} days before.
          </p>
        </div>

        <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {kpis.map((k) => (
            <KpiCard key={k.label} {...k} hint={`vs prior ${range}d`} />
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2"><RevenueChart weeks={weeks} /></div>
          <TopProducts products={top} />
        </section>

        <OrdersTable orders={current} key={range} />
      </main>

      <footer className="py-8 text-center text-sm text-stone-500 dark:text-stone-400">
        React, Vite and Tailwind CSS. Portfolio demo by Yus.
      </footer>
    </div>
  )
}
