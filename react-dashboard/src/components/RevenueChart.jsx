import { useState } from 'react'
import { money } from '../format.js'

// Plain SVG bar chart: no chart library, so the bundle stays small.
export default function RevenueChart({ weeks }) {
  const [active, setActive] = useState(weeks.length - 1)
  const max = Math.max(...weeks.map((w) => w.revenue)) * 1.1
  const W = 600
  const H = 220
  const gap = 8
  const bw = (W - gap * (weeks.length - 1)) / weeks.length
  const cur = weeks[active]

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-stone-900 dark:text-white">Weekly revenue</h2>
          <p className="text-sm text-stone-500 dark:text-stone-400">Tap or hover a bar</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-green-700 dark:text-green-400">{money(cur.revenue)}</p>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {cur.label} · {cur.orders} orders
          </p>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 24}`} className="mt-4 h-auto w-full" role="img" aria-label="Weekly revenue bar chart">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H - H * f} y2={H - H * f} className="stroke-stone-200 dark:stroke-stone-800" strokeDasharray="4 4" />
        ))}
        {weeks.map((w, i) => {
          const h = Math.max(4, (w.revenue / max) * H)
          const x = i * (bw + gap)
          return (
            <g key={w.label} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className="cursor-pointer">
              <rect x={x} y={0} width={bw} height={H} fill="transparent" />
              <rect
                x={x}
                y={H - h}
                width={bw}
                height={h}
                rx="6"
                className={i === active ? 'fill-green-600 dark:fill-green-500' : 'fill-green-200 dark:fill-green-900'}
              />
              {(i % 2 === 1 || weeks.length <= 8) && (
                <text x={x + bw / 2} y={H + 18} textAnchor="middle" className="fill-stone-400 text-[11px]">
                  {w.short}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
