export default function CtaSection({
  title = 'Start building today',
  description = 'Set up your workspace in minutes and invite your team when you are ready.',
  primary = { label: 'Get started', href: '#' },
  secondary = { label: 'Talk to sales', href: '#' },
}: {
  title?: string
  description?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
}) {
  return (
    <section className="px-6 py-16">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-zinc-900 px-8 py-16 text-center sm:px-16 dark:bg-zinc-100">
        <div aria-hidden="true" className="absolute inset-0 bg-radial from-zinc-700/60 to-transparent to-70% dark:from-white" />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl dark:text-zinc-900">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-300 dark:text-zinc-600">{description}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={primary.href} className="inline-flex h-11 items-center justify-center rounded-md bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
              {primary.label}
            </a>
            <a href={secondary.href} className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-700 px-6 text-sm font-medium text-white hover:bg-zinc-800 dark:border-zinc-300 dark:text-zinc-900 dark:hover:bg-zinc-200">
              {secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
