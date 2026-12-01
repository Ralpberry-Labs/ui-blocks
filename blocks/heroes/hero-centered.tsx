type HeroCenteredProps = {
  eyebrow?: string
  title?: string
  description?: string
  primaryAction?: { label: string; href: string }
  secondaryAction?: { label: string; href: string }
}

export default function HeroCentered({
  eyebrow = 'Now in public beta',
  title = 'Turn customer feedback into a clear roadmap',
  description = 'Collect requests from every channel, spot patterns automatically and tell customers when their idea ships.',
  primaryAction = { label: 'Get started', href: '#' },
  secondaryAction = { label: 'See how it works', href: '#' },
}: HeroCenteredProps) {
  return (
    <section className="bg-white px-6 py-24 sm:py-32 dark:bg-zinc-950">
      <div className="mx-auto max-w-3xl text-center">
        <p className="inline-block rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {eyebrow}
        </p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance text-zinc-900 sm:text-6xl dark:text-white">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-zinc-600 dark:text-zinc-400">{description}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={primaryAction.href}
            className="inline-flex h-11 items-center rounded-md bg-zinc-900 px-6 text-sm font-medium text-white shadow-xs hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {primaryAction.label}
          </a>
          <a
            href={secondaryAction.href}
            className="inline-flex h-11 items-center rounded-md border border-zinc-200 px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-900"
          >
            {secondaryAction.label} <span aria-hidden="true" className="ml-1">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
