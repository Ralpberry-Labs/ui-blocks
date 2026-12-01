'use client'

import { useState } from 'react'

export type Plan = {
  name: string
  description: string
  monthly: number | null // null = custom pricing
  yearly: number | null // price per month when billed yearly
  features: string[]
  cta: string
  highlighted?: boolean
}

const DEFAULT_PLANS: Plan[] = [
  {
    name: 'Hobby',
    description: 'For personal projects.',
    monthly: 0,
    yearly: 0,
    features: ['3 projects', 'Basic analytics', 'Community support'],
    cta: 'Start for free',
  },
  {
    name: 'Pro',
    description: 'For professionals and small teams.',
    monthly: 20,
    yearly: 16,
    features: ['Unlimited projects', 'Advanced analytics', 'Custom domains', 'Email support'],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Business',
    description: 'For companies with compliance needs.',
    monthly: null,
    yearly: null,
    features: ['Everything in Pro', 'SSO and audit logs', 'Uptime SLA', 'Dedicated support'],
    cta: 'Contact sales',
  },
]

export function formatPrice(value: number | null, currency = 'USD') {
  if (value === null) return 'Custom'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value)
}

export default function PricingTiers({ plans = DEFAULT_PLANS }: { plans?: Plan[] }) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <section className="bg-white px-6 py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">Pricing</h2>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Start free, upgrade when you need more.</p>
        <div role="radiogroup" aria-label="Billing period" className="mt-8 inline-flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
          {(['monthly', 'yearly'] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={billing === option}
              onClick={() => setBilling(option)}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-sm font-medium capitalize ${
                billing === option
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              {option}
              {option === 'yearly' && <span className="ml-1 text-xs opacity-80">(save 20%)</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = billing === 'monthly' ? plan.monthly : plan.yearly
          return (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl border p-8 ${
                plan.highlighted
                  ? 'border-zinc-900 shadow-lg dark:border-white'
                  : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{plan.name}</h3>
                {plan.highlighted && (
                  <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-white dark:bg-white dark:text-zinc-900">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold text-zinc-900 dark:text-white">{formatPrice(price)}</span>
                {price !== null && <span className="text-sm text-zinc-500">/month</span>}
              </p>
              {billing === 'yearly' && price !== null && price > 0 && (
                <p className="mt-1 text-xs text-zinc-500">Billed yearly ({formatPrice(price * 12)})</p>
              )}
              <ul className="mt-8 flex-1 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden="true" className="text-emerald-600">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex h-10 items-center justify-center rounded-md text-sm font-medium ${
                  plan.highlighted
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200'
                    : 'border border-zinc-200 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-900'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}
