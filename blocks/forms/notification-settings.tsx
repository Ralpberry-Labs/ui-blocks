'use client'

import { useId, useState } from 'react'

type Setting = { key: string; label: string; description: string }

const DEFAULT_SETTINGS: Setting[] = [
  { key: 'comments', label: 'Comments', description: 'When someone comments on your posts.' },
  { key: 'mentions', label: 'Mentions', description: 'When someone mentions you.' },
  { key: 'digest', label: 'Weekly digest', description: 'A summary of activity every Monday.' },
  { key: 'marketing', label: 'Product news', description: 'Occasional updates about new features.' },
]

function Switch({ checked, onChange, labelledBy, describedBy }: { checked: boolean; onChange: (v: boolean) => void; labelledBy: string; describedBy: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 flex-none cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white ${
        checked ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-200 dark:bg-zinc-700'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform dark:bg-zinc-900 ${checked ? 'translate-x-5' : 'translate-x-0'}`}
      />
    </button>
  )
}

export default function NotificationSettings({
  settings = DEFAULT_SETTINGS,
  initial = { comments: true, mentions: true, digest: false, marketing: false },
  onSave = async () => {},
}: {
  settings?: Setting[]
  initial?: Record<string, boolean>
  onSave?: (values: Record<string, boolean>) => Promise<void>
}) {
  const id = useId()
  const [values, setValues] = useState(initial)
  const [saved, setSaved] = useState(false)
  const dirty = settings.some((s) => Boolean(values[s.key]) !== Boolean(initial[s.key]))

  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 p-6 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-900 dark:text-white">Email notifications</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Choose what we email you about.</p>
      </header>
      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {settings.map((s) => (
          <li key={s.key} className="flex items-center justify-between gap-6 p-6">
            <div>
              <p id={`${id}-${s.key}-label`} className="text-sm font-medium text-zinc-900 dark:text-white">
                {s.label}
              </p>
              <p id={`${id}-${s.key}-desc`} className="text-sm text-zinc-500 dark:text-zinc-400">
                {s.description}
              </p>
            </div>
            <Switch
              checked={Boolean(values[s.key])}
              onChange={(v) => {
                setValues({ ...values, [s.key]: v })
                setSaved(false)
              }}
              labelledBy={`${id}-${s.key}-label`}
              describedBy={`${id}-${s.key}-desc`}
            />
          </li>
        ))}
      </ul>
      <footer className="flex items-center justify-end gap-3 border-t border-zinc-200 p-4 dark:border-zinc-800">
        <span role="status" className="text-sm text-emerald-600">
          {saved ? 'Saved' : ''}
        </span>
        <button
          type="button"
          disabled={!dirty}
          onClick={async () => {
            await onSave(values)
            setSaved(true)
          }}
          className="h-9 cursor-pointer rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Save changes
        </button>
      </footer>
    </section>
  )
}
