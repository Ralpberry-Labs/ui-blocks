// Renders every block on the server and unit-tests the exported helpers.
// Needs the dev dependencies (npm install): esbuild, react, react-dom, tailwindcss.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const root = fileURLToPath(new URL('..', import.meta.url))
const require = createRequire(import.meta.url)

let esbuild
try {
  esbuild = await import('esbuild')
} catch {
  esbuild = null
}
const skip = !esbuild && 'dev dependencies not installed (run npm install)'

// Bundle a small entry that exposes the registry, the helpers and renderToStaticMarkup.
async function loadBundle() {
  // Write inside node_modules so the bundle can import react/react-dom from there.
  const dir = mkdtempSync(join(root, 'node_modules', '.ui-blocks-test-'))
  const entry = join(dir, 'entry.tsx')
  writeFileSync(
    entry,
    `
    export { blocks } from ${JSON.stringify(join(root, 'blocks/registry.tsx'))}
    export { formatPrice } from ${JSON.stringify(join(root, 'blocks/pricing/pricing-tiers.tsx'))}
    export { niceMax } from ${JSON.stringify(join(root, 'blocks/dashboard/bar-chart.tsx'))}
    export { filterAndSort } from ${JSON.stringify(join(root, 'blocks/dashboard/orders-table.tsx'))}
    export { formatChange } from ${JSON.stringify(join(root, 'blocks/dashboard/stats-row.tsx'))}
    export { passwordScore } from ${JSON.stringify(join(root, 'blocks/forms/sign-up-form.tsx'))}
    export { validateSignIn } from ${JSON.stringify(join(root, 'blocks/forms/sign-in-form.tsx'))}
    export { createElement } from 'react'
    export { renderToStaticMarkup } from 'react-dom/server'
  `,
  )
  const outfile = join(dir, 'bundle.mjs')
  await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    platform: 'node',
    format: 'esm',
    jsx: 'automatic',
    outfile,
    external: ['react', 'react/*', 'react-dom', 'react-dom/*'],
    logLevel: 'silent',
  })
  const mod = await import(pathToFileURL(outfile).href)
  rmSync(dir, { recursive: true, force: true })
  return mod
}

const mod = esbuild ? await loadBundle() : null

test('every block renders on the server without throwing', { skip }, () => {
  for (const block of mod.blocks) {
    const html = mod.renderToStaticMarkup(mod.createElement(block.Component))
    assert.ok(html.length > 100, `${block.id} rendered too little HTML`)
    for (const img of html.match(/<img\b[^>]*>/g) ?? []) assert.match(img, /alt="/, `${block.id}: img without alt`)
    for (const btn of html.match(/<button\b[^>]*>/g) ?? []) assert.match(btn, /type="/, `${block.id}: button without type`)
    for (const input of html.match(/<input\b[^>]*>/g) ?? []) {
      const id = input.match(/\bid="([^"]+)"/)?.[1]
      const ok = !id || html.includes(`for="${id}"`) || /aria-label/.test(input)
      assert.ok(ok, `${block.id}: input #${id} has no label`)
    }
  }
})

test('registry ids are unique and files exist', { skip }, () => {
  const ids = mod.blocks.map((b) => b.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const b of mod.blocks) assert.ok(readFileSync(join(root, b.file), 'utf8').length > 0)
})

test('formatPrice', { skip }, () => {
  assert.equal(mod.formatPrice(null), 'Custom')
  assert.equal(mod.formatPrice(0), '$0')
  assert.equal(mod.formatPrice(1200), '$1,200')
})

test('niceMax rounds up to a readable axis maximum', { skip }, () => {
  assert.equal(mod.niceMax(7300), 10000)
  assert.equal(mod.niceMax(4200), 5000)
  assert.equal(mod.niceMax(180), 200)
  assert.equal(mod.niceMax(0), 1)
})

test('filterAndSort filters case-insensitively and sorts numbers and strings', { skip }, () => {
  const orders = [
    { id: 'A', customer: 'Zed', email: 'z@x.io', status: 'paid', amount: 10, date: '2026-01-02' },
    { id: 'B', customer: 'amy', email: 'a@x.io', status: 'pending', amount: 5, date: '2026-01-03' },
    { id: 'C', customer: 'Bob', email: 'b@x.io', status: 'paid', amount: 20, date: '2026-01-01' },
  ]
  assert.deepEqual(mod.filterAndSort(orders, 'PAID', 'amount', 'desc').map((o) => o.id), ['C', 'A'])
  assert.deepEqual(mod.filterAndSort(orders, '', 'date', 'asc').map((o) => o.id), ['C', 'A', 'B'])
  assert.deepEqual(mod.filterAndSort(orders, '', 'customer', 'asc').map((o) => o.id), ['B', 'C', 'A'])
  assert.equal(mod.filterAndSort(orders, 'nobody', 'date', 'asc').length, 0)
})

test('formatChange uses a sign and one decimal', { skip }, () => {
  assert.equal(mod.formatChange(20.14), '+20.1%')
  assert.equal(mod.formatChange(-2.4), '−2.4%')
  assert.equal(mod.formatChange(0), '0.0%')
})

test('passwordScore', { skip }, () => {
  assert.equal(mod.passwordScore(''), 0)
  assert.equal(mod.passwordScore('abcdefgh'), 1)
  assert.equal(mod.passwordScore('Abcdefghijkl'), 3)
  assert.equal(mod.passwordScore('Abcdefghijk1!'), 4)
})

test('validateSignIn', { skip }, () => {
  assert.deepEqual(mod.validateSignIn({ email: 'a@b.co', password: 'x', remember: false }), {})
  const errors = mod.validateSignIn({ email: 'nope', password: '', remember: false })
  assert.ok(errors.email && errors.password)
})

test('all rendered classes are valid Tailwind v4 utilities', { skip }, async () => {
  const tailwind = await import('tailwindcss')
  const { readFile } = await import('node:fs/promises')
  const pkgDir = dirname(require.resolve('tailwindcss/package.json'))
  const compiler = await tailwind.compile('@import "tailwindcss";\n@custom-variant dark (&:where(.dark, .dark *));', {
    base: pkgDir,
    loadStylesheet: async (id, base) => {
      const path = require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id, { paths: [base] })
      return { path, base: dirname(path), content: await readFile(path, 'utf8') }
    },
  })
  const classes = new Set()
  for (const block of mod.blocks) {
    const html = mod.renderToStaticMarkup(mod.createElement(block.Component))
    for (const m of html.matchAll(/\sclass="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) if (c) classes.add(c)
  }
  const unknown = []
  let previous = compiler.build([]).length
  for (const cls of [...classes].sort()) {
    const n = compiler.build([cls]).length
    if (n === previous) unknown.push(cls)
    previous = n
  }
  assert.deepEqual(unknown, [], `unknown classes: ${unknown.join(' ')}`)
})
