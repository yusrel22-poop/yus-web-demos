import { pct } from '../format.js'

// lowerIsBetter: for numbers like refund rate, a drop is shown in green
export default function KpiCard({ label, value, change, hint, lowerIsBetter = false }) {
  const up = lowerIsBetter ? change <= 0 : change >= 0
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <p className="text-sm font-medium text-stone-500 dark:text-stone-400">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 dark:text-white">{value}</p>
      <p className="mt-2 flex items-center gap-1.5 text-sm">
        <span
          className={`rounded-full px-2 py-0.5 font-semibold ${
            up
              ? 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400'
              : 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400'
          }`}
        >
          {pct(change)}
        </span>
        <span className="text-stone-500 dark:text-stone-400">{hint}</span>
      </p>
    </div>
  )
}
