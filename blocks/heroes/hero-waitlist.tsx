'use client'

import { useId, useState, type FormEvent } from 'react'

type HeroWaitlistProps = {
  title?: string
  description?: string
  /** Called with the email. Return a promise; reject to show an error. */
  onJoin?: (email: string) => Promise<void>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function HeroWaitlist({
  title = 'Be first in line',
  description = 'We are opening access in small batches. Join the waitlist and we will email you when your spot is ready.',
  onJoin = async () => {},
}: HeroWaitlistProps) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!EMAIL_RE.test(email)) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }
    setStatus('loading')
    try {
      await onJoin(email)
      setStatus('done')
      setMessage('You are on the list. Check your inbox to confirm.')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <section className="bg-zinc-950 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-6 text-lg text-zinc-400">{description}</p>
        <form onSubmit={handleSubmit} noValidate className="mt-10 flex flex-col gap-3 sm:flex-row">
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={status === 'error'}
            aria-describedby={`${id}-status`}
            className="h-11 min-w-0 flex-auto rounded-md border border-zinc-700 bg-zinc-900 px-3 text-white placeholder:text-zinc-500 focus:border-zinc-400 focus:outline-hidden"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="h-11 cursor-pointer rounded-md bg-white px-5 text-sm font-medium text-zinc-900 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' ? 'Joining...' : 'Join waitlist'}
          </button>
        </form>
        <p
          id={`${id}-status`}
          role="status"
          className={`mt-3 min-h-5 text-sm ${status === 'error' ? 'text-red-400' : 'text-emerald-400'}`}
        >
          {message}
        </p>
      </div>
    </section>
  )
}
