type HeroScreenshotProps = {
  title?: string
  description?: string
  bullets?: string[]
  imageSrc?: string
  imageAlt?: string
}

export default function HeroScreenshot({
  title = 'Your team’s work, in one calm place',
  description = 'Plan sprints, track issues and write specs side by side. Keyboard-first, fast, and quiet by default.',
  bullets = ['Import from your current tracker in one click', 'Works offline and syncs when you reconnect', 'Granular permissions for clients and guests'],
  imageSrc,
  imageAlt = 'Screenshot of the app',
}: HeroScreenshotProps) {
  return (
    <section className="bg-white dark:bg-zinc-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">{title}</h1>
          <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">{description}</p>
          <ul className="mt-8 space-y-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-0.5 size-5 flex-none text-emerald-600">
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex gap-1.5 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800" aria-hidden="true">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-emerald-400" />
          </div>
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt} className="aspect-[16/10] w-full object-cover" />
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center bg-linear-to-br from-zinc-100 to-zinc-200 text-sm text-zinc-500 dark:from-zinc-900 dark:to-zinc-800">
              Pass imageSrc to show your screenshot
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
