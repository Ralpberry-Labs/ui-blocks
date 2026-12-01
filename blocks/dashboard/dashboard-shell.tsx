'use client'

import { useState, type ReactNode } from 'react'

export type NavItem = { label: string; href: string; current?: boolean }

const DEFAULT_NAV: NavItem[] = [
  { label: 'Overview', href: '#', current: true },
  { label: 'Orders', href: '#' },
  { label: 'Customers', href: '#' },
  { label: 'Products', href: '#' },
  { label: 'Settings', href: '#' },
]

function NavLinks({ items }: { items: NavItem[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            aria-current={item.current ? 'page' : undefined}
            className={`block rounded-md px-3 py-2 text-sm font-medium ${
              item.current
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
            }`}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * App layout: fixed sidebar on large screens, slide-down menu on small screens,
 * top bar with page title, and a content area for your blocks.
 */
export default function DashboardShell({
  brand = 'Acme',
  nav = DEFAULT_NAV,
  title = 'Overview',
  children,
}: {
  brand?: string
  nav?: NavItem[]
  title?: string
  children?: ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-[36rem] bg-zinc-50 lg:flex dark:bg-zinc-900">
      <aside className="hidden w-60 flex-none border-r border-zinc-200 bg-white p-4 lg:block dark:border-zinc-800 dark:bg-zinc-950">
        <p className="px-3 pb-4 text-lg font-semibold text-zinc-900 dark:text-white">{brand}</p>
        <nav aria-label="Main">
          <NavLinks items={nav} />
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex h-14 items-center gap-3 border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="dashboard-mobile-nav"
            className="cursor-pointer rounded-md p-2 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <span className="sr-only">Toggle navigation</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5" aria-hidden="true">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-base font-semibold text-zinc-900 dark:text-white">{title}</h1>
          <div className="ml-auto flex size-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200" aria-label="Signed in as Alex Lee">
            AL
          </div>
        </header>
        {open && (
          <nav id="dashboard-mobile-nav" aria-label="Main" className="border-b border-zinc-200 bg-white p-3 lg:hidden dark:border-zinc-800 dark:bg-zinc-950">
            <NavLinks items={nav} />
          </nav>
        )}
        <main className="space-y-6 p-4 sm:p-6">
          {children ?? <p className="text-sm text-zinc-500">Put StatsRow, BarChart and OrdersTable here.</p>}
        </main>
      </div>
    </div>
  )
}
