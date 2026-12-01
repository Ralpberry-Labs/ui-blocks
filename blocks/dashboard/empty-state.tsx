export default function EmptyState({
  title = 'No customers yet',
  description = 'Customers appear here after their first purchase. You can also import an existing list.',
  actionLabel = 'Import customers',
  onAction,
}: {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-zinc-300 px-6 py-14 text-center dark:border-zinc-700">
      <div className="flex size-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-6 text-zinc-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.7a8 8 0 10-12 0M15 9a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-6 inline-flex h-9 cursor-pointer items-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {actionLabel}
      </button>
    </div>
  )
}
