import { money } from '../format.js'

export default function TopProducts({ products }) {
  const max = Math.max(...products.map((p) => p.revenue), 1)
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <h2 className="text-base font-semibold text-stone-900 dark:text-white">Top products</h2>
      <ul className="mt-4 space-y-4">
        {products.map((p) => (
          <li key={p.id}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="font-medium text-stone-800 dark:text-stone-200">{p.name}</span>
              <span className="tabular-nums text-stone-500 dark:text-stone-400">
                {p.units} sold · {money(p.revenue)}
              </span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-stone-100 dark:bg-stone-800">
              <div className="h-2 rounded-full bg-green-600 dark:bg-green-500" style={{ width: `${(p.revenue / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
