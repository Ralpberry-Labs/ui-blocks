'use client'

import { useId, useState } from 'react'

/** Simple password score from 0 to 4. Use a real estimator (e.g. zxcvbn-ts) for production. */
export function passwordScore(password: string) {
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score++
  return score
}

const LABELS = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']
const COLORS = ['bg-red-500', 'bg-red-500', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-600']

export default function SignUpForm({ action = '#' }: { action?: string }) {
  const id = useId()
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const score = passwordScore(password)

  const inputClass =
    'mt-2 block h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm text-zinc-900 focus:outline-hidden focus:ring-2 focus:ring-zinc-400/40 dark:border-zinc-800 dark:text-white'

  return (
    <form action={action} method="post" className="mx-auto w-full max-w-sm space-y-5 rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">Create an account</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Free for 14 days. No card required.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-first`} className="text-sm font-medium text-zinc-900 dark:text-white">
            First name
          </label>
          <input id={`${id}-first`} name="firstName" autoComplete="given-name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${id}-last`} className="text-sm font-medium text-zinc-900 dark:text-white">
            Last name
          </label>
          <input id={`${id}-last`} name="lastName" autoComplete="family-name" required className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="text-sm font-medium text-zinc-900 dark:text-white">
          Work email
        </label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${id}-password`} className="text-sm font-medium text-zinc-900 dark:text-white">
          Password
        </label>
        <div className="relative">
          <input
            id={`${id}-password`}
            name="password"
            type={show ? 'text' : 'password'}
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={`${id}-strength`}
            className={`${inputClass} pr-16`}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            className="absolute top-1/2 right-2 mt-1 -translate-y-1/2 cursor-pointer rounded px-2 py-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
          >
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
        <div className="mt-2 flex gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-1 flex-1 rounded-full ${i < score ? COLORS[score] : 'bg-zinc-200 dark:bg-zinc-800'}`} />
          ))}
        </div>
        <p id={`${id}-strength`} className="mt-1 text-xs text-zinc-500" aria-live="polite">
          {password ? `Strength: ${LABELS[score]}` : 'At least 8 characters.'}
        </p>
      </div>
      <button
        type="submit"
        className="h-10 w-full cursor-pointer rounded-md bg-zinc-900 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Create account
      </button>
      <p className="text-xs text-zinc-500">
        By signing up you agree to the <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
      </p>
    </form>
  )
}
