import { useMemo, useState } from 'react'
import { money, shortDate } from '../format.js'

const STATUSES = ['All', 'Paid', 'Shipped', 'Refunded']
const BADGE = {
  Paid: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  Shipped: 'bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-300',
  Refunded: 'bg-stone-200 text-stone-700 dark:bg-stone-700/60 dark:text-stone-300',
}
const PAGE = 8

export default function OrdersTable({ orders }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' })
  const [page, setPage] = useState(0)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = orders.filter(
      (o) =>
        (status === 'All' || o.status === status) &&
        (!q || o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q)),
    )
    const sign = sort.dir === 'asc' ? 1 : -1
    return [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? sign : a[sort.key] < b[sort.key] ? -sign : 0))
  }, [orders, query, status, sort])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const safePage = Math.min(page, pages - 1)
  const shown = rows.slice(safePage * PAGE, safePage * PAGE + PAGE)

  const sortBy = (key) => {
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }))
    setPage(0)
  }
  const arrow = (key) => (sort.key === key ? (sort.dir === 'desc' ? ' ↓' : ' ↑') : '')

  return (
    <div className="rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <div className="flex flex-col gap-3 border-b border-stone-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
        <h2 className="text-base font-semibold text-stone-900 dark:text-white">
          Orders <span className="font-normal text-stone-400">({rows.length})</span>
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => { setStatus(s); setPage(0) }}
                aria-pressed={status === s}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  status === s
                    ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(0) }}
            placeholder="Search customer or order"
            className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20 sm:w-56 sm:text-sm dark:border-stone-700 dark:bg-stone-950 dark:text-white"
          />
        </div>
      </div>

      {/* Table on wider screens */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead className="text-stone-500 dark:text-stone-400">
            <tr>
              <th className="px-5 py-3 font-medium">Order</th>
              <th className="px-5 py-3 font-medium">
                <button onClick={() => sortBy('date')} className="font-medium hover:text-stone-900 dark:hover:text-white">Date{arrow('date')}</button>
              </th>
              <th className="px-5 py-3 font-medium">
                <button onClick={() => sortBy('customer')} className="font-medium hover:text-stone-900 dark:hover:text-white">Customer{arrow('customer')}</button>
              </th>
              <th className="px-5 py-3 font-medium">Items</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium">
                <button onClick={() => sortBy('total')} className="font-medium hover:text-stone-900 dark:hover:text-white">Total{arrow('total')}</button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
            {shown.map((o) => (
              <tr key={o.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/50">
                <td className="px-5 py-3 font-mono text-xs text-stone-500 dark:text-stone-400">{o.id}</td>
                <td className="px-5 py-3 text-stone-600 dark:text-stone-300">{shortDate(o.date)}</td>
                <td className="px-5 py-3 font-medium text-stone-900 dark:text-white">{o.customer}</td>
                <td className="px-5 py-3 text-stone-600 dark:text-stone-300">{o.items.map((i) => i.name).join(', ')}</td>
                <td className="px-5 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${BADGE[o.status]}`}>{o.status}</span></td>
                <td className="px-5 py-3 text-right font-semibold tabular-nums text-stone-900 dark:text-white">{money(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards on phones */}
      <ul className="divide-y divide-stone-100 md:hidden dark:divide-stone-800">
        {shown.map((o) => (
          <li key={o.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-stone-900 dark:text-white">{o.customer}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400">{o.id} · {shortDate(o.date)}</p>
              </div>
              <p className="font-semibold tabular-nums text-stone-900 dark:text-white">{money(o.total)}</p>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="truncate text-sm text-stone-600 dark:text-stone-300">{o.items.map((i) => i.name).join(', ')}</p>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${BADGE[o.status]}`}>{o.status}</span>
            </div>
          </li>
        ))}
      </ul>

      {shown.length === 0 && <p className="p-8 text-center text-stone-500">No orders match that search.</p>}

      <div className="flex items-center justify-between border-t border-stone-200 px-5 py-3 text-sm dark:border-stone-800">
        <p className="text-stone-500 dark:text-stone-400">Page {safePage + 1} of {pages}</p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(safePage - 1)}
            disabled={safePage === 0}
            className="rounded-lg border border-stone-300 px-3 py-1.5 font-medium text-stone-700 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200"
          >
            Previous
          </button>
          <button
            onClick={() => setPage(safePage + 1)}
            disabled={safePage >= pages - 1}
            className="rounded-lg border border-stone-300 px-3 py-1.5 font-medium text-stone-700 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
