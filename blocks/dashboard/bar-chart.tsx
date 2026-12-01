export type Datum = { label: string; value: number }

const DEFAULT_DATA: Datum[] = [
  { label: 'Jan', value: 4200 },
  { label: 'Feb', value: 3100 },
  { label: 'Mar', value: 5200 },
  { label: 'Apr', value: 4800 },
  { label: 'May', value: 6100 },
  { label: 'Jun', value: 5700 },
  { label: 'Jul', value: 7300 },
]

/** Round the max value up to a "nice" number for the axis. */
export function niceMax(max: number) {
  if (max <= 0) return 1
  const magnitude = 10 ** Math.floor(Math.log10(max))
  const step = [1, 2, 2.5, 5, 10].find((s) => s * magnitude >= max) ?? 10
  return step * magnitude
}

/**
 * Dependency-free SVG bar chart. Scales to its container width.
 * For complex charts, use a charting library; this covers the common dashboard card.
 */
export default function BarChart({
  data = DEFAULT_DATA,
  title = 'Revenue by month',
  format = (v: number) => `$${(v / 1000).toFixed(1)}k`,
}: {
  data?: Datum[]
  title?: string
  format?: (value: number) => string
}) {
  const width = 640
  const height = 260
  const pad = { top: 16, right: 8, bottom: 28, left: 48 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)))
  const band = innerW / Math.max(data.length, 1)
  const barW = band * 0.6
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)

  return (
    <figure className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <figcaption className="text-sm font-medium text-zinc-900 dark:text-white">{title}</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} className="mt-4 h-auto w-full" role="img" aria-label={`${title} bar chart`}>
        {ticks.map((t) => {
          const y = pad.top + innerH - (t / max) * innerH
          return (
            <g key={t}>
              <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} className="stroke-zinc-200 dark:stroke-zinc-800" />
              <text x={pad.left - 8} y={y} dy="0.32em" textAnchor="end" className="fill-zinc-500 text-[11px]">
                {format(t)}
              </text>
            </g>
          )
        })}
        {data.map((d, i) => {
          const h = (d.value / max) * innerH
          const x = pad.left + i * band + (band - barW) / 2
          return (
            <g key={d.label}>
              <rect x={x} y={pad.top + innerH - h} width={barW} height={h} rx={4} className="fill-zinc-900 dark:fill-zinc-100">
                <title>{`${d.label}: ${format(d.value)}`}</title>
              </rect>
              <text x={x + barW / 2} y={height - 8} textAnchor="middle" className="fill-zinc-500 text-[11px]">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}
