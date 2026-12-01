// Bundles preview/main.tsx (React + all blocks) into assets/preview.js for index.html.
// Usage: node scripts/build-preview.mjs
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { readdirSync, statSync } from 'node:fs'

const root = fileURLToPath(new URL('..', import.meta.url))

function listBlockFiles(dir = join(root, 'blocks')) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return listBlockFiles(path)
    return name.endsWith('.tsx') && name !== 'registry.tsx' ? [path] : []
  })
}

const sourcesPlugin = {
  name: 'virtual-sources',
  setup(b) {
    b.onResolve({ filter: /^virtual:sources$/ }, () => ({ path: 'sources', namespace: 'virtual' }))
    b.onLoad({ filter: /.*/, namespace: 'virtual' }, () => {
      const sources = Object.fromEntries(listBlockFiles().map((p) => [p.slice(root.length).replaceAll('\\', '/'), readFileSync(p, 'utf8')]))
      return { contents: JSON.stringify(sources), loader: 'json' }
    })
  },
}

await build({
  entryPoints: [join(root, 'preview/main.tsx')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2022',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: join(root, 'assets/preview.js'),
  plugins: [sourcesPlugin],
  logLevel: 'info',
})
