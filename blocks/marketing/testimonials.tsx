export type Testimonial = { quote: string; name: string; role: string }

// Placeholder content: replace with real quotes you have permission to publish.
const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { quote: 'Replace this with a short, specific quote about a result a customer got.', name: 'Customer Name', role: 'Role, Company' },
  { quote: 'Good testimonials mention a number, a before and after, or a task that got easier.', name: 'Customer Name', role: 'Role, Company' },
  { quote: 'Keep each quote under three sentences so the grid stays balanced.', name: 'Customer Name', role: 'Role, Company' },
]

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Testimonials({ items = DEFAULT_TESTIMONIALS }: { items?: Testimonial[] }) {
  return (
    <section className="bg-zinc-50 px-6 py-24 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">What customers say</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <figure key={i} className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <blockquote className="flex-1 text-zinc-700 dark:text-zinc-300">
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-zinc-900 text-sm font-medium text-white dark:bg-white dark:text-zinc-900" aria-hidden="true">
                  {initials(t.name)}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold text-zinc-900 dark:text-white">{t.name}</span>
                  <span className="block text-zinc-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
