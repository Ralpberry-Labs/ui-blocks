'use client'

import { useId, useState, type FormEvent } from 'react'

export type SignInValues = { email: string; password: string; remember: boolean }

export function validateSignIn(values: SignInValues) {
  const errors: Partial<Record<'email' | 'password', string>> = {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.'
  if (values.password.length === 0) errors.password = 'Enter your password.'
  return errors
}

export default function SignInForm({
  onSubmit = async () => {},
}: {
  /** Throw an Error with a user-facing message to show it above the form. */
  onSubmit?: (values: SignInValues) => Promise<void>
}) {
  const id = useId()
  const [values, setValues] = useState<SignInValues>({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState<ReturnType<typeof validateSignIn>>({})
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validateSignIn(values)
    setErrors(next)
    setFormError('')
    if (Object.keys(next).length > 0) return
    setPending(true)
    try {
      await onSubmit(values)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Sign-in failed.')
    } finally {
      setPending(false)
    }
  }

  const inputClass =
    'mt-2 block h-10 w-full rounded-md border bg-transparent px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-zinc-400/40 dark:text-white'

  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">Sign in</h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Welcome back. Enter your details below.</p>

      {formError && (
        <p role="alert" className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
          {formError}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div>
          <label htmlFor={`${id}-email`} className="text-sm font-medium text-zinc-900 dark:text-white">
            Email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={`${inputClass} ${errors.email ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'}`}
          />
          {errors.email && (
            <p id={`${id}-email-error`} className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor={`${id}-password`} className="text-sm font-medium text-zinc-900 dark:text-white">
              Password
            </label>
            <a href="#" className="text-xs text-zinc-500 underline-offset-4 hover:underline">
              Forgot password?
            </a>
          </div>
          <input
            id={`${id}-password`}
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={(e) => setValues({ ...values, password: e.target.value })}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? `${id}-password-error` : undefined}
            className={`${inputClass} ${errors.password ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'}`}
          />
          {errors.password && (
            <p id={`${id}-password-error`} className="mt-1.5 text-xs text-red-600">
              {errors.password}
            </p>
          )}
        </div>
        <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input
            type="checkbox"
            checked={values.remember}
            onChange={(e) => setValues({ ...values, remember: e.target.checked })}
            className="size-4 accent-zinc-900 dark:accent-white"
          />
          Remember me for 30 days
        </label>
        <button
          type="submit"
          disabled={pending}
          className="h-10 w-full cursor-pointer rounded-md bg-zinc-900 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {pending ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-500">
        No account?{' '}
        <a href="#" className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-white">
          Create one
        </a>
      </p>
    </div>
  )
}
