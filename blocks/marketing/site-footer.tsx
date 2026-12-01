export type FooterColumn = { title: string; links: { label: string; href: string }[] }

const DEFAULT_COLUMNS: FooterColumn[] = [
  { title: 'Product', links: [{ label: 'Features', href: '#' }, { label: 'Pricing', href: '#' }, { label: 'Changelog', href: '#' }] },
  { title: 'Company', links: [{ label: 'About', href: '#' }, { label: 'Careers', href: '#' }, { label: 'Contact', href: '#' }] },
  { title: 'Resources', links: [{ label: 'Docs', href: '#' }, { label: 'Guides', href: '#' }, { label: 'Status', href: '#' }] },
  { title: 'Legal', links: [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }] },
]

export default function SiteFooter({
  brand = 'Acme',
  tagline = 'Software for teams that ship.',
  columns = DEFAULT_COLUMNS,
  year = new Date().getFullYear(),
}: {
  brand?: string
  tagline?: string
  columns?: FooterColumn[]
  year?: number
}) {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-6">
        <div className="md:col-span-2">
          <p className="text-lg font-semibold text-zinc-900 dark:text-white">{brand}</p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{tagline}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{col.title}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="border-t border-zinc-200 px-6 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
        &copy; {year} {brand}. All rights reserved.
      </p>
    </footer>
  )
}
