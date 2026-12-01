'use client'

import { useActionState, useId } from 'react'

export type ContactState = { ok: boolean; message: string }

/**
 * Default action for demos. In Next.js, pass a Server Action instead
 * (a function in a 'use server' file with the same signature).
 */
async function demoAction(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()
  if (!name || !message) return { ok: false, message: 'Please fill in your name and a message.' }
  return { ok: true, message: `Thanks, ${name}. We will reply within one business day.` }
}

export default function ContactForm({
  action = demoAction,
}: {
  action?: (prev: ContactState, formData: FormData) => Promise<ContactState>
}) {
  const id = useId()
  const [state, formAction, pending] = useActionState(action, { ok: false, message: '' })

  const field =
    'mt-2 block w-full rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 focus:outline-hidden focus:ring-2 focus:ring-zinc-400/40 dark:border-zinc-800 dark:text-white'

  return (
    <section className="bg-white px-6 py-16 dark:bg-zinc-950">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">Get in touch</h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">Questions about pricing, a partnership or a bug? Send us a note.</p>
          <dl className="mt-8 space-y-4 text-sm text-zinc-700 dark:text-zinc-300">
            <div>
              <dt className="font-medium text-zinc-900 dark:text-white">Email</dt>
              <dd>hello@example.com</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-900 dark:text-white">Response time</dt>
              <dd>Within one business day</dd>
            </div>
          </dl>
        </div>
        <form action={formAction} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className="text-sm font-medium text-zinc-900 dark:text-white">
                Name
              </label>
              <input id={`${id}-name`} name="name" autoComplete="name" required className={field} />
            </div>
            <div>
              <label htmlFor={`${id}-email`} className="text-sm font-medium text-zinc-900 dark:text-white">
                Email
              </label>
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={field} />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-message`} className="text-sm font-medium text-zinc-900 dark:text-white">
              Message
            </label>
            <textarea id={`${id}-message`} name="message" rows={5} required className={field} />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="h-10 cursor-pointer rounded-md bg-zinc-900 px-5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {pending ? 'Sending...' : 'Send message'}
          </button>
          <p role="status" className={`text-sm ${state.ok ? 'text-emerald-600' : 'text-red-600'}`}>
            {state.message}
          </p>
        </form>
      </div>
    </section>
  )
}
