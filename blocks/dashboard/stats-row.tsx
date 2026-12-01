export type Stat = { label: string; value: string; change: number; hint?: string }

const DEFAULT_STATS: Stat[] = [
  { label: 'Total revenue', value: '$45,231', change: 20.1, hint: 'vs. last month' },
  { label: 'Subscriptions', value: '2,350', change: 4.3, hint: 'vs. last month' },
  { label: 'Active now', value: '573', change: -2.4, hint: 'vs. last hour' },
  { label: 'Refund rate', value: '0.8%', change: -0.2, hint: 'vs. last month' },
]

export function formatChange(change: number) {
  const sign = change > 0 ? '+' : change < 0 ? '−' : ''
  return `${sign}${Math.abs(change).toFixed(1)}%`
}

export default function StatsRow({ stats = DEFAULT_STATS }: { stats?: Stat[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const up = stat.change >= 0
        return (
          <div key={stat.label} className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.label}</dt>
            <dd className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">{stat.value}</dd>
            <dd className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              <span className={up ? 'font-medium text-emerald-600' : 'font-medium text-red-600'}>
                <span className="sr-only">{up ? 'Increased by' : 'Decreased by'}</span>
                {formatChange(stat.change)}
              </span>{' '}
              {stat.hint}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
