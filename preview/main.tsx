import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { blocks, type BlockEntry } from '../blocks/registry'
// Provided by scripts/build-preview.mjs: { "blocks/heroes/hero-centered.tsx": "source..." }
import sources from 'virtual:sources'

const categories = [...new Set(blocks.map((b) => b.category))]

function useDarkMode() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // storage unavailable: ignore
    }
  }, [dark])
  return [dark, setDark] as const
}

function BlockCard({ block }: { block: BlockEntry }) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)
  const code = (sources as Record<string, string>)[block.file] ?? ''

  return (
    <article id={block.id} className="scroll-mt-28 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <h3 className="font-semibold text-zinc-900 dark:text-white">
            <a href={`#${block.id}`} className="hover:underline">
              {block.title}
            </a>
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{block.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md border border-zinc-200 p-0.5 text-xs dark:border-zinc-700">
            {(['preview', 'code'] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className={`cursor-pointer rounded px-2.5 py-1 capitalize ${tab === t ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-600 dark:text-zinc-300'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(code)
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
            className="cursor-pointer rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-zinc-900"
          >
            {copied ? 'Copied!' : 'Copy code'}
          </button>
        </div>
      </header>
      {tab === 'preview' ? (
        <div className="bg-white p-4 sm:p-6 dark:bg-zinc-950">
          <block.Component />
        </div>
      ) : (
        <pre className="max-h-[32rem] overflow-auto bg-zinc-950 p-4 text-xs leading-relaxed text-zinc-100">
          <code>{code}</code>
        </pre>
      )}
    </article>
  )
}

function App() {
  const [dark, setDark] = useDarkMode()
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <h1 className="font-semibold">UI Blocks</h1>
            <p className="text-sm text-zinc-500">{blocks.length} free React + Tailwind CSS blocks. Copy, paste, own the code.</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a href="https://github.com/Ralpberry-Labs/ui-blocks" className="hover:underline">
              GitHub
            </a>
            <button type="button" onClick={() => setDark(!dark)} className="cursor-pointer rounded-md border border-zinc-200 px-3 py-1.5 dark:border-zinc-700">
              {dark ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </div>
        <nav aria-label="Categories" className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 pb-3">
          {categories.map((c) => (
            <a key={c} href={`#cat-${c.toLowerCase()}`} className="rounded-full border border-zinc-200 px-3 py-1 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
              {c}
            </a>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10">
        {categories.map((c) => (
          <section key={c} id={`cat-${c.toLowerCase()}`} className="scroll-mt-28 space-y-8">
            <h2 className="text-2xl font-semibold tracking-tight">{c}</h2>
            {blocks
              .filter((b) => b.category === c)
              .map((b) => (
                <BlockCard key={b.id} block={b} />
              ))}
          </section>
        ))}
      </main>
      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
        MIT licensed. Independent project by Ralpberry Labs, not affiliated with Tailwind Labs.
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
