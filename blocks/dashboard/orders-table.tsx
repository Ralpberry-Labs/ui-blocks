'use client'

import { useId, useMemo, useState } from 'react'

export type Order = {
  id: string
  customer: string
  email: string
  status: 'paid' | 'pending' | 'refunded'
  amount: number
  date: string // ISO date
}

const DEFAULT_ORDERS: Order[] = [
  { id: 'ORD-1042', customer: 'Liam Novak', email: 'liam@example.com', status: 'paid', amount: 250, date: '2026-11-28' },
  { id: 'ORD-1041', customer: 'Ava Patel', email: 'ava@example.com', status: 'pending', amount: 89.5, date: '2026-11-27' },
  { id: 'ORD-1040', customer: 'Noah Kim', email: 'noah@example.com', status: 'refunded', amount: 42, date: '2026-11-25' },
  { id: 'ORD-1039', customer: 'Emma Rossi', email: 'emma@example.com', status: 'paid', amount: 1200, date: '2026-11-24' },
  { id: 'ORD-1038', customer: 'Lucas Silva', email: 'lucas@example.com', status: 'paid', amount: 315.25, date: '2026-11-22' },
]

type SortKey = 'customer' | 'amount' | 'date'

const STATUS_STYLES: Record<Order['status'], string> = {
  paid: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  pending: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  refunded: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
}

/** Filter by text and sort. Exported so it can be unit tested. */
export function filterAndSort(orders: Order[], query: string, key: SortKey, dir: 'asc' | 'desc') {
  const q = query.trim().toLowerCase()
  const filtered = q
    ? orders.filter((o) => [o.id, o.customer, o.email, o.status].some((v) => v.toLowerCase().includes(q)))
    : orders
  const factor = dir === 'asc' ? 1 : -1
  return [...filtered].sort((a, b) => {
    const av = a[key]
    const bv = b[key]
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * factor
    return String(av).localeCompare(String(bv)) * factor
  })
}

type SortState = { key: SortKey; dir: 'asc' | 'desc' }

// Declared at module level so React keeps the same button between renders (focus is preserved).
function SortHeader({
  label,
  k,
  sort,
  onSort,
  align = 'left',
}: {
  label: string
  k: SortKey
  sort: SortState
  onSort: (key: SortKey) => void
  align?: 'left' | 'right'
}) {
  const active = sort.key === k
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
      className={`px-4 py-3 font-medium ${align === 'right' ? 'text-right' : 'text-left'}`}
    >
      <button type="button" onClick={() => onSort(k)} className="inline-flex cursor-pointer items-center gap-1 hover:text-zinc-900 dark:hover:text-white">
        {label}
        <span aria-hidden="true" className={active ? 'opacity-100' : 'opacity-30'}>
          {active && sort.dir === 'asc' ? '↑' : '↓'}
        </span>
      </button>
    </th>
  )
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export default function OrdersTable({ orders = DEFAULT_ORDERS }: { orders?: Order[] }) {
  const id = useId()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortState>({ key: 'date', dir: 'desc' })
  const rows = useMemo(() => filterAndSort(orders, query, sort.key, sort.dir), [orders, query, sort])

  function toggleSort(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }))
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-white">Recent orders</h2>
        <label htmlFor={`${id}-q`} className="sr-only">
          Filter orders
        </label>
        <input
          id={`${id}-q`}
          type="search"
          placeholder="Filter orders..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-hidden sm:w-64 dark:border-zinc-800 dark:text-white"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-sm">
          <thead className="text-zinc-500 dark:text-zinc-400">
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Order
              </th>
              <SortHeader label="Customer" k="customer" sort={sort} onSort={toggleSort} />
              <th scope="col" className="px-4 py-3 text-left font-medium">
                Status
              </th>
              <SortHeader label="Date" k="date" sort={sort} onSort={toggleSort} />
              <SortHeader label="Amount" k="amount" align="right" sort={sort} onSort={toggleSort} />
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rows.map((o) => (
              <tr key={o.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900">
                <td className="px-4 py-3 font-mono text-xs text-zinc-500">{o.id}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-zinc-900 dark:text-white">{o.customer}</div>
                  <div className="text-xs text-zinc-500">{o.email}</div>
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                </td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                  <time dateTime={o.date}>{o.date}</time>
                </td>
                <td className="px-4 py-3 text-right font-medium text-zinc-900 tabular-nums dark:text-white">{money.format(o.amount)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                  No orders match “{query}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
