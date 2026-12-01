'use client'

import { useId, useState } from 'react'

export type Faq = { question: string; answer: string }

const DEFAULT_FAQS: Faq[] = [
  { question: 'Is there a free plan?', answer: 'Yes. The free plan includes three projects and core features, with no time limit.' },
  { question: 'Can I change plans later?', answer: 'Anytime. Upgrades apply immediately; downgrades apply at the end of the billing period.' },
  { question: 'Do you offer refunds?', answer: 'If something is not right in your first 30 days, contact support for a full refund.' },
  { question: 'How do I export my data?', answer: 'Go to Settings, then Export, and download everything as CSV or JSON.' },
]

/** Accordion following the WAI-ARIA pattern: buttons with aria-expanded controlling regions. */
export default function FaqAccordion({ items = DEFAULT_FAQS, allowMultiple = false }: { items?: Faq[]; allowMultiple?: boolean }) {
  const id = useId()
  const [open, setOpen] = useState<number[]>([0])

  function toggle(index: number) {
    setOpen((current) => {
      const isOpen = current.includes(index)
      if (isOpen) return current.filter((i) => i !== index)
      return allowMultiple ? [...current, index] : [index]
    })
  }

  return (
    <section className="bg-white px-6 py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">Frequently asked questions</h2>
        <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {items.map((item, i) => {
            const expanded = open.includes(i)
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={expanded}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => toggle(i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-medium text-zinc-900 dark:text-white"
                  >
                    {item.question}
                    <span aria-hidden="true" className={`text-xl text-zinc-400 transition-transform ${expanded ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                </h3>
                <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!expanded} className="pb-5 text-zinc-600 dark:text-zinc-400">
                  {item.answer}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
