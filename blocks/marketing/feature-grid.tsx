import type { ReactNode } from 'react'

export type Feature = { title: string; description: string; icon?: ReactNode }

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="size-5" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
)

const DEFAULT_FEATURES: Feature[] = [
  { title: 'Realtime sync', description: 'Changes appear for everyone instantly, even on slow connections.', icon: icon('M4 4v6h6M20 20v-6h-6M5 15a7 7 0 0012 3M19 9A7 7 0 007 6') },
  { title: 'Granular permissions', description: 'Decide who can view, comment or edit at the workspace or document level.', icon: icon('M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z') },
  { title: 'Command menu', description: 'Press Cmd/Ctrl+K to jump anywhere and run any action without the mouse.', icon: icon('M8 9l-4 3 4 3m8-6l4 3-4 3') },
  { title: 'Integrations', description: 'Connect the tools you already use with webhooks and a documented API.', icon: icon('M13 10V3L4 14h7v7l9-11h-7z') },
  { title: 'Version history', description: 'Browse and restore any previous version with a full change log.', icon: icon('M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z') },
  { title: 'Data export', description: 'Your data is yours. Export everything to CSV or JSON at any time.', icon: icon('M12 4v12m0 0l-4-4m4 4l4-4M4 20h16') },
]

export default function FeatureGrid({
  heading = 'Everything you need, nothing you don’t',
  subheading = 'Focused tools that stay out of your way.',
  features = DEFAULT_FEATURES,
}: {
  heading?: string
  subheading?: string
  features?: Feature[]
}) {
  return (
    <section className="bg-white px-6 py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">{heading}</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{subheading}</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-800">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-8 dark:bg-zinc-950">
              <div className="flex size-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-900 dark:border-zinc-800 dark:text-white">
                {f.icon}
              </div>
              <h3 className="mt-5 font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
